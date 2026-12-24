import type { Adventurer, ClassId, Mods, StatKey } from "../rules/types";
import { CLASS } from "./people";

/** How much of a thing somebody has to have in them, by themselves, before it is good for something their calling never taught them. */
export const KNACK_AT = [8, 14];
/** What it is good for then, first and second. */
export const KNACKS: Partial<Record<StatKey, [Mods, Mods]>> = {
  str: [{ armor: 10, stunResist: 60 }, { holds: 1, armor: 10 }],
  dex: [{ move: 1 }, { light: 1 }],
  int: [{ opening: 40 }, { mana: 30 }],
  fai: [{ corruptPct: -35, startShield: 8 }, { warded: 1 }],
  cha: [{ check: 3, luck: 1 }, { partyDmg: 5 }],
};
/** Not what they live by: that pays for itself. */
export const knacksFor = (cls: ClassId, stat: StatKey) => (stat === CLASS[cls].main || stat === CLASS[cls].second ? undefined : KNACKS[stat]);
/** How many of the two they have. Only what is their own counts: not a ring, and not the dark. */
export const knacksIn = (a: Pick<Adventurer, "cls" | "stats">, stat: StatKey) => (knacksFor(a.cls, stat) ? KNACK_AT.filter((n) => a.stats[stat] >= n).length : 0);
