import { ENEMIES } from "../content/world";
import { bondOf, BOND_FRIEND, ownMods } from "./people";
import type { Adventurer, Game, Quest } from "./types";

/** Under this it is not worth saying. */
const WORTH = 10;
export type Suit = { k: "beast" | "dead" | "great" | "owed" | "frenzy"; n?: number };
/** What is already true of somebody that matters for this notice, and not for the next one. Nothing here changes anything. */
export function suits(g: Game, q: Quest, a: Adventurer): Suit[] {
  const m = ownMods(a);
  const met = new Set(q.enemies.map((e) => ENEMIES[e].faction));
  const out: Suit[] = [];
  if ((m.vsBeast ?? 0) >= WORTH && (met.has("beast") || met.has("frost"))) out.push({ k: "beast", n: m.vsBeast });
  if ((m.vsUndead ?? 0) >= WORTH && (met.has("undead") || met.has("dark"))) out.push({ k: "dead", n: m.vsUndead });
  if ((m.vsBoss ?? 0) >= WORTH && q.boss) out.push({ k: "great", n: m.vsBoss });
  if (q.owed && bondOf(g, a.id, q.owed.who) >= BOND_FRIEND) out.push({ k: "owed" });
  if (a.corruption >= 40) out.push({ k: "frenzy" });
  return out;
}
