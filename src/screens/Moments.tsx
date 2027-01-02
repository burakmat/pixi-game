import { useEffect, useRef, useState } from "react";
import { play } from "../audio/audio";
import { EVENTS } from "../content/events";
import { TROPHY } from "../content/guild";
import { TRAITS } from "../content/people";
import { LAST } from "../content/world";
import { FAVOR, POWERS, type RivalId } from "../content/powers";
import { act, set, useStore } from "../game/store";
import { amid, fill, low, raw, t } from "../locale";
import { keeperOf, others } from "../rules/keeper";
import { delveDeeper, delveLeave } from "../rules/days";
import { cold, freezes } from "../rules/drawn";
import { takeSpoil, TURN_LEVEL } from "../rules/guild";
import { atFire, beacons, seenTo, stayBy } from "../rules/lodge";
import { undecided } from "../rules/kit";
import { levelOf } from "../rules/people";
import { dimmed } from "../rules/quests";
import { isOpen } from "../rules/story";
import { ASKED } from "../rules/work";
import { askCost, asks, bonusFor, checkDc, checker, checkOdds, choiceOpen, opener, resolveEvent, type Change, type EventResult } from "../rules/events";
import type { Adventurer, Game, Item, Outcome as OutcomeOf, Pending } from "../rules/types";
import { COMPANY, type CompanyId } from "../content/company";
import { pronouns } from "../pixel/doll";
import { calm } from "../scenes/stage";
import { questName } from "./Board";
import { BannerCloth, Bar, Button, face, first, Foe, Icon, ItemDoes, ItemIcon, itemName, ItemText, Portrait, Tip, useKeys } from "./ui";
import { PLEAS, pleaOf, type PleaId } from "../content/pleas";
import { becameOf, echoes, ledText, modLines, moveName } from "./say";
import { KITS, moreOf } from "../content/moves";

/** Whoever is always in the story, whatever it is about. The hand is held out by the one who would hold it out first. */
export const told = (g: Game) => ({ you: first(keeperOf(g).name), first: first(others(g)[0]?.name ?? ""), second: first(others(g)[1]?.name ?? ""), hand: first([...others(g)].sort((a, b) => b.loyalty - a.loyalty)[0]?.name ?? ""), guild: g.legacy?.guild ?? "", before: g.legacy?.who.name ?? "" });
type EventP = Extract<Pending, { t: "event" }>;
type DelveP = Extract<Pending, { t: "delve" }>;
export interface Words { title: string; text: string; c: [string, string, string?][] }
export const Prose = ({ text }: { text: string }) => <>{text.split("\n\n").map((x, i) => <p key={i} className={`prose ${x.includes("\n") ? "verse" : ""}`}>{x}</p>)}</>;

const lookup = (g: Game, id?: string): Adventurer | undefined => g.roster.find((a) => a.id === id) ?? g.hollows.find((a) => a.id === id) ?? g.fallen.findLast((f) => f.who.id === id)?.who;

/** Whatever has to be dealt with before the day can go on. One thing at a time. */
export function Moment() {
  const { game, result } = useStore();
  const g = game!;
  const p = g.pending[0];
  if (result) return <Story g={g} r={result} />;
  if (!p) return null;
  if (p.t === "event") return <Story key={`${p.event}${g.pending.length}${g.day}`} g={g} p={p} />;
  if (p.t === "delve") return p.event ? <Story key={`d${p.depth}`} g={g} p={p} /> : <Landing g={g} p={p} />;
  if (p.t === "omen") return <Omen boss={p.boss} />;
  if (p.t === "outcome") return <Outcome g={g} />;
  if (p.t === "fire") return <Stay key={`${p.region}${p.hill}`} g={g} p={p} />;
  return null;
}

