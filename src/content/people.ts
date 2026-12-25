import type { ClassId, Mods, RaceId, StatKey, Stats } from "../rules/types";

/** Starting stats double as growth weights, as in the original rules. */
export const CLASS: Record<ClassId, { base: Stats; main: StatKey; second: StatKey; hp: number; move: number; armor: number; dodge: number; flank: number; row: "front" | "back"; gift: Mods }> = {
  // Nobody walks past them.
  warrior: { base: { str: 5, dex: 2, con: 4, int: 1, fai: 1, cha: 1 }, main: "str", second: "con", hp: 17, move: 3, armor: 20, dodge: 5, flank: 0, row: "front", gift: { holds: 1 } },
  // Better for standing still.
  mage: { base: { str: 1, dex: 1, con: 2, int: 6, fai: 1, cha: 1 }, main: "int", second: "con", hp: 5, move: 3, armor: 0, dodge: 5, flank: 0, row: "back", gift: { still: 25 } },
  // Whoever ends the round beside them mends a little.
  cleric: { base: { str: 1, dex: 1, con: 3, int: 1, fai: 5, cha: 2 }, main: "fai", second: "cha", hp: 10, move: 3, armor: 10, dodge: 10, flank: 0, row: "back", gift: {} },
  // Strikes and is gone.
  rogue: { base: { str: 1, dex: 6, con: 2, int: 2, fai: 1, cha: 2 }, main: "dex", second: "cha", hp: 9, move: 5, armor: 5, dodge: 15, flank: 30, row: "front", gift: { light: 1 } },
};

export const RACE: Record<RaceId, Mods> = {
  human: { cha: 2, xpPct: 10, dmgPct: 5 },
  elf: { dex: 2, int: 1, move: 1, dodge: 8, hpPct: -6 },
  dwarf: { con: 3, armor: 8, stunResist: 60, move: -1 },
  halforc: { str: 2, dmgPct: 8, jolt: 60, cha: -1 },
};

export const TRAITS: Record<string, { mods: Mods; good: boolean; /** By what they did, or what was done to them, and not by whoever they were born to. */ earned?: "deed" | "scar" | "own"; clash?: string }> = {
  brave: { mods: { opening: 30, dmgPct: 5 }, good: true, clash: "craven" },
  sturdy: { mods: { hpPct: 14 }, good: true, clash: "frail" },
  quick: { mods: { move: 1 }, good: true, clash: "slow" },
  lucky: { mods: { crit: 6, check: 2 }, good: true, clash: "cursed" },
  devout: { mods: { corruptPct: -35, fai: 1 }, good: true, clash: "heretic" },
  frugal: { mods: { wagePct: -20 }, good: true, clash: "greedy" },
  loyal: { mods: { loyaltyDay: 1 }, good: true, clash: "restless" },
  scholar: { mods: { xpPct: 20, int: 1 }, good: true },
  hunter: { mods: { vsBeast: 25 }, good: true },
  gravewarden: { mods: { vsUndead: 25 }, good: true },
  ironwill: { mods: { rage: 40 }, good: true },
  charming: { mods: { cha: 3, check: 1 }, good: true },
  greedy: { mods: { wagePct: 25, goldPct: 10 }, good: false, clash: "frugal" },
  frail: { mods: { hpPct: -12, dodge: 8 }, good: false, clash: "sturdy" },
  slow: { mods: { move: -1, hpPct: 16, armor: 5 }, good: false, clash: "quick" },
  craven: { mods: { dodge: 7, dmgPct: -8 }, good: false, clash: "brave" },
  cursed: { mods: { corruptPct: 30, dmgPct: 10 }, good: false, clash: "lucky" },
  heretic: { mods: { corruptPct: 40, mana: 30 }, good: false, clash: "devout" },
  restless: { mods: { loyaltyDay: -1, xpPct: 15 }, good: false, clash: "loyal" },
  drunk: { mods: { dodge: -8, hpPct: 12, stunResist: 60 }, good: false },
  // Earned in play, never rolled.
  vengeful: { mods: { dmgPct: 15, corruptPct: 20 }, good: true },
  scarred: { mods: { hpPct: -5, dmgPct: 7 }, good: true },
  hearthsworn: { mods: { corruptPct: -50, loyaltyDay: 1 }, good: true },
  /** What everybody used to get for their own story. There are still people about who have it. */
  legend: { mods: { dmgPct: 10, hpPct: 10 }, good: true },
  /** You told them to get up. */
  raised: { mods: { lastStand: 1, dmgPct: 14, hpPct: 10, corruptPct: -100, wagePct: -100, stunResist: 60 }, good: false },
  touched: { mods: { dmgPct: 18, frenzy: 6 }, good: false },
  // What they have done, as it happened. Never rolled, never chosen: see deeds in rules/deeds.ts.
  lastUp: { mods: { rage: 25 }, good: true, earned: "deed" },
  giantFeller: { mods: { vsBoss: 12 }, good: true, earned: "deed" },
  held: { mods: { armor: 6 }, good: true, earned: "deed" },
  tookIt: { mods: { stunResist: 60, armor: 3 }, good: true, earned: "deed" },
  broughtBack: { mods: { healPct: 15 }, good: true, earned: "deed" },
  notAMark: { mods: { dodge: 6 }, good: true, earned: "deed" },
  limp: { mods: { move: -1, armor: 8 }, good: false, earned: "scar" },
  oneEye: { mods: { critDmg: -10, dmgPct: 6 }, good: false, earned: "scar" },
  badHand: { mods: { dmgPct: -5, startShield: 8 }, good: false, earned: "scar" },
  cough: { mods: { hpPct: -6, corruptPct: -20 }, good: false, earned: "scar" },
  // How each of the twenty-four came out of their own story.
  hallaOwn: { mods: { guards: 20, hpPct: 8 }, good: true, earned: "own" },
  torgaOwn: { mods: { vsUndead: 20, hpPct: 10 }, good: true, earned: "own" },
  kruskOwn: { mods: { rage: 30, armor: 6 }, good: true, earned: "own" },
  edmundOwn: { mods: { still: 20, armor: 6 }, good: true, earned: "own" },
  vaelisOwn: { mods: { payback: 50, armor: 5 }, good: true, earned: "own" },
  hodurOwn: { mods: { corruptPct: -40, armor: 6 }, good: true, earned: "own" },
  sabineOwn: { mods: { burn: 25, dmgPct: 8 }, good: true, earned: "own" },
  nimueOwn: { mods: { lastStand: 1, hpPct: 6 }, good: true, earned: "own" },
  orsikOwn: { mods: { opening: 25, dmgPct: 6 }, good: true, earned: "own" },
  ulricOwn: { mods: { warded: 1, dmgPct: 5 }, good: true, earned: "own" },
  shauthaOwn: { mods: { hpPct: 14, dmgPct: 5 }, good: true, earned: "own" },
  ithilOwn: { mods: { mana: 30, dodge: 4 }, good: true, earned: "own" },
  maudOwn: { mods: { vsUndead: 20, healPct: 12 }, good: true, earned: "own" },
  leofOwn: { mods: { healPct: 18, hpPct: 5 }, good: true, earned: "own" },
  keldaOwn: { mods: { move: 1, healPct: 8 }, good: true, earned: "own" },
  holgaOwn: { mods: { corruptPct: -35, hpPct: 8 }, good: true, earned: "own" },
  elowenOwn: { mods: { partyDodge: 4, warded: 1 }, good: true, earned: "own" },
  yorickOwn: { mods: { opening: 25, armor: 6 }, good: true, earned: "own" },
  corinOwn: { mods: { move: 1, vsBeast: 15 }, good: true, earned: "own" },
  jossOwn: { mods: { dodge: 8, hpPct: 8 }, good: true, earned: "own" },
  sylvarOwn: { mods: { execute: 25, crit: 6 }, good: true, earned: "own" },
  norriOwn: { mods: { startShield: 10, hpPct: 6 }, good: true, earned: "own" },
  volaOwn: { mods: { lifesteal: 8, dmgPct: 5 }, good: true, earned: "own" },
  tamsinOwn: { mods: { warded: 1, crit: 5 }, good: true, earned: "own" },
};
export const ROLLED_GOOD = Object.keys(TRAITS).filter((t) => TRAITS[t].good && !TRAITS[t].earned && !["vengeful", "scarred", "hearthsworn", "legend"].includes(t));
export const ROLLED_BAD = Object.keys(TRAITS).filter((t) => !TRAITS[t].good && !TRAITS[t].earned && t !== "touched" && t !== "raised");

