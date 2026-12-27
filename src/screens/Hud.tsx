import { useState } from "react";
import { play } from "../audio/audio";
import { BOSSES, LONG_NIGHT } from "../content/world";
import { kindle, set, sleep, useStore, type Panel as PanelId } from "../game/store";
import { amid, low, t } from "../locale";
import { cold } from "../rules/drawn";
import { canEndDay, payroll, TITHE_EVERY, UNPAID_LIMIT } from "../rules/days";
import { emberMax, guildLevel, REP_LEVELS, rosterCap } from "../rules/guild";
import { dayOfMonth, monthOf, POTION } from "../content/guild";
import { safe } from "../rules/save";
import { hillsCall, treePoints } from "../rules/lodge";
import { rankOf } from "../rules/company";
import { PROMISES } from "../content/promises";
import { canSit, others } from "../rules/keeper";
import { progress } from "../rules/promises";
import { undecided } from "../rules/kit";
import { levelOf, maxHp, wageOf } from "../rules/people";
import { hasClue, isOpen } from "../rules/story";
import type { Game } from "../rules/types";
import { ledText } from "./Moments";
import { murmur } from "./Night";
import { questName } from "./Board";
import { Button, face, first, Icon, ItemIcon, Portrait, Tip, useKeys } from "./ui";

/** The next step, and why. There is always one. */
export function goalText(g: Game): string {
  const say = (k: string) => t(`story.goal.${k}`);
  if (!g.flags.lit) return say("light");
  if (!isOpen(g, "board")) return say("hire");
  if (g.day === 1) return say(g.active.length ? "end" : "send");
  if (g.day >= LONG_NIGHT - 2) return say("last");
  const boss = g.board.find((q) => q.kind === "boss")?.boss;
  if (boss) return say(`boss.${boss}`);
  const next = Object.entries(BOSSES).find(([, b]) => b.day > g.day && b.day - g.day <= 3);
  if (next) return t(`story.goal.coming.${next[0]}`, { n: next[1].day - g.day });
  if (g.day < 8 && others(g).length < 3) return say("party");
  if (g.board.some((q) => q.kind === "hollow" && g.hollows.find((h) => h.id === q.hollowId)?.joined === 0)) return say("captain");
  if (hillsCall(g)) return say("beacons");
  return say(g.seen.includes("whatYouKilled") ? "main3" : g.seen.includes("theGrave") ? (hasClue(g, "fee") ? "paid" : "main2") : "main");
}
/** Hardly anybody can stand, there is a bed, and there is somebody at the bar who would take it. */
const shorthanded = (g: Game) => isOpen(g, "bar") && g.day > 1 && g.candidates.length > 0 && g.gold > 150 && others(g).length < rosterCap(g) && g.roster.filter((a) => !a.questId && a.wounds < maxHp(a) / 2).length < 3 && !g.active.length;
/** Something small that is worth doing now. */
function errand(g: Game): string | undefined {
  if (g.day === 1) return isOpen(g, "board") ? undefined : t("goal.walk");
  const home = g.roster.filter((a) => !a.questId);
  if (g.board.some((q) => q.kind === "tourney")) return t("ui.ringSoon");
  // The one thing that will not mend by waiting.
  if (shorthanded(g)) return t("goal.hands");
  const eager = home.find((a) => a.points > 0 || undecided(a));
  if (eager && isOpen(g, "book") && g.day <= 20) return t("goal.learn", { name: first(eager.name) });
  if (isOpen(g, "hall") && g.day <= 14 && Object.values(g.rooms).every((r) => !r) && g.gold > 200) return t("goal.build");
  if (home.length >= 3 && g.board.length > 1) return t("ui.idle", { n: home.length });
  // The evening goes by whether it is used or not.
  const low = home.filter((a) => a.loyalty < 58 && canSit(g, a)).sort((a, b) => a.loyalty - b.loyalty)[0];
  if (low && isOpen(g, "book")) return t("goal.evening", { name: first(low.name) });
  return undefined;
}

