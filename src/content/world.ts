import type { Mods, RegionId, RoomId } from "../rules/types";
import { YEAR } from "./guild";

export type Faction = "goblin" | "beast" | "undead" | "human" | "frost" | "dark";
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
  goblinShield: { faction: "goblin", hp: 20, atk: 4, armor: 25, move: 3, kit: ["slam", "cudgel"], smart: "near", row: "front", cost: 3, mods: { guards: 35 } },
  slinger: { faction: "goblin", hp: 11, atk: 5, armor: 0, move: 3, kit: ["volley", "sling"], smart: "frail", row: "back", cost: 2 },
  shaman: { faction: "goblin", hp: 14, atk: 5, armor: 0, move: 3, kit: ["mendAlly", "hex", "darkBolt"], smart: "near", row: "back", cost: 3 },
  wolf: { faction: "beast", hp: 13, atk: 5, armor: 0, move: 5, kit: ["bite"], smart: "alone", row: "front", cost: 2, mods: { pack: 40 } },
  boar: { faction: "beast", hp: 26, atk: 6, armor: 10, move: 3, kit: ["charge", "bite"], smart: "near", row: "front", cost: 3 },
  spider: { faction: "beast", hp: 15, atk: 5, armor: 0, move: 4, kit: ["web", "venomBite"], smart: "frail", row: "back", cost: 3 },
  skeleton: { faction: "undead", hp: 15, atk: 5, armor: 10, move: 3, kit: ["bite"], smart: "near", row: "front", cost: 2, mods: { rises: 1 } },
  boneArcher: { faction: "undead", hp: 12, atk: 6, armor: 0, move: 3, kit: ["volley", "sling"], smart: "near", row: "back", cost: 3 },
  ghoul: { faction: "undead", hp: 20, atk: 6, armor: 0, move: 4, kit: ["slam", "gnaw"], smart: "hurt", row: "front", cost: 3 },
  wraith: { faction: "undead", hp: 15, atk: 6, armor: 0, move: 4, kit: ["touch"], smart: "frail", row: "back", cost: 3, mods: { ghost: 1, dodge: 25 } },
  bandit: { faction: "human", hp: 16, atk: 5, armor: 5, move: 4, kit: ["longCut", "bite"], smart: "frail", row: "front", cost: 2, mods: { crit: 35 } },
  crossbow: { faction: "human", hp: 13, atk: 6, armor: 0, move: 3, kit: ["aimed", "sling"], smart: "near", row: "back", cost: 3 },
  brute: { faction: "human", hp: 32, atk: 7, armor: 10, move: 2, kit: ["slam", "bite"], smart: "near", row: "front", cost: 4 },
  iceWolf: { faction: "frost", hp: 14, atk: 5, armor: 0, move: 5, kit: ["chill"], smart: "alone", row: "front", cost: 2, mods: { pack: 40 } },
  raider: { faction: "frost", hp: 23, atk: 6, armor: 15, move: 3, kit: ["bite"], smart: "near", row: "front", cost: 3, mods: { rage: 80 } },
  yeti: { faction: "frost", hp: 42, atk: 8, armor: 10, move: 2, kit: ["sweep", "hurl"], smart: "near", row: "front", cost: 5 },
  frostWitch: { faction: "frost", hp: 16, atk: 6, armor: 0, move: 3, kit: ["blizzard", "darkBolt"], smart: "near", row: "back", cost: 3 },
  cultist: { faction: "dark", hp: 16, atk: 6, armor: 0, move: 3, kit: ["beckon", "hex", "darkBolt"], smart: "door", row: "back", cost: 2 },
  hollow: { faction: "dark", hp: 27, atk: 7, armor: 20, move: 3, kit: ["slam", "bite"], smart: "door", row: "front", cost: 3 },
  gazer: { faction: "dark", hp: 20, atk: 7, armor: 0, move: 2, kit: ["gaze", "darkBolt"], smart: "near", row: "back", cost: 4, mods: { ghost: 1 } },
  /** Not an enemy. Yours, and the thing they come for. */
  door: { faction: "human", hp: 60, atk: 0, armor: 0, move: 0, kit: [], smart: "near", row: "front", cost: 0 },
  // Bosses
  grukthak: { faction: "goblin", hp: 92, atk: 9, armor: 10, move: 3, kit: ["warcry", "sweep", "cudgel"], smart: "near", row: "front", cost: 0, boss: true },
  redLedger: { faction: "human", hp: 96, atk: 9, armor: 5, move: 5, kit: ["shadowstep", "sweep", "bite"], smart: "frail", row: "front", cost: 0, boss: true, mods: { dodge: 25, crit: 35 } },
  barrowKing: { faction: "undead", hp: 120, atk: 9, armor: 20, move: 3, kit: ["raiseDead", "greatSweep", "bite"], smart: "near", row: "front", cost: 0, boss: true },
  digger: { faction: "dark", hp: 118, atk: 9, armor: 15, move: 3, kit: ["bury", "sweep", "bite"], smart: "near", row: "front", cost: 0, boss: true },
  lampwright: { faction: "human", hp: 112, atk: 9, armor: 0, move: 3, kit: ["pourOut", "beckon", "touch"], smart: "frail", row: "back", cost: 0, boss: true },
  daykeeper: { faction: "frost", hp: 118, atk: 9, armor: 5, move: 3, kit: ["shortenDay", "blizzard", "darkBolt"], smart: "near", row: "back", cost: 0, boss: true },
  chosen: { faction: "human", hp: 140, atk: 10, armor: 25, move: 4, kit: ["warcry", "charge", "greatSweep", "bite"], smart: "near", row: "front", cost: 0, boss: true },
  oldBearer: { faction: "undead", hp: 138, atk: 10, armor: 10, move: 3, kit: ["emberRain", "keepHouse", "touch"], smart: "near", row: "front", cost: 0, boss: true },
  lucan: { faction: "human", hp: 140, atk: 10, armor: 15, move: 5, kit: ["shadowstep", "longCut", "sweep", "bite"], smart: "hurt", row: "front", cost: 0, boss: true, mods: { dodge: 15, crit: 25 } },
  choir: { faction: "dark", hp: 145, atk: 9, armor: 5, move: 2, kit: ["verse", "joinIn", "gaze", "darkBolt"], smart: "near", row: "back", cost: 0, boss: true },
  her: { faction: "dark", hp: 142, atk: 10, armor: 5, move: 5, kit: ["byTheHand", "longNight", "touch"], smart: "hurt", row: "front", cost: 0, boss: true, mods: { dodge: 20 } },
  /** Everything everybody was ever afraid of, with nobody to hold it. */
  fear: { faction: "dark", hp: 110, atk: 8, armor: 5, move: 3, kit: ["longNight", "byTheHand", "touch"], smart: "near", row: "back", cost: 0, boss: true },
  /** Its last shape. */
  you: { faction: "dark", hp: 200, atk: 10, armor: 10, move: 4, kit: ["riseForMe", "hisWord", "longNight", "byTheHand", "touch"], smart: "hurt", row: "front", cost: 0, boss: true },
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
  /** It gets up again, whole, and from here on it cannot be killed by anybody who can be. */
  despair?: true;
}
export const PHASES: Record<string, Phase[]> = {
  grukthak: [{ at: 0.6, adds: ["goblin", "slinger"], shield: 0.1 }, { at: 0.28, ability: "slam", dmg: 25, haste: true }],
  redLedger: [{ at: 0.6, adds: ["bandit"], dodge: 14 }, { at: 0.3, dmg: 20, haste: true }],
  barrowKing: [{ at: 0.65, adds: ["skeleton", "skeleton"] }, { at: 0.3, shield: 0.22, dmg: 25 }],
  digger: [{ at: 0.5, adds: ["skeleton", "hollow"], shield: 0.1 }, { at: 0.22, dmg: 20, haste: true }],
  lampwright: [{ at: 0.6, adds: ["cultist"], ability: "emberRain" }, { at: 0.25, dmg: 20, shield: 0.15 }],
  daykeeper: [{ at: 0.6, adds: ["iceWolf", "iceWolf"], dread: true }, { at: 0.28, dmg: 20, dodge: 15 }],
  chosen: [{ at: 0.55, adds: ["crossbow", "brute"], shield: 0.12 }, { at: 0.25, dmg: 25, haste: true }],
  oldBearer: [{ at: 0.6, shield: 0.15, adds: ["ghoul"] }, { at: 0.3, dmg: 25, ability: "pourOut" }],
  lucan: [{ at: 0.6, dmg: 15, dodge: 10 }, { at: 0.3, haste: true, dmg: 15, shield: 0.12 }],
  choir: [{ at: 0.66, adds: ["hollow", "cultist"] }, { at: 0.33, adds: ["hollow", "hollow"], dread: true }],
  her: [{ at: 0.5, dread: true, shield: 0.12 }, { at: 0.2, dmg: 20, haste: true }],
  fear: [{ at: 0.72, adds: ["hollow", "cultist"], dread: true }, { at: 0.42, dmg: 15, rally: true }, { at: 0.12, despair: true }],
  you: [{ at: 0.6, dmg: 10, dread: true }, { at: 0.25, haste: true, shield: 0.08 }],
};
/** Whoever you lost, halfway through fighting you. */
export const HOLLOW_PHASES: Phase[] = [{ at: 0.5 }];

