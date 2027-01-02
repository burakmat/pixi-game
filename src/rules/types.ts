import type { Gift } from "../content/gifts";
import type { Left } from "./battle";
import type { PleaId } from "../content/pleas";
import type { Way } from "../content/lantern";
import type { PowerId, RivalId } from "../content/powers";
import type { StaffId } from "../content/staff";
import type { PathId } from "../content/paths";
import type { MoodId, PromiseId } from "../content/promises";
import type { NodeId, TrophyId } from "../content/guild";

export const STATS = ["str", "dex", "con", "int", "fai", "cha"] as const;
export type StatKey = (typeof STATS)[number];
export type Stats = Record<StatKey, number>;

export const CLASSES = ["warrior", "mage", "cleric", "rogue"] as const;
export type ClassId = (typeof CLASSES)[number];
export const RACES = ["human", "elf", "dwarf", "halforc"] as const;
export type RaceId = (typeof RACES)[number];

/** What a thing is, and the places there are for it. There are two for small things. */
export type Kind = "weapon" | "helm" | "armor" | "boots" | "trinket";
export type Slot = Kind | "trinket2";
export const SLOTS: Slot[] = ["weapon", "helm", "armor", "boots", "trinket", "trinket2"];
export const kindOf = (s: Slot): Kind => (s === "trinket2" ? "trinket" : s);
export type Rarity = "common" | "uncommon" | "rare" | "legendary";

/**
 * Every effect in the game is a number under one of these keys. Skills, gear, traits, bonds and
 * banners all add up into one Mods object, which is why any of them can be saved and compared.
 * Percentages are whole numbers: 10 means 10%.
 */
export type ModKey =
  | StatKey
  | "hpPct" | "dmgPct" | "armor" | "crit" | "critDmg" | "dodge" | "lifesteal" | "regen"
  | "thorns" | "healPct" | "startShield" | "mana" | "stunResist"
  | "shieldBreak" | "rage" | "payback" | "execute" | "opening" | "burn" | "poison" | "slow" | "cleave"
  | "taunt" | "lastStand" | "dive" | "healShield" | "revive" | "soloPct" | "vsUndead" | "vsBeast" | "vsBoss"
  | "move" | "holds" | "still" | "light" | "pack" | "guards" | "ghost" | "rises" | "jolt" | "warded" | "hungry" | "oath" | "candle" | "deadkin" | "alone" | "paid"
  | "partyRegen" | "partyDodge" | "partyDmg" | "partyShield" | "freeOrder" | "frenzy"
  | "nimble" | "quick" | "firm"
  | "goldPct" | "xpPct" | "wagePct" | "check" | "corruptPct" | "loyaltyDay";
export type Mods = Partial<Record<ModKey, number>>;

export interface Item {
  uid: string;
  base: string;
  rarity: Rarity;
  tier: number;
  affix?: string;
  /** How many it has put down, for as long as it has no name. */
  work?: number;
  /** What gave it one, who had it in their hand, and what it learned. */
  named?: { boss: string; who: string; affix: string };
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
  /** Where you put the last five of them. It is what they go on doing if they are left to it. */
  way?: StatKey[];
  /** Where the points of this level went so far. No more than three may go to one thing. */
  put?: Partial<Stats>;
  skills: string[];
  /** What two of their moves have grown into, as `base~turn`. */
  deep?: string[];
  /** The last of all these that was turned the other way, and the night of it. */
  turned?: { what: string; day: number };
  /** Which of the two ways their calling went. */
  path?: PathId;
  gear: Partial<Record<Slot, Item>>;
  loyalty: number;
  corruption: number;
  wounds: number;
  /** Slept, ate and was looked at by Braneth: the share of their health they set out with on top. */
  rested?: number;
  questId?: string;
  /** What they are working on in the yard, and for how many nights. */
  train?: { stat: StatKey; nights: number };
  /** What the yard has given them so far. */
  drilled?: number;
  /** Whose people they were until last week. */
  from?: RivalId;
  /** You had them at the bar once, and said no. */
  back?: true;
  /** How their own story ended: the first way, or the second. */
  ended?: 1 | 2;
  /** A move somebody showed them. */
  learned?: string;
  /** Nights at home with nothing to do. Mending and the yard are something to do. */
  idle?: number;
  /** You sat up with them. The first thing that comes at them does not get there. */
  sat?: true;
  /** You went through this one with them. Only as they are in the fight: see setupFor. */
  through?: true;
  /** The last evening you sat with them. */
  evening?: number;
  joined: number;
  quests: number;
  kills: number;
  /** Whoever they walk beside, and it is only ever the one. */
  beside?: string;
  /** They asked whether you had known, and you said yes. They do not go out on "It has to be done" again. */
  refuses?: true;
  /** What they asked of you, and whether you gave it. */
  word?: { k: PleaId; yes: boolean; day: number };
}

export interface Fallen {
  who: Adventurer;
  day: number;
  cause: "battle" | "left" | "hollow" | "event";
  region?: RegionId;
  /** What they had in their hand. */
  weapon?: string;
}

export type RegionId = "marsh" | "wood" | "barrows" | "road" | "pass" | "deep";
export interface Region {
  threat: number;
  lost: boolean;
}