/** The year as a taper burning down. */
function Candle({ g }: { g: Game }) {
  const at = (day: number) => `${((day - 1) / (LONG_NIGHT - 1)) * 100}%`;
  return (
    <div className="candle" role="img" aria-label={t("ui.nights", { n: Math.max(0, LONG_NIGHT - g.day) })}>
      <div className="wax" style={{ left: at(g.day) }} />
      <div className="flame" style={{ left: at(g.day) }} />
      {Object.entries(BOSSES).map(([k, b]) => {
        const done = g.bosses.includes(k);
        const known = g.day >= b.day;
        return (
          <Tip key={k} className="notch" content={known ? `${t(`enemy.${k}`)}${done ? `, ${t("ui.beaten")}` : ""}` : t("ui.something", { day: b.day })}>
            <span className={done ? "done" : known ? "here" : ""} style={{ left: at(b.day) }}><Icon kind="skull" size={1.5} /></span>
          </Tip>
        );
      })}
      <Tip className="notch" content={t("ui.longNight", { day: LONG_NIGHT })}><span className="last" style={{ left: "100%" }}><Icon kind="moon" size={2.1} /></span></Tip>
    </div>
  );
}

export function Hud({ busy }: { busy: boolean }) {
  const { game, dawn, night, panel } = useStore();
  const g = game!;
  const [sure, setSure] = useState(false);
  const wages = payroll(g);
  const short = wages - g.gold;
  const siege = g.board.some((q) => q.kind === "siege");
  const level = guildLevel(g);
  const can = { board: isOpen(g, "board"), bar: isOpen(g, "bar"), book: isOpen(g, "book"), hall: isOpen(g, "hall"), world: isOpen(g, "world"), settings: true, talk: false };
  const open = (panel: PanelId) => {
    if (!can[panel]) return play("no"); play(panel === "book" ? "page" : "click");
    // The news has been read by whoever is already busy with something else.
    set({ panel, focus: undefined, dawn: undefined });
  };
  const end = () => {
    if (siege) return open("board");
    if (!canEndDay(g) || night) return play("no");
    if (short > 0 && !sure) { play("no"); return setSure(true); }
    setSure(false);
    sleep(g.day === 2 || Math.random() < 0.55 ? murmur(g) : undefined);
  };
  useKeys({ " ": end, q: () => open("board"), h: () => open("bar"), b: () => open("book"), r: () => open("hall"), g: () => open("world"), Escape: () => open("settings") }, !busy && !night, 900);
  const tip = errand(g);
  const news = g.roster.some((a) => a.points > 0 || undecided(a));
  const nextTithe = TITHE_EVERY - (g.day % TITHE_EVERY);
  if (!g.flags.lit) return <Dark busy={busy} />;
  return (
    <div className={`hud ${night || panel === "talk" ? "night" : ""}`} inert={busy || night}>
      <div className="top">
        <div className="day"><b>{t("ui.day", { day: g.day })}</b><span>{t("ui.month", { n: monthOf(g.day) })}, {g.day >= LONG_NIGHT ? t("ui.tonight") : t("ui.monthDay", { n: dayOfMonth(g.day) })}</span></div>
        <Candle g={g} />
        <div className="purse">
          <Tip content={<>{t("ui.wagesTip", { n: wages })}<br />{t("ui.tithe", { n: nextTithe })}</>}>
            <span className={`coin ${short > 0 ? "short" : ""}`} tabIndex={0}><Icon kind="gold" /><b key={g.gold}>{g.gold}</b><small>−{wages}</small></span>
          </Tip>
          <Tip content={t("ui.emberTip")}>
            <span className="embers" tabIndex={0} aria-label={`${t("ui.embers")}: ${g.embers} / ${emberMax(g)}`}>{Array.from({ length: emberMax(g) }, (_, i) => <Icon key={i} kind={i < g.embers ? "ember" : "emberOut"} size={1.35} />)}</span>
          </Tip>
          {!!g.potions && <Tip content={t("ui.potionTip", { n: Math.round(POTION.heals[rankOf(g, "braneth")] * 100) })}>
            <span className="coin" tabIndex={0}><Icon kind="bottle" /><b>{g.potions}</b></span>
          </Tip>}
          <Tip content={<>{t("ui.guildLevel", { n: level })}<br />{level < REP_LEVELS.length ? t("ui.nextLevel", { n: REP_LEVELS[level] - g.rep }) : t("ui.topLevel")}</>}>
            <span className="coin" tabIndex={0}><Icon kind="rep" /><b>{g.rep}</b></span>
          </Tip>
        </div>
      </div>

      <Word g={g} />
      {dawn && !busy && <Dawn />}
      {can.board && <button type="button" className={`spot spot-board ${dawn && !busy ? "hushed" : ""}`} onClick={() => open("board")}><span>{t("ui.board")}</span></button>}
      {can.bar && <button type="button" className="spot spot-bar" onClick={() => open("bar")}><span>{t("ui.bar")}</span></button>}
      {can.book && <button type="button" className="spot spot-book" onClick={() => open("book")}><span>{t("ui.book")}</span></button>}
      {can.hall && <button type="button" className="spot spot-fire" onClick={() => open("hall")}><span>{t("ui.hall")}</span></button>}

      <div className="bottom">
        <nav>
          {can.board && <Button onClick={() => open("board")} title="Q"><Icon kind="board" /><span>{t("ui.board")}</span>{g.board.length > 0 && <em>{g.board.length}</em>}</Button>}
          {can.bar && <Button onClick={() => open("bar")} title="H" className={can.board && !shorthanded(g) ? "" : "call"}><Icon kind="bar" /><span>{t("ui.bar")}</span>{g.candidates.length > 0 && others(g).length < rosterCap(g) && <em>{g.candidates.length}</em>}</Button>}
          {can.book && <Button sound="page" onClick={() => open("book")} title="B"><Icon kind="book" /><span>{t("ui.book")}</span>{news && <em className="hot">!</em>}</Button>}
          {can.hall && <Button onClick={() => open("hall")} title="R"><Icon kind="hall" /><span>{t("ui.hall")}</span>{isOpen(g, "tree") && treePoints(g) > 0 && <em className="hot">!</em>}</Button>}
          {can.world && <Button onClick={() => open("world")} title="G"><Icon kind="world" /><span>{t("ui.world")}</span></Button>}
          <Button onClick={() => open("settings")} title="Esc" className="cog" aria-label={t("ui.settings")}><span>{t("ui.settings")}</span></Button>
        </nav>
        <div className="note" aria-live="polite">
          {!safe ? <p className="warn">{t("ui.unsafe")}</p> : short > 0 && !siege ? <p className="warn">{t("ui.cantPay", { n: short, left: UNPAID_LIMIT - g.unpaid })}</p> : tip ? <p className="errand">{tip}</p> : null}
          <p className="goal" key={goalText(g)}>{goalText(g)}</p>
        </div>
        {can.board && <Button look="ember" className={`end ${g.day === 1 && g.active.length ? "call" : ""}`} sound={null} onClick={end}>{siege ? t("ui.choose") : sure && short > 0 ? t("ui.endAnyway") : t("ui.endDay")}</Button>}
      </div>
      <span className="sr" aria-live="polite">{t("ui.day", { day: g.day })}</span>
    </div>
  );
}

