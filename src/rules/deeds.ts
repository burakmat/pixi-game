import { TRAITS } from "../content/people";
import type { Battle } from "./battle";
import { isKeeper } from "./people";
import { chance, pick } from "./rng";
import type { Adventurer, Game } from "./types";

/** What was seen of somebody in a fight. */
export type Seen = Partial<Record<"lastUp" | "giantFeller" | "held" | "tookIt" | "broughtBack" | "notAMark", true>>;
export function seenOf(b: Battle, id: string): Seen {
  const all = b.units.filter((x) => x.side === 0 && !x.door && !x.guest);
  const u = all.find((x) => x.who === id)!;
  const out: Seen = {};
  if (u.hp <= 0) return out;
  if (all.length > 2 && all.every((x) => x === u || x.hp <= 0)) out.lastUp = true;
  if (u.slew) out.giantFeller = true;
  if ((u.took ?? 0) >= u.maxHp * 2) out.held = true;
  if (u.used.includes("sworn") && all.some((x) => x !== u && x.hp > 0 && x.sworn.includes(u.id))) out.tookIt = true;
  if (u.brought) out.broughtBack = true;
  if (u.kills > 3 && !u.took) out.notAMark = true;
  return out;
}
const have = (a: Adventurer, k: "deed" | "scar") => a.traits.filter((t) => TRAITS[t]?.earned === k).length;
/** So many of them come home with something that stays. */
const SCAR = 15;
const REST = 3;
/** One thing a fight, at most, and not every night: what everybody is known for, nobody is known for. */
export function known(g: Game, all: { a: Adventurer; down: boolean; seen?: Seen }[], win: boolean): { who: string; trait: string } | undefined {
  for (const { a, down } of all) {
    if (!down || isKeeper(a) || have(a, "scar") || !chance(g, SCAR)) continue;
    const trait = pick(g, ["badHand", "cough", ...(a.cast === "elowen" ? [] : ["oneEye"]), ...(a.race === "dwarf" || a.traits.includes("slow") ? [] : ["limp"])]);
    a.traits.push(trait);
    return { who: a.name, trait };
  }
  if (!win || g.day - (g.flags.deed ?? -9) < REST) return undefined;
  for (const k of ["lastUp", "giantFeller", "held", "tookIt", "broughtBack", "notAMark"] as const) {
    const who = all.find(({ a, seen }) => seen?.[k] && have(a, "deed") < 2 && !a.traits.includes(k));
    if (!who) continue;
    who.a.traits.push(k);
    g.flags.deed = g.day;
    return { who: who.a.name, trait: k };
  }
  return undefined;
}
