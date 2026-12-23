import type { PowerId, RivalId } from "../content/powers";
import type { StaffId } from "../content/staff";
import type { PathId } from "../content/paths";
import type { MoodId, PromiseId } from "../content/promises";

export const STATS = ["str", "dex", "con", "int", "fai", "cha"] as const;
export type StatKey = (typeof STATS)[number];
export type Stats = Record<StatKey, number>;

export const CLASSES = ["warrior", "mage", "cleric", "rogue"] as const;
export type ClassId = (typeof CLASSES)[number];
export const RACES = ["human", "elf", "dwarf", "halforc"] as const;
export type RaceId = (typeof RACES)[number];

export type Slot = "weapon" | "armor" | "trinket";
export const SLOTS: Slot[] = ["weapon", "armor", "trinket"];
export type Rarity = "common" | "uncommon" | "rare" | "legendary";

/**
 * Every effect in the game is a number under one of these keys. Skills, gear, traits, bonds and
 * banners all add up into one Mods object, which is why any of them can be saved and compared.
 * Percentages are whole numbers: 10 means 10%.
 */
export type ModKey =
  | StatKey
  | "hpPct" | "dmgPct" | "armor" | "crit" | "critDmg" | "dodge" | "haste" | "lifesteal" | "regen"
  | "stun" | "thorns" | "healPct" | "startShield" | "mana" | "stunResist"
  | "shieldBreak" | "rage" | "payback" | "execute" | "opening" | "burn" | "poison" | "slow" | "cleave"
  | "taunt" | "lastStand" | "dive" | "healShield" | "revive" | "soloPct" | "vsUndead" | "vsBeast" | "vsBoss"
  | "legend" | "move" | "holds" | "still" | "light" | "pack" | "guards" | "ghost" | "rises" | "jolt"
  | "partyRegen" | "partyDodge" | "partyDmg" | "freeOrder" | "frenzy"
  | "goldPct" | "xpPct" | "wagePct" | "healDay" | "check" | "corruptPct" | "loyaltyDay" | "luck";
export type Mods = Partial<Record<ModKey, number>>;

export interface Item {
  uid: string;
  base: string;
  rarity: Rarity;
  tier: number;
  affix?: string;
}

export interface Adventurer {
  id: string;
  name: string;
  race: RaceId;
  cls: ClassId;
  /** Seeds the face. Below zero it is a line in content/cast.ts instead. */
  look: number;
  /** Which of the people in content/cast.ts this is, if any. */
  cast?: string;
  traits: string[];
  stats: Stats;
  xp: number;
  points: number;
  skills: string[];
  /** Which of the two ways their calling went. */
  path?: PathId;
  gear: Partial<Record<Slot, Item>>;
  /** -1 frugal, 0 fair, 1 generous. */
  pay: -1 | 0 | 1;
  loyalty: number;
  corruption: number;
  wounds: number;
  /** Slept, ate and was looked at by Braneth: the share of their health they set out with on top. */
  rested?: number;
  questId?: string;
  /** A move somebody showed them. Only the keeper learns this way. */
  learned?: string;
  joined: number;
  quests: number;
  kills: number;
}

export interface Fallen {
  who: Adventurer;
  day: number;
  cause: "battle" | "left" | "hollow" | "event";
  region?: RegionId;
}

export type RegionId = "marsh" | "wood" | "barrows" | "road" | "pass" | "deep";
export interface Region {
  threat: number;
  lost: boolean;
}

export type QuestKind = "hunt" | "delve" | "boss" | "hollow" | "reclaim" | "siege" | "raid" | "tale" | "truth" | "tourney";
export interface Quest {
  id: string;
  kind: QuestKind;
  region: RegionId;
  title: number;
  level: number;
  days: number;
  enemies: string[];
  gold: number;
  xp: number;
  rep: number;
  loot?: Rarity;
  boss?: string;
  hollowId?: string;
  /** A tale belongs to one person, who has to come. */
  hero?: string;
  tale?: string;
  /** Whose seal is on it. */
  sponsor?: PowerId;
  /** Whom you meet in the ring. */
  rival?: RivalId;
  expires: number;
  seed: number;
  party: string[];
  started?: number;
  /** Day the party reaches its goal. */
  arrives?: number;
  roadDone?: boolean;
}

export interface Outcome {
  questId: string;
  kind: QuestKind;
  region: RegionId;
  title: number;
  boss?: string;
  hollowId?: string;
  tale?: string;
  sponsor?: PowerId;
  rival?: RivalId;
  win: boolean;
  recalled: boolean;
  gold: number;
  /** What they carried off, when it was your door. */
  taken?: number;
  xp: number;
  rep: number;
  item?: Item;
  banner?: string;
  people: { id: string; name: string; dealt: number; healed: number; wounds: number; died: boolean; down: boolean; levels: number; corruption: number }[];
}

export type Pending =
  | { t: "event"; event: string; hero?: string; other?: string; questId?: string }
  | { t: "battle"; questId: string }
  | { t: "delve"; questId: string; depth: number; gold: number; xp: number; items: Item[]; event: string; hero: string; seen: string[] }
  | { t: "outcome"; outcome: Outcome }
  | { t: "omen"; boss: string }
  | { t: "chapter"; n: number }
  /** The first night, before there is anybody to play. */
  | { t: "opening" };

/** Something you gave your word on. `from` is how things stood when you did. */
export interface Vow {
  id: PromiseId;
  until: number;
  from: Record<string, number>;
}

export interface ChronicleEntry {
  day: number;
  k: string;
  p?: Record<string, string | number>;
}

export interface DayReport {
  day: number;
  wages: number;
  tithe: number;
  unpaid: boolean;
  healed: string[];
  lost: RegionId[];
  /** What the Crown paid, and for which place. */
  prize?: { place: number; n: number };
  /** Notices the Red Wolf got to first. */
  taken?: number;
}

export type RoomId = "hearth" | "beds" | "yard" | "bar" | "forge" | "shrine" | "tower";
export type Difficulty = "gentle" | "true" | "grim";

/** The best person of an earlier guild. In the next one they are the keeper who went before you. */
export interface Legacy {
  who: Adventurer;
  guild: string;
}

/** What was done with the Whisper once it was on its knees. */
export type Ending = "burn" | "name" | "dark";

export interface Game {
  v: 3;
  legacy?: Legacy;
  guild: string;
  difficulty: Difficulty;
  rng: number;
  nextId: number;
  day: number;
  gold: number;
  rep: number;
  embers: number;
  unpaid: number;
  roster: Adventurer[];
  fallen: Fallen[];
  hollows: Adventurer[];
  candidates: Adventurer[];
  board: Quest[];
  active: Quest[];
  regions: Record<RegionId, Region>;
  stash: Item[];
  shop: Item[];
  rooms: Record<RoomId, number>;
  /** The old friends: 0 is not here, 1 to 5 is bronze to platinum. */
  staff: Record<StaffId, number>;
  /** What the three powers think of you, 0 to 100. */
  favor: Record<PowerId, number>;
  /** Renown of the other guilds. */
  rivals: Record<RivalId, number>;
  banners: string[];
  hung: string[];
  bonds: Record<string, number>;
  bosses: string[];
  flags: Record<string, number>;
  seen: string[];
  vows?: Vow[];
  /** What the house is talking about, through this day. */
  mood?: { id: MoodId; until: number };
  pending: Pending[];
  chronicle: ChronicleEntry[];
  report?: DayReport;
  over?: { win: boolean; reason: "siege" | "ruin"; day: number; ending?: Ending };
  totals: { quests: number; lost: number; gold: number; kills: number };
}
