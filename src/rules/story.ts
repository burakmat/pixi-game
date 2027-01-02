import { BEATS, CLUES, CLUES_NEEDED, RIGHT_ANSWER, type Answer, type Door } from "../content/story";
import { isKeeper, KEEPER } from "./people";
import { pick } from "./rng";
import { TRAITS } from "../content/people";
import { please } from "./outside";
import type { Adventurer, Game, Pending } from "./types";

export const isOpen = (g: Pick<Game, "flags">, door: Door) => !!g.flags[`open:${door}`];
export const hasClue = (g: Pick<Game, "flags">, clue: string) => !!g.flags[`clue:${clue}`];
/** How much of the thirteenth flame you have used. It grows with use, in you and in what is coming. */
export const flame = (g: Pick<Game, "flags">) => (g.flags.flame ?? 0) + (g.flags.byHand ?? 0) / HANDFULS;
/** So many embers out of the fire with your own hand come to one thing said in that voice. */
const HANDFULS = 3;

/** The first thing anyone does. Until then there is a dark room, and nothing else to press. */
export function light(g: Game): boolean {
  if (g.flags.lit) return false;
  g.flags.lit = 1;
  g.pending.push({ t: "event", event: "firstFire" });
  return true;
}

/** At most one scene of the main story a day, in the order they are written. */
export function tellStory(g: Game): boolean {
  for (const b of BEATS) {
    if (g.day < b.day || g.seen.includes(b.event) || (b.until && g.day > b.until) || (b.when && !b.when(g))) continue;
    const e: Extract<Pending, { t: "event" }> = { t: "event", event: b.event };
    if (b.hero) {
      const from = b.hero === "dead" ? lendable(g) : g.roster.filter((a) => !isKeeper(a) && !a.questId && a.corruption < 100 && (b.hero === "home" || a.corruption >= 25));
      if (!from.length) continue;
      e.hero = b.hero === "home" ? from.reduce((x, y) => (y.corruption > x.corruption ? y : x)).id : pick(g, from).id;
    }
    g.seen.push(b.event);
    g.pending.push(e);
    return true;
  }
  return false;
}
/** Those who died and stayed dead. */
export const lendable = (g: Game): Adventurer[] => g.fallen.filter((f) => f.cause === "battle" && f.day > 0).map((f) => f.who);

/** The black in your leg, as far as anybody can see it: to the knee, over it, and to the hip. */
const LEG = { over: 44, hip: 5 };
export const legOf = (g: Pick<Game, "day" | "flags">): 0 | 1 | 2 => (flame(g) >= LEG.hip ? 2 : g.day >= LEG.over ? 1 : 0);

/** From this night on, if one of yours falls, you will find that you know what to say, wherever you are. */
const VOICE_FROM = 15;
export const mayCall = (g: Game) => g.day >= VOICE_FROM && !g.flags.calledUp
  // Asked already, or Aeris is not at home to open the door to you afterwards.
  && !["wishRaise", "aerisAsks", "aerisFinds"].some((e) => g.seen.includes(e));
/** What it costs, each time. */
function spoken(g: Game) {
  g.flags.flame = (g.flags.flame ?? 0) + 1;
  // The order feels it in its lamps. The College measures it.
  please(g, "temple", -8);
  please(g, "college", 6);
}
const gotUp = (a: Adventurer): Adventurer => ({ ...a, traits: [...a.traits.filter((t) => TRAITS[t]?.good), "raised"], loyalty: 100, corruption: 0 });
/** You said it in the middle of a fight, in front of everybody. */
export function calledUp(g: Game, id: string) {
  spoken(g);
  g.flags.calledUp = 1;
  g.roster = g.roster.map((a) => (a.id === id ? gotUp(a) : a));
}
export type WishId = "quiet" | "raise" | "lighten";
/** You say it, in that voice, and it is so. */
export function wish(g: Game, id: WishId, hero?: string) {
  spoken(g);
  if (id === "lighten") {
    // It has to go somewhere, and there is only one leg in the house that has room for it.
    for (const a of g.roster) a.corruption = 0;
  } else if (id === "raise") {
    const f = g.fallen.findLast((x) => x.who.id === hero);
    if (!f) return;
    g.fallen = g.fallen.filter((x) => x !== f);
    g.roster.push({ ...gotUp(f.who), wounds: 0, questId: undefined, gear: { ...f.who.gear } });
  }
}
export const isRaised = (a: Adventurer) => a.traits.includes("raised");

export const cluesFound = (g: Pick<Game, "flags">) => CLUES.filter((c) => hasClue(g, c)).length;

/** Writing in the back of the book. */
export function answer(g: Game, a: Answer): boolean {
  if (!isOpen(g, "question") || g.flags.answered || g.flags.asked === g.day || g.pending.length || cluesFound(g) < CLUES_NEEDED) return false;
  g.flags.asked = g.day;
  if (a === RIGHT_ANSWER) g.flags.answered = 1;
  g.pending.push({ t: "event", event: a === RIGHT_ANSWER ? "answerRight" : "answerWrong" });
  return true;
}

/** Hands enough to carry it: people who would stay, in a house where nothing is being kept from her. */
export const HANDS = 6;
export const hands = (g: Pick<Game, "roster">) => g.roster.filter((a) => a.id !== KEEPER && a.loyalty >= 60).length;
