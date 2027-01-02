import { useEffect, useMemo, useReducer, useRef, useState, type CSSProperties } from "react";
import { heat, music, play, playing } from "../audio/audio";
import { CAST } from "../content/cast";
import { goalKey } from "../content/goals";
import { ENDS } from "../content/ends";
import { giftMove } from "../content/gifts";
import { MOVES } from "../content/moves";
import { PATH } from "../content/paths";
import { ENEMIES, PHASES } from "../content/world";
import { walksBehind } from "../rules/keeper";
import { concludeBattle, getState, useStore } from "../game/store";
import type { Heat } from "../audio/songs";
import { amid, low, fill, raw, t } from "../locale";
import type { CastText } from "../locale/cast/types";
import { alive, autoTurn, bandage, begun as opened, callUp, canStand, caught, cooldown, bottlesLeft, drink, ember, ending, endTurn, finish, forecast, greatly, guess, heroes, hush, impatient, known, leave, lying, mayWalk, ordersLeft, preview, reach, ready, recall, rising, SCHOOL, SCHOOL_EMBER, set as planted, settled, spentMove, startBattle, startLate, stayers, targets, taught, unit, unitAt, use, walk, type Battle, type BattleEvent, type BattleSetup, type Harm, type Seen, type Unit } from "../rules/battle";
import { noAim, noStrike, noWalk, prey, rush, scope, type Why } from "../rules/can";
import { partyOf } from "../rules/events";
import { COLS, dist, TILES, xOf, yOf } from "../rules/field";
import { beacons } from "../rules/lodge";
import { KEEPER } from "../rules/people";
import { keepFight, keptFight } from "../rules/save";
import { ENTRY, type EntryId } from "../content/entries";
import { enterBy, talkedTo, waysIn } from "../rules/entry";
import { FINE } from "../rules/days";
import { cold, freezes } from "../rules/drawn";
import { setupFor } from "../rules/quests";
import { isOpen } from "../rules/story";
import type { Adventurer, Mods, Quest } from "../rules/types";
import { BattleScene, tileBox } from "../scenes/battle";
import { Hall } from "../scenes/hall";
import { stage } from "../scenes/stage";
import { heardOf } from "../rules/heard";
import { withThem } from "../rules/passed";
import { heardFrom, questName } from "./Board";
import { moveDoes, moveTurn } from "./say";
import { Button, first, Foe, Icon, modLines, moveName, MoveText, Portrait, Tip, useKeys } from "./ui";

const keep = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* fine */ } };
const kept = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const SPEED = "thirteenth-flame.speed";
const LEARNED = "thirteenth-flame.learned";
/** Somebody at this table has walked out of that door before, and need not cross the room again. */
const WALKED = "thirteenth-flame.walked";
type Lesson = "walk" | "strike" | "others" | "end" | "intent" | "moves" | "marked" | "ember" | "dying" | "shove" | "flank" | "dark" | "own" | "lantern" | "set" | "left" | "steps" | "bandage" | "great" | "ends" | "school";
const learnt = (): Lesson[] => { try { return JSON.parse(kept(LEARNED) ?? "[]") as Lesson[]; } catch { return []; } };
/** Whether somebody here has been through the first fight before. It is only taught once. */
export const schooled = () => learnt().includes("school");
/** What the colours mean, in the order somebody would ask. */
const GUIDE = ["turn", "walk", "prey", "scope", "means", "line", "hurt", "own", "skull", "marked", "set"] as const;
type Order = "mend" | "again" | "drink";