/** Two options at each of three levels. You take one. */
export const SKILL_LEVELS = [2, 4, 6];
export const SKILL_TREE: Record<ClassId, [string, string][]> = {
  warrior: [["shieldbreak", "bulwark"], ["rage", "waiting"], ["laststand", "cleave"]],
  mage: [["kindle", "frost"], ["focus", "glass"], ["conflagrate", "emberheart"]],
  cleric: [["mending", "censure"], ["aegis", "hymn"], ["notyet", "purity"]],
  rogue: [["backstab", "venom"], ["evasion", "sticky"], ["executioner", "smoke"]],
};
export const SKILLS: Record<string, Mods> = {
  shieldbreak: { shieldBreak: 60, dmgPct: 8 },
  bulwark: { taunt: 1, armor: 12 },
  rage: { rage: 60 },
  waiting: { payback: 80, stunResist: 60 },
  laststand: { lastStand: 1, hpPct: 10 },
  cleave: { cleave: 60 },
  kindle: { burn: 40 },
  frost: { slow: 45 },
  focus: { mana: 35 },
  glass: { dmgPct: 38, hpPct: -15 },
  conflagrate: { burn: 40, vsBoss: 15, dmgPct: 10 },
  emberheart: { freeOrder: 1, dmgPct: 8 },
  mending: { healPct: 35 },
  censure: { dmgPct: 40, vsUndead: 40 },
  aegis: { healShield: 40 },
  hymn: { partyRegen: 1 },
  notyet: { revive: 1 },
  purity: { corruptPct: -60, healPct: 25, firm: 1, startShield: 10, partyShield: 8 },
  backstab: { dive: 1, crit: 8 },
  venom: { poison: 55, dmgPct: 14 },
  evasion: { dodge: 8, nimble: 25 },
  sticky: { goldPct: 25, quick: 1 },
  executioner: { execute: 70 },
  smoke: { partyDodge: 8 },
};

export const NAMES: Record<RaceId, string[]> = {
  human: ["Aldric", "Berta", "Corin", "Dessa", "Edmund", "Fenna", "Garrick", "Hild", "Isolde", "Joss", "Katrin", "Leof", "Maud", "Nesta", "Osric", "Petra", "Roland", "Sabine", "Tamsin", "Ulric", "Wynn", "Yorick"],
  elf: ["Aelith", "Caelum", "Elowen", "Faelar", "Ithil", "Laurelin", "Maeris", "Nimue", "Sylvar", "Thaeryn", "Vaelis", "Yllara"],
  dwarf: ["Bruni", "Dagna", "Durgan", "Gimra", "Hodur", "Kelda", "Norri", "Orsik", "Rurik", "Thrain", "Torga", "Vigdis"],
  halforc: ["Brakka", "Dench", "Grash", "Holga", "Krusk", "Morga", "Ront", "Shautha", "Thokk", "Ugra", "Vola", "Yevka"],
};