/** What you have promised, and what they are all talking about. */
function Word({ g }: { g: Game }) {
  const vows = g.day >= LONG_NIGHT ? [] : g.vows ?? [];
  if (!vows.length && !g.mood) return null;
  return (
    <ul className="word">
      {vows.map((v) => <li key={v.id}><Tip content={<><b>{t(`vow.${v.id}.0`)}</b><span className="line">{t(`vow.${v.id}.1`)}</span></>}><span tabIndex={0}><b>{t(`vow.${v.id}.0`)}</b><i>{progress(g, v)}/{PROMISES[v.id].goal}</i><small>{t("ui.daysLeft", { n: v.until - g.day })}</small></span></Tip></li>)}
      {g.mood && <li className={g.mood.id === "pride" ? "good" : "bad"}><Tip content={<><b>{t(`mood.${g.mood.id}.0`)}</b><span className="line">{t(`mood.${g.mood.id}.1`)}</span></>}><span tabIndex={0}><b>{t(`mood.${g.mood.id}.0`)}</b><small>{t("ui.daysLeft", { n: g.mood.until - g.day + 1 })}</small></span></Tip></li>}
    </ul>
  );
}

/** Before the fire there is one thing to do. */
function Dark({ busy }: { busy: boolean }) {
  useKeys({ " ": kindle, Enter: kindle, Escape: () => set({ panel: "settings" }) }, !busy);
  return (
    <div className="hud unlit" inert={busy}>
      <button type="button" className="spot spot-fire kindle" onClick={kindle}><span>{t("story.begin")}</span></button>
      <div className="bottom"><span /><div className="note"><p className="goal">{t("story.goal.light")}</p></div><span /></div>
    </div>
  );
}

