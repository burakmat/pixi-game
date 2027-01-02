import { useMemo, useState } from "react";
import { play } from "../audio/audio";
import { goalKey, goalOf } from "../content/goals";
import { BEACONS, monthOf } from "../content/guild";
import { ENEMIES, LONG_NIGHT, REGIONS, REGION_IDS } from "../content/world";
import { act, getState, set, useStore } from "../game/store";
import { amid, low, raw, t } from "../locale";
import { worldMap } from "../pixel/scenery";
import { odds, startBattle } from "../rules/battle";
import { mayGoThrough, mayOrder, mayTell, plain, send, threatPerDay } from "../rules/days";
import { checkBonus } from "../rules/events";
import { carrier, seenLead, wayOf } from "../rules/lantern";
import { believed, mayGo, others, roadTaken, walksBehind, WONT_GO, wontGo } from "../rules/keeper";
import { POWERS } from "../content/powers";
import { atFire, beacons, hillOf, hillsLit, seenTo } from "../rules/lodge";
import { isOpen } from "../rules/story";
import { HAND_OVER, handing, handOver, ringTeam, standsBy } from "../rules/outside";
import { chilled, DRAWN, freezes, nextDrawn, tended, wouldGo } from "../rules/drawn";
import { bondOf, BOND_FRIEND, levelOf, maxHp, paired } from "../rules/people";
import { heardOf } from "../rules/heard";
import { grown, withThem } from "../rules/passed";
import { cameBack } from "../rules/pleas";
import { pairsOf } from "../rules/pairs";
import { suits } from "../rules/suits";
import { waysIn } from "../rules/entry";
import { ENTRY, ENTRY_KINDS } from "../content/entries";
import { canSend, dimmed, leadOf, lostRegions, paidKey, partyLimit, setupFor, shutFor, tolls, without } from "../rules/quests";
import { STATS, type Adventurer, type Debt, type Game, type Order, type Quest, type RegionId } from "../rules/types";
import { Bar, Button, face, first, Foe, hpLeft, Icon, ItemIcon, itemName, Lines, Panel, Pix, Portrait, Tip, useKeys, what } from "./ui";