export const REGIONS: Record<RegionId, { x: number; y: number; days: [number, number]; from: number; pool: string[]; tithe: number; corrupt: number; titles: number }> = {
  marsh: { x: 0.25, y: 0.71, days: [1, 2], from: 1, pool: ["goblin", "goblinShield", "slinger", "shaman"], tithe: 45, corrupt: 2, titles: 6 },
  wood: { x: 0.2, y: 0.33, days: [1, 2], from: 3, pool: ["wolf", "boar", "spider"], tithe: 45, corrupt: 1, titles: 6 },
  road: { x: 0.72, y: 0.74, days: [1, 2], from: 6, pool: ["bandit", "crossbow", "brute"], tithe: 80, corrupt: 0, titles: 6 },
  barrows: { x: 0.79, y: 0.42, days: [1, 2], from: 11, pool: ["skeleton", "boneArcher", "ghoul", "wraith"], tithe: 50, corrupt: 12, titles: 6 },
  pass: { x: 0.48, y: 0.15, days: [1, 2], from: 18, pool: ["iceWolf", "raider", "yeti", "frostWitch"], tithe: 70, corrupt: 3, titles: 6 },
  deep: { x: 0.88, y: 0.14, days: [1, 2], from: 42, pool: ["cultist", "hollow", "gazer"], tithe: 0, corrupt: 18, titles: 6 },
};
export const REGION_IDS = Object.keys(REGIONS) as RegionId[];

