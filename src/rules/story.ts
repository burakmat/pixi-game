import { BEATS, CLUES, CLUES_NEEDED, RIGHT_ANSWER, type Answer, type Door } from "../content/story";
import { isKeeper, taint } from "./people";
import { pick } from "./rng";
import { TRAITS } from "../content/people";
import { please } from "./outside";
import type { Adventurer, Game, Pending } from "./types";

export const isOpen = (g: Pick<Game, "flags">, door: Door) => !!g.flags[`open:${door}`];
export const hasClue = (g: Pick<Game, "flags">, clue: string) => !!g.flags[`clue:${clue}`];
export const steps = (g: Pick<Game, "flags">) => g.flags.steps ?? 0;

/** The first thing anyone does. Until then there is a dark room, and nothing else to press. */
export function light(g: Game): boolean {
  if (g.flags.lit) return false;
  g.flags.lit = 1;
  g.pending.push({ t: "event", event: "marraFire" });
  return true;
}

/** At most one scene of the main story a day, in the order they are written. */
export function tellStory(g: Game): boolean {
  if (g.flags.after) return false;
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

export function strike(g: Game, id: "quiet" | "borrowed" | "lighten" | "woman", hero?: string) {
  g.flags.steps = steps(g) + 1;
  // The order hears about these things. So does the College, and it takes notes.
  please(g, "temple", -12);
  please(g, "college", 6);
  if (id === "lighten") {
    // Even she cannot do anything about the leg.
    for (const a of g.roster) taint(a, 0);
    g.flags.lostCoal = 1;
  } else if (id === "woman") g.flags.marraGone = g.flags.half = 1;
  else if (id === "borrowed") {
    const f = g.fallen.findLast((x) => x.who.id === hero);
    if (!f) return;
    g.fallen = g.fallen.filter((x) => x !== f);
    const traits = [...f.who.traits.filter((t) => TRAITS[t]?.good), "borrowed"];
    g.roster.push({ ...f.who, traits, loyalty: 100, corruption: 0, wounds: 0, questId: undefined, gear: {}, pay: 0 });
  }
}
export const isBorrowed = (a: Adventurer) => a.traits.includes("borrowed");

export const cluesFound = (g: Pick<Game, "flags">) => CLUES.filter((c) => hasClue(g, c)).length;

/** Writing in the back of the book. She reads it the same night. */
export function answer(g: Game, a: Answer): boolean {
  if (!isOpen(g, "question") || g.flags.answered || g.flags.asked === g.day || g.pending.length || cluesFound(g) < CLUES_NEEDED) return false;
  g.flags.asked = g.day;
  if (a === RIGHT_ANSWER) g.flags.answered = 1;
  g.pending.push({ t: "event", event: a === RIGHT_ANSWER ? "answerRight" : "answerWrong" });
  return true;
}
