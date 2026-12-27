import { Fragment, useState } from "react";
import { play } from "../audio/audio";
import { ROOM_IDS } from "../content/world";
import { act, set, useStore } from "../game/store";
import { raw, t } from "../locale";
import { COMPANY } from "../content/company";
import { RANKS, STAFF_IDS } from "../content/staff";
import { crowded, promote, rankOf, staffCost } from "../rules/company";
import { turn, turnCost } from "../rules/rooms";
import { bannerSlots, build, buy, canTemper, hang, roomCost, shopPrice, temper, temperCost } from "../rules/guild";
import { BRANCH_IDS, REP_LEVELS, TREE, TROPHY, type TrophyId } from "../content/guild";
import { grow, guildLevel, has, nextNodes, treePoints, trophies } from "../rules/lodge";
import { isOpen } from "../rules/story";
import type { Game } from "../rules/types";
import { BannerCloth, BannerText, Button, first, Icon, ItemIcon, itemName, ItemText, Panel, Lines, modLines, Portrait, Tip, useKeys } from "./ui";

type Tab = "rooms" | "company" | "tree" | "smith" | "banners";
export function Hall() {
  const { game, focus } = useStore();
  const g = game!;
  // Once there is nothing left to build, there is something else to look at first.
  const building = ROOM_IDS.some((r) => !isOpen(g, `room-${r}`) || roomCost(g, r) !== undefined);
  const [tab, setTab] = useState<Tab>(focus === "company" || focus === "tree" ? focus : building || !isOpen(g, "company") ? "rooms" : "company");
  const close = () => set({ panel: undefined });
  useKeys({ Escape: close });
  return (
    <Panel title={t("ui.hallTitle")} onClose={close} className="wood hall" side={
      <div className="tabs" role="tablist">{(["rooms", "company", "tree", "smith", "banners"] as const).filter((k) => k === "rooms" ? true : k === "company" ? isOpen(g, "company") : k === "tree" ? isOpen(g, "tree") : k === "smith" ? isOpen(g, "room-forge") : isOpen(g, "banners") || g.banners.length > 0).map((k) => <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => { play("click"); setTab(k); }}>{t(`ui.tab.${k}`)}{k === "tree" && treePoints(g) > 0 && <em className="hot">!</em>}</button>)}<span className="gold-now"><Icon kind="gold" size={1.3} />{g.gold}</span></div>
    }>
      {tab === "rooms" && <Rooms g={g} />}
      {tab === "company" && <Friends g={g} />}
      {tab === "tree" && <Lodge g={g} />}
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
        const thirds = raw(`third.${r}`) as [string, string][];
        const cost = roomCost(g, r);
        return (
          <li key={r} className={`vellum ${level > 1 ? "two" : ""}`}>
            <Icon kind={r === "hearth" ? "ember" : r} size={3.2} />
            <div>
              <h3>{name}<span className="pips" aria-label={t("ui.ofThree", { n: level })}>{[0, 1, 2].map((i) => <i key={i} className={i < level ? "on" : ""} />)}</span></h3>
              <p>{steps[level]}{level > 2 && g.third?.[r] !== undefined && <> <b>{thirds[g.third[r]!][0]}.</b> {thirds[g.third[r]!][1]}</>}</p>
              {cost !== undefined && <p className="next">{t("ui.next")} {steps[level + 1]}</p>}
              {level > 1 && (
                <div className={`ways n${level}`}>
                  {([0, 1] as const).filter((w) => g.third?.[r] !== w || level < 3).map((w, i) => {
                    const n = cost ?? turnCost(g, r)!;
                    return (
                      <Fragment key={w}>
                        {i > 0 && <i>{t("ui.or")}</i>}
                        <button type="button" disabled={g.gold < n} onClick={() => act((x) => (level < 3 ? build(x, r, w) : turn(x, r, w))) && play("build")}>
                          <b>{thirds[w][0]}</b><span>{thirds[w][1]}</span>
                          <em>{level < 3 ? n : n ? t("ui.turnRound", { n }) : t("ui.turnFree")}{n > 0 && <Icon kind="gold" size={1} />}</em>
                        </button>
                      </Fragment>
                    );
                  })}
                </div>
              )}
            </div>
            {level < 2 && cost !== undefined && <Button look="ember" sound={null} disabled={g.gold < cost} onClick={() => act((x) => build(x, r)) && play("build")}>{t(level ? "ui.improve" : "ui.build", { n: cost })}<Icon kind="gold" size={1.1} /></Button>}
          </li>
        );
      })}
    </ul>
  );
}