export const questName = (g: Game, q: Quest | { kind: Quest["kind"]; region: RegionId; title: number; boss?: string; hollowId?: string; tale?: string; owed?: Debt }): string => {
  if (q.kind === "boss") return t(`quest.boss.${q.boss}`);
  if (q.kind === "hollow") return t("quest.hollow", { name: [...g.hollows, ...g.fallen.map((f) => f.who)].find((h) => h.id === q.hollowId)?.name ?? "" });
  if (q.owed) return t("quest.owed", { name: first(q.owed.name) });
  if (q.kind === "reclaim") return t("quest.reclaim", { region: t(`region.${q.region}`) });
  if (q.kind === "hill") return t(`hills.${q.region}.${q.title}.0`);
  if (q.kind === "siege") return t(`quest.${q.kind}`);
  if (q.kind === "tourney") return t(`ring.quest.${q.title}`);
  if (q.kind === "raid") return t(q.region === "deep" ? "quest.house" : "quest.raid");
  if (q.kind === "tale") return t(`cast.${q.tale}.quest`);
  return (raw(`quest.${q.kind === "delve" ? "delve" : q.region}`) as string[])[q.title];
};
/** Whoever over there has heard of somebody, by name. */
export const heardFrom = (g: Game, q: Quest) => (q.hollowId ? first(g.hollows.find((h) => h.id === q.hollowId)?.name ?? "") : q.kind === "tourney" ? first(ringTeam(g, q)[0].name) : t(`enemy.${q.boss}`));
const pinIcon = (q: Quest) => ({ hunt: "hunt", delve: "delve", boss: "skull", hollow: "lost", reclaim: "tower", siege: "moon", raid: "skull", tale: "book", tourney: "rope", owed: "sword", hill: "pyre" })[q.kind];
/** What the year comes to, on the last night. Only what is so. */
function muster(g: Game): string[] {
  const [hills, dark, faces] = [beacons(g), lostRegions(g).length, Math.min(3, g.hollows.length)];
  const sat = g.roster.filter(atFire);
  return [
    hills && `${t("ui.muster.hills", { n: hills })} ${t("beacons.worth", { n: Math.round(dimmed(g)) })}`, sat.length && t("ui.muster.sat", { names: sat.map((a) => first(a.name)).join(", ") }), standsBy(g, "crown") && t("ui.muster.crown"), standsBy(g, "temple") && t("ui.muster.temple"), standsBy(g, "college") && t("ui.muster.college"),
    g.flags.wolfsWord && t("ui.muster.wolf"), g.flags.answered && t("ui.muster.word"), g.flags.wall && t("ui.muster.wall"), dark && t("ui.muster.dark", { n: dark }), faces && t("ui.muster.faces", { n: faces }),
    ...cameBack(g).map((a) => t("plea.mark.home.0", { name: first(a.name) })),
  ].filter((x): x is string => !!x);
}
/** Who is up there, by a fire, for as long as it burns. */
const sitters = (g: Game, r: RegionId) => g.roster.filter((a) => atFire(a) && hillOf(a).region === r).map((a) => first(a.name)).join(", ");
/** When they get there, how far it is, and how long it stays up. None of it in noughts. */
const eta = (g: Game, x: Quest) => (x.arrives! > g.day ? t("ui.arrives", { n: x.arrives! - g.day }) : t("ui.arrivesNow"));
const far = (x: Quest) => t(x.days > 0 ? "ui.questLine" : "ui.questNear", { level: x.level, days: x.days });
/** Where you are while they are out. You are never with them. */
const whereAt = (g: Game, q: Quest) => (q.kind === "siege" ? "siege" : roadTaken(g, q) ? "taken" : walksBehind(q) ? "behind" : "home");
const hurt = (a: Adventurer) => hpLeft(a) < maxHp(a) / 2;
const WAY_ICON = { home: "recall", on: "sword", alone: "eye" } as const;
const HEARTH = { x: 0.5, y: 0.52 };
/** Once the stars have started to go, the map is as dark as the country is, and you can see how far your fires reach. */
const nightfall = (g: Game) =>
  [...REGION_IDS.map((r) => ({ ...REGIONS[r], n: hillsLit(g, r) })), { ...HEARTH, n: 1 }]
    .filter((x) => x.n)
    .map((x) => `radial-gradient(ellipse ${x.n * 8 + 4}rem ${x.n * 6 + 3}rem at ${x.x * 100}% ${x.y * 100}%, #fff0d0, #ffc87ccc 35%, #ffc87c00)`)
    .concat("linear-gradient(#50508a, #50508a)")
    .join(", ");

