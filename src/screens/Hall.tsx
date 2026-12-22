import { useState } from "react";
import { play } from "../audio/audio";
import { ROOM_IDS } from "../content/world";
import { act, set, useStore } from "../game/store";
import { raw, t } from "../locale";
import { bannerSlots, build, buy, canTemper, hang, roomCost, temper, temperCost } from "../rules/guild";
import { priceOf } from "../rules/quests";
import { isOpen } from "../rules/story";
import type { Game } from "../rules/types";
import { BannerCloth, Button, first, Icon, ItemIcon, itemName, ItemText, Panel, Tip, useKeys } from "./ui";

type Tab = "rooms" | "smith" | "banners";
export function Hall() {
  const g = useStore().game!;
  const [tab, setTab] = useState<Tab>("rooms");
  const close = () => set({ panel: undefined });
  useKeys({ Escape: close });
  return (
    <Panel title={t("ui.hallTitle")} onClose={close} className="wood hall" side={
      <div className="tabs" role="tablist">{(["rooms", "smith", "banners"] as const).filter((k) => k === "rooms" || (k === "smith" ? isOpen(g, "room-forge") : isOpen(g, "banners") || g.banners.length > 0)).map((k) => <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => { play("click"); setTab(k); }}>{t(`ui.tab.${k}`)}</button>)}<span className="gold-now"><Icon kind="gold" size={1.3} />{g.gold}</span></div>
    }>
      {tab === "rooms" && <Rooms g={g} />}
      {tab === "smith" && <Smith g={g} />}
      {tab === "banners" && <Banners g={g} />}
    </Panel>
  );
}

function Rooms({ g }: { g: Game }) {
  return (
    <ul className="rooms">
      {ROOM_IDS.filter((r) => isOpen(g, `room-${r}`)).map((r) => {
        const [name, steps] = raw(`room.${r}`) as [string, string[]];
        const level = g.rooms[r];
        const cost = roomCost(g, r);
        return (
          <li key={r} className="vellum">
            <Icon kind={r === "hearth" ? "ember" : r} size={3.2} />
            <div>
              <h3>{name}<span className="pips" aria-label={t("ui.ofThree", { n: level })}>{[0, 1, 2].map((i) => <i key={i} className={i < level ? "on" : ""} />)}</span></h3>
              <p>{steps[level]}</p>
              {cost !== undefined && <p className="next">{t("ui.next")} {steps[level + 1]}</p>}
            </div>
            {cost !== undefined ? <Button look="ember" sound={null} disabled={g.gold < cost} onClick={() => act((x) => build(x, r)) && play("build")}>{t(level ? "ui.improve" : "ui.build", { n: cost })}<Icon kind="gold" size={1.1} /></Button> : <span className="done">{t("ui.finished")}</span>}
          </li>
        );
      })}
    </ul>
  );
}

function Smith({ g }: { g: Game }) {
  if (!g.rooms.forge) return <p className="empty vellum">{t("ui.noSmith")}</p>;
  const owned = [...g.roster.flatMap((a) => Object.values(a.gear).filter((i) => !!i).map((i) => ({ i, by: a.name }))), ...g.stash.map((i) => ({ i, by: "" }))].filter(({ i }) => i.rarity !== "legendary");
  return (
    <div className="smith">
      <section className="vellum">
        <h3>{t("ui.forSale")}</h3>
        <ul className="stash">
          {g.shop.map((i) => (
            <li key={i.uid}>
              <Tip content={<ItemText i={i} />}><span tabIndex={0}><ItemIcon i={i} size={3.4} /></span></Tip>
              <span><b className={`r-${i.rarity}`}>{itemName(i)}</b></span>
              <Button sound={null} disabled={g.gold < priceOf(i)} onClick={() => act((x) => buy(x, i.uid)) && play("coin")}>{t("ui.buyFor", { n: priceOf(i) })}</Button>
            </li>
          ))}
        </ul>
        {!g.shop.length && <p className="meta">{t("ui.shopEmpty")}</p>}
        <p className="meta">{t("ui.shopNext", { n: 4 - (g.day % 4) })}</p>
      </section>
      <section className="vellum">
        <h3>{t("ui.temper")}</h3>
        <ul className="stash">
          {owned.map(({ i, by }) => (
            <li key={i.uid}>
              <Tip content={<ItemText i={i} />}><span tabIndex={0}><ItemIcon i={i} size={3.4} /></span></Tip>
              <span><b className={`r-${i.rarity}`}>{itemName(i)}</b>{by && <small>{first(by)}</small>}</span>
              {canTemper(g, i) ? <Button sound={null} disabled={g.gold < temperCost(i)} onClick={() => act((x) => temper(x, i.uid)) && play("build")}>{t("ui.temperFor", { tier: (raw("tier") as string[])[i.tier + 1], n: temperCost(i) })}</Button> : <small>{t("ui.temperMax")}</small>}
            </li>
          ))}
        </ul>
        {!owned.length && <p className="meta">{t("ui.nothingToTemper")}</p>}
      </section>
    </div>
  );
}

function Banners({ g }: { g: Game }) {
  const slots = bannerSlots(g);
  return (
    <div className="banners vellum">
      <p className="meta">{t("ui.bannerText", { n: g.hung.length, of: slots })}</p>
      {!g.banners.length && <p className="empty">{t("ui.noBanners")}</p>}
      <ul>
        {g.banners.map((b) => {
          const [name, text] = raw(`banner.${b}`) as string[];
          const up = g.hung.includes(b);
          return (
            <li key={b} className={up ? "up" : ""}>
              <BannerCloth k={b} size={8} dim={!up} />
              <b>{name}</b><p>{text}</p>
              <Button look={up ? "plain" : "timber"} disabled={!up && g.hung.length >= slots} onClick={() => act((x) => hang(x, b))}>{up ? t("ui.takeDown") : t("ui.hang")}</Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