/** The old party. They cost nothing, and everything they work with does. */
function Friends({ g }: { g: Game }) {
  return (
    <>
      <p className="meta over">{t("staff.intro")}</p>
      <ul className="rooms friends">
        {STAFF_IDS.map((id) => {
          const n = rankOf(g, id);
          const cost = staffCost(g, id);
          const does = raw(`staff.does.${id}`) as string[];
          const rank = raw("staff.rank") as string[];
          if (!n) return <li key={id} className="vellum away"><Portrait a={COMPANY[id]} size={5.4} /><div><h3>{t(`staff.job.${id}`)}</h3><p>{t("staff.away")}</p></div></li>;
          return (
            <li key={id} className={`vellum rank-${RANKS[n - 1]}`}>
              <Portrait a={COMPANY[id]} size={5.4} />
              <div>
                <h3>{COMPANY[id].name}<small>{t(`staff.job.${id}`)}</small><em className="rank">{rank[n]}</em></h3>
                <p>{does[n]}</p>
                {cost !== undefined && <p className="next">{t("ui.next")} {does[n + 1]}</p>}
              </div>
              {cost !== undefined ? <Button look="ember" sound={null} disabled={g.gold < cost} onClick={() => act((x) => promote(x, id)) && play("level")}>{t("staff.raise", { rank: rank[n + 1], n: cost })}<Icon kind="gold" size={1.1} /></Button> : <span className="done">{t(crowded(g, id) ? "staff.crowded" : "staff.top")}</span>}
            </li>
          );
        })}
      </ul>
      <p className="meta over">{t("staff.last")}</p>
    </>
  );
}

/** What the guild has become: its name, what it has learned, and what is nailed up over the fire. */
function Lodge({ g }: { g: Game }) {
  const level = guildLevel(g);
  const [from, to] = [REP_LEVELS[level - 1], REP_LEVELS[level]];
  const points = treePoints(g);
  const next = nextNodes(g);
  const mine = trophies(g);
  return (
    <div className="lodge">
      <header className="vellum">
        <b>{t("ui.guildLevel", { n: level })}</b>
        <div className="favor" role="img" aria-label={to ? t("ui.nextLevel", { n: to - g.rep }) : t("ui.topLevel")}><i style={{ width: `${to ? ((g.rep - from) / (to - from)) * 100 : 100}%` }} /></div>
        <span>{to ? t("ui.nextLevel", { n: to - g.rep }) : t("ui.topLevel")}</span>
        {points > 0 && <em>{t("tree.points", { n: points })}</em>}
      </header>
      <div className="branches">
        {BRANCH_IDS.map((b) => (
          <section key={b} className="vellum">
            <h3>{t(`tree.branch.${b}`)}</h3>
            <ol>
              {TREE[b].map((n) => {
                const got = has(g, n);
                const can = next.includes(n) && points > 0;
                const [name, does] = raw(`tree.${n}`) as string[];
                return <li key={n} className={got ? "got" : can ? "can" : ""}><div><b>{name}</b><p>{does}</p></div>{can && <Button look="ember" sound={null} onClick={() => act((x) => grow(x, n)) && play("level")}>{t("tree.take")}</Button>}</li>;
              })}
            </ol>
          </section>
        ))}
      </div>
      <section className="vellum wall">
        <h3>{t("tree.wall")}</h3>
        <ul>{(Object.keys(TROPHY) as TrophyId[]).filter((k) => k !== "widow").map((k) => mine.includes(k)
          ? <li key={k}><Tip content={<><b>{t(`trophy.${k}`)}</b><Lines of={modLines(TROPHY[k].mods)} /></>}><span tabIndex={0}><Icon kind={TROPHY[k].icon} size={3} /><b>{t(`trophy.${k}`)}</b></span></Tip></li>
          : <li key={k} className="bare" aria-label={t("tree.bare")}><i /></li>)}</ul>
      </section>
    </div>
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
              <Button sound={null} disabled={g.gold < shopPrice(g, i)} onClick={() => act((x) => buy(x, i.uid)) && play("coin")}>{t("ui.buyFor", { n: shopPrice(g, i) })}</Button>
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
          const up = g.hung.includes(b);
          return (
            <li key={b} className={up ? "up" : ""}>
              <BannerCloth k={b} size={8} dim={!up} />
              <div className="cloth-text"><BannerText k={b} /></div>
              <Button look={up ? "plain" : "timber"} disabled={!up && g.hung.length >= slots} onClick={() => act((x) => hang(x, b))}>{up ? t("ui.takeDown") : t("ui.hang")}</Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