export function Board() {
  const g = useStore().game!;
  const [pickedId, pick] = useState<string | undefined>(() => (g.day === 1 ? g.board[0] : g.board.find((q) => q.kind === "siege"))?.id);
  // The first time there is one thing to do, and everybody does it.
  const [party, setParty] = useState<string[]>(() => (g.day === 1 && g.board[0] ? others(g).filter((a) => mayGo(a, g.board[0])).slice(0, partyLimit(g, g.board[0])).map((a) => a.id) : []));
  /** You want to see to it yourself, sure thing or not. */
  const [own, setOwn] = useState(false);
  /** Who goes in front. */
  const [lead, setLead] = useState<string>();
  /** What you say to them at the gate, and whether you sit over it with them tonight. */
  const [word, setWord] = useState<Order>();
  const [over, setOver] = useState(false);
  const q = g.board.find((x) => x.id === pickedId);
  const close = () => set({ panel: undefined });
  const home = others(g).filter((a) => (q ? mayGo(a, q) : !a.questId));
  /** A tale is somebody's own business: they come, whoever else does. */
  const choose = (x: Quest) => {
    play("click");
    pick(x.id);
    setOwn(false);
    setWord(undefined);
    setOver(false);
    setParty(x.hero && g.roster.some((a) => a.id === x.hero && mayGo(a, x)) ? [x.hero] : []);
  };
  const back = () => { play("click"); pick(undefined); setParty([]); };
  useKeys({ Escape: () => (q && q.kind !== "siege" ? back() : close()) });
  const limit = q ? partyLimit(g, q) : 0;
  const toggle = (id: string) => {
    if (!q) return;
    if (id === q.hero) return play("no");
    if (party.includes(id)) { play("click"); setParty(party.filter((x) => x !== id)); }
    else if (party.length < limit) { play("equip"); setParty([...party, id]); }
    else play("no");
  };
  const best = () => {
    play("equip");
    const worth = (id: string) => { const a = home.find((x) => x.id === id)!; return levelOf(a) * (hpLeft(a) / maxHp(a)) * 10 - (hurt(a) ? 1000 : 0); };
    const ids = home.map((a) => a.id).sort((a, b) => worth(b) - worth(a));
    // One of each trade first, then whoever is strongest.
    const chosen: string[] = q!.hero && home.some((a) => a.id === q!.hero) ? [q!.hero] : [];
    const fit = ids.filter((id) => worth(id) > 0);
    for (const id of fit) if (chosen.length < limit && !chosen.includes(id) && !chosen.some((c) => home.find((a) => a.id === c)!.cls === home.find((a) => a.id === id)!.cls)) chosen.push(id);
    for (const id of fit) if (chosen.length < limit && !chosen.includes(id)) chosen.push(id);
    // Nobody is sent out half dead, unless there is nobody else.
    if (!chosen.length) chosen.push(...ids.slice(0, limit));
    setParty(chosen);
  };
  const go = () => {
    if (!q || !act((x) => send(x, q.id, party, own, lead, { order, through }))) return;
    play("send");
    const now = getState().game!;
    if (q.kind === "siege" || !now.board.length || others(now).every((a) => a.questId)) return close();
    pick(undefined);
    setParty([]);
    setWord(undefined);
    setOver(false);
  };
  const going = party.map((id) => g.roster.find((a) => a.id === id)!).filter(Boolean);
  // What can no longer be said to whoever is going now is not said.
  const sure = useMemo(() => q && plain(g, q, going), [g, q, party.join()]);
  const told = useMemo(() => !!q && mayOrder(g, q, going), [g, q, party.join()]);
  const order = q && word && mayTell(g, q, going, word, told) ? word : undefined;
  const sits = !!q && mayGoThrough(g, q, going, own, sure ?? false);
  const through = over && sits;
  // What some of them begin and others end, and who has stood beside whom.
  const together = q && q.kind !== "delve" ? pairsOf(going).map(({ k, a, b }) => t(`ends.${k}.who`, { a: first(a.name), b: first(b.name) })) : [];
  const beside = going.flatMap((a) => going.filter((b) => a.id < b.id && paired(a, b)).map((b) => t("ui.pairOf", { a: first(a.name), b: first(b.name) })));
  const pinned = (r: RegionId) => g.board.filter((x) => x.region === r && x.kind !== "siege");
  return (
    <Panel title={t("ui.boardTitle")} onClose={close} className="wood board" side={q && q.kind !== "siege" && <button type="button" className="link back-to" onClick={back}>{t("ui.allQuests")}</button>}>
      <div className="map">
        <Pix k="map" make={worldMap} className="map-art" />
        {!!g.flags.beacons && <div className="nightfall" style={{ background: nightfall(g) }} />}
        {REGION_IDS.map((r) => {
          const def = REGIONS[r];
          const known = g.day >= def.from;
          const reg = g.regions[r];
          return (
            <div key={r} className={`region ${reg.lost ? "lost" : ""} ${known || r === "deep" ? "" : "unknown"}`} style={{ left: `${def.x * 100}%`, top: `${def.y * 100}%` }}>
              <div className="pins">
                {pinned(r).map((x) => (
                  <button key={x.id} type="button" className={`pin k-${x.kind} ${x.id === pickedId ? "on" : ""}`} aria-label={questName(g, x)} title={questName(g, x)} onClick={() => choose(x)}>
                    <Icon kind={pinIcon(x)} size={1.7} /><b>{x.level}</b>{x.sponsor && <i className="seal"><Icon kind={POWERS[x.sponsor].icon} size={1.05} /></i>}
                  </button>
                ))}
              </div>
              {known && (
                <Tip content={<><b>{t(`region.${r}`)}</b><br />{t(`regionText.${r}`)}<br />{reg.lost ? t("ui.lostText") : r === "deep" ? t("ui.deepText") : t("ui.threatText", { n: Math.round(reg.threat), d: threatPerDay(g, r).toFixed(1).replace(".", t("ui.point")), gold: def.tithe })}{seenTo(g, r) && <><br />{t("beacons.sits", { names: sitters(g, r) })}<br />{t("beacons.road")}</>}</>}>
                  <span className="region-name" tabIndex={0}>{t(`region.${r}`)}{!!g.flags.beacons && <span className="fires">{Array.from({ length: BEACONS.each }, (_, i) => <Icon key={i} kind="pyre" size={1.3} className={i < hillsLit(g, r) ? "on" : ""} />)}</span>}{r !== "deep" && <Bar kind="threat" n={reg.threat} label={t("ui.threatLabel", { n: Math.round(reg.threat) })} />}</span>
                </Tip>
              )}
            </div>
          );
        })}
        {g.active.map((x) => {
          const def = REGIONS[x.region];
          // Never all the way: what is pinned over there is still to be read.
          const p = Math.min(0.72, Math.max(0.12, (g.day - x.started!) / Math.max(1, x.arrives! - x.started!)));
          return (
            <Tip key={x.id} className="marcher" content={<><b>{questName(g, x)}</b><br />{eta(g, x)}<br />{x.party.map((id) => first(g.roster.find((a) => a.id === id)?.name ?? "")).join(", ")}</>}>
              <span tabIndex={0} style={{ left: `${(HEARTH.x + (def.x - HEARTH.x) * p) * 100}%`, top: `${(HEARTH.y + (def.y - HEARTH.y) * p) * 100}%` }}><Icon kind="point" size={1.6} /><b>{x.arrives! > g.day ? t("ui.daysLeft", { n: x.arrives! - g.day }) : t("ui.tonightTag")}</b></span>
            </Tip>
          );
        })}
        {beside.length + together.length > 0 && <div className="kin">
          {beside.length > 0 && <Tip content={t("ui.swornTip")}><span tabIndex={0}>{t("ui.sideAll", { pairs: beside.join("; ") })}</span></Tip>}
          {together.length > 0 && <Tip content={<Lines of={together} />}><span tabIndex={0}><Icon kind="m:again" size={1.1} />{" "}{t("ends.board")} {together[0]}.{together.length > 1 && <b> +{together.length - 1}</b>}</span></Tip>}
        </div>}
      </div>

      <div className={`roster-row ${others(g).length > 10 ? "many" : ""}`} aria-label={t("ui.partyLabel")}>
        {others(g).map((a) => {
          const n = party.indexOf(a.id);
          const along = party.filter((p) => p !== a.id);
          const stays = !!q && !a.questId && !mayGo(a, q);
          const fit = q && !a.questId ? suits(g, q, a) : [];
          return (
            <Tip key={a.id} content={<><b>{a.name}</b><br />{what(a)}<br />{t("ui.hpLine", { n: Math.round(hpLeft(a)), of: maxHp(a) })}{!!a.idle && a.idle > 3 && <><br />{t("ui.restless", { n: a.idle })}</>}{stays && wontGo(a, q) && <><br />{t("ui.wontGo", { n: WONT_GO })}</>}{a.corruption >= 40 && <><br />{t("ui.taintLine", { n: Math.round(a.corruption) })}</>}{fit.map((x) => <span key={x.k}><br />{t(`ui.suits.${x.k}`, { n: Math.round(x.n ?? 0) })}</span>)}{along.filter((o) => bondOf(g, a.id, o) >= BOND_FRIEND).map((o) => <span key={o}><br />{paired(a, g.roster.find((x) => x.id === o)!) ? t("ui.sideBySide", { a: first(a.name), b: first(g.roster.find((x) => x.id === o)!.name) }) : t("ui.friendsWith", { name: first(g.roster.find((x) => x.id === o)!.name) })}</span>)}</>}>
              <button type="button" className={`mini ${n >= 0 ? "on" : ""} ${a.questId || stays ? "gone" : ""}`} disabled={!!a.questId || !q || stays} aria-pressed={n >= 0} onClick={() => toggle(a.id)}>
                <Portrait a={face(a)} size={4} />
                <span>{first(a.name)}</span>
                <Bar kind="hp" n={hpLeft(a)} of={maxHp(a)} />
                {a.questId ? <i>{t(atFire(a) ? "ui.fireTag" : "ui.awayTag")}</i> : (a.idle ?? 0) > 3 && <em className="idle"><Icon kind="moon" size={1} />{a.idle}</em>}
                <b className="lv">{levelOf(a)}</b>
                {fit.length > 0 && <em className="fit"><Icon kind="sword" size={1} /></em>}
              </button>
            </Tip>
          );
        })}
      </div>

      <div className="side vellum">
        {q ? <Detail g={g} q={q} party={party} own={own} setOwn={setOwn} lead={lead} setLead={setLead} sure={sure} told={told} order={order} setOrder={setWord} sits={sits} through={through} setThrough={setOver} onBack={q.kind === "siege" ? undefined : back} onBest={best} onGo={go} /> : (
          <>
            <h3>{t("ui.posted")}</h3>
            {g.day > 4 && <p className="hint">{t(`ui.asking.${monthOf(g.day) - 1}`)}</p>}
            {!g.board.length && <p>{t("ui.boardEmpty")}</p>}
            <ul className="quest-list">
              {g.board.map((x) => (
                <li key={x.id}><button type="button" onClick={() => choose(x)}>
                  <Icon kind={pinIcon(x)} size={2} />
                  <span><b>{questName(g, x)}</b><small>{t(`region.${x.region}`)}, {low(far(x))}{shutFor(g, x) > 0 ? <>, <span className="warn">{t("ui.gate.shutTag", { n: shutFor(g, x) })}</span></> : x.expires <= g.day && <>, <span className="warn">{t("ui.expiresNow")}</span></>}</small>{x.sponsor && <small className="sealed"><Icon kind={POWERS[x.sponsor].icon} size={1.1} />{t(`outside.power.${x.sponsor}.0`)}</small>}</span>
                  {x.gold > 0 ? <i>{x.gold}<Icon kind="gold" size={1.1} /></i> : x.kind === "delve" ? <i>?<Icon kind="gold" size={1.1} /></i> : null}
                </button></li>
              ))}
            </ul>
            {g.day <= 4 && <p className="hint">{t("ui.threatHint")}</p>}
            {g.active.length > 0 && <><h3>{t("ui.onRoad")}</h3><ul className="quest-list out">{g.active.map((x) => <li key={x.id}><span><b>{questName(g, x)}</b><small>{eta(g, x)}: {x.party.map((id) => first(g.roster.find((a) => a.id === id)?.name ?? "")).join(", ")}</small></span></li>)}</ul></>}
          </>
        )}
      </div>
    </Panel>
  );
}

