import type { ClassId, Ending, RaceId, RegionId, StatKey } from "../rules/types";
import type { OriginId } from "../pixel/face";
import { CAST } from "./cast";
import type { CLUES, TRAIL, Door } from "./story";
import type { WishId } from "../rules/story";
import type { CompanyId } from "./company";
import { REP_LEVELS } from "./guild";
import type { PowerId } from "./powers";
import type { StaffId } from "./staff";
import type { MoodId, PromiseId } from "./promises";
import { PLEA_EVENTS } from "./pleas";
import { WORD } from "./keeper";
import type { Game } from "../rules/types";

/** `who`: hero is the one the event is about; party is everyone on the quest; all is the roster. */
export type Who = "hero" | "other" | "party" | "all";
export type Effect =
  | { k: "gold" | "embers" | "rep" | "days"; n: number }
  | { k: "loan"; n: number }
  | { k: "threat"; n: number; region?: RegionId }
  | { k: "loyalty" | "corruption" | "wound" | "xp" | "bond"; who: Who; n: number }
  | { k: "trait"; who: "hero" | "other"; trait: string }
  | { k: "item"; rarity: "common" | "uncommon" | "rare" }
  | { k: "banner"; id?: string }
  /** Somebody gives you their hand on something. */
  | { k: "word"; name: string }
  /** `up`: this many levels better than whoever walks in off the road. */
  | { k: "recruit"; cls?: ClassId; up?: number; /** Somebody in particular, and there is always a bed for them. */ named?: string }
  /** For good. `main` is whatever they fight with. Everybody of a calling, or only the one it is about. */
  | { k: "stat"; stat: StatKey | "main"; n: number; cls?: ClassId }
  /** A whole level, to them or to everybody of a calling. */
  | { k: "level"; cls?: ClassId }
  /** Killed, outside your own door. */
  | { k: "die" }
  /** One thing in particular, given or handed over. */
  | { k: "gift" | "lose"; base: string }
  /** Three things out of the stash go into the fire, and one comes out. */
  | { k: "forge" }
  /** What the dead one carried: into the ground, or on somebody else's back. */
  | { k: "bury" | "inherit" }
  | { k: "promise"; id: PromiseId }
  | { k: "mood"; id: MoodId }
  | { k: "leave" }
  /** To the Red Wolf, with everything they are wearing. */
  | { k: "poach" }
  | { k: "favor"; who: PowerId; n: number }
  | { k: "turn" }
  | { k: "hold" }
  | { k: "redeem" }
  /** `house` is the farm where you slept, the night before. */
  | { k: "raid"; house?: true; /** Men, for once, and after one thing. */ band?: true }
  /** It grows. */
  | { k: "flame" }
  /** Out of the fire, with your own hand. */
  | { k: "hand" }
  /** They will not go out on that word again. What you say is worth so much less. */
  | { k: "refuses" }
  | { k: "unheard"; n: number }
  | { k: "tale"; tale: string }
  /** Aeris would like to see what it is like. */
  | { k: "walk" }
  | { k: "wish"; id: WishId }
  | { k: "ending"; ending: Ending }
  | { k: "follow"; event: string; days: number }
  | { k: "flag" | "unflag"; flag: string };

export interface Choice {
  gold?: number;
  embers?: number;
  /** Someone of this class must be there. */
  cls?: ClassId;
  /** Only for those who found something out. */
  needs?: string;
  /** Something only a keeper with this past would think of. It is never on the road: they are not there. */
  origin?: OriginId;
  /** Flags that close it for good. */
  unless?: string[];
  /** Only if somebody there is this, or has one of these, or so much of it of their own. There is no roll, and it is never for nothing. */
  race?: RaceId;
  trait?: string[];
  stat?: [StatKey, 8 | 14];
  deed?: "deed" | "scar";
  check?: { stat: StatKey; dc: number };
  win: Effect[];
  lose?: Effect[];
}
export interface EventDef {
  at: "tavern" | "road" | "delve" | "story";
  /** Which kind of person it is about. */
  hero?: "any" | "wounded" | "unhappy" | "touched" | "tempted" | "drunk" | "bonded" | "strongest" | ClassId;
  two?: boolean;
  regions?: RegionId[];
  from?: number;
  /** The last night it can come up, so that a promise is not due when there is nobody left to keep it to. */
  to?: number;
  /** A flag without which it cannot come up. */
  needs?: string;
  when?: (g: Game) => boolean;
  weight?: number;
  repeat?: boolean;
  /** A picture for a scene that nobody in it is the face of. */
  icon?: string;
  /** Whose face goes with it, when it is not one of yours. */
  speaker?: CompanyId;
  /** What it puts in the player's hands, whatever they answer. */
  opens?: Door[];
  /** Which of the old party move in with it. */
  brings?: StaffId[];
  /** What it adds to the page at the back of the book. */
  clues?: (typeof CLUES | typeof TRAIL)[number][];
  choices: Choice[];
}

/** Beds with nobody in them. The same sum as rosterCap, which cannot be asked from here. */
const room = (g: Game) => 5 + Math.min(6, REP_LEVELS.filter((r) => g.rep >= r).length) - g.roster.filter((a) => a.id !== "keeper").length;

/** Everyone's own story runs on the same three scenes. What is said in them is in locale/cast. */
function personal(id: string): Record<string, EventDef> {
  return {
    [`${id}Confide`]: { at: "story", hero: "any", choices: [{ win: [{ k: "loyalty", who: "hero", n: 14 }] }, { win: [{ k: "xp", who: "hero", n: 45 }, { k: "loyalty", who: "hero", n: -3 }] }] },
    [`${id}Ask`]: { at: "story", hero: "any", choices: [{ win: [{ k: "tale", tale: id }, { k: "loyalty", who: "hero", n: 8 }] }, { win: [{ k: "loyalty", who: "hero", n: -10 }] }] },
    [`${id}End`]: { at: "story", hero: "any", choices: [
      { win: [{ k: "trait", who: "hero", trait: `${id}Own` }, { k: "loyalty", who: "all", n: 8 }, { k: "corruption", who: "hero", n: -30 }] },
      { win: [{ k: "trait", who: "hero", trait: `${id}Own` }, { k: "xp", who: "hero", n: 60 }, { k: "corruption", who: "hero", n: 12 }] },
    ] },
  };
}

