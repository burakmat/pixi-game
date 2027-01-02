import { Fragment, useState, type ReactNode } from "react";
import { play } from "../audio/audio";
import { LONG_NIGHT, ROOM_IDS } from "../content/world";
import { act, set, useStore } from "../game/store";
import { raw, t } from "../locale";
import { COMPANY } from "../content/company";
import { FIRST_RATE, RANKS, STAFF_IDS } from "../content/staff";
import { crowded, promote, rankOf, staffCost } from "../rules/company";
import { turn, turnCost } from "../rules/rooms";
import { bannerSlots, build, buy, canTemper, emberMax, hang, roomCost, shopPrice, temper, temperCost } from "../rules/guild";
import { BRANCH_IDS, REP_LEVELS, TREE, TROPHY, type TrophyId } from "../content/guild";
import { grow, guildLevel, has, nextNodes, treePoints, trophies } from "../rules/lodge";
import { others } from "../rules/keeper";
import { handIn, mayHandIn } from "../rules/work";
import { isOpen } from "../rules/story";
import { SLOTS, type Game, type Item, type RoomId } from "../rules/types";
import { BannerCloth, BannerText, Button, face, first, Icon, ItemDoes, ItemIcon, itemName, ItemText, Panel, Pay, Lines, modLines, Portrait, Tip, useKeys } from "./ui";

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
  // The last step is a choice, and it is asked in one room at a time.
  const [asked, ask] = useState<RoomId>();
  return (
    <ul className="rooms">
      {isOpen(g, "hand") && g.day < LONG_NIGHT - 1 && <Hand g={g} />}
      {ROOM_IDS.filter((r) => isOpen(g, `room-${r}`)).map((r) => {
        const [name, steps] = raw(`room.${r}`) as [string, string[]];
        const level = g.rooms[r];
        const thirds = raw(`third.${r}`) as [string, string][];
        const cost = roomCost(g, r);
        const last = cost ?? turnCost(g, r) ?? 0;
        const chosen = level > 2 && g.third?.[r] !== undefined;
        return (
          <li key={r} className="vellum">
            <Icon kind={r === "hearth" ? "ember" : r} size={3.2} />
            <div>
              <h3>{name}<span className="pips" aria-label={t("ui.ofThree", { n: level })}>{[0, 1, 2].map((i) => <i key={i} className={i < level ? "on" : ""} />)}</span></h3>
              <p>{steps[level]}{chosen && <> <b>{thirds[g.third![r]!][0]}.</b> {thirds[g.third![r]!][1]}</>}</p>
              {cost !== undefined && <p className="next">{t("ui.next")} {steps[level + 1]}</p>}
            </div>
              {level < 2 && cost !== undefined && <Pay look="ember" n={cost} have={g.gold} onClick={() => act((x) => build(x, r)) && play("build")}>{t(level ? "ui.improve" : "ui.build", { n: cost })}</Pay>}
              {level > 1 && <span className="pay"><Button look={chosen ? "plain" : "timber"} aria-expanded={asked === r} onClick={() => ask(asked === r ? undefined : r)}>{t(chosen ? "ui.lastTurn" : "ui.lastStep")}{last > 0 && <>, {last}<Icon kind="gold" size={1.1} /></>}</Button>{g.gold < last && <small className="lack">{t("ui.goldShort", { n: last - g.gold })}</small>}</span>}
              {level > 1 && asked === r && (
                <div className="ways" ref={(e) => e?.scrollIntoView({ block: "nearest" })}>
                  {([0, 1] as const).filter((w) => g.third?.[r] !== w || level < 3).map((w, i) => {
                    const n = cost ?? turnCost(g, r)!;
                    return (
                      <Fragment key={w}>
                        {i > 0 && <i>{t("ui.or")}</i>}
                        <button type="button" disabled={g.gold < n} onClick={() => { if (act((x) => (level < 3 ? build(x, r, w) : turn(x, r, w)))) { play("build"); ask(undefined); } }}>
                          <b>{thirds[w][0]}</b><span>{thirds[w][1]}</span>
                          {level > 2 && <em>{n ? t("ui.turnRound", { n }) : t("ui.turnFree")}{n > 0 && <Icon kind="gold" size={1} />}</em>}
                        </button>
                      </Fragment>
                    );
                  })}
                </div>
              )}
          </li>
        );
      })}
    </ul>
  );
}