function Dawn() {
  const { game, dawn } = useStore();
  const g = game!;
  const d = dawn!;
  return (
    <aside className={`dawn ${d.back ? "news" : ""}`} key={d.day} onAnimationEnd={(e) => e.animationName === "dawn-out" && set({ dawn: undefined })}>
      <b>{t("ui.day", { day: g.day })}</b>
      {/* The purse says what an ordinary night has cost, once you know to look at it. */}
      {(d.lent || d.unpaid || g.day <= 6) && <span className={d.unpaid ? "bad" : ""}>{d.lent ? t("ui.lent") : d.unpaid ? t("ui.unpaid", { left: UNPAID_LIMIT - g.unpaid }) : t("ui.paid", { n: d.wages })}</span>}
      {d.tithe > 0 && <span className="good">{t("ui.tithed", { n: d.tithe })}</span>}
      {d.prize && <span className="good">{t("ui.prize", d.prize)}</span>}
      {d.drawn?.map((x, i) => <span key={i} className="bad">{t(x.to ? "ui.joined" : "ui.waits", { foe: low(t(`enemy.${x.enemy}`)), boss: x.to ? amid(t(`enemy.${x.to}`)) : "" })}</span>)}
      {cold(g.day) > 0 && !cold(d.day) && <span className="bad">{t("ui.coldCame")}</span>}
      {d.spied && <span className={d.spied.event === "agentCaught" ? "bad" : "good"}>{t(`ui.${d.spied.event}`, { rival: t(`outside.rival.${d.spied.rival}.0`) })}</span>}
      {d.drilled?.map((x) => <span key={x.name} className="good">{t("ui.drilled", { who: first(x.name), stat: low(t(`stat.${x.stat}`)), n: x.n })}</span>)}
      {d.beside && <span className="good">{t("ui.beside", { a: first(d.beside[0]), b: first(d.beside[1]) })}</span>}
      {d.healed.length > 0 && <span className="good">{t("ui.healed", { names: d.healed.map(first).join(", ") })}</span>}
      {d.owed && <span className="bad">{t("ui.owed", { name: first(d.owed) })}</span>}
      {d.stained && <span className="bad">{t("ui.stained", { who: first(d.stained) })}</span>}
      {d.asks?.map((r) => <span key={r} className="bad">{t("ui.starGone", { region: t(`region.${r}`) })}</span>)}
      {d.lost.map((r) => <span key={r} className="bad">{t("news.lost", { region: t(`region.${r}`) })}</span>)}
      {d.back?.map((o) => (
        <div key={o.questId} className="back">
          <span className="who">{o.people.map((p) => { const a = g.roster.find((x) => x.id === p.id); return a && <Portrait key={p.id} a={face(a)} size={2.5} />; })}</span>
          <span><b>{questName(g, o)}</b>{o.kind === "hill" ? t(`hills.${o.region}.${o.title}.2`) : o.led ? ledText(o) : t(o.people.every((p) => p.wounds < 25) ? "ui.cameWell" : "ui.cameBack")}{o.mark && ` ${t("outcome.deed", { name: first(o.mark.who), trait: t(`trait.${o.mark.trait}`) })}`}{o.people.some((p) => p.wounds >= 60) && <><br />{t("ui.badlyHurt", { who: o.people.filter((p) => p.wounds >= 60).map((p) => first(p.name)).join(", ") })}</>}{o.people.some((p) => p.levels > 0) && <><br />{t("ui.grew", { who: o.people.flatMap((p) => { const a = p.levels > 0 && g.roster.find((x) => x.id === p.id); return a ? [`${first(a.name)} (${low(t("ui.lv", { n: levelOf(a) }))})`] : []; }).join(", ") })}</>}</span>
          <i>+{o.gold}<Icon kind="gold" size={1.1} />{o.item && <ItemIcon i={o.item} size={1.6} />}</i>
        </div>
      ))}
    </aside>
  );
}
export { wageOf };