/**
 * One for every month, and `after` is the scene that comes of it. Some are fought as people and not as beasts (see bossTeam).
 * They stay on the board until somebody has done them. The story does not wait.
 */
export interface BossDef { region: RegionId; day: number; level: number; guard: string[]; after: string; legendary?: string; banner?: string; gold: number }
export const BOSSES: Record<string, BossDef> = {
  grukthak: { region: "marsh", day: 6, level: 3, guard: ["goblin", "goblinShield", "slinger"], after: "shamanFire", legendary: "goblincrown", banner: "warlord", gold: 300 },
  redLedger: { region: "road", day: 10, level: 5, guard: ["brute", "crossbow", "bandit"], after: "ledgerBook", legendary: "paidcoin", banner: "coin", gold: 420 },
  barrowKing: { region: "barrows", day: 16, level: 7, guard: ["skeleton", "wraith", "boneArcher"], after: "kingsCrown", legendary: "gravetooth", banner: "faith", gold: 500 },
  digger: { region: "wood", day: 22, level: 8, guard: ["hollow", "spider"], after: "theGrave", gold: 420 },
  lampwright: { region: "barrows", day: 28, level: 10, guard: ["cultist", "ghoul", "bandit"], after: "thirteenthLamp", legendary: "lastcandle", banner: "justice", gold: 620 },
  daykeeper: { region: "pass", day: 34, level: 12, guard: ["iceWolf", "raider", "frostWitch"], after: "dayCount", gold: 680 },
  chosen: { region: "road", day: 40, level: 14, guard: ["brute", "crossbow", "crossbow"], after: "candidate", legendary: "oathplate", banner: "oath", gold: 760 },
  oldBearer: { region: "deep", day: 46, level: 15, guard: ["ghoul", "wraith", "hollow"], after: "oneWord", gold: 800 },
  lucan: { region: "road", day: 53, level: 17, guard: ["brute", "crossbow"], after: "lucanKneels", legendary: "wolfmantle", gold: 900 },
  fourFaces: { region: "wood", day: 58, level: 18, guard: [], after: "fourFacesAfter", legendary: "lonesoul", gold: 900 },
  choir: { region: "deep", day: 64, level: 20, guard: ["hollow", "cultist"], after: "lastVerse", gold: 950 },
  her: { region: "wood", day: 70, level: 22, guard: ["hollow", "gazer"], after: "bringHerHome", gold: 950 },
};
/** What comes to the door on the last night. */
export const LAST = "fear";
export const LONG_NIGHT = YEAR;

/** Cost of each level. What a level does lives with the rule that reads it. */
export const ROOMS: Record<RoomId, { costs: number[] }> = {
  hearth: { costs: [150, 420, 1500] },
  beds: { costs: [110, 320, 1200] },
  yard: { costs: [140, 400, 1350] },
  bar: { costs: [100, 300, 1140] },
  forge: { costs: [130, 400, 1420] },
  shrine: { costs: [120, 340, 1240] },
  tower: { costs: [120, 380, 1360] },
};
export const ROOM_IDS = Object.keys(ROOMS) as RoomId[];
