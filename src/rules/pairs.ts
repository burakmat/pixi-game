import { ENDS, type EndId } from "../content/ends";
import { MOVES, type Status } from "../content/moves";
import type { PathId } from "../content/paths";
import { kitOf } from "./kit";
import { ownMods } from "./people";
import type { Adventurer } from "./types";

/** What somebody can put on one of them again and again: not the one thing they do once a fight. */
export function begins(a: Adventurer): Set<Status> {
  const out = new Set<Status>();
  const kit = kitOf(a).map((k) => MOVES[k]).filter((x) => !x.once);
  for (const x of kit) for (const e of x.does) {
    if (e.e === "set" && !e.on) out.add(e.s);
    if (e.e === "lay" && e.tile === "trap") out.add("root");
  }
  const m = ownMods(a);
  // Only what is thrown burns.
  if (m.burn && kit.some((x) => !x.melee && x.does.some((e) => e.e === "hit"))) out.add("burn");
  if (m.poison) out.add("poison");
  if ((m.slow ?? 0) >= 25) out.add("slow");
  return out;
}
/** Who in this party ends what who begins. One line for each who can end something, and nothing for what nobody there begins. */
export function pairsOf(party: Adventurer[]): { k: EndId; a: Adventurer; b: Adventurer }[] {
  return party.flatMap((b) => {
    const e = b.path && ENDS[b.path];
    const a = e && party.find((x) => x !== b && e.of.some((s) => begins(x).has(s)));
    return a ? [{ k: e.k, a, b }] : [];
  });
}
/** The way somebody goes who can end this. */
export const enderOf = (s: Status) => (Object.keys(ENDS) as PathId[]).find((p) => ENDS[p]!.of.includes(s));