function Story({ g, p, r }: { g: Game; p?: EventP | DelveP; r?: EventResult }) {
  const id = r?.event ?? p!.event;
  const words = raw(`events.${id}`) as Words;
  // The cast can die or leave through their own event, so names are kept from the first sight of it.
  const cast = useRef<{ hero?: Adventurer; other?: Adventurer; rival?: RivalId }>({});
  const hero = lookup(g, r?.hero ?? p?.hero) ?? cast.current.hero;
  const other = lookup(g, r?.other ?? (p?.t === "event" ? p.other : undefined)) ?? cast.current.other;
  const rival = (p?.t === "event" ? p.rival : undefined) ?? cast.current.rival;
  cast.current = { hero, other, rival };
  const names = { hero: first(hero?.name ?? ""), other: first(other?.name ?? "") };
  const who = pronouns(hero);
  // A scene that never names them is not about them, so it does not show their face. Their own stories say the name outright.
  const named = id === "emptyPlace" || ASKED.includes(id) || /(Confide|Ask|End)$/.test(id) || /\{hero['}]/.test(JSON.stringify(words)) || !!r?.roll || (!!r && asks(EVENTS[id].choices[r.choice]));
  const say = (text: string) => fill(text, { ...told(g), ...names, who: names.hero, their: who.their, them: who.them, rival: rival ? t(`outside.rival.${rival}.0`) : "" });
  const [rolled, setRolled] = useState(!r?.roll);
  const delve = p?.t === "delve" ? p : g.pending[0]?.t === "delve" ? (g.pending[0] as DelveP) : undefined;
  const defs = EVENTS[id].choices;
  const plea = pleaOf(id);
  // What you have not earned is not shown to you, not even greyed out.
  const shown = defs.map((_, i) => i).filter((i) => !p || !(defs[i].needs || defs[i].unless || asks(defs[i])) || choiceOpen(g, p, defs[i]));
  const choose = (i: number) => {
    if (!p || !choiceOpen(g, p, defs[i])) return play("no");
    play("click");
    let out: EventResult | undefined;
    act((x) => (out = resolveEvent(x, i)));
    if (out) set({ result: out });
  };
  const next = () => {
    if (!rolled) return;
    play(r?.changes.some((c) => c.k === "open") ? "unlock" : "click");
    set({ result: undefined });
  };
  // What to do next is asked where they are standing, and not on a page of its own.
  const onward = r && rolled && delve && !delve.event ? delve : undefined;
  useKeys(onward ? {} : r ? { " ": next, Enter: next, Escape: next } : Object.fromEntries(shown.map((i, n) => [String(n + 1), () => choose(i)])));
  const ref = useRef<HTMLElement>(null);
  const speaker = EVENTS[id].speaker;
  // One of the old party, or somebody from outside, by name. Those who arrive in a scene are in it too.
  const faces = [...new Set([...(speaker && speaker in COMPANY ? [speaker as CompanyId] : []), ...(EVENTS[id].brings ?? [])])];
  useEffect(() => { ref.current?.focus(); if (!r) play(id.startsWith("wish") ? "whisper" : "page"); }, [!!r]);
  // The last evening remembers more than one thing.
  const body = r ? "" : [
    id === "emptyPlace" ? t(`cast.${hero?.cast}.lost`) : say(words.text),
    // Whoever has a morning of their own to come is told then.
    (id === "emptyPlace" || (id === "firstGrave" && !hero?.cast)) && hero && becameOf(g, hero, false),
    id === "emptyPlace" && other && say(words.text),
    // The question is theirs, if they have one of their own.
    ASKED.includes(id) && say((hero?.cast && (raw(`cast.${hero.cast}.knew`) as string)) || (raw("story.knew") as string)),
    id === "lastEvening" && g.flags.knewHer && t(`story.two.evening.${g.flags.knewHer > 0 ? "knew" : "wrong"}`),
    id === "lastEvening" && (g.flags.ate || g.flags.leftIt) && t(`story.supper.${g.flags.ate ? "ate" : "leftIt"}`),
    // The longer the scene, the fewer: the last answer has to stay on the page.
    ...echoes(g, id).slice(0, words.text.length > 1000 ? 2 : 3),
  ].filter(Boolean).join("\n\n");
  return (
    <div className={`veil story ${id.startsWith("wish") ? "wish" : ""}`}>
      {delve && <Stairs p={delve} />}
      <section className={`letter ${body.length + words.c.length * 70 + body.split("\n\n").length * 40 > 900 ? "long" : ""} ${body.length > 1050 ? "full" : ""}`} role="dialog" aria-modal="true" aria-label={words.title} ref={ref} tabIndex={-1}>
        <div className="cast">
          {faces.map((k) => <figure key={k}><Portrait a={COMPANY[k]} size={faces.length > 1 ? 6 : 8} /><figcaption>{COMPANY[k].name}</figcaption></figure>)}
          {id === "oneTable" && <div className="pair">{(["kirel", "braneth", "mavren"] as const).map((k) => <Portrait key={k} a={COMPANY[k]} size={2.65} />)}</div>}
          {hero && named && (!speaker || speaker === "lucan" || EVENTS[id].hero) && <figure><Portrait a={face(hero)} turned={g.hollows.some((h) => h.id === hero.id)} size={8} /><figcaption>{first(hero.name)}</figcaption></figure>}
          {other && EVENTS[id].two && <figure><Portrait a={face(other)} turned={g.hollows.some((h) => h.id === other.id)} size={8} /><figcaption>{first(other.name)}</figcaption></figure>}
          {!(hero && named) && !speaker && <Icon kind={EVENTS[id].icon ?? (delve ? "delve" : "ember")} size={7} />}
        </div>
        <div className="telling">
          <h2>{say(words.title)}</h2>
          {!r && <Prose text={body} />}
          {r?.roll && <Die g={g} r={r} done={() => setRolled(true)} />}
          {r && rolled && (
            <div className="result" aria-live="polite">
              <Prose text={say((r.win ? words.c[r.choice][1] : words.c[r.choice][2]) ?? words.c[r.choice][1])} />
              <Changes list={r.changes} />
              {onward ? <Onward g={g} p={onward} brief onGo={() => set({ result: undefined })} /> : <Button look="ember" onClick={next}>{t("ui.continueBtn")}</Button>}
            </div>
          )}
          {!r && p && (
            <ol className="choices">
              {shown.map((i, n) => {
                const c = defs[i];
                const open = choiceOpen(g, p, c);
                const who = c.check && checker(g, p, c.check.stat);
                const dc = c.check ? checkDc(g, p, c) : 0;
                const one = asks(c) ? opener(g, p, c) : undefined;
                const bonus = who ? bonusFor(g, p, who, c.check!.stat) : 0;
                return (
                  <li key={i}><button type="button" aria-disabled={!open} onClick={() => choose(i)}>
                    <kbd>{n + 1}</kbd>
                    <span>{say(words.c[i][0])}
                      {who && <small>{t("ui.checkLine", { who: first(who.name), stat: low(t(`stat.${c.check!.stat}`)), bonus, dc })}</small>}
                      {one && <small className="mine">{t("ui.canDo", { who: first(one.who.name), why: c.stat ? `${low(t(`stat.${one.why}`))} ${one.who.stats[c.stat[0]]}` : low(t(`${c.race ? "race" : "trait"}.${one.why}`)), cost: askCost(g, p, c, one.who).map((x) => t(`ui.cost.${x.k}`, { n: x.n })).join(" ") })}</small>}
                      {plea && hero && <Terms g={g} p={p} i={i} k={plea} hero={hero} />}
                      {i < 2 && id.endsWith("End") && hero?.cast && <small className="mine">{t(`ui.lastForm.${i && !moreOf(KITS[hero.cast].at(-1)!) ? 2 : i}`, { move: moveName(KITS[hero.cast].at(-1)!), who: first(hero.name), n: moreOf(KITS[hero.cast].at(-1)!) ?? 0 })}</small>}
                      {c.origin && <small className="mine was">{t(`origin.${c.origin}.name`)}</small>}
                      {c.cls && <small>{t("ui.needsCls", { cls: low(t(`cls.${c.cls}`)) })}</small>}
                    </span>
                    {c.gold ? <i>{c.gold}<Icon kind="gold" size={1.2} /></i> : null}
                    {c.embers ? <i>{c.embers}<Icon kind="ember" size={1.2} /></i> : null}
                    {who && <b className={`odds ${checkOdds(bonus, dc) >= 65 ? "good" : checkOdds(bonus, dc) >= 40 ? "" : "bad"}`}>{t("ui.pct", { n: checkOdds(bonus, dc) })}</b>}
                  </button></li>
                );
              })}
            </ol>
          )}
        </div>
      </section>
    </div>
  );
}

/** What an answer costs on the night, and what it makes of them for good. */
function Terms({ g, p, i, k, hero }: { g: Game; p: EventP | DelveP; i: number; k: PleaId; hero: Adventurer }) {
  const cost = askCost(g, p, EVENTS[p.event].choices[i], hero).map((x) => t(`ui.cost.${x.k}`, { n: x.n }));
  const then = modLines(PLEAS[k][i]);
  const rule = raw(`plea.rule.${k}`) as string[];
  return <small className="mine">{[...cost, then.length && t("plea.then", { what: then.map((x) => low(x[0]) + x.slice(1)).join(", ") }), rule?.[i]].filter(Boolean).join(" ")}</small>;
}
function Die({ g, r, done }: { g: Game; r: EventResult; done(): void }) {
  const roll = r.roll!;
  const [n, setN] = useState(() => (calm() ? roll.die : 1 + Math.floor(Math.random() * 20)));
  const [still, setStill] = useState(false);
  useEffect(() => {
    play("die");
    let i = 0;
    const land = () => {
      setN(roll.die);
      setStill(true);
      play(r.win ? "good" : "bad");
      setTimeout(done, calm() ? 0 : 550);
    };
    if (calm()) return land();
    let timer = 0;
    const turn = () => {
      if (++i > 11) return land();
      setN(1 + Math.floor(Math.random() * 20));
      timer = window.setTimeout(turn, 45 + i * 9);
    };
    timer = window.setTimeout(turn, 45);
    // It falls as it was going to fall, whoever is in a hurry.
    const press = () => void (i < 11 && (i = 11));
    addEventListener("pointerdown", press);
    addEventListener("keydown", press);
    return () => { clearTimeout(timer); removeEventListener("pointerdown", press); removeEventListener("keydown", press); };
  }, []);
  const who = lookup(g, roll.who);
  return (
    <div className={`die ${still ? (r.win ? "win" : "lose") : "rolling"}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 3 92 27v46L50 97 8 73V27Z" /><path d="M50 3 24 63h52Z M24 63 50 97 76 63 M8 27l16 36 M92 27 76 63 M8 73l16-10 M92 73 76 63" className="edges" /></svg>
      <b>{n}</b>
      <p>{t("roll.need", { who: first(who?.name ?? ""), n: Math.max(2, roll.dc - roll.bonus) })}<br /><span>{still ? `${roll.die} + ${roll.bonus} ${t("ui.against")} ${roll.dc}: ${t(r.win ? "roll.success" : "roll.fail")}` : "\u00a0"}</span></p>
    </div>
  );
}

export function Changes({ list }: { list: Change[] }) {
  const { game } = useStore();
  if (!list.length) return null;
  const doors = list.filter((c) => c.k === "open");
  // There is nothing to write it in until Kirel has brought the book.
  const clues = list.filter((c) => c.k === "clue" && game && isOpen(game, "question"));
  const bad = new Set(["corruption", "wound", "threat", "days"]);
  return (
    <>
    {doors.length > 0 && <ul className="doors">{doors.map((c) => <li key={c.id}><b>{(raw("door") as Record<string, string[]>)[c.id!][0]}</b> {(raw("door") as Record<string, string[]>)[c.id!][1]}</li>)}</ul>}
    {clues.map((c) => <p key={c.id} className="clue"><b>{t("change.clue")}</b> {t(`story.question.clue.${c.id}`)}</p>)}
    <ul className="changes">
      {list.filter((c) => c.k !== "open" && c.k !== "clue").map((c, i) => {
        const who = c.who === "@all" ? t("change.all") : c.who === "@party" ? t("change.party") : c.who?.startsWith("@") ? t(`change.every.${c.who.slice(1)}`) : c.who ? first(c.who) : "";
        const healed = c.k === "wound" && (c.n ?? 0) < 0;
        const p = { who, n: Math.abs(c.n ?? 0), region: c.k === "threat" || c.k === "quiet" ? t(`region.${c.id}`) : "", trait: c.k === "trait" ? t(`trait.${c.id}`) : "", item: c.item ? itemName(c.item) : "", banner: c.k === "banner" ? t(`banner.${c.id}`) : "", power: c.k === "favor" ? t(`outside.power.${c.id}.0`) : "", stat: c.k === "stat" ? low(t(`stat.${c.id}`)) : "", thing: c.k === "lost" ? t(`item.${c.id}`) : c.k === "promise" ? t(`vow.${c.id}.0`) : c.k === "mood" ? t(`mood.${c.id}.0`) : "" };
        const signed = ["gold", "pot", "embers", "rep", "days", "threat", "loyalty", "corruption", "xp", "favor", "stat"].includes(c.k) && c.n;
        const up = (c.n ?? 1) > 0;
        const tone = c.k === "left" || c.k === "turned" || c.k === "poached" || c.k === "died" || c.k === "lost" || c.k === "abed" || c.k === "refuses" || c.k === "unheard" || (c.k === "mood" && c.id !== "pride") ? "bad" : c.n === undefined || c.k === "bond" ? "good" : up !== bad.has(c.k) ? "good" : "bad";
        if (c.k === "flame" || c.k === "lightened" || c.k === "raised" || c.k === "quiet") return <li key={i} className="flame">{t(`change.${c.k}`, p)}</li>;
        return <li key={i} className={tone}>{signed ? `${up ? "+" : "−"}${Math.abs(c.n!)} ` : ""}{t(`change.${healed ? "heal" : c.k}`, p)}{c.item && <Tip content={<ItemText i={c.item} />}><span tabIndex={0}><ItemIcon i={c.item} size={2} /></span></Tip>}</li>;
      })}
    </ul>
    </>
  );
}

function Stairs({ p }: { p: DelveP }) {
  return (
    <div className="stairs">
      <ol aria-label={t("delve.depth", { n: p.depth })}>{[1, 2, 3, 4, 5].map((n) => <li key={n} className={n < p.depth ? "past" : n === p.depth ? "here" : ""} style={{ marginTop: `${n * 0.35}rem` }}>{n}</li>)}</ol>
      <span className="pot">{t("delve.pot")}: <Icon kind="gold" size={1.3} /><b key={p.gold}>{p.gold}</b>{p.items.map((i) => <Tip key={i.uid} content={<ItemText i={i} />}><span tabIndex={0}><ItemIcon i={i} size={2.2} /></span></Tip>)}</span>
    </div>
  );
}

/** Between rooms: the only decision in a delve that matters. */
function Landing({ g, p }: { g: Game; p: DelveP }) {
  const q = g.active.find((x) => x.id === p.questId)!;
  return (
    <div className="veil story">
      <Stairs p={p} />
      <section className="letter landing" role="dialog" aria-modal="true" aria-label={questName(g, q)}>
        <h2>{questName(g, q)}</h2>
        <Onward g={g} p={p} />
      </section>
    </div>
  );
}
function Onward({ g, p, brief, onGo }: { g: Game; p: DelveP; brief?: boolean; onGo?(): void }) {
  const q = g.active.find((x) => x.id === p.questId)!;
  const hurt = !!g.flags.delveHurt;
  const bottom = p.depth >= 5;
  const leave = () => { play("send"); act((x) => delveLeave(x)); onGo?.(); };
  const deeper = () => { play("page"); act((x) => delveDeeper(x)); onGo?.(); };
  const party = q.party.map((id) => g.roster.find((a) => a.id === id)).filter((a): a is Adventurer => !!a);
  useKeys({ "1": () => (hurt || bottom ? leave() : deeper()), "2": leave });
  return (
    <>
      {(!brief || hurt || bottom || p.depth === 1) && <p className="prose">{hurt ? t("delve.hurt") : bottom ? t("delve.end") : t("delve.hint")}</p>}
      <div className="party-line">{party.map((a) => <figure key={a.id}><Portrait a={face(a)} size={4.6} /><Bar kind="hp" n={100 - face(a).wounds} /><figcaption>{first(a.name)}</figcaption></figure>)}</div>
      <div className="row">
        <Button look={hurt || bottom ? "ember" : "timber"} sound={null} onClick={leave}>{hurt ? t("ui.carryOut", { n: Math.round(p.gold / 2) }) : t("ui.leaveWith", { n: p.gold })}</Button>
        {!hurt && !bottom && <Button look="ember" sound={null} onClick={deeper}>{t("delve.deeper")}</Button>}
      </div>
    </>
  );
}

/** A hill is lit, and it wants somebody beside it. Whoever that is, is not coming down again. */
function Stay({ g, p }: { g: Game; p: Extract<Pending, { t: "fire" }> }) {
  const who = p.who.map((id) => g.roster.find((a) => a.id === id)).filter((a): a is Adventurer => !!a);
  const stay = (a?: Adventurer) => { if (act((x) => stayBy(x, a?.id))) play(a ? "ignite" : "click"); };
  useKeys(Object.fromEntries([...who, undefined].map((a, i) => [i + 1, () => stay(a)])));
  return (
    <div className="veil story">
      <section className="letter landing stay" role="dialog" aria-modal="true" aria-label={t("beacons.sitTitle")}>
        <h2>{t("beacons.sitTitle")}</h2>
        <p className="meta">{t(`hills.${p.region}.${p.hill}.0`)}. {t("beacons.lit", { n: beacons(g) })}</p>
        <p className="prose">{t("beacons.sitText")}</p>
        {!seenTo(g, p.region) && <p className="prose">{t("beacons.warms", { region: amid(t(`region.${p.region}`)) })}</p>}
        <div className="party-line">{who.map((a, i) => <button key={a.id} type="button" className="last" onClick={() => stay(a)}><kbd>{i + 1}</kbd><Portrait a={face(a)} size={5} /><b>{first(a.name)}</b><small>{t("ui.lv", { n: levelOf(a) })}</small><i>{t("beacons.more", { n: (dimmed(g, levelOf(a)) - dimmed(g)).toFixed(1).replace(".", raw("ui.point") as string) })}</i></button>)}</div>
        <p className="meta">{t("beacons.worth", { n: Math.round(dimmed(g)) })} {t("beacons.left", { n: others(g).filter((a) => !atFire(a)).length })}</p>
        <div className="row"><Button look="timber" sound={null} onClick={() => stay()} ><kbd>{who.length + 1}</kbd> {t("beacons.nobody")}</Button></div>
      </section>
    </div>
  );
}

function Omen({ boss }: { boss: string }) {
  const [title, text] = raw(`omen.${boss}`) as string[];
  const go = () => {
    play("click");
    act((g) => g.pending.shift());
    if (boss === LAST) set({ panel: "board" });
  };
  useKeys({ " ": go, Enter: go, Escape: go });
  useEffect(() => { play("boom"); setTimeout(() => play("whisper"), 500); }, []);
  return (
    <div className="veil omen" role="dialog" aria-modal="true" aria-label={title}>
      <Foe k={boss} scale={0.24} />
      <h2>{title}</h2>
      <p className="prose">{text}</p>
      <Button look="ember" sound={null} onClick={go}>{t("ui.continueBtn")}</Button>
    </div>
  );
}

/** How it went under whoever carried the lantern. */
/** Whether what you said at the gate was so. */
export const wordText = (o: OutcomeOf) => (o.word ? t(`outcome.word.${o.word.k}.${o.word.kept ? 0 : o.word.kept === false ? 1 : 2}`) : "");
function Outcome({ g }: { g: Game }) {
  const p = g.pending[0];
  if (p?.t !== "outcome") return null;
  const o = p.outcome;
  const title = o.grade && o.kind !== "tourney" && !o.people.some((x) => x.died) ? t(`outcome.${o.grade}`) : o.kind === "tourney" ? t(o.win ? "ring.win" : "ring.loss") : o.kind === "delve" ? t(o.win ? "outcome.delveWin" : "outcome.delveLoss") : t(o.win ? (o.people.some((x) => x.died) ? "outcome.price" : "outcome.win") : o.recalled ? "outcome.recalled" : "outcome.loss");
  const go = () => { if (o.offer) return play("no"); play("click"); act((x) => x.pending.shift()); };
  const take = (i?: Item) => { if (i && act((x) => takeSpoil(x, i.uid))) play("equip"); };
  useKeys({ " ": go, Enter: go, Escape: go, 1: () => take(o.offer?.[0]), 2: () => take(o.offer?.[1]), 3: () => take(o.offer?.[2]) });
  useEffect(() => {
    if (o.gold > 0) play("coin");
    if (o.people.some((x) => x.levels)) setTimeout(() => play("level"), 450);
    if (o.people.some((x) => x.died)) setTimeout(() => play("bad"), 200);
  }, []);
  return (
    <div className="veil">
      <section className={`letter outcome ${o.win ? "won" : "lost"} ${o.grade ?? ""}`} role="dialog" aria-modal="true" aria-label={title}>
        <h2>{o.grade ? <Tip content={`${t(`outcome.${o.grade}Why`)}${o.grade === "great" && cold(g.day) && freezes(o) ? ` ${t("outcome.greatCold")}` : ""}`}><span tabIndex={0}>{title}</span></Tip> : title}</h2>
        <p className="meta">{questName(g, o)}</p>
        {o.win && (o.kind === "hunt" || o.kind === "delve") && <p className="prose">{t(`jobs.${o.kind === "delve" ? "delve" : o.region}.${o.title}.1`)}</p>}
        {o.win && o.kind === "hill" && <p className="prose">{t(`hills.${o.region}.${o.title}.2`)}</p>}
        {o.led && <p className="prose">{ledText(o)}</p>}
        {o.word && <p className={o.word.kept === false ? "warn" : "prose"}>{wordText(o)}</p>}
        {o.asks && <p className="prose">{t("passed.asks", { who: first(o.asks) })}</p>}
        {!!o.fee && <p className="warn">{t("outcome.fee", { n: o.fee })}</p>}
        {o.out && <p className="warn">{t("outcome.out")}</p>}
        {o.left && <p className="prose">{t(`outcome.left.${o.left.what}`, { n: o.left.n })}</p>}
        {!!o.taken && <p className="warn">{t("outcome.taken", { n: o.taken })}</p>}
        <div className="spoils">
          {o.gold > 0 && <span><Icon kind="gold" size={2} /><b>+{o.gold}</b></span>}
          {o.rep !== 0 && <span className={o.rep < 0 ? "bad" : ""}><Icon kind="rep" size={2} /><b>{o.rep > 0 ? "+" : "\u2212"}{Math.abs(o.rep)}</b></span>}
          {o.trophy && <span><Icon kind={TROPHY[o.trophy].icon} size={2.4} /><b>{t(`trophy.${o.trophy}`)}</b></span>}
          {o.sponsor && <span className={o.win ? "good" : "bad"}><Icon kind={POWERS[o.sponsor].icon} size={2} /><b>{o.win ? "+" : "\u2212"}{Math.abs(o.win ? FAVOR.win : FAVOR.lose)}</b></span>}
          {o.xp > 0 && <span className="xp"><b>+{o.xp}</b> {t("ui.xpEach")}</span>}
          {o.item && <Tip content={<ItemText i={o.item} />}><span tabIndex={0}><ItemIcon i={o.item} size={3} /><b className={`r-${o.item.rarity}`}>{itemName(o.item)}</b></span></Tip>}
          {o.banner && <span><BannerCloth k={o.banner} size={4} /><b>{t(`banner.${o.banner}`)}</b></span>}
        </div>
        {!o.offer && o.mark && <p className="prose">{t(TRAITS[o.mark.trait].earned === "scar" ? "outcome.scar" : "outcome.deed", { name: first(o.mark.who), trait: t(`trait.${o.mark.trait}`) })}</p>}
        {!o.offer && o.named && <p className="prose">{t("outcome.named", { name: first(o.named.who), thing: t(`named.${o.named.boss}`) })}</p>}
        <ul className="party-report">
          {o.people.map((x) => {
            const a = lookup(g, x.id);
            const state = x.died ? "died" : x.wounds >= 60 ? "down" : x.wounds > 0 ? "hurt" : "fine";
            return (
              <li key={x.id} className={state}>
                {a && <Portrait a={{ ...a, wounds: x.died ? 80 : x.wounds }} turned={g.hollows.some((h) => h.id === x.id)} size={4} />}
                <span><b>{x.name}</b><small>{x.stayed ? t("outcome.stayed") : x.died ? t("outcome.died") : state === "down" ? t("outcome.down") : state === "hurt" ? t("outcome.hurt", { n: x.wounds }) : t("outcome.fine")}</small></span>
                <small>{x.dealt > 0 && <>{t("outcome.dealt", { n: x.dealt })}<br /></>}{x.healed > 0 && t("outcome.healed", { n: x.healed })}</small>
                {x.corruption > 0 && !x.died && <Tip content={t("ui.taintTip")}><small className="cold" tabIndex={0}>{t("outcome.corrupt", { n: x.corruption })}</small></Tip>}
                {x.levels > 0 && a && <em>{t(undecided(a) ? "outcome.levelPick" : levelOf(a) >= TURN_LEVEL && levelOf(a) - x.levels < TURN_LEVEL ? "outcome.levelTurn" : "outcome.level", { n: levelOf(a) })}</em>}
              </li>
            );
          })}
        </ul>
        {o.offer && <div className="three"><p className="meta">{t("outcome.takeOne")}</p>{o.offer.map((i, n) => <Tip key={i.uid} twice content={<ItemText i={i} />}><button type="button" onClick={() => take(i)}><kbd>{n + 1}</kbd><ItemIcon i={i} size={3.4} /><b className={`r-${i.rarity}`}>{itemName(i)}</b><ItemDoes i={i} /></button></Tip>)}</div>}
        {!o.offer && <Button look="ember" sound={null} onClick={go}>{t("ui.continueBtn")}</Button>}
      </section>
    </div>
  );
}