/** These are fought or won in their own way, and that is a rule and not a story. */
const RULED = ["delve", "tourney", "raid"];

function Detail({ g, q: job, party, own, setOwn, lead, setLead, sure, told, order, setOrder, sits, through, setThrough, onBack, onBest, onGo }: { g: Game; q: Quest; party: string[]; own: boolean; setOwn(v: boolean): void; lead?: string; setLead(id: string): void; sure?: "home" | "won"; told: boolean; order?: Order; setOrder(o?: Order): void; sits: boolean; through: boolean; setThrough(v: boolean): void; onBack?: () => void; onBest(): void; onGo(): void }) {
  const people = party.map((id) => g.roster.find((a) => a.id === id)!).filter(Boolean);
  // Everything on the sheet is so for the job as it would be sent.
  const q = useMemo<Quest>(() => ({ ...job, order, through: through || undefined }), [job, order, through]);
  const chance = useMemo(() => {
    if (!people.length || q.kind === "delve" || q.kind === "siege") return undefined;
    // The fight's own seed is never one of the samples, so this is an estimate and not a spoiler.
    return odds(setupFor(g, q, people), 24);
  }, [g, q, party.join()]);
  // Who could go in first, and how. It is only said once somebody here can.
  const ways = useMemo(() => {
    if (!people.length || !ENTRY_KINDS.includes(q.kind)) return [];
    return waysIn(startBattle(setupFor(g, q, people)), q, people).filter((w) => w.open);
  }, [g, q, party.join()]);
  // Nobody has met the great ones before. Only when it looks bad is there anything to say about it.
  const danger = q.kind === "siege" && people.length ? "unknown" : chance === undefined ? undefined : q.boss && chance >= 0.72 ? "unknown" : chance >= 0.93 ? "sure" : chance >= 0.72 ? "good" : chance >= 0.42 ? "even" : chance >= 0.15 ? "bad" : "doom";
  const shut = shutFor(g, q);
  const late = !canSend(g, q);
  const at = whereAt(g, q);
  /** On the last night the door is held, even if there is nobody left to hold it. */
  const alone = q.kind === "siege" && !others(g).some((a) => mayGo(a, q));
  // It is as cold as it will be when they get there.
  const chill = freezes(q) ? Math.round(chilled(g, g.day + q.days, q.region) * 100) : 0;
  const [goes, next, deal] = [wouldGo(g, q), nextDrawn(g, q), handing(g, q)];
  const front = carrier({ kind: q.kind, lead }, people);
  const hero = q.hero ? g.roster.find((a) => a.id === q.hero) : undefined;
  // They would win it every time, and this one is not news until you say so.
  const news = useMemo(() => (q.through ? undefined : q.order ? plain(g, q, people) : sure), [g, q, sure, party.join()]);
  // From the third month there is something to be said at the gate, if there is anything that saying it would change.
  const gate = people.length > 0 && isOpen(g, "gate") && tolls(g, q);
  const dark = useMemo(() => !!setupFor(g, q, people).dark, [g, q]);
  const team = useMemo(() => (q.kind === "tourney" ? ringTeam(g, q) : q.kind === "boss" && withThem(g, q) ? [grown(withThem(g, q)!, q.level, "sworn")] : []), [q]);
  const theirs = withThem(g, q);
  const heard = heardOf(g, q, people);
  const hollow = q.hollowId ? g.hollows.find((h) => h.id === q.hollowId) : undefined;
  const counts = Object.entries((q.kind === "boss" && withThem(g, q) ? without(q.enemies, "crossbow") : q.enemies).reduce<Record<string, number>>((m, e) => ({ ...m, [e]: (m[e] ?? 0) + 1 }), {}));
  return (
    <div className="detail">
      <div className="notice">
      <h3>{questName(g, q)}</h3>
      {q.kind !== "siege" && <p className="meta">{t(`region.${q.region}`)}, {low(far(q))}{q.expires < 900 && `, ${q.expires > g.day ? t("ui.expires", { n: q.expires - g.day }) : t("ui.expiresNow")}`}</p>}
      {q.kind !== "siege" && <div className="stakes">
        <div className="reward">
          {q.gold > 0 && <span><Icon kind="gold" size={1.3} />{q.gold}</span>}
          {q.kind === "delve" && <span><Icon kind="gold" size={1.3} />{t("ui.asDeep")}</span>}
          <span><Icon kind="rep" size={1.3} />{q.rep}</span>
          {chill > 0 && <Tip content={`${t("ui.drawn.cold", { n: chill })}${tended(g) < 1 ? ` ${t("ui.drawn.slow")}` : ""}`}><span className="chill" tabIndex={0}><Icon kind="snow" size={1.3} />−{t("ui.pct", { n: chill })}</span></Tip>}
          {q.owed?.item && <span className="keeps"><ItemIcon i={q.owed.item} size={1.7} />{itemName(q.owed.item)}</span>}
          {q.kind === "boss" && <span className="r-rare">{t("ui.oneOfThree")}</span>}
          {q.loot && q.kind !== "boss" && <span className={`r-${q.loot}`}>{t("ui.lootOf", { r: low(t(`rarity.${q.loot}`)) })}</span>}
        </div>
        {q.kind !== "delve" && <div className="foes">
          {hollow && <Tip content={hollow.name}><span className="face-foe"><Portrait a={hollow} turned size={3.6} /></span></Tip>}
          {team.map((a) => <Tip key={a.id} content={<><b>{a.name}</b><br />{what(a)}</>}><span className="face-foe" tabIndex={0}><Portrait a={a} size={3.4} /></span></Tip>)}
          {counts.map(([e, n]) => <Tip key={e} content={t(`enemy.${e}`)}><span className="foe" tabIndex={0}><Foe k={e} scale={0.056} />{n > 1 && <b>×{n}</b>}</span></Tip>)}
        </div>}
      </div>}
      {/* Where you are is the same for everybody who goes. If you sleep through it, the button says so. */}
      {(!news || own) && <p className={`meta where ${at === "taken" ? "warn" : ""}`}>{t(`ui.where.${at}`)}</p>}
      {!!q.drawn?.length && <p className="left">{t("ui.drawn.here", { foes: q.drawn.map((e) => low(t(`enemy.${e}`))).join(", ") })}</p>}
      {/* What is asked first, then what it costs to say no, then what is known, and only then the story of it. */}
      {RULED.includes(q.kind) && <p className="goal">{t(`questKindText.${q.kind}`)}</p>}
      {q.kind === "hill" && <p className="goal">{t("aim.hill.0")} {t("beacons.ask")}</p>}
      {goalOf(q) && q.kind !== "hill" && <p className="goal">{t(`aim.${goalKey(q)}.0`, { name: first(q.owed?.name ?? "") })}</p>}
      {leadOf(g, q) && <p className="goal">{t(`lead.${leadOf(g, q)}.0`)}</p>}
      {dark && <p className="goal unlit">{t(q.kind === "hill" ? "ui.noStarHill" : "ui.noStar")}</p>}
      {next && <p className="left">{t(`ui.drawn.${q.kind === "hill" ? "hill" : "next"}`, { n: next.nights, foe: low(t(`enemy.${next.enemy}`)) })}</p>}
      {goes && <p className="left">{!goes.room ? t("ui.drawn.full", { region: t(`region.${q.region}`), n: DRAWN.full }) : t(goes.to ? "ui.drawn.goes" : "ui.drawn.goesOn", { foe: low(t(`enemy.${goes.enemy}`)), boss: goes.to ? amid(t(`enemy.${goes.to}`)) : "" })}
        {deal && <>{" "}<Tip twice content={t("ui.drawn.handWhy", { rep: q.rep * HAND_OVER.rep })}><button type="button" className="hand" disabled={g.gold < deal.n} onClick={() => { if (!act((x) => handOver(x, q.id))) return play("no"); play("coin"); onBack?.(); }}>{t("ui.drawn.hand", { rival: t(`outside.rival.${deal.to}.0`), n: deal.n })}</button></Tip>{g.gold < deal.n && <small className="lack"> {t("ui.goldShort", { n: deal.n - g.gold })}</small>}</>}</p>}
      {q.guest && <p className="goal">{t("ui.withAeris")}</p>}
      {heard && <p className="goal">{t(`heard.board.${heard.line === "hollow" ? "hollow" : heard.how}`, { who: first(g.roster.find((a) => a.id === heard.who)!.name), foe: heardFrom(g, q) })}</p>}
      {theirs && <p className="goal">{t("passed.board", { who: first(theirs.name) })}</p>}
      {(q.kind === "hunt" || q.kind === "delve") && <p className="prose">{t(`jobs.${q.kind === "delve" ? "delve" : q.region}.${q.title}.0`)}</p>}
      {q.kind === "hill" && <p className="prose">{t(`hills.${q.region}.${q.title}.1`)}</p>}
      {(q.kind === "hunt" || q.kind === "delve") && !!g.flags[paidKey(q)] && <p className="prose">{t("ui.paidOnce")}</p>}
      {!RULED.includes(q.kind) && (raw("questKindText") as Record<string, string>)[q.kind] && <p className="prose">{t(`questKindText.${q.kind}${!q.owed ? "" : !q.owed.item ? "Bare" : ENEMIES[q.owed.enemy].faction === "beast" ? "Beast" : ""}`)}</p>}
      {q.kind === "siege" && <><p>{t("ui.siegeText")}</p><ul className="muster">{muster(g).map((x) => <li key={x}>{x}</li>)}</ul></>}
      {q.sponsor && <p className="hint sealed"><Icon kind={POWERS[q.sponsor].icon} size={1.3} />{t("outside.sponsor", { power: t(`outside.power.${q.sponsor}.0`) })}</p>}
      </div>
      <div className="terms">
      {front && g.totals.quests + g.totals.lost > 0 && <div className="lantern" role="radiogroup" aria-label={t("ui.lantern")}>
        <span>{t("ui.lantern")}</span>
        {people.map((a) => {
          const way = seenLead(g, a) ? wayOf(a) : undefined;
          return <Tip key={a.id} content={<><b>{a.name}</b><br />{way ? `${t(`way.${way}.0`)}. ${t(`way.${way}.1`)}` : t("way.unknown", { name: first(a.name) })}</>}><button type="button" role="radio" aria-checked={a === front} className={a === front ? "on" : ""} onClick={() => { play("ember"); setLead(a.id); }}><Portrait a={face(a)} size={2.5} />{way ? <Icon kind={WAY_ICON[way]} size={1.2} /> : <b>?</b>}</button></Tip>;
        })}
        <small>{seenLead(g, front) ? t(`way.${wayOf(front)}.1`) : t("way.unknown", { name: first(front.name) })}</small>
      </div>}
      {people.length > 0 && isOpen(g, "through") && (!sure || own) && !["siege", "raid", "delve"].includes(q.kind) && <button type="button" className={`evening ${through ? "on" : ""}`} aria-pressed={through} disabled={!sits} onClick={() => { play("page"); setThrough(!through); }}><i aria-hidden="true" /><span><b>{t("ui.through.0")}</b><small>{t(sits ? "ui.through.1" : g.flags.abed === g.day ? "ui.hand.abed" : "ui.through.2")}</small></span></button>}
      {gate && (told || !sure || own) && <Gate g={g} people={people} front={front} told={told} order={order} setOrder={setOrder} />}
      {people.some(hurt) && <p className="warn">{t("ui.spent", { name: people.filter(hurt).map((a) => first(a.name)).join(", ") })}</p>}
      {ways.map((w) => <p key={w.k} className="hint"><Icon kind={ENTRY[w.k].icon} size={1.2} />{" "}{t("ui.suits.way", { way: t(`entry.${w.k}.0`, { hero: first(w.who.name), foe: "" }) })}</p>)}
      {q.kind === "delve" && people.length > 0 && <p className="hint">{t("ui.delveBest")} {STATS.map((s) => [s, Math.max(...people.map((a) => checkBonus(a, s)))] as const).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([s, n]) => `${t(`stat.${s}`)} +${n}`).join(", ")}</p>}
      </div>
      {/* How it looks, why it cannot be done yet, and the button, one over the other and never out of sight. */}
      <div className="send">
      {!people.length && !alone && <p className="hint">{t("ui.pickParty", { n: partyLimit(g, q) })} <button type="button" className="link" onClick={onBest}>{t("ui.pickForMe")}</button></p>}
      {hero && <p className={party.includes(hero.id) ? "hint" : "warn"}>{t(party.includes(hero.id) ? "ui.taleTheirs" : "ui.taleNeeds", { name: first(hero.name) })}{people.length === 1 && party.includes(hero.id) && <> <button type="button" className="link" onClick={onBest}>{t("ui.pickForMe")}</button></>}</p>}
      {late && <p className="warn">{shut ? t("ui.gate.shut", { n: shut }) : t("ui.tooLate", { day: LONG_NIGHT })}</p>}
      {danger && !news && <p className={`danger d-${danger}`}><b>{t(`danger.${danger}`)}</b></p>}
      {news && <button type="button" className={`danger own ${own ? "on" : ""} ${news === "won" ? "d-even" : ""}`} aria-pressed={own} onClick={() => { play("click"); setOwn(!own); }}><b>{t(own ? "ui.own.1" : "ui.own.0")}</b><span>{t(own ? "ui.owned.1" : news === "won" ? "ui.risky" : "ui.owned.0")}</span></button>}
      <Button look="ember" sound={null} disabled={(!people.length && !alone) || late || at === "taken" || (!!hero && !party.includes(hero.id))} onClick={onGo}>{q.kind === "siege" ? t("ui.stand") : <>{t(danger === "doom" && !news ? "ui.sendAnyway" : "ui.sendThem")}{people.length > 0 && <small>{people.length}/{partyLimit(g, q)}</small>}</>}</Button>
      </div>
    </div>
  );
}