const foes = (b: Battle) => alive(b, 1);
const doneFor = (b: Battle, u: Unit) => u.hp <= 0 || (!mayWalk(b, u) && !u.kit.some((id) => ready(b, u, id) && targets(b, u, id).length > 0));
/** Any fight, whoever asked for it. */
export interface Bout {
  setup: BattleSetup;
  name: string;
  /** Said as it begins. */
  where: string;
  horn?: boolean;
  /** How long that needs, if it is not only a place name. */
  wait?: number;
  /** A fight that is already under way. */
  from?: Battle;
  /** Said by somebody over there, before the first round. */
  opens?: string;
  /** Can an ember give someone a second turn yet? */
  again?: boolean;
  /** What the notice was about: a key of content/goals.ts. */
  about?: string;
  /** Whose death it is for, if it is for one. */
  whose?: string;
  /** What they came for, if there is more than one way to come for it. */
  quest?: Quest;
  /** The year gets darker as it goes. */
  day?: number;
  /** On how many of the twelve hills somebody has lit something. */
  fires?: number;
  /** You are on the road a long way after them, with a lantern. */
  behind?: boolean;
  /** A round begins. If the page is closed now, this is where it goes on. */
  keep?(b: Battle): void;
  done(b: Battle): void;
}
export function Fight({ questId }: { questId: string }) {
  const g = useRef(useStore().game!).current;
  const q = g.active.find((x) => x.id === questId)!;
  const setup = useRef(setupFor(g, q, partyOf(g, q))).current;
  const kept = useMemo(() => keptFight(q), []);
  const from = useMemo(() => kept ?? (q.late ? startLate(setup) : undefined), []);
  // If the first round was already the wrong one, nothing had been going well.
  const late = !kept && !!from && from.round > 1;
  // What they say to somebody you turned away is not for anybody else.
  const no = kept ? undefined : withThem(g, q);
  const knows = kept ? undefined : heardOf(g, q, partyOf(g, q));
  const opens = no ? t("passed.line", { who: first(no.name) }) : knows && t(`heard.line.${knows.line}`, { who: first(g.roster.find((a) => a.id === knows.who)!.name), foe: heardFrom(g, q) });
  return <Bout setup={setup} quest={q} opens={opens} name={questName(g, q)} horn={["hunt", "tale", "hill"].includes(q.kind)} again={isOpen(g, "again")} about={goalKey(q)} day={g.day} fires={q.kind === "siege" ? beacons(g) : 0} behind={walksBehind(q) && q.kind !== "tourney"} whose={q.owed && first(q.owed.name)} keep={(b) => keepFight(q, b)} done={(b) => concludeBattle(questId, b)} from={from} wait={late ? 1900 : undefined}
    where={kept ? t("fightUi.round", { n: kept.round }) : late ? t("ui.late") : q.kind === "siege" ? t("ui.siegeOpen") : q.kind === "raid" ? t("ui.raidOpen") : q.kind === "tourney" ? t("ring.open") : t("ui.arrived", { region: t(`region.${q.region}`) })} />;
}
/** How to go in. What it does and what it costs are both on the button. */
function Doors({ b, of, walk, by }: { b: Battle; of: ReturnType<typeof waysIn>; walk(): void; by(k: EntryId, who: string): void }) {
  const foe = talkedTo(b);
  // Not one of the buttons: a key that was meant for the page before must not choose.
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => list.current?.focus(), []);
  return (
    <ol className="ways-in" ref={list} tabIndex={-1} aria-label={t("entry.ask")}>
      <li><button type="button" onClick={walk}><b>{t("entry.walk.0")}</b><small>{t("entry.walk.1")}</small></button></li>
      {of.map(({ k, who, at, open }) => {
        const words = { hero: first(who.name), foe: foe ? t(`enemy.${foe.enemy}`) : "" };
        return <li key={k}><button type="button" disabled={!open} onClick={() => by(k, who.id)}><Portrait a={who} size={3.2} /><b>{t(`entry.${k}.0`, words)}</b><small>{open ? t(`entry.${k}.1`, words) : t("entry.shut", { n: at, stat: t(`stat.${ENTRY[k].stat}`) })}</small></button></li>;
      })}
    </ol>
  );
}
export function Bout({ setup, name, where, horn, quest, wait = 750, again = false, from, about, whose, opens, day, fires, behind, keep: note, done: tell }: Bout) {
  const people = useRef([...setup.party, ...(setup.you ? [setup.you] : []), ...(setup.reserve ?? []), ...(setup.lost ?? []), ...[setup, ...(setup.later ?? [])].flatMap((w) => w.hollows ?? [])]).current;
  const [version, redraw] = useReducer((n: number) => n + 1, 0);
  const [begun, setBegun] = useState(false);
  const [sel, setSel] = useState<number>();
  const [move, setMove] = useState<string>();
  const [order, setOrder] = useState<Order>();
  const [hover, setHover] = useState<number>();
  const [theirs, setTheirs] = useState(false);
  const [busy, setBusy] = useState(false);
  /** What the button asks before it ends the round. */
  const [sure, setSure] = useState<string>();
  const [speed, setSpeed] = useState(() => Number(kept(SPEED)) || 1);
  /** For this fight, and not for the next one. */
  const [auto, setAuto] = useState(false);
  const [cut, setCut] = useState<{ a: Adventurer; move: string; key: number; again: boolean }>();
  const [line, setLine] = useState<{ text: string; key: number; long?: boolean; low?: boolean; /** What you can do from now on. */ brings?: string }>();
  const [cry, setCry] = useState<{ x: number; y: number; who: string; text: string; key: number }>();
  const [banner, setBanner] = useState<{ text: string; side: 0 | 1; key: number }>();
  /** What stops everything: one of yours goes down, once, and the moments at the end. In the hall, and while the door opens, there is nothing on the screen but that. */
  const [moment, setMoment] = useState<"fallen" | "hall" | "door" | "awaken" | "given" | "toll">();
  const [learned, setLearned] = useState(() => (setup.school ? [] : learnt()));
  /** What the colours mean, for whoever asks. */
  const [how, setHow] = useState(false);
  /** Somebody has just asked for what cannot be done. */
  const [nope, setNope] = useState<{ tile: number; key: number }>();
  const at = useRef<Battle>(undefined);
  at.current ??= from ?? startBattle(setup);
  const b = at.current;
  const past = useRef<Battle[]>([]);
  const scene = useRef<BattleScene>(undefined);
  const hall = useRef<Hall>(undefined);
  /** How much of it you have been seen to get back. The rules are always a little ahead of what has been shown. */
  const [voices, setVoices] = useState(() => b.back ?? 0);
  /** And whether anybody has seen you come out. Until then nothing on the screen may say so. */
  const [out, setOut] = useState(!!b.awake);
  const done = useRef(false);
  const seen = useRef(new Set<string>());
  const learn = (...ls: Lesson[]) => setLearned((old) => {
    const all = [...new Set([...old, ...ls])];
    if (all.length === old.length) return old;
    keep(LEARNED, JSON.stringify([...new Set([...learnt(), ...all])]));
    return all;
  });
  const conclude = () => {
    if (done.current) return;
    done.current = true;
    // On their own they spend nothing of yours, and pick nothing up.
    tell(finish(at.current!));
  };
  /** You have only just come out, and nobody knows yet how much of you there is. */
  const unsaid = (u: Unit) => !!u.divine && !voices;
  const person = (id: number) => people.find((a) => a.id === at.current!.units.find((u) => u.id === id)?.who);
  const words = (a?: Adventurer) => (a?.cast ? (raw(`cast.${a.cast}`) as CastText) : undefined);
  const nameOf = (u: Unit) => ((u.kept || u.mark) && about ? t(`aim.${about}.1`, { name: whose ?? "" }) : u.lantern ? t("enemy.lantern") : u.door ? t("enemy.door") : u.who?.startsWith("shade:") ? t("fightUi.shade", { name: first(u.name) }) : u.who ? first(u.name) : t(`enemy.${u.enemy}`));
  const shout = (id: number, n: 0 | 2) => {
    const text = words(person(id))?.battle[n];
    const p = scene.current?.headOf(id);
    if (text && p) setCry({ ...p, who: first(person(id)!.name), text, key: Math.random() });
  };
  const pickNext = (from?: number) => {
    const x = at.current!;
    // Once it is you, you come first.
    const order = [...heroes(x)].sort((p, q) => +!!q.divine - +!!p.divine);
    const start = order.findIndex((u) => u.id === from) + 1;
    return [...order.slice(start), ...order.slice(0, start)].find((u) => !doneFor(x, u))?.id;
  };
  const still = useRef(() => undefined as void);
  still.current = () => {
    setBusy(false);
    if (at.current!.over) return;
    if (lying(at.current!)) { before.current = playing(); music(undefined); play("whisper"); setLine(undefined); setCry(undefined); setMoment("fallen"); asked.current = performance.now(); }
    if (theirs || rising(at.current!)) {
      setTheirs(false);
      note?.(at.current!);
      if (!rising(at.current!)) setBanner({ text: t("fightUi.round", { n: at.current!.round }), side: 0, key: Math.random() });
      setSel(pickNext());
    } else if (sel === undefined || doneFor(at.current!, unit(at.current!, sel))) setSel(pickNext(sel));
    redraw();
  };
  useEffect(() => {
    const s = new BattleScene(b, people, {
      still: () => still.current(),
      signature: (id, k) => {
        const a = person(id);
        if (a) setCut({ a, move: moveName(k), key: Math.random(), again: seen.current.has(a.id) });
        if (a) seen.current.add(a.id);
      },
      phase: (id, left, as) => {
        const u = at.current!.units.find((x) => x.id === id)!;
        const said = raw(`story.phase.${u.who ? "hollow" : as}`) as string[] | undefined;
        if (said) setLine({ text: said[Math.max(0, said.length - 1 - left)], key: Math.random() });
      },
      winds: (id) => {
        // It is said once. After that the rings say it.
        const key = `winds:${id}`;
        if (!seen.current.has(key)) setLine({ text: t(`story.great.${unit(at.current!, id).enemy}`), key: Math.random(), low: true });
        seen.current.add(key);
      },
      despair: (n) => {
        if (!n) music("dark");
        setLine({ text: (raw("story.despair") as string[])[n], key: Math.random(), long: true });
      },
      into: () => { music("dark"); setLine({ text: t("story.into"), key: Math.random(), long: true }); },
      awaken: () => {
        music(undefined);
        for (const clear of [setLine, setCry, setBanner, setCut, setMove, setOrder]) clear(undefined);
        // Nobody else does this for you.
        setAuto(false);
        setOut(true);
        setMoment("hall");
        const room = (hall.current = new Hall({ taken: () => setLine({ text: t("story.hall.hand"), key: Math.random(), low: true }), out: goOut }));
        room.empty(getState().game!, 0);
        stage.aside(room);
        setTimeout(() => hall.current === room && setLine({ text: t("story.hall.empty"), key: Math.random(), long: true, low: true }), 700);
      },
      opened: () => setMoment("awaken"),
      mark: () => setLine({ text: t("story.mark"), key: Math.random(), low: true }),
      gift: (of, s) => {
        const gift = at.current!.gifts!.find((x) => x.k === of)!;
        setVoices(at.current!.back!);
        setLine({ text: fill((raw(`story.gift.${of}`) as string[])[gift.none ? 0 : s + 1], { n: gift.n, hero: first(gift.names?.[0] ?? ""), names: gift.names?.map(first).join(", ") ?? "" }), key: Math.random(), long: true, low: true, brings: giftMove(gift) });
      },
      lost: (n) => { play("whisper"); setLine({ text: (raw("story.lost") as string[])[n ? 0 : 1], key: Math.random(), long: true, low: true }); },
      given: () => { music(undefined); setMoment("given"); asked.current = performance.now(); },
      leaderless: () => { play("whisper"); setLine({ text: t("lead.fell"), key: Math.random(), low: true }); },
      snuffed: () => { setCry(undefined); setLine({ text: t("fightUi.snuffed"), key: Math.random(), long: true, low: true }); },
      faces: () => { music("dark"); setLine({ text: t("story.faces"), key: Math.random(), long: true }); },
      herself: () => { if (at.current!.rose === 1) { play("whisper"); setLine({ text: t("story.herself"), key: Math.random(), long: true, low: true }); } },
      round: () => undefined,
      over: () => {
        // Written down at once: nothing of this is on the screen any more by the time it would be. Whoever skips it has not been taught.
        if (b.school) keep(LEARNED, JSON.stringify([...new Set([...learnt(), "school"])]));
        conclude();
      },
    }, about, day, fires, behind);
    scene.current = s;
    stage.show(s);
    if (import.meta.env.DEV) Object.assign(window, { fight: { s, b: () => at.current } });
    const boss = b.units.find((u) => u.boss && !u.door);
    if (boss) s.watch(boss.id, 1.35, 3200);
    if (from?.awake) music("flame");
    else if (from?.despair !== undefined) music("dark");
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, []);
  useEffect(() => { if (scene.current) scene.current.speed = speed * (auto ? 2.2 : 1.65); keep(SPEED, String(speed)); }, [speed, auto]);
  useEffect(() => { if (cut) { const x = setTimeout(() => setCut(undefined), 1150 / speed); return () => clearTimeout(x); } }, [cut]);
  useEffect(() => { if (line) { const x = setTimeout(() => setLine(undefined), line.long ? 5200 : 3200); return () => clearTimeout(x); } }, [line]);
  useEffect(() => { if (cry) { const x = setTimeout(() => setCry(undefined), 2200); return () => clearTimeout(x); } }, [cry]);
  useEffect(() => { if (banner) { const x = setTimeout(() => setBanner(undefined), 800); return () => clearTimeout(x); } }, [banner]);
  useEffect(() => { if (sure) { const x = setTimeout(() => setSure(undefined), 3000); return () => clearTimeout(x); } }, [sure]);

  useEffect(() => setSure(undefined), [version]);

  function goOut() {
    if (!hall.current) return;
    hall.current = undefined;
    keep(WALKED, "1");
    setLine(undefined);
    setMoment("door");
    stage.back();
    scene.current!.open();
  }
  const wake = () => {
    if (moment !== "awaken") return;
    music("flame");
    setMoment(undefined);
    setLine({ text: (raw("story.awaken") as string[])[1], key: Math.random(), long: true });
    scene.current!.wake();
  };
  /** It is over when you have walked all the way, and not before you say so. */
  const lieDown = () => { if (moment === "given" && performance.now() - asked.current > 3600) conclude(); };
  const asked = useRef(0);
  /** What was playing when everything stopped. */
  const before = useRef<string>(undefined);
  /** With a key, only once there has been time to read it: the same keys choose a move. */
  const press = (say: boolean) => void (performance.now() - asked.current > 1600 && answer(say));
  const answer = (say: boolean) => {
    const who = lying(b);
    if (moment !== "fallen" || !who) return;
    setMoment(undefined);
    past.current = [];
    music(before.current);
    if (!say) { hush(b); return redraw(); }
    const text = fill((raw("story.fallen") as string[])[2], { hero: first(who.name) });
    show(callUp(b, who.id));
    scene.current!.answer(who.id);
    setLine({ text, key: Math.random(), long: true, low: true });
  };

  const mine = begun && !theirs && !b.over && !moment;
  const me = sel === undefined ? undefined : b.units.find((u) => u.id === sel);
  const show = (events: BattleEvent[]) => {
    const fell = events.find((e) => e.k === "down" && unit(b, e.id)?.side === 0 && !unit(b, e.id).door);
    if (fell) { const friend = heroes(b).find((u) => u.hp > 0); if (friend) setTimeout(() => shout(friend.id, 2), 900); }
    setBusy(true);
    scene.current!.play(events, b);
    redraw();
  };

  // ---- what the pointer is on, and what would come of it ----
  const steps = useMemo(() => (mine && me && !move && !order && mayWalk(b, me) ? reach(b, me) : undefined), [version, sel, move, order, mine]);
  const aims = useMemo(() => (mine && me && move ? targets(b, me, move) : []), [version, sel, move, mine]);
  const under = hover === undefined ? undefined : unitAt(b, hover);
  const plan = useMemo(() => {
    if (!mine || !me || order) return undefined;
    const ghost = () => guess(b);
    const spot = move && MOVES[move].aim === "self" ? me.tile : hover;
    if (move) {
      if (spot === undefined || !aims.includes(spot)) return undefined;
      const x = ghost();
      // What this one does cannot be put in numbers.
      if (move === "giveYourself") return { after: b, area: [me.tile], seen: undefined, path: undefined, act: () => doUse(move, spot) };
      const seen = preview(b, me.id, move, spot);
      use(x, me.id, move, spot);
      return { after: x, area: caught(b, me, move, spot), seen, path: undefined, act: () => doUse(move, spot) };
    }
    if (hover === undefined) return undefined;
    if (under?.side === 1) {
      const r = rush(b, me, under);
      if (!r) return undefined;
      const x = ghost();
      const path = r.tile !== me.tile && steps ? trail(steps, r.tile) : undefined;
      if (path) walk(x, me.id, r.tile);
      const seen = preview(x, me.id, r.id, under.tile);
      const tiles = caught(x, unit(x, me.id), r.id, under.tile);
      use(x, me.id, r.id, under.tile);
      return { after: x, area: tiles, seen, path, act: () => { if (r.tile !== me.tile) doWalk(r.tile); doUse(r.id, under.tile); } };
    }
    if (steps && hover !== me.tile && canStand(steps, hover)) {
      const x = ghost();
      walk(x, me.id, hover);
      return { after: x, area: undefined, seen: undefined, path: trail(steps, hover), act: () => doWalk(hover) };
    }
    return undefined;
  }, [version, sel, move, order, hover, mine]);
  const soon = useMemo(() => (begun && !b.over && !theirs ? forecast(plan ? known(plan.after, b) : b) : undefined), [version, plan, begun, theirs]);
  const later = plan ? known(plan.after, b) : b;
  /** The first round of the first fight: one thing to do, and no numbers yet about what comes after it. */
  const plain = !!b.school && b.round === 1;
  const shown = plain ? undefined : soon;
  /** Why nothing would come of a click on what the pointer is on. */
  const no = useMemo((): Why | undefined => {
    if (!mine || busy || hover === undefined || plan) return undefined;
    // They are still getting up, and you have one thing to do.
    if (rising(b)) return under?.side === 0 && !under.divine ? { k: "rising" } : undefined;
    if (order) return under?.side !== 0 || under.door ? undefined : order === "again" ? (under.acted ? undefined : { k: "fresh", who: under }) : under.hp === under.maxHp ? { k: "whole", who: under } : undefined;
    if (!me) return undefined;
    if (move) return MOVES[move].aim === "self" ? undefined : noAim(b, me, move, hover);
    return under?.side === 1 ? noStrike(b, me, under) : under && !under.door ? undefined : noWalk(b, me, hover);
  }, [version, sel, move, order, hover, mine, busy, plan]);
  const refuse = (tile: number) => { play("no"); setNope({ tile, key: Math.random() }); };
  // Pointing is enough where somebody may well have meant it. The rest is only said to a click.
  const told = !!no && (nope?.tile === hover || under?.side === 1 || (!!move && !!under) || (!move && ["tooFar", "shut", "guarded"].includes(no.k)));
  const more = !!plan && later !== plan.after && !alive(later, 1).length;

  function doWalk(tile: number) {
    if (!me) return;
    past.current.push(structuredClone(b));
    const out = walk(b, me.id, tile);
    if (!out.length) return void past.current.pop();
    // Something went off underfoot: that cannot be taken back.
    if (out.some((e) => e.k !== "walk")) past.current = [];
    learn("walk");
    show(out);
  }
  function doUse(id: string, tile: number) {
    if (!me) return;
    const out = use(b, me.id, id, tile);
    if (!out.length) return void play("no");
    past.current = [];
    setMove(undefined);
    learn("strike", "walk", ...(heroes(b).filter((u) => u.acted).length > 1 ? ["others" as const] : []));
    if (out.some((e) => e.k === "shoved")) learn("shove");
    show(out);
  }
  const undo = () => {
    const old = mine ? past.current.pop() : undefined;
    if (!old) return play("no");
    play("click");
    at.current = old;
    scene.current!.reset(old);
    setMove(undefined);
    setBusy(false);
    redraw();
  };
  const choose = (id?: number) => {
    setMove(undefined);
    setOrder(undefined);
    setSel(id);
    play("click");
  };
  const arm = (id: string) => {
    if (!mine || !me) return;
    if (!ready(b, me, id)) return play("no");
    setOrder(undefined);
    if (move === id) {
      if (MOVES[id].aim === "self") return doUse(id, me.tile);
      play("click");
      return setMove(undefined);
    }
    play("click");
    setMove(id);
  };
  const bid = (o: Order) => {
    if (!mine) return;
    if (o === "drink" ? bottlesLeft(b) <= 0 || b.sip === b.round : ordersLeft(b) <= 0 || (o === "again" && !again)) return play("no");
    setMove(undefined);
    setOrder(order === o ? undefined : o);
    play("click");
  };
  const tap = (tile: number, touch = false) => {
    if (!mine) return;
    const u = unitAt(b, tile);
    if (rising(b)) return u?.side === 1 ? strike() : u && !u.divine ? refuse(tile) : undefined;
    if (order) {
      if (!u || u.side !== 0) return setOrder(undefined);
      const out = order === "drink" ? drink(b, u.id) : ember(b, order, u.id);
      if (!out.length) return refuse(tile);
      past.current = [];
      if (order !== "drink") learn("ember");
      setOrder(undefined);
      setSel(u.id);
      return show(out);
    }
    if (u && u.side === 0 && !u.door && u.id !== sel && !(move && aims.includes(tile))) return choose(u.id);
    // A finger has no hover: the first touch shows what would happen, or why nothing would, and the second does it.
    if (touch && hover !== tile) { setHover(tile); return setNope({ tile, key: Math.random() }); }
    if (plan) return plan.act();
    // Their portrait stands for them, and the pointer is not on the board then.
    if (move && aims.includes(tile)) return doUse(move, tile);
    // What was in their hand stays there: it was only the wrong place.
    if (u?.id !== sel || move) refuse(tile);
  };
  /** Whoever could still do something this round, walking up to it if need be. */
  const idle = useMemo(() => (mine ? heroes(b).filter((u) => u.hp > 0 && !u.acted && (u.kit.some((id) => !MOVES[id].free && ready(b, u, id) && targets(b, u, id).length) || prey(b, u).length)) : []), [version, mine]);
  /** The one thing more that this round had to teach. */
  const taughtNow = useRef<{ round: number; k: Lesson }>(undefined);
  const finishRound = () => {
    if (!mine || busy) return;
    if (rising(b)) return strike();
    // As things stand, whatever the pointer happens to be over.
    const ends = sure ? undefined : forecast(b);
    const falls = ends && heroes(b).find((u) => u.hp > 0 && (ends.hp.get(u.id) ?? 1) <= 0);
    if (!sure && (falls || idle.length)) { play("no"); return setSure(falls ? t("fightUi.willFall", { name: nameOf(falls) }) : t("fightUi.stillTurn", { n: idle.length })); }
    // What was said this round has been said, even if there is nothing left to point at.
    learn("end", ...(lesson ? [lesson] : []), ...(taughtNow.current?.round === b.round ? [taughtNow.current.k] : []));
    close();
  };
  const close = () => {
    setSure(undefined);
    setMove(undefined);
    setOrder(undefined);
    setSel(undefined);
    past.current = [];
    setTheirs(true);
    // While you are getting your breath back they only look at you.
    if (!b.awake || b.back) setBanner({ text: t("fightUi.theirs"), side: 1, key: Math.random() });
    show(endTurn(b));
  };
  /** The one blow. Then the round is over: there is nothing else in it. */
  function strike() {
    const you = b.units.find((u) => u.divine);
    if (!mine || busy || !you || !rising(b)) return;
    past.current = [];
    setMove(undefined);
    show(use(b, you.id, "oneBlow", you.tile));
  }
  useEffect(() => {
    if (!mine || busy || auto || !b.struck || b.back) return;
    const x = setTimeout(close, 350);
    return () => clearTimeout(x);
  }, [mine, busy, auto, version]);
  const doors = useMemo(() => (from || !quest ? [] : waysIn(b, quest, setup.party.filter((a) => a.id !== setup.guest))), []);
  const goBy = (k: EntryId, who: string) => { if (begun) return; const out = enterBy(b, k, who); go(); if (out.length) show(out); };
  const started = useRef(false);
  const go = () => {
    // The one that was waiting to begin by itself does not know that somebody has pressed.
    if (started.current) return;
    started.current = true;
    if (begun) return;
    play(horn ? "send" : "boom");
    // It has opened, so it is not the fight that is broken.
    note?.(at.current!);
    setBegun(true);
    scene.current!.home();
    // Nobody was left to send, and it does not wait for that.
    if (!heroes(b).some((u) => u.hp > 0)) { setTheirs(true); return show(endTurn(b)); }
    setSel(pickNext());
    // Whoever stands in the back row would say it over the name of the fight.
    const ours = heroes(b).filter((u) => u.cast && u.tile >= COLS);
    // One voice at a time.
    if (ours.length && !opens) shout(ours[Math.floor(Math.random() * ours.length)].id, 0);
    if (opens) setLine({ text: opens, key: Math.random(), long: true, low: true });
  };
  // They fight on their own for as long as nobody takes over.
  useEffect(() => {
    if (!auto || !mine || busy) return;
    const x = setTimeout(() => {
      setMove(undefined);
      setOrder(undefined);
      setSel(undefined);
      past.current = [];
      const out = autoTurn(b);
      if (!b.over) out.push(...endTurn(b));
      setTheirs(true);
      show(out);
    }, 260);
    return () => clearTimeout(x);
  }, [auto, mine, busy, version]);

  const boss = b.units.find((u) => u.boss && u.side === 1 && u.hp > 0);
  /** You have not seen what it does yet. */
  const fresh = !!boss?.phases.length && boss.phases.length === PHASES[boss.enemy!]?.length;
  const intro = boss && !boss.who && !from ? (raw(`story.boss.${boss.enemy}`) as string[] | undefined) : undefined;
  // Nothing to press before an ordinary fight. The big ones get their moment.
  useEffect(() => { if (!intro && !doors.length) { const x = setTimeout(go, wait); return () => clearTimeout(x); } }, []);

  /** Nobody has to play out what is already won. Not in the first days, when the playing is what is being learned. */
  const theirsNow = useMemo(() => (mine && !busy && !fresh && !!day && day > 6 ? settled(b) : undefined), [version, mine, busy]);
  const next = () => { const n = pickNext(sel); if (n !== undefined) choose(n); };
  /** Nobody needs to watch the fourth goblin make up its mind. */
  const hasten = () => { if (scene.current) scene.current.hurried = true; };
  const swift = () => setSpeed(speed === 1 ? 2 : 1);
  const retreat = () => {
    if (mine && !busy && stayers(b).length) { play("page"); setMoment("toll"); }
    else if (mine && recall(b)) { play("horn"); redraw(); }
    else play("no");
  };
  /** Nobody is made to choose twice: the name is the answer. */
  const stay = (id?: number) => {
    play("click");
    setMoment(undefined);
    if (id === undefined) return;
    past.current = [];
    setAuto(false);
    show(leave(b, id));
  };
  const kit = me?.kit ?? [];
  const since = useRef(performance.now());
  /** With a key, only once there has been time to see what is being asked. */
  const read = () => !doors.length || performance.now() - since.current > 700;
  const doorway = (i: number) => { const d = read() ? doors[i] : undefined; if (d?.open) goBy(d.k, d.who.id); };
  useKeys({
    1: () => (moment ? press(true) : !begun ? read() && go() : kit[0] && arm(kit[0])), 2: () => (moment ? press(false) : !begun ? doorway(0) : kit[1] && arm(kit[1])),
    " ": () => (moment ? (wake(), lieDown()) : theirs || busy ? hasten() : begun ? finishRound() : read() && go()), Enter: () => (moment ? (wake(), lieDown()) : begun ? undefined : read() && go()),
    ...Object.fromEntries([3, 4, 5, 6, 7].map((n) => [String(n), () => !begun ? n === 3 && doorway(1) : kit[n - 1] && arm(kit[n - 1])])),
    Tab: next, q: () => bid("mend"), w: () => bid("again"), e: () => b.potions > 0 && bid("drink"), z: undo, r: retreat, a: () => !b.school && setAuto(!auto), f: () => !b.school && swift(), h: () => begun && setHow(true), "?": () => begun && setHow(true), s: () => theirsNow !== undefined && conclude(),
    Escape: () => (moment === "toll" ? stay() : move || order ? (setMove(undefined), setOrder(undefined)) : setSel(undefined)),
  }, !how && moment !== "hall" && moment !== "door", 0);
  useKeys({ " ": () => hall.current?.onward(), Enter: () => hall.current?.onward() }, moment === "hall", 0);
  const unhow = () => { play("page"); setHow(false); };
  useKeys({ Escape: unhow, h: unhow, "?": unhow, " ": unhow, Enter: unhow }, how, 0);

  // ---- what the board lights up ----
  const winder = alive(later, 1).find((e) => e.great);
  const great = winder?.great;
  // Where the fight changes, it lets go of it as well.
  const stops = winder && great ? Math.min(great.left, winder.hp - Math.round(winder.maxHp * (winder.phases[0]?.at ?? 0))) : 0;
  /** What somebody has begun on one of theirs, and who can still end it this round: whoever is chosen, before anybody else. */
  const ripe = useMemo(() => {
    const out = new Map<number, Unit>();
    if (mine && !busy) for (const u of [...heroes(b)].sort((x, y) => +(y.id === sel) - +(x.id === sel))) if (u.hp > 0 && !u.acted) for (const { v } of opened(b, u)) if (!out.has(v.id)) out.set(v.id, u);
    return out;
  }, [version, sel, mine, busy]);
  const spent = useMemo(() => new Set(mine ? heroes(b).filter((u) => doneFor(b, u)).map((u) => u.id) : []), [version, mine]);
  useEffect(() => {
    const s = scene.current;
    if (!s) return;
    const calm = !mine || busy;
    const foes = alive(later, 1);
    s.light(!begun || theirs ? {} : {
      chosen: me?.hp ? sel : undefined,
      spent,
      set: calm || rising(b) ? [] : later.units.filter((u) => planted(later, u)).map((u) => u.id),
      marked: foes.flatMap((e) => (greatly(e) ? [] : e.intent?.tiles ?? [])),
      rings: great && { safe: great.safe, now: great.at <= b.round },
      lines: calm ? [] : foes.flatMap((e) => (shown?.by.get(e.id) ?? []).map((h) => ({ from: e.id, to: h.to, loud: under?.id === e.id || under?.id === h.to }))),
      walk: steps && !busy ? [...steps.keys()].filter((k) => canStand(steps, k)) : [],
      aim: aims,
      // Whom they could walk up to and strike, before anybody has pointed at them.
      prey: mine && !busy && me && !move && !order ? prey(b, me).map((u) => u.tile) : [],
      scope: mine && !busy && me && move ? scope(b, me, move) : [],
      area: plan?.area,
      kind: move && ["ally", "other", "any"].includes(MOVES[move].aim) ? "help" : "harm",
      path: plan?.path,
      hover: hover !== undefined && (plan || under) ? hover : undefined,
      soon: calm ? undefined : merge(plan?.seen, shown?.hp, b),
    });
  }, [version, sel, move, order, hover, plan, mine, busy, begun, theirs]);

  const goal = setup.keep ? ({ k: "keep" } as const) : setup.mark !== undefined ? ({ k: "mark" } as const) : undefined;
  const lamp = b.units.find((u) => u.lantern);
  const chief = b.order && alive(b, 1).find((u) => u.lead);
  const left = ordersLeft(b);
  const us = heroes(b).filter((u) => out || !u.divine);
  const fine = (all: typeof us) => all.every((u) => u.hp > 0) && all.reduce((n, u) => n + u.hp / u.maxHp, 0) / all.length >= FINE;
  /** Nobody down, and hardly a scratch: worth more at home, for as long as it lasts. */
  const clean = !!quest && quest.kind !== "siege" && quest.order !== "home" && !b.out && b.round > 1 && fine(us.filter((u) => !u.guest));
  const dying = soon && us.filter((u) => u.hp > 0 && (soon.hp.get(u.id) ?? 1) <= 0);
  const last = boss && !boss.phases.some((p) => boss.hp / boss.maxHp > p.at);
  const standing = us.filter((u) => u.hp > 0).length;
  const mood = standing === 1 && us.length > 1 ? -1 : dying?.length || last ? 2 : b.round > 1 || b.units.some((u) => u.hp < u.maxHp) ? 1 : 0;
  // Once it is you, the music has one voice more for everything that has come back.
  const warmth = b.awake ? (Math.min(4, voices) as Heat) : mood;
  useEffect(() => heat(warmth), [warmth]);
  const marked = alive(b, 1).some((e) => e.intent?.tiles && !greatly(e));
  // They strike where they said they would, whoever is standing there by then.
  const hit = (side: 0 | 1, by: 0 | 1) => !!shown && b.units.some((u) => u.side === side && shown.why.get(u.id)?.some((h) => h.from !== undefined && h.from !== u.id && unit(b, h.from)?.side === by));
  const beside = me && !me.acted && b.round > 1 && MOVES[me.kit[0]].melee && foes(b).some((e) => us.some((u) => u !== me && u.hp > 0 && dist(u.tile, e.tile) === 1));
  const wants = (k: Lesson) => !learned.includes(k);
  const acted = us.filter((u) => u.acted && u.hp > 0);
  /** What nobody can do without. */
  const basic: Lesson | undefined = wants("walk") ? "walk"
    : wants("strike") ? (me && prey(b, me).length ? "strike" : idle.length ? "others" : "end")
    : b.school && wants("others") && acted.length && idle.length ? "others"
    : wants("end") && !idle.length ? "end" : undefined;
  /** Then one thing more in a round, and never two: the first of these that is there to be seen. */
  const there: Partial<Record<Lesson, boolean>> = {
    intent: b.round > 1 && hit(0, 1),
    moves: !!b.school && b.round > 2,
    dying: !!dying?.length && left > 0,
    ember: left > 0 && us.some((u) => u.hp > 0 && u.hp / u.maxHp < 0.6),
    great: !!great,
    marked,
    lantern: !!lamp,
    dark: !!b.dark,
    steps: !!b.coming?.some((c) => c.at <= b.round),
    left: !!b.left && !b.left.got,
    bandage: !!day && us.some((u) => bandage(u) > 0),
    ends: !b.school && ripe.size > 0,
    set: hit(1, 0),
    own: hit(1, 1),
    flank: !b.school && !!beside,
    shove: !b.school && b.round > 1 && !!me && !me.acted && me.kit.some((k) => k.startsWith("shove")),
  };
  const quiet = !mine || auto || busy || !!order || b.flame !== undefined;
  const more1 = (Object.keys(there) as Lesson[]).find((k) => there[k] && wants(k));
  if (!quiet && !basic && more1 && taughtNow.current?.round !== b.round) taughtNow.current = { round: b.round, k: more1 };
  const now = taughtNow.current?.round === b.round ? taughtNow.current.k : undefined;
  const lesson = quiet ? undefined : basic ?? (now && there[now] && wants(now) ? now : undefined);
  const you = us.find((u) => u.who === KEEPER);
  const taughtTo = lesson === "ends" ? [...ripe.values()][0] : lesson === "walk" ? you ?? me : me;
  const hint = !mine || busy ? undefined : more ? t("fightUi.lastOfThese") : order ? t(`fightUi.${{ mend: "whoMend", again: "whoAgain", drink: "whoDrink" }[order]}`) : move && me ? (aims.length ? <>{t(MOVES[move].aim === "self" ? "fightUi.onSelf" : "fightUi.where", { move: moveName(move) })}<small>{moveDoes(move, me.atk)}</small></> : t("fightUi.noTarget", { move: moveName(move) })) : undefined;
  const until = b.hold ? b.hold - b.round + 1 : 0;
  const held = t(until > 1 ? "fightUi.hold" : "fightUi.holdLast", { n: until });
  const gate = b.units.some((u) => u.door && !u.lantern);
  const pct = (n: number) => `${n}%`;
  const box = (tile: number): CSSProperties => { const r = tileBox(tile); return { left: pct(r.left), top: pct(r.top), width: pct(r.width), height: pct(r.height) }; };
  const label = (tile: number) => { const u = unitAt(b, tile); return u ? `${nameOf(u)}, ${u.lantern ? t("fightUi.wicks", { n: u.hp }) : unsaid(u) ? t("fightUi.you") : t("fightUi.hp", { n: u.hp, of: u.maxHp })}` : t(`ground.${b.tiles[tile].k}.0`); };
  return (
    <div className={`fight ${!begun && intro ? "film" : ""} ${theirs ? "theirs" : ""} ${moment === "hall" || moment === "door" || moment === "awaken" ? "away" : ""}`} onPointerDown={() => (theirs || busy ? hasten() : !begun && !intro && !doors.length && go())}>
      <div className="tiles" onPointerLeave={() => setHover(undefined)}>
        {Array.from({ length: TILES }, (_, i) => (
          <button key={i} type="button" className="tile" style={box(i)} disabled={!mine} aria-label={label(i)} tabIndex={-1}
            onPointerEnter={(e) => e.pointerType !== "touch" && setHover(i)} onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHover(i)} onContextMenu={(e) => { e.preventDefault(); setMove(undefined); setOrder(undefined); }}
            onClick={(e) => tap(i, (e.nativeEvent as PointerEvent).pointerType === "touch")} />
        ))}
      </div>
      {begun && !busy && !b.over && !line?.long && <div className="chips" aria-hidden="true">{later.units.filter((u) => u.hp > 0 || (plan?.seen?.has(u.id) && unit(b, u.id).hp > 0)).map((u) => <Chip key={u.id} b={later} u={u} soon={shown} calm={plain} name={nameOf} head={scene.current?.headOf(u.id)} seen={plan?.seen?.get(u.id)} ripe={ripe.get(u.id)} mine={ripe.get(u.id)?.id === sel} moved={b.units.find((x) => x.id === u.id)?.tile !== u.tile} />)}{later.units.filter((u) => u.hp > 0 && (b.school || u.who === KEEPER || u.who?.startsWith("shade:"))).map((u) => { const r = tileBox(u.tile); const self = u.who === KEEPER; return <b key={`n${u.id}`} className={`whose ${self ? "you" : u.side ? "them" : ""}`} style={{ left: pct(r.left + r.width / 2), top: pct(r.top + r.height) }}>{self ? t("fightUi.you") : nameOf(u)}</b>; })}{later.coming?.map((c) => { const r = tileBox(c.tile); const on = unitAt(later, c.tile); const n = shown?.met.get(c.u.id); return <span key={`c${c.u.id}`} className={`chip steps ${c.at <= b.round ? "now" : ""}`} style={{ left: pct(r.left + r.width * 0.2), top: pct(r.top + r.height * 1.02) }}><Icon kind={c.at <= b.round && on?.side === 0 && !on.door && !c.held ? "ward" : "boots"} size={1.1} />{c.at - b.round + 1}{!!n && <em className="own">−{n}</em>}</span>; })}{later.left && !later.left.got && (() => { const r = tileBox(later.left.tile); return <span className={`chip find ${soon?.taken ? "mine" : ""}`} style={{ left: pct(r.left + r.width * 0.82), top: pct(r.top + r.height * 1.02) }}><Icon kind={{ chest: "gold", bottle: "bottle", ember: "ember" }[later.left.what]} size={1.1} />{later.left.till - b.round + 1}</span>; })()}</div>}

      <div className="fight-top">
        <div className="fight-name"><b>{name}</b>
          {begun && <span>{t("fightUi.round", { n: b.round })}{b.hold && !gate ? "" : until > 0 ? `. ${held}` : ""}{b.waves.length ? `. ${t("fightUi.waves", { n: b.waves.length })}` : ""}.</span>}
          {begun && (b.flame === undefined || gate || b.awake) && <span className="purpose"><i>{t("fightUi.goal")}</i> {goal?.k === "mark" ? t("fightUi.mark", { name: amid(t(`aim.${about}.1`, { name: whose ?? "" })) }) : out ? t("fightUi.onlyYou") : gate || b.awake ? t(goal?.k === "keep" ? `aim.${about}.2` : "fightUi.door") : b.hold ? held : t("fightUi.goalAll")}.</span>}
          {begun && chief && <span className="warn"> {t(`lead.${b.order}.1`, { name: nameOf(chief) })}</span>}
          {begun && lamp && <span className={b.out || (soon?.hp.get(lamp.id) ?? lamp.hp) < lamp.hp ? "warn" : ""}> {b.out ? t("fightUi.lanternOut") : t("fightUi.lantern", { n: lamp.hp })}</span>}
          {begun && b.left && !b.left.got && <span className={b.round >= b.left.till ? "warn" : ""}> {t(b.round >= b.left.till ? "fightUi.leftLast" : "fightUi.left", { n: b.left.till - b.round + 1 })}</span>}
          {begun && clean && <Tip content={`${t("outcome.greatWhy")}${cold(day ?? 0) && freezes(quest!) ? ` ${t("outcome.greatCold")}` : ""}`}><span className="clean" tabIndex={0}> {t("fightUi.clean")}.</span></Tip>}
          {begun && impatient(b) && <span className="warn"> {t("fightUi.impatient")}</span>}
          {begun && b.dark && !b.out && <span className="unlit"> {t("fightUi.dark")}</span>}
        </div>
        {boss && begun && out === !!b.awake && <div className="boss-bar"><b>{nameOf(boss)}</b><span><i style={{ transform: `scaleX(${boss.hp / boss.maxHp})` }} />{winder && <s style={{ left: `${((winder.hp - stops) / winder.maxHp) * 100}%`, width: `${(stops / winder.maxHp) * 100}%` }} />}{boss.phases.map((p, i) => <u key={i} style={{ left: `${p.at * 100}%` }} />)}</span>{great && !theirs && <p className={great.at <= b.round ? "now" : ""}>{t(`fightUi.${great.safe.length ? "great" : "greatAll"}.${great.at <= b.round ? 1 : 0}`, { move: moveName(great.move), n: stops + winder!.shield })}</p>}{voices > 1 && !!b.met && boss.atk > b.met && <p className="grown">{t("fightUi.grown", { n: Math.round((boss.atk / b.met - 1) * 100) })}</p>}</div>}
        <div className="row">
          {begun && <Button onClick={() => { play("page"); setHow(true); }} title="H" aria-label={t("fightUi.guide")} className="ask">?</Button>}
          {!b.school && <Tip content={t("fightUi.autoTip")}><Button onClick={() => setAuto(!auto)} title="A" aria-pressed={auto} className={`auto ${auto ? "on" : ""}`}>{t("fightUi.auto")}</Button></Tip>}
          {!b.school && <Button onClick={swift} title="F" aria-label={`${t("ui.speed")} ${speed}×`}>{speed}×</Button>}
          {b.flame === undefined && !fresh && (theirsNow === undefined ? <Button className="skip" onClick={conclude}>{t("fightUi.skip")}</Button>
            : <Tip content={t("fightUi.wonTip", { n: Math.round(theirsNow * 100) })}><Button look="ember" className="skip" title="S" onClick={conclude}>{t("fightUi.won")}</Button></Tip>)}
        </div>
      </div>
      {!begun && intro && (
        <div className={`face-off grand ${doors.length ? "asked" : ""}`}>
          <h2>{intro[0]}</h2><p className="under">{intro[1]}</p><p className="said">{intro[2]}</p>
          {doors.length ? <Doors b={b} of={doors} walk={go} by={goBy} /> : <Button look="ember" sound={null} onClick={go} autoFocus>{t("fightUi.begin")}</Button>}
        </div>
      )}
      {!begun && !intro && <div className={`face-off ${doors.length ? "asked" : ""}`}><h2>{name}</h2><p>{where}</p>{!!doors.length && <Doors b={b} of={doors} walk={go} by={goBy} />}</div>}
      {banner && !cut && !line && begun && <p key={banner.key} className={`round-banner s${banner.side}`}>{banner.text}</p>}
      {lesson && !line ? <div className={`coach ${boss ? "low" : ""}`} key={lesson}><b>{t("fightUi.guide")}</b><p>{t(`coach.${lesson === "walk" && !you ? "walkOther" : lesson}`, { name: nameOf(taughtTo ?? us[0]) })}</p></div> : hint && <p className="aim-text">{hint}</p>}
      {told && hover !== undefined && <p key={`${hover}:${nope?.tile === hover ? nope.key : ""}`} className={`nope ${nope?.tile === hover ? "loud" : ""}`} role="status" style={{ left: pct(Math.min(86, Math.max(14, tileBox(hover).left + tileBox(hover).width / 2))), top: pct(tileBox(hover).top + tileBox(hover).height) }}>{t(`why.${no.k}`, { name: no.k === "rising" && under ? nameOf(under) : me ? nameOf(me) : "", n: no.n ?? 0, of: no.of ?? 0, who: no.who ? nameOf(no.who) : "" })}</p>}
      {mine && !busy && <Plate b={b} tile={hover} name={nameOf} plain={plain} unsaid={!voices} soon={shown} ender={under && ripe.get(under.id)} falls={under && later.units.find((u) => u.id === under.id)!.hp <= 0} />}
      {cry && !cut && <p key={cry.key} className="bubble cry" style={{ left: `${cry.x}%`, top: `${cry.y}%` }}><b>{cry.who}</b>{cry.text}</p>}
      {line && <div key={line.key} className={`boss-line ${line.long ? "long" : ""} ${line.low ? "low" : ""} ${line.brings ? "brought" : ""}`} aria-live="polite"><p className="prose">{line.text}</p>{line.brings && <p className="brings"><Icon kind={`m:${MOVES[line.brings].icon}`} size={1.6} />{moveName(line.brings)}{moveTurn(line.brings) && <small>{moveTurn(line.brings)![0]}</small>}</p>}</div>}
      {cut && (
        <div key={cut.key} className={`cut-in ${cut.again ? "again" : ""}`} aria-live="polite" style={{ animationDuration: `${1.1 / speed}s` }}>
          <Portrait a={cut.a} size={cut.again ? 5 : 13} />
          <div><b>{cut.move}</b><span>{words(cut.a)?.battle[1]}</span></div>
        </div>
      )}

      {moment === "hall" && <div className="hall-over" role="group" aria-label={t("story.hall.label")}>{kept(WALKED) && <Button look="plain" onClick={goOut}>{t("story.hall.skip")}</Button>}</div>}
      {moment && moment !== "hall" && moment !== "door" && (
        <div className={`moment ${moment}`} role="dialog" aria-modal="true" aria-label={t(moment === "toll" ? "fightUi.tollTitle" : "move.getUp")}>
          {moment === "toll" ? <><h2>{t("fightUi.tollTitle")}</h2><p className="prose">{t("fightUi.tollText")}</p><div className="row">{stayers(b).map((u) => <button key={u.id} type="button" className="last" onClick={() => stay(u.id)}><Portrait a={{ ...people.find((x) => x.id === u.who)!, wounds: (1 - u.hp / u.maxHp) * 100 }} size={8} /><b>{first(u.name)}</b></button>)}</div><Button look="plain" onClick={() => stay()} autoFocus>{t("fightUi.tollNo")}</Button></>
          : moment === "fallen" ? <><h2>{fill((raw("story.fallen") as string[])[0], { hero: first(lying(b)?.name ?? "") })}</h2>{fill(quest && !walksBehind(quest) ? t("story.fallenFire") : (raw("story.fallen") as string[])[1], { hero: first(lying(b)?.name ?? "") }).split("\n\n").map((x) => <p key={x} className="prose">{x}</p>)}<div className="row"><Button look="ember" sound={null} onClick={() => answer(true)}>{t("story.getUp")}</Button><Button look="plain" onClick={() => answer(false)}>{t("story.hush")}</Button></div></>
          : moment === "awaken" ? <>{(raw("story.awaken") as string[])[0].split("\n\n").map((x) => <p key={x} className="prose">{x}</p>)}<Button look="ember" sound={null} onClick={wake} autoFocus>{t("move.getUp")}</Button></> : <><p className="prose">{t("story.given")}</p><Button look="plain" onClick={lieDown}>{t("ui.continueBtn")}</Button></>}
        </div>
      )}

      {how && (
        <div className="how" role="dialog" aria-modal="true" aria-label={t("fightUi.guide")} onClick={unhow}>
          <div onClick={(e) => e.stopPropagation()}>
            <h2>{t("fightUi.guide")}</h2>
            <ul>{GUIDE.map((k) => <li key={k}><i className={`sample s-${k}`} aria-hidden="true">{{ turn: "1, 2", means: "12", hurt: "−8", own: "−8", set: "‹ ›" }[k as string]}{k === "skull" && <Icon kind="skull" size={1.4} />}</i><p>{t(`guide.${k}`)}</p></li>)}</ul>
            <Button onClick={unhow} autoFocus>{t("fightUi.close2")}</Button>
          </div>
        </div>
      )}

      {out && !voices ? <div className="fight-bottom lone">{mine && !busy && rising(b) && <Button look="ember" sound={null} onClick={strike} autoFocus>{moveName("oneBlow")}</Button>}</div> : <div className="fight-bottom">
        <div className={`fighters n${us.length} ${us.length > 7 ? "crowd" : ""}`} style={us.length > 10 ? { gridTemplateColumns: `repeat(${Math.ceil(us.length / 2)}, auto)` } : undefined}>
          {us.map((u) => {
            const a = people.find((x) => x.id === u.who)!;
            const full = u.maxHp + (u.carried ?? 0);
            const p = u.hp / full;
            const fate = shown?.hp.get(u.id) ?? u.hp;
            const legs = u.hp > 0 && mayWalk(b, u);
            const hands = !u.acted && !u.st.stun;
            return (
              <button key={u.id} type="button" className={`fighter ${u.hp <= 0 ? "out" : ""} ${u.id === sel ? "on" : ""} ${spent.has(u.id) ? "spent" : ""} ${mine && !busy && u.hp > 0 && fate <= 0 ? "dying" : ""}`} disabled={u.hp <= 0} aria-label={unsaid(u) ? u.name : `${u.name}, ${t("fightUi.hp", { n: u.hp, of: u.maxHp })}`} onClick={() => tap(u.tile)}>
                <Portrait a={{ ...a, wounds: (1 - p) * 100 }} size={us.length > 10 ? 2.3 : us.length > 7 ? 2.7 : us.length > 4 ? 3.4 : 4.6} />
                <b>{first(u.name)}</b>
                <span className="bar hp"><i style={{ transform: `scaleX(${p})` }} />{bandage(u) > 0 && <s style={{ left: `${p * 100 - (bandage(u) / full) * 100}%`, width: `${(bandage(u) / full) * 100}%` }} />}{u.shield > 0 && <u style={{ transform: `scaleX(${Math.min(1, u.shield / full)})` }} />}{!!u.carried && <q style={{ width: `${(u.carried / full) * 100}%` }} />}</span>
                <small>{unsaid(u) ? "\u00a0" : `${u.hp}/${u.maxHp}`}</small>
                {u.who === KEEPER && <em className="you">{t("fightUi.you")}</em>}
                {mine && u.hp > 0 && <span className="can"><i className={legs ? "" : "no"} title={t(legs ? "fightUi.walked" : "fightUi.noWalk")}><Icon kind="boots" size={1.1} /></i><i className={hands ? "" : "no"} title={t(hands ? "fightUi.acts" : "fightUi.noAct")}><Icon kind="m:sword" size={1.1} /></i></span>}
              </button>
            );
          })}
        </div>
        <div className="doing">
          {me && me.hp > 0 && mine ? (
            <>
              <p><b>{me.name}</b><span>{t("fightUi.steps", { n: mayWalk(b, me) ? me.steps : 0 })}</span>{Object.keys(me.st).filter((s) => me.st[s as keyof Unit["st"]]).map((s) => <i key={s} className={`st ${s}`}>{t(`status.${s}.0`)}</i>)}{me.ward && <i className="st brace">{t("move.ward")}</i>}</p>
              <div className="moves">
                {kit.map((id, i) => {
                  // What you could do at the very end is not there until it is the end.
                  if (!taught(b, me, id) || (MOVES[id].low && !ending(b, me.side))) return null;
                  const wait = cooldown(me, id);
                  const gone = spentMove(me, id);
                  return (
                    <Tip key={id} content={<MoveText k={id} atk={me.atk} extra={t("fightUi.key", { key: i + 1 })} no={gone || ready(b, me, id) ? undefined : wait ? t("fightUi.wait", { n: wait }) : me.acted && !MOVES[id].free ? t("fightUi.noAct") : undefined} />}>
                      <button type="button" className={`move ${move === id ? "on" : ""} ${MOVES[id].once ? "sig" : ""} ${MOVES[id].free ? "free" : ""} ${id.includes("~") ? "grown" : ""}`} disabled={!ready(b, me, id)} onClick={() => arm(id)}>
                        <kbd>{i + 1}</kbd><Icon kind={`m:${MOVES[id].icon}`} size={2.7} /><span>{moveName(id)}</span>{(wait > 0 || gone) && <em>{gone ? t("fightUi.used") : wait}</em>}
                        {b.school && b.round > 1 && i >= (SCHOOL[b.round - 2] ?? 99) && <em className="fresh">{t("fightUi.fresh")}</em>}
                      </button>
                    </Tip>
                  );
                })}
              </div>
            </>
          ) : <p className="quiet">{mine ? t(idle.length ? "fightUi.who" : "fightUi.doneAll") : begun ? t("fightUi.theirs") : ""}</p>}
        </div>
        {b.school && b.round < SCHOOL_EMBER ? <span /> : <div className="orders">
          <div className="ember-count" aria-label={`${t("ui.embers")}: ${left}`}>{Array.from({ length: Math.max(b.embers + b.freeOrders, left) }, (_, i) => <Icon key={i} kind={i < left ? "ember" : "emberOut"} size={1.4} />)}</div>
          <div className="row">
            {(["mend", "again"] as const).filter((o) => o === "mend" || again).map((o) => <Tip key={o} content={<><b>{t(`fightUi.${o}.0`)}</b><span className="line">{t(`fightUi.${o}.1`)}</span><small>{t("fightUi.key", { key: o === "mend" ? "Q" : "W" })}</small></>}><button type="button" className={`move ${order === o ? "on" : ""}`} disabled={!mine || left <= 0} onClick={() => bid(o)}><Icon kind={o === "mend" ? "m:mend" : "m:again"} size={2.4} /><span>{t(`fightUi.${o}.0`)}</span></button></Tip>)}
            {b.potions > 0 && <Tip content={<><b>{t("fightUi.drink.0")}</b><span className="line">{t("fightUi.drink.1", { n: Math.round(b.brew * 100) })}</span><small>{t("fightUi.key", { key: "E" })}</small></>}><button type="button" className={`move ${order === "drink" ? "on" : ""}`} disabled={!mine || bottlesLeft(b) <= 0 || b.sip === b.round} onClick={() => bid("drink")}><Icon kind="bottle" size={2.4} /><span>{t("fightUi.drink.0")}</span><em>{bottlesLeft(b)}</em></button></Tip>}
          </div>
        </div>}
        <div className="ends">
          <Button look="ember" sound={null} className={`end-round ${mine && !idle.length ? "now" : ""}`} disabled={!mine || busy || auto} onClick={finishRound}>{sure ?? t("fightUi.end")}</Button>
          <div className="row">
            <button type="button" className="link" disabled={!mine || !past.current.length} onClick={undo} title="Z">{t("fightUi.undo")}</button>
            {quest?.order === "done" && <small className="stays">{t("fightUi.doneTip")}</small>}
            {!b.noRecall && <Tip content={t(b.toll ? "fightUi.tollTip" : quest?.order === "home" ? "fightUi.homeTip" : "fightUi.retreatTip")}><button type="button" className={`link ${b.leaving ? "warn" : ""}`} disabled={!mine} onClick={retreat}>{t(b.leaving ? "fightUi.stay" : "fightUi.retreat")}</button></Tip>}
          </div>
        </div>
      </div>}
    </div>
  );
}
function trail(r: ReturnType<typeof reach>, tile: number) {
  const out: number[] = [];
  for (let k = tile; k >= 0 && out.length < TILES; k = r.get(k)!.from) out.unshift(k);
  return out;
}
/** Health after the move being considered, and after everything that would follow it. */
function merge(seen: ReturnType<typeof preview> | undefined, end: Map<number, number> | undefined, b: Battle) {
  const out = new Map<number, number>();
  for (const u of b.units) {
    const n = Math.min(seen?.get(u.id)?.hp ?? u.hp, end?.get(u.id) ?? u.hp);
    if (n < u.hp) out.set(u.id, n);
  }
  return out;
}

