import type { Mods, Rarity, RegionId, RoomId } from "../rules/types";

export type Faction = "goblin" | "beast" | "undead" | "human" | "frost" | "whisper";
export interface EnemyDef {
  faction: Faction;
  hp: number;
  atk: number;
  interval: number;
  row: "front" | "back";
  range: "melee" | "ranged" | "magic";
  armor: number;
  ability?: string;
  /** Share of a quest's enemy budget. */
  cost: number;
  mods?: Mods;
  boss?: true;
}

export const ENEMIES: Record<string, EnemyDef> = {
  goblin: { faction: "goblin", hp: 84, atk: 11, interval: 14, row: "front", range: "melee", armor: 0, cost: 2 },
  goblinShield: { faction: "goblin", hp: 118, atk: 9, interval: 18, row: "front", range: "melee", armor: 10, ability: "guard", cost: 3, mods: { startShield: 30 } },
  slinger: { faction: "goblin", hp: 56, atk: 12, interval: 16, row: "back", range: "ranged", armor: 0, cost: 2 },
  shaman: { faction: "goblin", hp: 74, atk: 10, interval: 20, row: "back", range: "magic", armor: 0, ability: "mendAlly", cost: 3 },
  wolf: { faction: "beast", hp: 66, atk: 8, interval: 11, row: "front", range: "melee", armor: 0, ability: "howl", cost: 2 },
  boar: { faction: "beast", hp: 126, atk: 10, interval: 20, row: "front", range: "melee", armor: 8, ability: "slam", cost: 3 },
  spider: { faction: "beast", hp: 66, atk: 7, interval: 15, row: "back", range: "ranged", armor: 0, ability: "web", cost: 3, mods: { poison: 35 } },
  skeleton: { faction: "undead", hp: 92, atk: 10, interval: 16, row: "front", range: "melee", armor: 6, cost: 2 },
  boneArcher: { faction: "undead", hp: 58, atk: 11, interval: 18, row: "back", range: "ranged", armor: 0, ability: "volley", cost: 3 },
  ghoul: { faction: "undead", hp: 112, atk: 10, interval: 13, row: "front", range: "melee", armor: 0, cost: 3, mods: { lifesteal: 30 } },
  wraith: { faction: "undead", hp: 74, atk: 12, interval: 19, row: "back", range: "magic", armor: 0, ability: "drain", cost: 3, mods: { dodge: 18 } },
  bandit: { faction: "human", hp: 88, atk: 9, interval: 13, row: "front", range: "melee", armor: 4, cost: 2, mods: { crit: 10 } },
  crossbow: { faction: "human", hp: 60, atk: 14, interval: 24, row: "back", range: "ranged", armor: 0, cost: 3 },
  brute: { faction: "human", hp: 150, atk: 13, interval: 23, row: "front", range: "melee", armor: 10, ability: "slam", cost: 4 },
  iceWolf: { faction: "frost", hp: 72, atk: 8, interval: 11, row: "front", range: "melee", armor: 0, ability: "howl", cost: 2, mods: { slow: 25 } },
  raider: { faction: "frost", hp: 112, atk: 11, interval: 17, row: "front", range: "melee", armor: 8, cost: 3, mods: { rage: 50 } },
  yeti: { faction: "frost", hp: 200, atk: 15, interval: 25, row: "front", range: "melee", armor: 6, ability: "slam", cost: 5, mods: { slow: 30 } },
  frostWitch: { faction: "frost", hp: 78, atk: 10, interval: 20, row: "back", range: "magic", armor: 0, ability: "blizzard", cost: 3, mods: { slow: 40 } },
  cultist: { faction: "whisper", hp: 88, atk: 12, interval: 18, row: "back", range: "magic", armor: 0, ability: "hex", cost: 2 },
  hollow: { faction: "whisper", hp: 142, atk: 13, interval: 17, row: "front", range: "melee", armor: 12, cost: 3 },
  gazer: { faction: "whisper", hp: 98, atk: 13, interval: 20, row: "back", range: "magic", armor: 0, ability: "gaze", cost: 4 },
  // Bosses
  grukthak: { faction: "goblin", hp: 520, atk: 18, interval: 22, row: "front", range: "melee", armor: 10, ability: "warcry", cost: 0, boss: true, mods: { stunResist: 60 } },
  barrowKing: { faction: "undead", hp: 660, atk: 18, interval: 20, row: "front", range: "melee", armor: 16, ability: "raiseDead", cost: 0, boss: true, mods: { stunResist: 70, lifesteal: 12 } },
  redLedger: { faction: "human", hp: 560, atk: 19, interval: 12, row: "front", range: "melee", armor: 6, ability: "shadowstep", cost: 0, boss: true, mods: { stunResist: 60, dodge: 16, crit: 16, poison: 30 } },
  warden: { faction: "whisper", hp: 780, atk: 19, interval: 19, row: "front", range: "melee", armor: 14, ability: "drain", cost: 0, boss: true, mods: { stunResist: 70 } },
  whisper: { faction: "whisper", hp: 1150, atk: 21, interval: 18, row: "back", range: "magic", armor: 8, ability: "longNight", cost: 0, boss: true, mods: { stunResist: 85 } },
};