/** The one thing in the house that is paid for with you. */
function Hand({ g }: { g: Game }) {
  const why = mayHandIn(g) ? undefined : g.flags.abed === g.day ? "abed" : g.embers >= emberMax(g) ? "full" : "spent";
  return (
    <li className="vellum by-hand">
      <Icon kind="ember" size={3.2} />
      <div>
        <h3>{t("ui.hand.title")}</h3>
        <p>{t("ui.hand.does")}</p>
      </div>
      <span className="pay"><span className="stock" role="img" aria-label={`${t("ui.embers")}: ${g.embers}`}>{Array.from({ length: emberMax(g) }, (_, i) => <Icon key={i} kind={i < g.embers ? "ember" : "emberOut"} size={1.2} />)}</span><Button look="ember" sound={null} disabled={!!why} onClick={() => act((x) => handIn(x)) && play("ignite")}>{t("ui.hand.go")}</Button>{why && <small className="lack">{t(`ui.hand.${why}`)}</small>}</span>
    </li>
  );
}

/** The old party. They cost nothing, and everything they work with does. */
function Friends({ g }: { g: Game }) {
  const past = STAFF_IDS.filter((x) => rankOf(g, x) > FIRST_RATE.from).length;
  return (
    <>
      <p className="meta over">{past < FIRST_RATE.most ? t("staff.intro") : t("staff.crowded")} <b>{t("staff.past", { n: past, of: FIRST_RATE.most })}</b></p>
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
              {cost !== undefined ? <Pay look="ember" n={cost} have={g.gold} onClick={() => act((x) => promote(x, id)) && play("level")}>{t("staff.raise", { rank: rank[n + 1], n: cost })}</Pay> : <span className="done">{t(crowded(g, id) ? "staff.noRoom" : "staff.top")}</span>}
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
  const mine = [...others(g).map((a) => ({ id: a.id, a, items: SLOTS.map((k) => a.gear[k]).filter((i): i is Item => !!i) })), { id: "", a: undefined, items: g.stash }]
    .map((x) => ({ ...x, items: x.items.filter((i) => i.rarity !== "legendary").sort((i, j) => +canTemper(g, j) - +canTemper(g, i)) }))
    .filter((x) => x.items.length);
  const [whose, setWhose] = useState(() => (mine.find((x) => x.items.some((i) => canTemper(g, i))) ?? mine[0])?.id);
  if (!g.rooms.forge) return <p className="empty vellum">{t("ui.noSmith")}</p>;
  const now = mine.find((x) => x.id === whose) ?? mine[0];
  const row = (i: Item, at: ReactNode) => (
    <li key={i.uid}>
      <Tip content={<ItemText i={i} />}><span tabIndex={0}><ItemIcon i={i} size={3.4} /></span></Tip>
      <span><b className={`r-${i.rarity}`}>{itemName(i)}</b><ItemDoes i={i} /></span>
      {at}
    </li>
  );
  return (
    <div className="smith">
      <section className="vellum">
        <h3>{t("ui.forSale")}</h3>
        <p className="meta">{!g.shop.length && `${t("ui.shopEmpty")} `}{t("ui.shopNext", { n: 4 - (g.day % 4) })}</p>
        <ul className="stash">{g.shop.map((i) => row(i, <Pay n={shopPrice(g, i)} have={g.gold} onClick={() => act((x) => buy(x, i.uid)) && play("coin")}>{t("ui.buyFor", { n: shopPrice(g, i) })}</Pay>))}</ul>
      </section>
      <section className="vellum">
        <h3>{t("ui.temper")}</h3>
        {mine.length > 1 && <div className="owners" role="tablist">{mine.map((x) => <button key={x.id} type="button" role="tab" aria-selected={x === now} className={x === now ? "on" : ""} onClick={() => { play("click"); setWhose(x.id); }}>{x.a ? <Portrait a={face(x.a)} size={1.9} /> : <Icon kind="chest" size={1.8} />}<span>{x.a ? first(x.a.name) : t("ui.tab.stash")}</span></button>)}</div>}
        <ul className="stash">{now?.items.map((i) => row(i, canTemper(g, i) ? <Pay n={temperCost(i)} have={g.gold} onClick={() => act((x) => temper(x, i.uid)) && play("build")}>{t("ui.temperFor", { tier: (raw("tier") as string[])[i.tier + 1], n: temperCost(i) })}</Pay> : <small className="done">{t("ui.temperMax")}</small>))}</ul>
        {!now && <p className="meta">{t("ui.nothingToTemper")}</p>}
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
              <BannerCloth k={b} size={6} dim={!up} />
              <div className="cloth-text"><BannerText k={b} /></div>
              <Button look={up ? "plain" : "timber"} disabled={!up && g.hung.length >= slots} onClick={() => act((x) => hang(x, b))}>{up ? t("ui.takeDown") : t("ui.hang")}</Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
