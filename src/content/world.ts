import type { Mods, Rarity, RegionId, RoomId } from "../rules/types";

export type Faction = "goblin" | "beast" | "undead" | "human" | "frost" | "whisper";
export interface EnemyDef {
  faction: Faction;
  hp: number;
  atk: number;
  armor: number;
  /** Tiles a turn. */
  move: number;
  /** What it would rather do first, and what it can always do last. */
  kit: string[];
  /** Whom it goes for. The board tells the player, so it can be used against it. */
  smart: "near" | "alone" | "frail" | "hurt" | "door";
  row: "front" | "back";
  /** Share of a quest's enemy budget. */
  cost: number;
  mods?: Mods;
  boss?: true;
}

/** Health and damage are in points a player can add up in their head. */
export const ENEMIES: Record<string, EnemyDef> = {
  goblin: { faction: "goblin", hp: 15, atk: 5, armor: 0, move: 3, kit: ["bite"], smart: "near", row: "front", cost: 2, mods: { pack: 30 } },
  goblinShield: { faction: "goblin", hp: 20, atk: 4, armor: 25, move: 3, kit: ["cudgel"], smart: "near", row: "front", cost: 3, mods: { guards: 35 } },
  slinger: { faction: "goblin", hp: 11, atk: 5, armor: 0, move: 3, kit: ["sling"], smart: "frail", row: "back", cost: 2 },
  shaman: { faction: "goblin", hp: 14, atk: 5, armor: 0, move: 3, kit: ["mendAlly", "hex", "darkBolt"], smart: "near", row: "back", cost: 3 },
  wolf: { faction: "beast", hp: 13, atk: 5, armor: 0, move: 5, kit: ["bite"], smart: "alone", row: "front", cost: 2, mods: { pack: 40 } },
  boar: { faction: "beast", hp: 26, atk: 6, armor: 10, move: 3, kit: ["charge", "bite"], smart: "near", row: "front", cost: 3 },
  spider: { faction: "beast", hp: 15, atk: 5, armor: 0, move: 4, kit: ["web", "venomBite"], smart: "frail", row: "back", cost: 3 },
  skeleton: { faction: "undead", hp: 15, atk: 5, armor: 10, move: 3, kit: ["bite"], smart: "near", row: "front", cost: 2, mods: { rises: 1 } },
  boneArcher: { faction: "undead", hp: 12, atk: 6, armor: 0, move: 3, kit: ["volley", "sling"], smart: "near", row: "back", cost: 3 },
  ghoul: { faction: "undead", hp: 20, atk: 6, armor: 0, move: 4, kit: ["gnaw"], smart: "hurt", row: "front", cost: 3 },
  wraith: { faction: "undead", hp: 15, atk: 6, armor: 0, move: 4, kit: ["touch"], smart: "frail", row: "back", cost: 3, mods: { ghost: 1, dodge: 25 } },
  bandit: { faction: "human", hp: 16, atk: 5, armor: 5, move: 4, kit: ["bite"], smart: "frail", row: "front", cost: 2, mods: { crit: 35 } },
  crossbow: { faction: "human", hp: 13, atk: 6, armor: 0, move: 3, kit: ["aimed", "sling"], smart: "near", row: "back", cost: 3 },
  brute: { faction: "human", hp: 32, atk: 7, armor: 10, move: 2, kit: ["slam", "bite"], smart: "near", row: "front", cost: 4 },
  iceWolf: { faction: "frost", hp: 14, atk: 5, armor: 0, move: 5, kit: ["chill"], smart: "alone", row: "front", cost: 2, mods: { pack: 40 } },
  raider: { faction: "frost", hp: 23, atk: 6, armor: 15, move: 3, kit: ["bite"], smart: "near", row: "front", cost: 3, mods: { rage: 80 } },
  yeti: { faction: "frost", hp: 42, atk: 8, armor: 10, move: 2, kit: ["sweep", "hurl"], smart: "near", row: "front", cost: 5 },
  frostWitch: { faction: "frost", hp: 16, atk: 6, armor: 0, move: 3, kit: ["blizzard", "darkBolt"], smart: "near", row: "back", cost: 3 },
  cultist: { faction: "whisper", hp: 16, atk: 6, armor: 0, move: 3, kit: ["beckon", "hex", "darkBolt"], smart: "door", row: "back", cost: 2 },
  hollow: { faction: "whisper", hp: 27, atk: 7, armor: 20, move: 3, kit: ["slam", "bite"], smart: "door", row: "front", cost: 3 },
  gazer: { faction: "whisper", hp: 20, atk: 7, armor: 0, move: 2, kit: ["gaze", "darkBolt"], smart: "near", row: "back", cost: 4, mods: { ghost: 1 } },
  /** Not an enemy. Yours, and the thing they come for. */
  door: { faction: "human", hp: 60, atk: 0, armor: 0, move: 0, kit: [], smart: "near", row: "front", cost: 0 },
  // Bosses
  grukthak: { faction: "goblin", hp: 92, atk: 9, armor: 10, move: 3, kit: ["warcry", "sweep", "cudgel"], smart: "near", row: "front", cost: 0, boss: true },
  redLedger: { faction: "human", hp: 96, atk: 9, armor: 5, move: 5, kit: ["shadowstep", "sweep", "bite"], smart: "frail", row: "front", cost: 0, boss: true, mods: { dodge: 25, crit: 35 } },
  barrowKing: { faction: "undead", hp: 120, atk: 9, armor: 20, move: 3, kit: ["raiseDead", "greatSweep", "bite"], smart: "near", row: "front", cost: 0, boss: true },
  warden: { faction: "whisper", hp: 130, atk: 9, armor: 15, move: 3, kit: ["keepHouse", "beckon", "bite"], smart: "near", row: "front", cost: 0, boss: true },
  whisper: { faction: "whisper", hp: 170, atk: 9, armor: 5, move: 3, kit: ["longNight", "byTheHand", "touch"], smart: "near", row: "back", cost: 0, boss: true },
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

export const REGIONS: Record<RegionId, { x: number; y: number; days: [number, number]; from: number; pool: string[]; tithe: number; corrupt: number; titles: number }> = {
  marsh: { x: 0.25, y: 0.71, days: [1, 2], from: 1, pool: ["goblin", "goblinShield", "slinger", "shaman"], tithe: 45, corrupt: 2, titles: 6 },
  wood: { x: 0.2, y: 0.33, days: [1, 2], from: 3, pool: ["wolf", "boar", "spider"], tithe: 45, corrupt: 1, titles: 6 },
  road: { x: 0.72, y: 0.74, days: [1, 2], from: 6, pool: ["bandit", "crossbow", "brute"], tithe: 80, corrupt: 0, titles: 6 },
  barrows: { x: 0.79, y: 0.42, days: [1, 2], from: 10, pool: ["skeleton", "boneArcher", "ghoul", "wraith"], tithe: 50, corrupt: 12, titles: 6 },
  pass: { x: 0.48, y: 0.15, days: [1, 2], from: 15, pool: ["iceWolf", "raider", "yeti", "frostWitch"], tithe: 70, corrupt: 3, titles: 6 },
  deep: { x: 0.88, y: 0.14, days: [1, 2], from: 22, pool: ["cultist", "hollow", "gazer"], tithe: 0, corrupt: 18, titles: 6 },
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