/** What is said to them as they go out. Once said it holds for all of them, and it is said before anybody knows. */
function Gate({ g, people, front, told, order, setOrder }: { g: Game; people: Adventurer[]; front?: Adventurer; told: boolean; order?: Order; setOrder(o?: Order): void }) {
  const wont = people.filter((a) => a.refuses);
  const how = believed(g);
  // Somebody who brings people home cannot, where it has been said that it has to be done.
  const bringer = order === "done" && front && seenLead(g, front) && wayOf(front) === "home" ? front : undefined;
  return (
    <div className="gate" role="radiogroup" aria-label={t("ui.gate.title")}>
      <span>{t("ui.gate.title")}</span>
      {!told ? <small>{t("ui.gate.sure")}</small> : <>
        <div>
          {([undefined, "home", "done"] as const).map((k) => {
            const no = k === "done" && wont.length > 0;
            return <Tip key={k ?? "none"} content={no ? t("ui.gate.refuses", { name: wont.map((a) => first(a.name)).join(", ") }) : t(`ui.gate.${k ?? "none"}.2`)}><button type="button" role="radio" aria-checked={order === k} className={order === k ? "on" : ""} disabled={no} onClick={() => { play(k ? "horn" : "click"); setOrder(k); }}>{t(`ui.gate.${k ?? "none"}.0`)}</button></Tip>;
          })}
        </div>
        <small>{order === "done" && <>{t("ui.gate.firedUp", { n: how + 1 })} </>}{t(`ui.gate.${order ?? "none"}.1`)}</small>
        {order && <small className="taken">{t(`ui.gate.how.${how}`)}</small>}
        {bringer && <small className="warn">{t("ui.gate.noHome", { name: first(bringer.name) })}</small>}
        {wont.length > 0 && <small className="warn">{t("ui.gate.refuses", { name: wont.map((a) => first(a.name)).join(", ") })}</small>}
      </>}
    </div>
  );
}