/** What you told them at the gate: that they are to come home, or that it has to be done. */
export type Order = "home" | "done";
export type QuestKind = "hunt" | "delve" | "boss" | "hollow" | "reclaim" | "siege" | "raid" | "tale" | "tourney" | "owed" | "hill";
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
  /** You have said that you want to see to this one yourself, however plain it looks. */
  own?: boolean;
  /** Whom it killed, what it was, and what it took off them. */
  owed?: Debt;
  /** Who carries the lantern. */
  lead?: string;
  /** What you told them at the gate, if you told them anything. */
  order?: Order;
  /** You went through it with them, the evening before. */
  through?: true;
  /** Aeris has asked to come. */
  guest?: true;
  /** It was going to be news, and then it was not. You come in where it goes wrong. */
  late?: true;
  /** The day it went up. */
  posted?: number;
  /** Who has come to stand beside it, because nobody went to them. They are among the enemies as well. */
  drawn?: string[];
}

/** One of them killed one of yours, and walked away from it. */
export interface Debt {
  who: string;
  name: string;
  enemy: string;
  region: RegionId;
  /** What yours had in their hand. */
  item?: Item;
  /** The night somebody sees it again. */
  day: number;
}
export interface Outcome {
  questId: string;
  kind: QuestKind;
  region: RegionId;
  title: number;
  boss?: string;
  hollowId?: string;
  tale?: string;
  owed?: Debt;
  sponsor?: PowerId;
  rival?: RivalId;
  win: boolean;
  /** Better or worse than it had to be. */
  grade?: "great" | "ruin";
  recalled: boolean;
  gold: number;
  /** What they carried off, when it was your door. */
  taken?: number;
  xp: number;
  rep: number;
  item?: Item;
  /** What there was. One of them can be carried home. */
  offer?: Item[];
  fee?: number;
  /** The lantern did not come home alight, and there is an ember less for it. */
  out?: true;
  /** What whoever was there before had with them. It came home. */
  left?: { what: Left; n: number };
  /** What somebody will be known for from now on, or will not get rid of. */
  mark?: { who: string; trait: string };
  /** Whose weapon has a name now. */
  named?: { who: string; boss: string };
  /** Somebody you had said no to, who would like to know whether it still is. */
  asks?: string;
  banner?: string;
  trophy?: TrophyId;
  /** What you had told them, and whether it was so. Turning round at once is neither. */
  word?: { k: Order; kept?: boolean };
  /** Who went in front, and whether they came back with something. */
  led?: { name: string; way: Way; found?: true };
  people: { id: string; name: string; dealt: number; healed: number; wounds: number; died: boolean; down: boolean; levels: number; corruption: number; /** Held the road for the rest. */ stayed?: true }[];
}

export type Pending =
  | { t: "event"; event: string; hero?: string; other?: string; questId?: string; rival?: RivalId }
  | { t: "battle"; questId: string }
  | { t: "delve"; questId: string; depth: number; gold: number; xp: number; items: Item[]; event: string; hero: string; seen: string[] }
  | { t: "outcome"; outcome: Outcome }
  | { t: "omen"; boss: string }
  /** It is lit, and it wants somebody beside it until the end. Which of its country's hills it is, and which of them could. */
  | { t: "fire"; region: RegionId; hill: number; who: string[] }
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
  /** Whose work in the yard has come to something. */
  drilled?: { name: string; stat: StatKey; n: number }[];
  /** Whom nobody went to, and whom they went to. */
  drawn?: { enemy: string; to?: string }[];
  /** Somebody who has never been out, and has black under the nails. */
  stained?: string;
  /** Mavren has paid them himself. */
  lent?: boolean;
  /** The month that began tonight, when it is not worth stopping for. */
  month?: number;
  /** Kirel's person is back, and it went as it did the last time. */
  spied?: { event: string; rival: RivalId };
  /** Two who came in together last night. */
  beside?: [string, string];
  /** What was taken, because there was nobody to send out of the door. */
  robbed?: number;
  /** What killed this one has been seen. */
  owed?: string;
  /** Where they would like a fire on the hill tonight, because another star has gone. */
  asks?: RegionId[];
  /** Jobs that went the way everybody had thought they would, while you slept. */
  back?: Outcome[];
}

export type RoomId = "hearth" | "beds" | "yard" | "bar" | "forge" | "shrine" | "tower";
export type Difficulty = "gentle" | "true" | "grim";

/** The best person of an earlier guild. In the next one they are the keeper who went before you. */
export interface Legacy {
  who: Adventurer;
  guild: string;
}

/** What you did with it, once it was yours to do. In a fight you can also give yourself. */
export type Ending = "given" | "risen" | "shared" | "loosed";

export interface Game {
  v: 4;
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
  /** People you left at the bar, and where they turned up since. */
  passed?: { who: Adventurer; ring?: number }[];
  fallen: Fallen[];
  hollows: Adventurer[];
  candidates: Adventurer[];
  board: Quest[];
  active: Quest[];
  regions: Record<RegionId, Region>;
  stash: Item[];
  shop: Item[];
  rooms: Record<RoomId, number>;
  /** Which of the two the last step of a room was: see rules/rooms.ts. */
  third?: Partial<Record<RoomId, 0 | 1>>;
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
  /** What the guild has learned, and what it has over the fire. */
  tree?: NodeId[];
  trophies?: TrophyId[];
  /** On Braneth's shelf. */
  potions?: number;
  debt?: Debt;
  /** Those who died on your word, and nobody has asked you about them yet. */
  unasked?: { who: string; day: number }[];
  /** They have nobody to go to yet. */
  drawn?: string[];
  pending: Pending[];
  chronicle: ChronicleEntry[];
  report?: DayReport;
  over?: { win: boolean; reason: "siege" | "ruin"; day: number; ending?: Ending };
  /** What came back to him on the last night, how much harder the leg made the other side in every hundred, and how many were still loose when he came out. */
  came?: { gifts: Gift[]; harder: number; into?: number };
  totals: { quests: number; lost: number; gold: number; kills: number };
}