/** What is going to take the most out of somebody: one of the other side, one of their own, or a thing. */
function reason(b: Battle, u: Unit, all: Harm[] = []): "foe" | "back" | "own" | Harm["cause"] | undefined {
  const h = [...all].sort((p, q) => q.n - p.n)[0];
  // Whoever is not on the board yet comes in from the other side.
  return !h ? undefined : h.from === undefined || h.from === u.id ? h.cause : (unit(b, h.from)?.side ?? 1 - u.side) === u.side ? "own" : u.side ? "back" : "foe";
}
/** Over their heads: what they mean to do, or what is about to be done to them. A loss always has a minus, and says what by unless a red line does. */
function Chip({ b, u, soon, head, seen, moved, ripe, mine, calm, name }: { b: Battle; u: Unit; soon?: ReturnType<typeof forecast>; head?: { x: number; y: number }; seen?: Seen; moved: boolean; /** Who can end what is on it, and whether that is whoever is chosen. */ ripe?: Unit; mine: boolean; /** Not a word yet about what they mean to do. */ calm?: boolean; name(u: Unit): string }) {
  if (!head) return null;
  const at = { left: `${head.x}%`, top: `${head.y}%` };
  if (seen && (seen.n || seen.heal)) return <span className={`chip dealt ${seen.hp <= 0 ? "kills" : ""}`} style={at}>{seen.n ? `−${seen.n}` : `+${seen.heal}`}{seen.ended ? <small>{t(`ends.${seen.ended}.said`)}</small> : seen.with ? <small>{t("fightUi.with", { name: seen.with.split(" ")[0] })}</small> : seen.flank && <small>{t("fightUi.flanked")}</small>}{seen.hp <= 0 && <Icon kind="skull" size={1.3} />}</span>;
  if (calm) return null;
  const lost = soon?.lost.get(u.id) ?? 0;
  const gone = !!lost && (soon!.hp.get(u.id) ?? 1) <= 0;
  const by = reason(b, u, soon?.why.get(u.id));
  const says = lost && by && by !== "foe" ? <small>{t(`fightUi.by.${by}`)}</small> : null;
  if (u.side === 0) return lost ? <span className={`chip hurt ${gone && !moved ? "kills" : ""}`} style={at}>−{lost}{says}{gone && !moved && <Icon kind="skull" size={1.3} />}</span> : null;
  const own = lost ? <em className="own">−{lost}{says}{gone && <Icon kind="skull" size={1.2} />}</em> : null;
  const open = ripe?.path && <i className={`ripe ${mine ? "mine" : ""}`}><Icon kind={`m:${MOVES[PATH[ripe.path].move].icon}`} size={1.2} /></i>;
  if (!u.intent) return <span className={`chip ${own ? "means" : "idle"}`} style={at}>{open}{own ?? "z"}</span>;
  const all = soon?.by.get(u.id) ?? [];
  const ours = all.filter((x) => unit(b, x.to).side === 0 && x.n);
  const n = ours.reduce((k, x) => k + x.n, 0);
  return <span className={`chip means ${n ? "" : "far"} ${u.intent.tiles ? "big" : ""}`} style={at}>{open}<Icon kind={`m:${MOVES[u.intent.move].icon}`} size={1.3} />{n || ""}{ours.length === 1 && <small>{name(unit(b, ours[0].to))}</small>}{own}</span>;
}