export const EVENTS: Record<string, EventDef> = {
  ...PLEA_EVENTS,
  // ---- In the tavern ----
  dice: { at: "tavern", hero: "any", two: true, choices: [
    { check: { stat: "dex", dc: 11 }, win: [{ k: "gold", n: 45 }, { k: "bond", who: "other", n: 10 }], lose: [{ k: "gold", n: -25 }, { k: "bond", who: "other", n: 14 }] },
    { win: [{ k: "loyalty", who: "hero", n: -4 }] },
  ] },
  brawl: { at: "tavern", hero: "any", two: true, choices: [
    { win: [{ k: "wound", who: "hero", n: 15 }, { k: "wound", who: "other", n: 15 }, { k: "bond", who: "other", n: 22 }] },
    { check: { stat: "cha", dc: 11 }, win: [{ k: "bond", who: "other", n: 12 }, { k: "loyalty", who: "hero", n: 4 }], lose: [{ k: "wound", who: "hero", n: 20 }, { k: "loyalty", who: "other", n: -6 }] },
    { gold: 20, win: [{ k: "loyalty", who: "all", n: 5 }] },
  ] },
  letter: { at: "tavern", hero: "any", choices: [
    { gold: 40, win: [{ k: "loyalty", who: "hero", n: 22 }] },
    { win: [{ k: "loyalty", who: "hero", n: -5 }] },
  ] },
  minstrel: { at: "tavern", to: 63, choices: [
    { gold: 25, win: [{ k: "loyalty", who: "all", n: 7 }] },
    { gold: 50, win: [{ k: "rep", n: 14 }, { k: "loyalty", who: "all", n: 3 }] },
    { win: [] },
  ] },
  peddler: { at: "tavern", from: 3, repeat: true, choices: [
    { gold: 70, win: [{ k: "item", rarity: "uncommon" }] },
    { gold: 160, win: [{ k: "item", rarity: "rare" }] },
    { win: [] },
  ] },
  orphan: { at: "tavern", from: 4, to: 66, choices: [
    { win: [{ k: "loyalty", who: "all", n: 5 }, { k: "gold", n: -15 }, { k: "follow", event: "orphanGrown", days: 9 }, { k: "flag", flag: "child" }] },
    { gold: 30, win: [{ k: "rep", n: 6 }] },
    { win: [{ k: "loyalty", who: "all", n: -4 }] },
  ] },
  orphanGrown: { at: "story", choices: [
    { win: [{ k: "recruit", cls: "rogue" }] },
    { win: [{ k: "embers", n: 2 }, { k: "rep", n: 10 }] },
  ] },
  taxman: { at: "tavern", from: 5, choices: [
    { gold: 60, win: [{ k: "rep", n: 6 }] },
    { check: { stat: "cha", dc: 13 }, win: [{ k: "gold", n: 30 }], lose: [{ k: "gold", n: -90 }] },
    { win: [{ k: "threat", n: 14, region: "road" }] },
  ] },
  nightmare: { at: "tavern", hero: "touched", from: 6, repeat: true, choices: [
    { embers: 1, win: [{ k: "corruption", who: "hero", n: -30 }] },
    { check: { stat: "fai", dc: 12 }, win: [{ k: "corruption", who: "hero", n: -15 }, { k: "xp", who: "hero", n: 40 }], lose: [{ k: "corruption", who: "hero", n: 14 }] },
    { win: [{ k: "corruption", who: "hero", n: 6 }] },
  ] },
  raise: { at: "tavern", hero: "unhappy", repeat: true, weight: 3, choices: [
    { gold: 45, win: [{ k: "loyalty", who: "hero", n: 28 }] },
    { check: { stat: "cha", dc: 9 }, win: [{ k: "loyalty", who: "hero", n: 16 }], lose: [{ k: "loyalty", who: "hero", n: -8 }] },
    { win: [{ k: "leave" }] },
  ] },
  fever: { at: "tavern", hero: "wounded", from: 3, choices: [
    { gold: 35, win: [{ k: "wound", who: "hero", n: -60 }] },
    { cls: "cleric", win: [{ k: "wound", who: "hero", n: -45 }, { k: "bond", who: "other", n: 8 }] },
    { check: { stat: "con", dc: 11 }, win: [{ k: "trait", who: "hero", trait: "scarred" }], lose: [{ k: "wound", who: "hero", n: 30 }] },
  ] },
  wedding: { at: "tavern", hero: "bonded", from: 10, choices: [
    { gold: 80, win: [{ k: "loyalty", who: "hero", n: 25 }, { k: "loyalty", who: "other", n: 25 }, { k: "loyalty", who: "all", n: 12 }] },
    { win: [{ k: "loyalty", who: "hero", n: 12 }, { k: "loyalty", who: "other", n: 12 }] },
  ] },
  training: { at: "tavern", hero: "any", two: true, repeat: true, choices: [
    { win: [{ k: "xp", who: "hero", n: 25 }, { k: "xp", who: "other", n: 25 }, { k: "wound", who: "hero", n: 8 }] },
    { win: [{ k: "bond", who: "other", n: 12 }] },
  ] },
  prophet: { at: "tavern", from: 9, to: 73, choices: [
    { win: [{ k: "embers", n: 2 }, { k: "corruption", who: "all", n: 4 }] },
    { gold: 30, win: [{ k: "threat", n: -20, region: "barrows" }] },
    { win: [{ k: "rep", n: -4 }] },
  ] },
  recruitDrifter: { at: "tavern", from: 5, choices: [
    { gold: 30, win: [{ k: "recruit" }] },
    { win: [] },
  ] },
  bannerFound: { at: "tavern", from: 9, opens: ["banners"], weight: 3, choices: [{ win: [{ k: "banner" }] }] },
  bannerSecond: { at: "tavern", from: 13, opens: ["banners"], weight: 3, choices: [{ gold: 60, win: [{ k: "banner" }] }, { win: [{ k: "gold", n: 40 }] }] },
  cat: { at: "tavern", from: 2, choices: [
    { win: [{ k: "loyalty", who: "all", n: 6 }, { k: "flag", flag: "cat" }] },
    { win: [{ k: "embers", n: 1 }] },
  ] },
  // ---- On the road ----
  bridge: { at: "road", choices: [
    { check: { stat: "str", dc: 11 }, win: [{ k: "xp", who: "party", n: 12 }], lose: [{ k: "wound", who: "party", n: 12 }] },
    { gold: 25, win: [] },
    { win: [{ k: "days", n: 1 }] },
    { race: "dwarf", win: [{ k: "xp", who: "party", n: 14 }, { k: "rep", n: 4 }, { k: "wound", who: "hero", n: 16 }] },
  ] },
  toll: { at: "road", regions: ["road", "wood", "marsh"], choices: [
    { gold: 30, win: [] },
    { check: { stat: "cha", dc: 12 }, win: [{ k: "gold", n: 35 }], lose: [{ k: "gold", n: -40 }] },
    { check: { stat: "str", dc: 11 }, win: [{ k: "gold", n: 50 }, { k: "rep", n: 3 }], lose: [{ k: "wound", who: "party", n: 14 }] },
  ] },
  campfire: { at: "road", hero: "any", two: true, repeat: true, choices: [
    { win: [{ k: "bond", who: "party", n: 9 }] },
    { win: [{ k: "wound", who: "party", n: -20 }] },
    { check: { stat: "int", dc: 11 }, win: [{ k: "xp", who: "party", n: 22 }], lose: [{ k: "wound", who: "party", n: 8 }] },
  ] },
  shrine: { at: "road", choices: [
    { check: { stat: "fai", dc: 11 }, win: [{ k: "corruption", who: "party", n: -16 }, { k: "embers", n: 1 }], lose: [{ k: "corruption", who: "party", n: 7 }] },
    { win: [{ k: "gold", n: 45 }, { k: "corruption", who: "party", n: 9 }] },
    { win: [] },
  ] },
  lostChild: { at: "road", hero: "any", choices: [
    { win: [{ k: "days", n: 1 }, { k: "rep", n: 12 }, { k: "loyalty", who: "party", n: 8 }] },
    { check: { stat: "dex", dc: 12 }, win: [{ k: "rep", n: 10 }, { k: "xp", who: "party", n: 14 }], lose: [{ k: "corruption", who: "party", n: 6 }, { k: "wound", who: "hero", n: 20 }] },
    { win: [{ k: "loyalty", who: "party", n: -6 }] },
    { trait: ["hunter", "quick"], win: [{ k: "rep", n: 10 }, { k: "xp", who: "party", n: 14 }, { k: "corruption", who: "hero", n: 8 }] },
  ] },
  merchantWagon: { at: "road", hero: "any", choices: [
    { check: { stat: "str", dc: 10 }, win: [{ k: "gold", n: 40 }, { k: "rep", n: 4 }], lose: [{ k: "wound", who: "hero", n: 18 }] },
    { check: { stat: "dex", dc: 13 }, win: [{ k: "item", rarity: "uncommon" }], lose: [{ k: "rep", n: -8 }, { k: "loyalty", who: "party", n: -3 }] },
    { win: [] },
    { trait: ["greedy"], win: [{ k: "gold", n: 65 }, { k: "rep", n: -6 }] },
  ] },
  whispers: { at: "road", hero: "any", regions: ["barrows", "pass", "deep"], repeat: true, choices: [
    { check: { stat: "fai", dc: 12 }, win: [{ k: "xp", who: "party", n: 30 }], lose: [{ k: "corruption", who: "party", n: 12 }] },
    { win: [{ k: "corruption", who: "hero", n: 18 }, { k: "threat", n: -12 }] },
    { embers: 1, win: [{ k: "corruption", who: "party", n: -8 }] },
    { deed: "deed", win: [{ k: "xp", who: "party", n: 26 }, { k: "threat", n: -10 }, { k: "corruption", who: "hero", n: 12 }] },
  ] },
  deserter: { at: "road", regions: ["road", "pass"], choices: [
    { win: [{ k: "recruit", cls: "warrior" }] },
    { check: { stat: "cha", dc: 12 }, win: [{ k: "threat", n: -15 }, { k: "xp", who: "party", n: 15 }], lose: [] },
    { win: [{ k: "gold", n: 40 }, { k: "loyalty", who: "party", n: -5 }] },
    { deed: "scar", win: [{ k: "threat", n: -22 }, { k: "xp", who: "party", n: 18 }, { k: "days", n: 1 }] },
  ] },
  mushrooms: { at: "road", regions: ["marsh", "wood"], hero: "any", choices: [
    { check: { stat: "int", dc: 10 }, win: [{ k: "wound", who: "party", n: -35 }], lose: [{ k: "wound", who: "party", n: 10 }, { k: "bond", who: "party", n: 10 }] },
    { win: [] },
    { stat: ["con", 8], win: [{ k: "wound", who: "party", n: -30 }, { k: "wound", who: "hero", n: 14 }] },
  ] },
  duel: { at: "road", hero: "warrior", choices: [
    { check: { stat: "str", dc: 12 }, win: [{ k: "xp", who: "hero", n: 60 }, { k: "rep", n: 8 }], lose: [{ k: "wound", who: "hero", n: 35 }, { k: "xp", who: "hero", n: 25 }] },
    { win: [{ k: "loyalty", who: "hero", n: -5 }] },
    { trait: ["gravewarden", "devout"], win: [{ k: "rep", n: 10 }, { k: "loyalty", who: "party", n: 5 }, { k: "days", n: 1 }] },
  ] },
  frozenCamp: { at: "road", regions: ["pass"], choices: [
    { win: [{ k: "item", rarity: "uncommon" }, { k: "corruption", who: "party", n: 6 }] },
    { win: [{ k: "loyalty", who: "party", n: 8 }, { k: "days", n: 1 }] },
    { stat: ["fai", 8], win: [{ k: "item", rarity: "uncommon" }, { k: "loyalty", who: "party", n: 5 }, { k: "corruption", who: "hero", n: 12 }] },
  ] },
  // ---- In a delve. Rewards go in the pot until you climb out. ----
  dTrap: { at: "delve", repeat: true, choices: [
    { check: { stat: "dex", dc: 11 }, win: [{ k: "gold", n: 34 }], lose: [{ k: "wound", who: "hero", n: 28 }] },
    { check: { stat: "con", dc: 10 }, win: [{ k: "gold", n: 22 }, { k: "wound", who: "hero", n: 8 }], lose: [{ k: "wound", who: "hero", n: 24 }] },
  ] },
  dRunes: { at: "delve", repeat: true, choices: [
    { check: { stat: "int", dc: 11 }, win: [{ k: "xp", who: "party", n: 22 }, { k: "gold", n: 18 }], lose: [{ k: "corruption", who: "party", n: 7 }] },
    { check: { stat: "str", dc: 12 }, win: [{ k: "gold", n: 38 }], lose: [{ k: "wound", who: "party", n: 14 }] },
    { race: "elf", win: [{ k: "gold", n: 34 }, { k: "xp", who: "party", n: 12 }, { k: "corruption", who: "hero", n: 10 }] },
  ] },
  dIdol: { at: "delve", repeat: true, choices: [
    { win: [{ k: "gold", n: 55 }, { k: "corruption", who: "party", n: 10 }] },
    { check: { stat: "fai", dc: 11 }, win: [{ k: "xp", who: "party", n: 25 }, { k: "corruption", who: "party", n: -8 }], lose: [{ k: "corruption", who: "hero", n: 14 }] },
    { trait: ["frugal", "loyal", "lucky"], win: [{ k: "gold", n: 55 }, { k: "xp", who: "party", n: 10 }, { k: "loyalty", who: "hero", n: -12 }] },
  ] },
  dChest: { at: "delve", repeat: true, choices: [
    { check: { stat: "dex", dc: 12 }, win: [{ k: "item", rarity: "uncommon" }], lose: [{ k: "wound", who: "hero", n: 22 }, { k: "gold", n: 10 }] },
    { check: { stat: "str", dc: 11 }, win: [{ k: "gold", n: 30 }], lose: [{ k: "wound", who: "hero", n: 15 }] },
    { race: "halforc", win: [{ k: "item", rarity: "uncommon" }, { k: "gold", n: 12 }, { k: "wound", who: "hero", n: 18 }] },
  ] },
  dGhost: { at: "delve", repeat: true, choices: [
    { check: { stat: "cha", dc: 11 }, win: [{ k: "gold", n: 40 }, { k: "xp", who: "party", n: 10 }], lose: [{ k: "corruption", who: "party", n: 8 }] },
    { check: { stat: "fai", dc: 11 }, win: [{ k: "embers", n: 1 }], lose: [{ k: "wound", who: "party", n: 15 }] },
    { trait: ["drunk", "charming", "restless"], win: [{ k: "gold", n: 40 }, { k: "xp", who: "party", n: 10 }, { k: "wound", who: "hero", n: 14 }] },
  ] },
  dRiver: { at: "delve", repeat: true, choices: [
    { check: { stat: "con", dc: 11 }, win: [{ k: "gold", n: 32 }, { k: "xp", who: "party", n: 10 }], lose: [{ k: "wound", who: "party", n: 16 }] },
    { check: { stat: "int", dc: 12 }, win: [{ k: "item", rarity: "common" }, { k: "gold", n: 20 }], lose: [{ k: "wound", who: "hero", n: 20 }] },
    { stat: ["dex", 8], win: [{ k: "gold", n: 40 }, { k: "xp", who: "party", n: 8 }, { k: "wound", who: "hero", n: 16 }] },
  ] },
  dCollapse: { at: "delve", repeat: true, choices: [
    { check: { stat: "str", dc: 11 }, win: [{ k: "xp", who: "party", n: 20 }, { k: "gold", n: 25 }], lose: [{ k: "wound", who: "party", n: 18 }] },
    { win: [{ k: "gold", n: -20 }] },
    { trait: ["sturdy", "slow"], win: [{ k: "gold", n: 34 }, { k: "xp", who: "party", n: 14 }, { k: "wound", who: "hero", n: 18 }] },
  ] },
  dHeart: { at: "delve", weight: 0, repeat: true, choices: [
    { win: [{ k: "item", rarity: "rare" }, { k: "gold", n: 60 }] },
    { win: [{ k: "embers", n: 3 }, { k: "xp", who: "party", n: 40 }] },
  ] },
  // ---- Story beats, placed by the rules ----
  oldCaptain: { at: "story", hero: "any", clues: ["captain"], choices: [{ win: [] }, { check: { stat: "cha", dc: 9 }, win: [{ k: "loyalty", who: "all", n: 8 }], lose: [{ k: "loyalty", who: "all", n: -4 }] }] },
  captainYours: { at: "story", hero: "any", clues: ["captain"], choices: [{ win: [] }, { check: { stat: "cha", dc: 9 }, win: [{ k: "loyalty", who: "all", n: 8 }], lose: [{ k: "loyalty", who: "all", n: -4 }] }] },
  lender: { at: "story", choices: [
    { win: [{ k: "loan", n: 170 }, { k: "follow", event: "lenderReturns", days: 8 }] },
    { win: [{ k: "loyalty", who: "all", n: 4 }] },
  ] },
  lenderReturns: { at: "story", choices: [
    { gold: 230, win: [] },
    { check: { stat: "cha", dc: 12 }, win: [{ k: "gold", n: -110 }], lose: [{ k: "gold", n: -230 }, { k: "wound", who: "all", n: 25 }] },
    { win: [{ k: "wound", who: "all", n: 35 }, { k: "loyalty", who: "all", n: -8 }, { k: "threat", n: 18, region: "road" }] },
  ] },
  turning: { at: "story", hero: "touched", repeat: true, choices: [
    { embers: 3, win: [{ k: "hold" }] },
    { win: [{ k: "turn" }] },
  ] },
  laidToRest: { at: "story", repeat: true, choices: [
    { win: [{ k: "embers", n: 2 }, { k: "loyalty", who: "all", n: 8 }] },
    { embers: 3, check: { stat: "fai", dc: 13 }, win: [{ k: "redeem" }], lose: [{ k: "loyalty", who: "all", n: -4 }] },
  ] },
  raid: { at: "story", hero: "any", repeat: true, choices: [
    { win: [{ k: "raid" }] },
    { gold: 130, win: [{ k: "rep", n: -6 }] },
    { embers: 2, win: [{ k: "loyalty", who: "all", n: 5 }] },
  ] },
  raidAgain: { at: "story", hero: "any", repeat: true, choices: [
    { win: [{ k: "raid" }] },
    { gold: 130, win: [{ k: "rep", n: -6 }] },
    { embers: 2, win: [{ k: "loyalty", who: "all", n: 5 }] },
  ] },
  emptyPlace: { at: "story", hero: "any", choices: [
    { needs: "theirs", win: [{ k: "bury" }, { k: "loyalty", who: "all", n: 8 }] },
    { needs: "heir", win: [{ k: "inherit" }] },
    { win: [{ k: "flag", flag: "freeBed" }, { k: "loyalty", who: "all", n: -4 }] },
  ] },
  firstGrave: { at: "story", hero: "any", speaker: "kirel", choices: [{ win: [{ k: "loyalty", who: "all", n: 6 }] }, { win: [{ k: "embers", n: 1 }] }] },
  shamanFire: { at: "story", opens: ["banners", "left"], clues: ["flee"], choices: [
    { win: [{ k: "flag", flag: "wall" }, { k: "embers", n: 1 }, { k: "threat", n: -30, region: "marsh" }] },
    { win: [{ k: "gold", n: 90 }, { k: "corruption", who: "all", n: 5 }] },
  ] },
  ledgerBook: { at: "story", choices: [
    { win: [{ k: "rep", n: 30 }, { k: "loyalty", who: "all", n: 10 }] },
    { win: [{ k: "gold", n: 220 }, { k: "loyalty", who: "all", n: -6 }] },
  ] },
  kingsCrown: { at: "story", clues: ["kept"], choices: [
    { win: [{ k: "embers", n: 3 }, { k: "threat", n: -40, region: "barrows" }] },
    { win: [{ k: "item", rarity: "rare" }, { k: "corruption", who: "all", n: 12 }] },
  ] },

  // ---- The house, one door at a time ----
  firstFire: { at: "story", speaker: "aeris", opens: ["bar"], choices: [{ win: [] }, { win: [] }] },
  theBoard: { at: "story", speaker: "kirel", opens: ["board"], choices: [{ win: [] }, { win: [] }] },
  pastTheDoor: { at: "story", icon: "moon", clues: ["flee"], choices: [{ win: [{ k: "xp", who: "all", n: 10 }] }, { win: [{ k: "loyalty", who: "all", n: 4 }] }] },
  kirelBook: { at: "story", speaker: "kirel", opens: ["book", "question"], clues: ["faces"], choices: [{ win: [] }, { win: [] }] },
  branethComes: { at: "story", speaker: "braneth", brings: ["braneth"], opens: ["hall", "company", "room-beds", "room-hearth", "room-bar"], choices: [{ win: [{ k: "loan", n: 40 }] }, { win: [{ k: "wound", who: "all", n: -20 }] }] },
  mavrenComes: { at: "story", speaker: "mavren", brings: ["mavren"], opens: ["room-forge", "room-yard", "lantern"], choices: [{ win: [{ k: "item", rarity: "common" }] }, { win: [{ k: "loan", n: 40 }] }] },
  darkHand: { at: "story", hero: "any", opens: ["cleanse", "room-shrine"], choices: [{ win: [{ k: "embers", n: 1 }] }, { win: [{ k: "corruption", who: "all", n: -8 }] }] },
  theLine: { at: "story", speaker: "kirel", opens: ["again"], choices: [{ win: [{ k: "xp", who: "all", n: 12 }] }, { win: [{ k: "bond", who: "all", n: 6 }] }] },
  overTheTable: { at: "story", speaker: "kirel", opens: ["through"], choices: [{ win: [{ k: "xp", who: "all", n: 12 }] }, { win: [{ k: "loyalty", who: "all", n: 4 }] }] },
  atTheGate: { at: "story", speaker: "kirel", opens: ["gate"], choices: [{ win: [{ k: "loyalty", who: "all", n: 4 }] }, { win: [{ k: "xp", who: "all", n: 12 }] }] },
  handInFire: { at: "story", icon: "ember", opens: ["hand"], choices: [{ win: [{ k: "hand" }] }, { win: [] }] },
  // Cast by `theyAsk`: whoever was closest to them, and the one who died because it had to be done.
  didYouKnow: { at: "story", hero: "any", two: true, choices: [{ win: [{ k: "loyalty", who: "all", n: -6 }, { k: "refuses" }] }, { win: [{ k: "loyalty", who: "hero", n: 8 }, { k: "unheard", n: WORD.unsaid }] }] },
  didYouKnowUp: { at: "story", hero: "any", two: true, choices: [{ win: [{ k: "loyalty", who: "all", n: -6 }, { k: "refuses" }] }, { win: [{ k: "loyalty", who: "hero", n: 8 }, { k: "unheard", n: WORD.unsaid }] }] },
  theStair: { at: "story", speaker: "solira", brings: ["solira"], opens: ["delve"], choices: [{ win: [] }, { win: [] }] },
  /** The guild has a name now, and a name is something to spend. */
  secondRank: { at: "story", speaker: "kirel", opens: ["tree"], choices: [{ win: [{ k: "rep", n: 6 }] }, { win: [{ k: "loyalty", who: "all", n: 4 }] }] },
  agentCaught: { at: "story", speaker: "kirel", choices: [{ gold: 60, win: [{ k: "loyalty", who: "all", n: 5 }] }, { win: [{ k: "loyalty", who: "all", n: -5 }] }] },
  agentSpoiled: { at: "story", speaker: "kirel", choices: [{ win: [{ k: "rep", n: 4 }] }, { win: [{ k: "gold", n: 12 }] }] },
  agentLooked: { at: "story", speaker: "kirel", choices: [{ win: [{ k: "rep", n: 4 }] }, { win: [{ k: "xp", who: "all", n: 8 }] }] },
  oldWage: { at: "story", speaker: "kirel", choices: [{ win: [{ k: "embers", n: 1 }] }, { win: [{ k: "loyalty", who: "all", n: 5 }] }] },
  towerLog: { at: "story", icon: "tower", opens: ["room-tower"], clues: ["fire"], choices: [{ win: [{ k: "threat", n: -8, region: "wood" }] }, { win: [{ k: "loyalty", who: "all", n: 4 }] }] },
  // ---- One: what is wrong with the house ----
  atHome: { at: "story", hero: "any", speaker: "braneth", clues: ["home"], choices: [{ win: [{ k: "corruption", who: "hero", n: -20 }] }, { win: [{ k: "loyalty", who: "hero", n: 8 }] }] },
  aerisSong: { at: "story", speaker: "aeris", clues: ["song"], choices: [{ win: [{ k: "loyalty", who: "all", n: 8 }] }, { win: [{ k: "embers", n: 1 }] }] },
  kirelGone: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "loyalty", who: "all", n: 3 }] }, { win: [{ k: "threat", n: -10, region: "wood" }] }] },
  whoFollows: { at: "story", icon: "moon", choices: [{ win: [{ k: "xp", who: "all", n: 12 }] }, { win: [{ k: "embers", n: 1 }] }] },
  theGrave: { at: "story", speaker: "kirel", clues: ["grave"], choices: [{ win: [{ k: "embers", n: 1 }] }, { win: [{ k: "corruption", who: "all", n: -10 }] }, { win: [{ k: "rep", n: 10 }] }] },
  // ---- Two: the flame ----
  atTheDoor: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "flag", flag: "told" }, { k: "loyalty", who: "all", n: 5 }] }, { win: [{ k: "loyalty", who: "all", n: 8 }, { k: "corruption", who: "all", n: 4 }] }] },
  oneTable: { at: "story", speaker: "solira", opens: ["banners"], clues: ["carried"], choices: [{ win: [{ k: "banner", id: "flame" }, { k: "loyalty", who: "all", n: 6 }] }, { win: [{ k: "banner", id: "flame" }, { k: "embers", n: 2 }] }] },
  thirteenthLamp: { at: "story", icon: "shrine", clues: ["lamp"], choices: [
    { win: [{ k: "flag", flag: "lampKept" }, { k: "embers", n: 2 }, { k: "favor", who: "temple", n: 10 }, { k: "corruption", who: "all", n: -15 }] },
    { win: [{ k: "flag", flag: "lampTold" }, { k: "rep", n: 30 }, { k: "favor", who: "temple", n: -15 }, { k: "favor", who: "crown", n: 8 }] },
  ] },
  shortDays: { at: "story", speaker: "solira", clues: ["days"], choices: [{ win: [{ k: "xp", who: "all", n: 25 }] }, { win: [{ k: "loan", n: 80 }] }] },
  dayCount: { at: "story", icon: "scales", clues: ["days", "noon"], choices: [
    { win: [{ k: "favor", who: "college", n: 10 }, { k: "loan", n: 120 }] },
    { win: [{ k: "favor", who: "college", n: -10 }, { k: "embers", n: 2 }, { k: "rep", n: 15 }] },
  ] },
  oswaldPaper: { at: "story", speaker: "oswald", clues: ["list"], choices: [{ win: [{ k: "favor", who: "crown", n: 8 }, { k: "loan", n: 60 }] }, { win: [{ k: "favor", who: "crown", n: -8 }, { k: "loyalty", who: "all", n: 8 }] }] },
  candidate: { at: "story", icon: "crown", clues: ["list", "boys"], choices: [{ win: [{ k: "recruit", cls: "warrior", up: 1, named: "Orrin" }, { k: "favor", who: "crown", n: -10 }] }, { win: [{ k: "flag", flag: "sentBack" }, { k: "loan", n: 200 }, { k: "favor", who: "crown", n: 10 }] }] },
  /** Whether she eats, and for whom. What you say to her is not forgotten: `supper`. */
  supperForTwo: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "flag", flag: "ate" }, { k: "corruption", who: "all", n: -6 }] }, { win: [{ k: "flag", flag: "leftIt" }, { k: "loyalty", who: "all", n: 6 }] }] },
  legGrows: { at: "story", speaker: "braneth", choices: [{ win: [{ k: "embers", n: 2 }, { k: "flame" }] }, { win: [{ k: "corruption", who: "all", n: -8 }] }] },
  oneWord: { at: "story", speaker: "solira", clues: ["word"], choices: [{ win: [{ k: "embers", n: 2 }] }, { win: [{ k: "xp", who: "all", n: 30 }] }] },
  lucanDrinks: { at: "story", speaker: "lucan", choices: [{ win: [{ k: "loyalty", who: "all", n: 5 }] }, { win: [{ k: "xp", who: "all", n: 25 }] }] },
  whatYouKilled: { at: "story", speaker: "solira", choices: [{ win: [{ k: "embers", n: 2 }, { k: "flame" }] }, { win: [{ k: "loyalty", who: "all", n: 10 }] }, { needs: "answered", win: [{ k: "embers", n: 2 }, { k: "loyalty", who: "all", n: 10 }] }] },
  lucanKneels: { at: "story", speaker: "lucan", choices: [{ win: [{ k: "flag", flag: "wolfsWord" }, { k: "word", name: "Lucan" }, { k: "loyalty", who: "all", n: 5 }] }, { win: [{ k: "unflag", flag: "wolfsWord" }, { k: "rep", n: 40 }, { k: "loan", n: 200 }] }] },
  // ---- Three: the going out ----
  starsOut: { at: "story", speaker: "kirel", choices: [{ win: [{ k: "flag", flag: "beacons" }, { k: "loan", n: 200 }] }, { win: [{ k: "flag", flag: "beacons" }, { k: "loyalty", who: "all", n: 8 }] }] },
  household: { at: "story", hero: "any", icon: "door", clues: ["name"], choices: [{ win: [{ k: "embers", n: 1 }, { k: "raid", house: true }] }, { win: [{ k: "loyalty", who: "all", n: 8 }, { k: "raid", house: true }] }] },
  fourFacesAfter: { at: "story", speaker: "kirel", choices: [{ win: [{ k: "loyalty", who: "all", n: 10 }] }, { win: [{ k: "embers", n: 2 }] }] },
  greatTable: { at: "story", speaker: "oswald", clues: ["lamps"], choices: [
    { win: [{ k: "favor", who: "crown", n: 12 }, { k: "favor", who: "temple", n: 12 }, { k: "favor", who: "college", n: 12 }] },
    { win: [{ k: "loyalty", who: "all", n: 12 }, { k: "rep", n: 30 }] },
    { needs: "wolfsWord", win: [{ k: "favor", who: "crown", n: 8 }, { k: "favor", who: "temple", n: 8 }, { k: "favor", who: "college", n: 8 }, { k: "loyalty", who: "all", n: 6 }] },
  ] },
  lastVerse: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "xp", who: "all", n: 30 }] }, { win: [{ k: "corruption", who: "all", n: -15 }] }] },
  aerisAsks: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "loyalty", who: "all", n: 6 }] }, { win: [{ k: "embers", n: 2 }] }] },
  aerisFinds: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "flag", flag: "told" }, { k: "loyalty", who: "all", n: -6 }] }, { win: [{ k: "flag", flag: "told" }, { k: "corruption", who: "all", n: 8 }] }] },
  bringHerHome: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "loyalty", who: "all", n: 10 }] }, { win: [{ k: "embers", n: 3 }] }] },
  sheWalksHome: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "loyalty", who: "all", n: 10 }] }, { win: [{ k: "embers", n: 3 }] }] },
  herCoat: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "walk" }] }, { win: [{ k: "loyalty", who: "all", n: 5 }] }] },
  /** What came of it. */
  sheGotUp: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "embers", n: 2 }] }, { win: [{ k: "loyalty", who: "all", n: 8 }, { k: "corruption", who: "all", n: -4 }] }] },
  outWithThem: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "embers", n: 2 }] }, { win: [{ k: "loyalty", who: "all", n: 8 }] }] },
  twelfth: { at: "story", speaker: "kirel", choices: [{ win: [{ k: "loan", n: 300 }] }, { win: [{ k: "xp", who: "all", n: 40 }] }, { win: [{ k: "corruption", who: "all", n: -25 }] }] },
  fears: { at: "story", hero: "any", choices: [{ win: [{ k: "loyalty", who: "all", n: 12 }, { k: "bond", who: "all", n: 10 }] }, { win: [{ k: "corruption", who: "all", n: -15 }] }] },
  lastEvening: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "embers", n: 3 }] }, { win: [{ k: "loyalty", who: "all", n: 20 }, { k: "bond", who: "all", n: 15 }] }, { win: [{ k: "wound", who: "all", n: -60 }] }] },
  /** What is left when it is on its knees, and you are what you are. */
  reckoning: { at: "story", icon: "ember", choices: [
    { win: [{ k: "ending", ending: "risen" }] },
    { needs: "hands", win: [{ k: "ending", ending: "shared" }] },
    { win: [{ k: "ending", ending: "loosed" }] },
  ] },
  // ---- What you say, and what comes of it ----
  wishQuiet: { at: "story", icon: "ember", choices: [{ win: [{ k: "wish", id: "quiet" }] }, { win: [{ k: "embers", n: 1 }] }] },
  wishRaise: { at: "story", icon: "ember", hero: "any", choices: [{ win: [{ k: "wish", id: "raise" }] }, { win: [{ k: "loyalty", who: "all", n: 8 }] }] },
  gotUp: { at: "story", speaker: "aeris", hero: "any", choices: [{ win: [{ k: "loyalty", who: "all", n: 6 }] }, { win: [{ k: "xp", who: "all", n: 20 }] }] },
  /** The same, on the nights you were at home and said it to the fire. */
  gotUpFire: { at: "story", speaker: "aeris", hero: "any", choices: [{ win: [{ k: "loyalty", who: "all", n: 6 }] }, { win: [{ k: "xp", who: "all", n: 20 }] }] },
  wishLighten: { at: "story", icon: "ember", choices: [{ win: [{ k: "wish", id: "lighten" }] }, { win: [{ k: "loyalty", who: "all", n: 5 }] }] },
  answerRight: { at: "story", icon: "book", choices: [{ win: [{ k: "embers", n: 2 }] }, { win: [{ k: "loyalty", who: "all", n: 10 }] }] },
  answerWrong: { at: "story", icon: "book", repeat: true, choices: [{ win: [] }, { win: [] }] },
  /** You ought to be dead. It closes by itself, or you let an ember do it. */
  carriedHome: { at: "story", icon: "heart", choices: [{ win: [{ k: "flame" }] }, { embers: 1, win: [] }] },

  // ---- What comes to the door in daylight ----
  kirelsPeople: { at: "story", speaker: "kirel", opens: ["agents"], clues: ["fee"], choices: [{ win: [] }, { win: [] }] },
  oswald: { at: "story", speaker: "oswald", opens: ["world"], choices: [{ win: [{ k: "favor", who: "crown", n: 8 }, { k: "rep", n: 4 }] }, { win: [{ k: "loan", n: 60 }] }] },
  lucanComes: { at: "story", speaker: "lucan", choices: [
    { win: [{ k: "flag", flag: "lucan" }, { k: "loyalty", who: "all", n: 5 }] },
    { win: [{ k: "flag", flag: "lucan" }, { k: "loan", n: 45 }] },
  ] },
  crownSends: { at: "story", speaker: "oswald", choices: [{ win: [{ k: "recruit", cls: "rogue" }] }, { win: [{ k: "gold", n: 80 }] }] },
  templeSends: { at: "story", choices: [{ win: [{ k: "recruit", cls: "cleric" }] }, { win: [{ k: "embers", n: 2 }] }] },
  collegeSends: { at: "story", choices: [{ win: [{ k: "recruit", cls: "mage" }] }, { win: [{ k: "item", rarity: "rare" }] }] },
  lucanBeaten: { at: "story", speaker: "lucan", choices: [{ win: [{ k: "flag", flag: "wolfsWord" }, { k: "word", name: "Lucan" }] }, { win: [{ k: "loan", n: 150 }] }] },
  lucanWins: { at: "story", speaker: "lucan", choices: [
    { check: { stat: "cha", dc: 12 }, win: [{ k: "flag", flag: "wolfsWord" }, { k: "word", name: "Lucan" }], lose: [{ k: "rep", n: -4 }] },
    { win: [{ k: "loyalty", who: "all", n: 8 }] },
  ] },
  wolfsLetter: { at: "tavern", to: 49, hero: "tempted", needs: "lucan", weight: 2, repeat: true, choices: [
    { gold: 60, win: [{ k: "loyalty", who: "hero", n: 26 }] },
    { check: { stat: "cha", dc: 9 }, win: [{ k: "loyalty", who: "hero", n: 20 }], lose: [{ k: "poach" }] },
    { win: [{ k: "poach" }, { k: "loan", n: 110 }] },
  ] },
  silverBox: { at: "tavern", needs: "open:world", weight: 2, choices: [
    { win: [{ k: "favor", who: "temple", n: 12 }, { k: "favor", who: "college", n: -6 }] },
    { win: [{ k: "favor", who: "college", n: 12 }, { k: "favor", who: "temple", n: -8 }, { k: "loan", n: 60 }] },
    { win: [{ k: "embers", n: 2 }, { k: "favor", who: "temple", n: -4 }, { k: "favor", who: "college", n: -4 }] },
  ] },
  elevenNames: { at: "tavern", needs: "open:world", from: 8, weight: 2, speaker: "oswald", choices: [
    { win: [{ k: "favor", who: "crown", n: 12 }, { k: "favor", who: "temple", n: -10 }, { k: "loan", n: 50 }, { k: "loyalty", who: "all", n: -4 }] },
    { win: [{ k: "favor", who: "temple", n: 12 }, { k: "favor", who: "crown", n: -7 }, { k: "flag", flag: "spared" }] },
    { check: { stat: "int", dc: 12 }, win: [{ k: "favor", who: "temple", n: 8 }, { k: "favor", who: "crown", n: 4 }, { k: "flag", flag: "spared" }], lose: [{ k: "favor", who: "crown", n: -10 }] },
  ] },
  twoStudents: { at: "tavern", needs: "open:world", from: 9, to: 51, weight: 2, choices: [
    { win: [{ k: "favor", who: "college", n: 14 }, { k: "favor", who: "temple", n: -9 }, { k: "corruption", who: "all", n: 3 }] },
    { win: [{ k: "favor", who: "temple", n: 7 }, { k: "favor", who: "college", n: -6 }] },
    { needs: "clue:fire", win: [{ k: "favor", who: "college", n: 8 }, { k: "loan", n: 40 }] },
  ] },
  goat: { at: "tavern", needs: "here:braneth", from: 7, speaker: "braneth", weight: 1.5, choices: [
    { win: [{ k: "favor", who: "crown", n: -3 }, { k: "loyalty", who: "all", n: 7 }] },
    { gold: 20, win: [{ k: "favor", who: "crown", n: 7 }] },
  ] },
  // ---- From the board the four of them drew on, before there was a game ----
  gourdHead: { at: "tavern", icon: "gourd", from: 5, to: 66, weight: 2, choices: [
    { win: [{ k: "gift", base: "gourdhead" }, { k: "follow", event: "gourdBandits", days: 2 }] },
    { win: [{ k: "loyalty", who: "all", n: -3 }, { k: "threat", n: -6, region: "road" }] },
  ] },
  gourdBandits: { at: "story", icon: "gourd", choices: [
    { win: [{ k: "lose", base: "gourdhead" }, { k: "loan", n: 60 }, { k: "loyalty", who: "all", n: -6 }] },
    { check: { stat: "cha", dc: 11 }, win: [{ k: "loyalty", who: "all", n: 5 }, { k: "follow", event: "gourdBody", days: 2 }], lose: [{ k: "raid", band: true }, { k: "follow", event: "gourdBody", days: 2 }] },
    { win: [{ k: "loyalty", who: "all", n: 8 }, { k: "raid", band: true }, { k: "follow", event: "gourdBody", days: 2 }] },
  ] },
  gourdBody: { at: "story", icon: "gourd", choices: [
    { win: [{ k: "lose", base: "gourdhead" }, { k: "gift", base: "gourdplate" }, { k: "loyalty", who: "all", n: 5 }] },
    { win: [{ k: "corruption", who: "all", n: 5 }, { k: "embers", n: 1 }] },
  ] },
  stranger: { at: "tavern", hero: "strongest", from: 7, weight: 1.5, choices: [
    { check: { stat: "con", dc: 12 }, win: [{ k: "recruit", up: 1 }, { k: "rep", n: 10 }, { k: "xp", who: "hero", n: 40 }], lose: [{ k: "die" }] },
    { win: [{ k: "rep", n: -6 }] },
    { gold: 60, win: [{ k: "loyalty", who: "hero", n: 6 }] },
  ] },
  trainee: { at: "tavern", from: 6, to: 58, speaker: "aeris", weight: 1.5, choices: [
    { win: [{ k: "recruit" }] },
    { win: [{ k: "follow", event: "traineeDone", days: 9 }] },
  ] },
  traineeDone: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "recruit", up: 2 }] }, { win: [{ k: "embers", n: 1 }, { k: "rep", n: 12 }] }] },
  heirloom: { at: "tavern", from: 6, needs: "here:mavren", speaker: "mavren", weight: 1.5, choices: [
    { win: [{ k: "loan", n: 45 }] },
    { win: [{ k: "follow", event: "heirloomSold", days: 5 }] },
  ] },
  heirloomSold: { at: "story", speaker: "mavren", choices: [{ win: [{ k: "loan", n: 110 }] }, { win: [{ k: "item", rarity: "rare" }] }] },
  yardAltar: { at: "tavern", icon: "shrine", from: 8, weight: 1.5, when: (g) => ["warrior", "cleric"].every((c) => g.roster.some((a) => a.cls === c && a.id !== "keeper")), choices: [
    { win: [{ k: "stat", stat: "str", n: 2, cls: "warrior" }] },
    { win: [{ k: "stat", stat: "fai", n: 2, cls: "cleric" }] },
  ] },
  boneSetter: { at: "tavern", hero: "any", from: 10, weight: 1.5, choices: [
    { win: [{ k: "stat", stat: "con", n: -3 }, { k: "stat", stat: "main", n: 4 }] },
    { win: [{ k: "loyalty", who: "hero", n: 4 }] },
  ] },
  loosePage: { at: "tavern", hero: "any", from: 9, weight: 1.5, choices: [
    { check: { stat: "int", dc: 11 }, win: [{ k: "level" }], lose: [{ k: "corruption", who: "hero", n: 24 }, { k: "wound", who: "hero", n: 25 }] },
    { win: [{ k: "embers", n: 1 }] },
  ] },
  coldSpring: { at: "tavern", from: 11, needs: "here:solira", speaker: "solira", weight: 1.5, when: (g) => g.roster.some((a) => a.cls === "mage" && a.id !== "keeper"), choices: [
    { gold: 100, check: { stat: "int", dc: 11 }, win: [{ k: "level", cls: "mage" }, { k: "favor", who: "college", n: 6 }], lose: [{ k: "item", rarity: "uncommon" }] },
    { win: [] },
  ] },
  grandmother: { at: "story", icon: "charm", choices: [
    { gold: 70, win: [{ k: "loyalty", who: "all", n: 8 }] },
    { check: { stat: "cha", dc: 11 }, win: [{ k: "embers", n: 1 }, { k: "loyalty", who: "all", n: 4 }], lose: [{ k: "mood", id: "curse" }] },
    { win: [{ k: "mood", id: "curse" }, { k: "loyalty", who: "all", n: 12 }] },
  ] },
  greatSmith: { at: "tavern", from: 10, needs: "here:mavren", speaker: "mavren", weight: 2, when: (g) => g.stash.filter((i) => i.rarity !== "legendary" && !i.named).length >= 3, choices: [
    { win: [{ k: "forge" }] },
    { win: [{ k: "loan", n: 25 }] },
  ] },
  accused: { at: "tavern", hero: "any", needs: "open:world", from: 9, speaker: "oswald", weight: 1.5, choices: [
    { win: [{ k: "leave" }, { k: "favor", who: "crown", n: 12 }, { k: "loyalty", who: "all", n: -6 }] },
    { win: [{ k: "loyalty", who: "hero", n: 24 }, { k: "loyalty", who: "all", n: 4 }, { k: "favor", who: "crown", n: -10 }, { k: "rep", n: -8 }] },
    { check: { stat: "int", dc: 12 }, win: [{ k: "favor", who: "crown", n: 6 }, { k: "loyalty", who: "hero", n: 14 }], lose: [{ k: "favor", who: "crown", n: -12 }, { k: "rep", n: -8 }] },
  ] },
  talkPride: { at: "tavern", hero: "any", two: true, from: 4, weight: 1.5, choices: [
    { win: [{ k: "mood", id: "pride" }] },
    { win: [{ k: "loyalty", who: "all", n: 3 }] },
  ] },
  talkBlood: { at: "tavern", hero: "any", two: true, from: 6, weight: 1.5, when: (g) => new Set(g.roster.map((a) => a.race)).size > 1, choices: [
    { check: { stat: "cha", dc: 10 }, win: [{ k: "bond", who: "all", n: 6 }], lose: [{ k: "mood", id: "quarrel" }] },
    { gold: 30, win: [{ k: "loyalty", who: "all", n: 3 }] },
    { win: [{ k: "mood", id: "quarrel" }, { k: "gold", n: 40 }] },
  ] },
  // Things you say you will do.
  houseTalk: { at: "tavern", needs: "open:world", from: 7, to: 59, weight: 2, speaker: "aeris", when: (g) => room(g) >= 2, choices: [{ win: [{ k: "promise", id: "beds" }] }, { win: [{ k: "loyalty", who: "all", n: -4 }] }] },
  crownEye: { at: "tavern", needs: "open:world", from: 8, to: 66, weight: 2, speaker: "oswald", choices: [{ win: [{ k: "promise", id: "crown" }] }, { win: [{ k: "favor", who: "crown", n: -3 }] }] },
  nightWatch: { at: "tavern", from: 9, to: 66, weight: 2, speaker: "kirel", when: (g) => g.roster.length >= 5 && g.gold >= 120, choices: [{ win: [{ k: "promise", id: "watch" }] }, { win: [{ k: "loan", n: -80 }, { k: "rep", n: -4 }] }] },
  quietClerk: { at: "tavern", icon: "bell", needs: "lucan", from: 12, to: 66, weight: 2, choices: [{ win: [{ k: "promise", id: "lose" }, { k: "loan", n: 40 }] }, { win: [{ k: "loyalty", who: "all", n: 5 }, { k: "rep", n: 4 }] }] },
  bedsKept: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "loyalty", who: "all", n: 12 }, { k: "rep", n: 10 }] }] },
  bedsBroken: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "loyalty", who: "all", n: -8 }] }] },
  crownKept: { at: "story", speaker: "oswald", choices: [{ win: [{ k: "item", rarity: "uncommon" }, { k: "item", rarity: "rare" }, { k: "favor", who: "crown", n: 8 }] }] },
  crownBroken: { at: "story", speaker: "oswald", choices: [{ win: [{ k: "favor", who: "crown", n: -8 }, { k: "rep", n: -6 }] }] },
  watchKept: { at: "story", speaker: "kirel", choices: [{ win: [{ k: "rep", n: 12 }, { k: "threat", n: -18, region: "road" }] }, { win: [{ k: "loan", n: 90 }, { k: "loyalty", who: "all", n: 3 }] }] },
  watchBroken: { at: "story", speaker: "kirel", choices: [{ win: [{ k: "loan", n: -140 }, { k: "loyalty", who: "all", n: -5 }] }] },
  loseKept: { at: "story", icon: "bell", choices: [{ win: [{ k: "recruit", up: 2 }, { k: "rep", n: -10 }] }, { win: [{ k: "loan", n: 160 }, { k: "rep", n: -10 }] }] },
  loseBroken: { at: "story", icon: "bell", choices: [{ win: [{ k: "loan", n: -40 }, { k: "rep", n: 6 }] }] },
  aerisWindow: { at: "story", speaker: "aeris", choices: [{ win: [{ k: "corruption", who: "all", n: -8 }] }, { win: [{ k: "loyalty", who: "all", n: 7 }] }] },
  kirelRoof: { at: "tavern", from: 4, speaker: "kirel", weight: 1.5, choices: [{ win: [{ k: "xp", who: "all", n: 18 }] }, { win: [{ k: "embers", n: 1 }] }] },
};
for (const id of Object.keys(CAST)) Object.assign(EVENTS, personal(id));

