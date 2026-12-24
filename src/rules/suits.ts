import { ENEMIES } from "../content/world";
import { bondOf, BOND_FRIEND, ownMods } from "./people";
import type { Adventurer, Game, Quest } from "./types";

/** Under this it is not worth saying. */
const WORTH = 10;
export type Suit = { k: "more" | "owed"; n?: number };
/** What is already true of somebody that matters for this notice, and not for the next one. Nothing here changes anything. */
export function suits(g: Game, q: Quest, a: Adventurer): Suit[] {
  const m = ownMods(a);
  const met = new Set(q.enemies.map((e) => ENEMIES[e].faction));
  const out: Suit[] = [];
  const more = Math.max(met.has("beast") || met.has("frost") ? m.vsBeast ?? 0 : 0, met.has("undead") || met.has("dark") ? m.vsUndead ?? 0 : 0, q.hollowId || (q.boss && ENEMIES[q.boss]) ? m.vsBoss ?? 0 : 0);
  if (more >= WORTH) out.push({ k: "more", n: more });
  if (q.owed && bondOf(g, a.id, q.owed.who) >= BOND_FRIEND) out.push({ k: "owed" });
  return out;
}