/** Everything there is to know about whoever, or whatever, is under the pointer. */
function Plate({ b, tile, name, soon, falls, ender, plain, unsaid }: { /** Nothing has come back to you yet. */ unsaid?: boolean; /** The first round of the first fight: who it is, and no more. */ plain?: boolean; ender?: Unit; b: Battle; tile?: number; name(u: Unit): string; soon?: ReturnType<typeof forecast>; falls?: boolean }) {
  if (tile === undefined) return null;
  const u = unitAt(b, tile);
  const g = b.tiles[tile];
  // Never over yours: under the buttons, or down in the corner if that is where you are looking.
  const side = xOf(tile) > 5 && yOf(tile) < 3 ? "low" : "right";
  const left = b.left && !b.left.got && b.left.tile === tile && <p className="land"><b>{t(`fightUi.lying.${b.left.what}`)}.</b> {t("fightUi.lyingWhy", { n: b.left.till })}</p>;
  const heard = b.coming?.find((c) => c.tile === tile);
  const steps = heard && <p className="land"><b>{t("fightUi.steps1")}.</b> {t(heard.held ? "fightUi.stepsHeld" : "fightUi.stepsWhy", { foe: low(name(heard.u)), n: heard.at - b.round + 1 })}</p>;
  const under = g.fire ? "fire" : g.trap ? "trap" : g.k;
  const ring = b.units.find((e) => e.hp > 0 && e.great?.safe.includes(tile))?.great;
  const safe = ring && <p className="land"><b>{t("fightUi.ring.0")}.</b> {t("fightUi.ring.1", { move: moveName(ring.move) })}</p>;
  const land = under !== "open" && <p className="land"><b>{t(`ground.${under}.0`)}.</b> {t(`ground.${under}.1`, { n: g.fire ?? 0 })}</p>;
  if (!u) return land || left || steps || safe ? <div className={`plate ${side}`}>{safe}{steps}{left}{land}</div> : null;
  const quirks: Mods = u.enemy ? (ENEMIES[u.enemy].mods ?? {}) : u.cast ? CAST[u.cast].quirk : {};
  const at = u.side === 1 && u.intent ? u.intent : undefined;
  // They may be thinking of somebody who is only there if you go through with it.
  const hits = (soon?.by.get(u.id) ?? []).filter((h) => b.units.some((x) => x.id === h.to));
  const harm = soon?.why.get(u.id) ?? [];
  if (plain) return <div className={`plate ${side}`}><header>{u.enemy ? <span className="foe"><Foe k={u.enemy} scale={0.055} /></span> : null}<div><b>{name(u)}</b><small>{t("fightUi.hp", { n: u.hp, of: u.maxHp })}</small></div></header>{land}</div>;
  return (
    <div className={`plate ${side}`}>
      <header>{u.enemy && !u.door ? <span className="foe"><Foe k={u.enemy} scale={0.055} /></span> : null}<div><b>{name(u)}</b><small>{u.divine && unsaid ? "" : u.lantern ? t("fightUi.wicks", { n: u.hp }) : t("fightUi.hp", { n: u.hp, of: u.maxHp })}{u.shield > 0 && `, ${t("fightUi.shield", { n: u.shield })}`}{!u.door && !(u.divine && unsaid) && `, ${t("fightUi.steps", { n: u.move })}`}</small></div></header>
      {u.lantern && <p>{t("fightUi.wicksWhy")}</p>}
      {!!u.carried && <p>{t("fightUi.carried", { n: u.carried })}</p>}
      {!!b.back && u.enemy === "you" && <p>{t(`fightUi.light.${u.used.includes("dazzled") ? 1 : 0}`)}</p>}
      {u.side === 0 && bandage(u) > 0 && <p>{t("fightUi.bandage", { n: bandage(u) })}</p>}
      {at && <p className="intent"><Icon kind={`m:${MOVES[at.move].icon}`} size={1.3} />{greatly(u) ? moveName(at.move) : at.tiles ? t("fightUi.onGround", { move: moveName(at.move) }) : at.to === undefined || at.to === u.id ? moveName(at.move) : t("fightUi.onWhom", { move: moveName(at.move), who: name(unit(b, hits[0]?.to ?? at.to)) })}</p>}
      {at && !falls && !hits.length && MOVES[at.move].aim === "foe" && <p>{t("fightUi.tooFar")}</p>}
      {harm.length > 0 && <div className="harm"><p>{t("fightUi.loses", { n: soon!.lost.get(u.id) ?? 0 })}</p><ul>{harm.map((h, i) => { const from = h.from === undefined ? undefined : unit(b, h.from); const by = reason(b, u, [h])!; return <li key={i}>{t(`fightUi.because.${from || !["foe", "back", "own"].includes(by) ? by : "blow"}`, { n: h.n, name: from ? name(from) : "" })}</li>; })}</ul></div>}
      {u.side === 1 && !at && <p className="intent">{t("fightUi.nothing")}</p>}
      {b.heard?.by === u.id && unit(b, b.heard.to).hp > 0 ? <p>{t(`heard.smart.${b.heard.how}`, { who: name(unit(b, b.heard.to)) })}</p> : u.enemy && !u.door && !u.boss && <p>{t(`fightUi.smart.${ENEMIES[u.enemy].smart === "door" && !b.units.some((x) => x.door && !x.kept && !x.lantern && x.hp > 0) ? "near" : ENEMIES[u.enemy].smart}`)}</p>}
      {u.side === 0 && u.cls && getState().game!.day <= 6 && <p>{t(`fightUi.class.${u.cls}`)}</p>}
      {(u.armor > 0 || u.dodge > 0) && <p>{[u.armor > 0 && t("fightUi.armor", { n: u.armor }), u.dodge > 0 && t("fightUi.dodge", { n: u.dodge })].filter(Boolean).join(". ")}</p>}
      {u.side === 1 && modLines({ ...quirks, dodge: 0 }).map((l) => <p key={l}>{l}</p>)}
      {(Object.keys(u.st) as (keyof Unit["st"])[]).filter((s) => u.st[s]).map((s) => <p key={s} className={`st ${s}`}><b>{t(`status.${s}.0`)}.</b> {t(`status.${s}.1`)}{ender?.path && ENDS[ender.path]!.of.includes(s) && <> {t("ends.can", { name: name(ender) })}</>}</p>)}
      {safe}
      {steps}
      {left}
      {land}
    </div>
  );
}