/** What the keeper would do because of what they were. No roll: this is what they are good at. */
const ORIGIN_CHOICES: Record<string, [OriginId, Effect[]][]> = {
  dice: [["deserter", [{ k: "bond", who: "other", n: 20 }, { k: "loyalty", who: "all", n: 3 }]]],
  brawl: [["fiddler", [{ k: "bond", who: "other", n: 20 }, { k: "loyalty", who: "all", n: 5 }]]],
  minstrel: [["fiddler", [{ k: "rep", n: 14 }, { k: "loyalty", who: "all", n: 8 }]]],
  peddler: [["poacher", [{ k: "gold", n: 45 }]]],
  orphan: [["poacher", [{ k: "loyalty", who: "all", n: 6 }, { k: "follow", event: "orphanGrown", days: 6 }, { k: "flag", flag: "child" }]]],
  fever: [["witch", [{ k: "wound", who: "hero", n: -60 }, { k: "loyalty", who: "hero", n: 8 }]]],
  nightmare: [["witch", [{ k: "corruption", who: "hero", n: -28 }]], ["lamplighter", [{ k: "corruption", who: "hero", n: -22 }, { k: "loyalty", who: "hero", n: 5 }]]],
  taxman: [["deserter", [{ k: "rep", n: 8 }]]],
  prophet: [["sexton", [{ k: "embers", n: 1 }, { k: "threat", n: -15, region: "barrows" }]]],
  firstGrave: [["sexton", [{ k: "loyalty", who: "all", n: 14 }]]],
  towerLog: [["lamplighter", [{ k: "threat", n: -16, region: "wood" }, { k: "embers", n: 1 }]]],
  laidToRest: [["sexton", [{ k: "embers", n: 2 }, { k: "loyalty", who: "all", n: 8 }, { k: "corruption", who: "all", n: -10 }]]],
  raid: [["deserter", [{ k: "xp", who: "all", n: 15 }, { k: "raid" }]], ["poacher", [{ k: "embers", n: 1 }, { k: "raid" }]]],
  darkHand: [["witch", [{ k: "corruption", who: "hero", n: -30 }, { k: "embers", n: 1 }]]],
  raise: [["sellsword", [{ k: "loyalty", who: "hero", n: 24 }]]],
  wolfsLetter: [["sellsword", [{ k: "loyalty", who: "hero", n: 24 }, { k: "rep", n: 3 }]]],
};
for (const [id, extra] of Object.entries(ORIGIN_CHOICES)) for (const [origin, win] of extra) EVENTS[id].choices.push({ needs: `origin:${origin}`, origin, win });
