import { HEARD, HEARD_BY, STANDS } from "../content/heard";
import { TRAITS } from "../content/people";
import { RING } from "../content/powers";
import { bondOf, BOND_FRIEND, isKeeper } from "./people";
import { gave } from "./pleas";
import type { Adventurer, Game, Quest } from "./types";

/** How far somebody's name has got: a weapon with one of its own, a story that is over, and what they were seen to do. */
export const fame = (a: Adventurer) => (gave(a, "song") || gave(a, "dead") ? 0 : (a.word?.k === "song" ? HEARD.song : 0) + told(a));
const told = (a: Adventurer) =>
  (a.gear.weapon?.named ? HEARD.blade : 0) + (a.ended ? HEARD.story : 0) + a.traits.reduce((n, t) => n + (TRAITS[t]?.earned === "deed" ? HEARD.deed : TRAITS[t]?.earned === "scar" ? HEARD.scar : 0), 0);
export interface Heard { who: string; how: "after" | "round"; /** Who has heard, for the words. */ line: string }
/** Which of them the one in charge over there knows by name, and what it means to do about it. */
export function heardOf(g: Pick<Game, "bonds">, q: Quest, party: Adventurer[]): Heard | undefined {
  const all = party.filter((a) => !isKeeper(a));
  const best = (f: (a: Adventurer) => number, least: number) => all.filter((a) => f(a) >= least).sort((x, y) => f(y) - f(x) || y.xp - x.xp || (x.id < y.id ? -1 : 1))[0];
  if (q.hollowId) {
    const a = best((x) => bondOf(g, x.id, q.hollowId!), BOND_FRIEND);
    return a && { who: a.id, how: "after", line: "hollow" };
  }
  const line = q.kind === "boss" && HEARD_BY.includes(q.boss!) ? q.boss! : q.kind === "tourney" && RING[q.title].day >= HEARD.ring ? "ring" : undefined;
  const a = line && best(fame, HEARD.least);
  return !a || !line ? undefined : { who: a.id, how: !a.gear.weapon?.named && a.traits.some((t) => STANDS.includes(t)) ? "round" : "after", line };
}
