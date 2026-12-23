import type { ClassId, Mods } from "../rules/types";

/** At this level a calling splits in two, and at the other the way somebody took has made them. */
export const PATH_LEVEL = 3;
export const MASTER_LEVEL = 7;

export const PATHS = {
  warrior: ["warden", "berserker"],
  mage: ["firebrand", "stormcaller"],
  cleric: ["shieldpriest", "preacher"],
  rogue: ["assassin", "trickster"],
} as const satisfies Record<ClassId, readonly [string, string]>;
export type PathId = (typeof PATHS)[ClassId][number];

/** Each one is a move nobody else has, a leaning, and what the leaning comes to in the end. */
export const PATH: Record<PathId, { move: string; mods: Mods; master: Mods }> = {
  warden: { move: "getBehind", mods: { armor: 8 }, master: { hpPct: 10, thorns: 20 } },
  berserker: { move: "redHour", mods: { dmgPct: 8, armor: -6 }, master: { lifesteal: 12, rage: 30 } },
  firebrand: { move: "whiteHeat", mods: { vsBoss: 8 }, master: { dmgPct: 14 } },
  stormcaller: { move: "forked", mods: { dodge: 6 }, master: { dmgPct: 6, jolt: 40 } },
  shieldpriest: { move: "overThem", mods: { armor: 6 }, master: { healShield: 30, startShield: 10 } },
  preacher: { move: "onYourFeet", mods: { partyDmg: 3 }, master: { partyDmg: 5 } },
  assassin: { move: "oneBreath", mods: { execute: 20 }, master: { dmgPct: 10, crit: 8 } },
  trickster: { move: "sandInTheEyes", mods: { dodge: 8 }, master: { move: 1, partyDodge: 5 } },
};