/** At this share of health a boss changes the fight. Damage stops at the line, so nobody skips one. */
export interface Phase {
  at: number;
  adds?: string[];
  ability?: string;
  dmg?: number;
  haste?: true;
  shield?: number;
  dodge?: number;
  /** Everyone who stayed inside comes out. */
  rally?: true;
  /** Takes the courage out of the party. */
  dread?: true;
}
export const PHASES: Record<string, Phase[]> = {
  grukthak: [{ at: 0.6, adds: ["goblin", "slinger"], shield: 0.1 }, { at: 0.28, ability: "slam", dmg: 25, haste: true }],
  redLedger: [{ at: 0.6, adds: ["bandit"], dodge: 14 }, { at: 0.3, dmg: 20, haste: true }],
  barrowKing: [{ at: 0.65, adds: ["skeleton", "skeleton"] }, { at: 0.3, shield: 0.22, dmg: 25 }],
  warden: [{ at: 0.5, adds: ["hollow"], ability: "blizzard", shield: 0.12 }],
  whisper: [{ at: 0.75, adds: ["hollow", "cultist"], dread: true }, { at: 0.45, dmg: 20, rally: true }, { at: 0.18, haste: true, shield: 0.12 }],
};
/** Whoever you lost, halfway through fighting you. */
export const HOLLOW_PHASES: Phase[] = [{ at: 0.5 }];

/** Ticks of warning before an enemy's ability lands. Stunning them in that time stops it. */
export const WINDUP: Record<string, number> = {
  slam: 16, gaze: 20, blizzard: 20, raiseDead: 22, longNight: 26, warcry: 20, shadowstep: 15, drain: 16, hex: 18, fireball: 20, prayer: 18,
};

export const REGIONS: Record<RegionId, { x: number; y: number; days: [number, number]; from: number; pool: string[]; tithe: number; corrupt: number; titles: number }> = {
  marsh: { x: 0.25, y: 0.71, days: [1, 2], from: 1, pool: ["goblin", "goblinShield", "slinger", "shaman"], tithe: 45, corrupt: 2, titles: 6 },
  wood: { x: 0.2, y: 0.33, days: [1, 2], from: 3, pool: ["wolf", "boar", "spider"], tithe: 45, corrupt: 1, titles: 6 },
  road: { x: 0.72, y: 0.74, days: [1, 3], from: 6, pool: ["bandit", "crossbow", "brute"], tithe: 80, corrupt: 0, titles: 6 },
  barrows: { x: 0.79, y: 0.42, days: [2, 3], from: 10, pool: ["skeleton", "boneArcher", "ghoul", "wraith"], tithe: 50, corrupt: 12, titles: 6 },
  pass: { x: 0.48, y: 0.15, days: [2, 3], from: 15, pool: ["iceWolf", "raider", "yeti", "frostWitch"], tithe: 70, corrupt: 3, titles: 6 },
  deep: { x: 0.88, y: 0.14, days: [2, 3], from: 22, pool: ["cultist", "hollow", "gazer"], tithe: 0, corrupt: 18, titles: 6 },
};
export const REGION_IDS = Object.keys(REGIONS) as RegionId[];

export const BOSSES: Record<string, { region: RegionId; day: number; level: number; guard: string[]; loot: Rarity; legendary: string; banner: string; gold: number }> = {
  grukthak: { region: "marsh", day: 8, level: 3, guard: ["goblin", "goblinShield", "shaman"], loot: "legendary", legendary: "goblincrown", banner: "warlord", gold: 320 },
  redLedger: { region: "road", day: 17, level: 6, guard: ["brute", "crossbow", "bandit"], loot: "legendary", legendary: "paidcoin", banner: "coin", gold: 520 },
  barrowKing: { region: "barrows", day: 26, level: 9, guard: ["skeleton", "wraith", "boneArcher"], loot: "legendary", legendary: "gravetooth", banner: "faith", gold: 600 },
};
export const LONG_NIGHT = 36;

/** Cost of each level. What a level does lives with the rule that reads it. */
export const ROOMS: Record<RoomId, { costs: number[] }> = {
  hearth: { costs: [150, 320, 600] },
  beds: { costs: [110, 240, 460] },
  yard: { costs: [140, 300, 540] },
  bar: { costs: [100, 220, 420] },
  forge: { costs: [130, 300, 560] },
  shrine: { costs: [120, 260, 480] },
  tower: { costs: [120, 280, 520] },
};
export const ROOM_IDS = Object.keys(ROOMS) as RoomId[];
