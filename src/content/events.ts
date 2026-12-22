import type { ClassId, RegionId, StatKey } from "../rules/types";

/** `who`: hero is the one the event is about; party is everyone on the quest; all is the roster. */
export type Who = "hero" | "other" | "party" | "all";
export type Effect =
  | { k: "gold" | "embers" | "rep" | "days"; n: number }
  | { k: "loan"; n: number }
  | { k: "threat"; n: number; region?: RegionId }
  | { k: "loyalty" | "corruption" | "wound" | "xp" | "bond"; who: Who; n: number }
  | { k: "trait"; who: "hero" | "other"; trait: string }
  | { k: "item"; rarity: "common" | "uncommon" | "rare" }
  | { k: "banner" }
  | { k: "recruit"; cls?: ClassId }
  | { k: "leave" }
  | { k: "turn" }
  | { k: "hold" }
  | { k: "redeem" }
  | { k: "follow"; event: string; days: number }
  | { k: "flag"; flag: string };

export interface Choice {
  gold?: number;
  embers?: number;
  /** Someone of this class must be there. */
  cls?: ClassId;
  check?: { stat: StatKey; dc: number };
  win: Effect[];
  lose?: Effect[];
}
export interface EventDef {
  at: "tavern" | "road" | "delve" | "story";
  /** Which kind of person it is about. */
  hero?: "any" | "wounded" | "unhappy" | "touched" | "drunk" | "bonded" | ClassId;
  two?: boolean;
  regions?: RegionId[];
  from?: number;
  weight?: number;
  repeat?: boolean;
  choices: Choice[];
}

export const EVENTS: Record<string, EventDef> = {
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
  minstrel: { at: "tavern", choices: [
    { gold: 25, win: [{ k: "loyalty", who: "all", n: 7 }] },
    { gold: 50, win: [{ k: "rep", n: 14 }, { k: "loyalty", who: "all", n: 3 }] },
    { win: [] },
  ] },
  peddler: { at: "tavern", from: 3, repeat: true, choices: [
    { gold: 70, win: [{ k: "item", rarity: "uncommon" }] },
    { gold: 160, win: [{ k: "item", rarity: "rare" }] },
    { win: [] },
  ] },
  orphan: { at: "tavern", from: 4, choices: [
    { win: [{ k: "loyalty", who: "all", n: 5 }, { k: "gold", n: -15 }, { k: "follow", event: "orphanGrown", days: 9 }] },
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
    { gold: 80, win: [{ k: "bond", who: "other", n: 50 }, { k: "loyalty", who: "all", n: 12 }] },
    { win: [{ k: "bond", who: "other", n: 25 }] },
  ] },
  training: { at: "tavern", hero: "any", two: true, repeat: true, choices: [
    { win: [{ k: "xp", who: "hero", n: 25 }, { k: "xp", who: "other", n: 25 }, { k: "wound", who: "hero", n: 8 }] },
    { win: [{ k: "bond", who: "other", n: 12 }] },
  ] },
  prophet: { at: "tavern", from: 9, choices: [
    { win: [{ k: "embers", n: 2 }, { k: "corruption", who: "all", n: 4 }] },
    { gold: 30, win: [{ k: "threat", n: -20, region: "barrows" }] },
    { win: [{ k: "rep", n: -4 }] },
  ] },
  recruitDrifter: { at: "tavern", from: 5, choices: [
    { gold: 30, win: [{ k: "recruit" }] },
    { win: [] },
  ] },
  bannerFound: { at: "tavern", from: 6, weight: 3, choices: [{ win: [{ k: "banner" }] }] },
  bannerSecond: { at: "tavern", from: 13, weight: 3, choices: [{ gold: 60, win: [{ k: "banner" }] }, { win: [{ k: "gold", n: 40 }] }] },
  cat: { at: "tavern", from: 2, choices: [
    { win: [{ k: "loyalty", who: "all", n: 6 }, { k: "flag", flag: "cat" }] },
    { win: [] },
  ] },
  // ---- On the road ----
  bridge: { at: "road", choices: [
    { check: { stat: "str", dc: 11 }, win: [{ k: "xp", who: "party", n: 12 }], lose: [{ k: "wound", who: "party", n: 12 }] },
    { gold: 25, win: [] },
    { win: [{ k: "days", n: 1 }] },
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
  lostChild: { at: "road", choices: [
    { win: [{ k: "days", n: 1 }, { k: "rep", n: 12 }, { k: "loyalty", who: "party", n: 8 }] },
    { check: { stat: "dex", dc: 12 }, win: [{ k: "rep", n: 10 }, { k: "xp", who: "party", n: 14 }], lose: [{ k: "corruption", who: "party", n: 6 }, { k: "wound", who: "hero", n: 20 }] },
    { win: [{ k: "loyalty", who: "party", n: -6 }] },
  ] },
  merchantWagon: { at: "road", choices: [
    { check: { stat: "str", dc: 10 }, win: [{ k: "gold", n: 40 }, { k: "rep", n: 4 }], lose: [{ k: "wound", who: "hero", n: 18 }] },
    { check: { stat: "dex", dc: 13 }, win: [{ k: "item", rarity: "uncommon" }], lose: [{ k: "rep", n: -8 }, { k: "loyalty", who: "party", n: -3 }] },
    { win: [] },
  ] },
  whispers: { at: "road", regions: ["barrows", "pass", "deep"], repeat: true, choices: [
    { check: { stat: "fai", dc: 12 }, win: [{ k: "xp", who: "party", n: 30 }], lose: [{ k: "corruption", who: "party", n: 12 }] },
    { win: [{ k: "corruption", who: "hero", n: 18 }, { k: "threat", n: -12 }] },
    { embers: 1, win: [{ k: "corruption", who: "party", n: -8 }] },
  ] },
  deserter: { at: "road", regions: ["road", "pass"], choices: [
    { win: [{ k: "recruit", cls: "warrior" }] },
    { check: { stat: "cha", dc: 12 }, win: [{ k: "threat", n: -15 }, { k: "xp", who: "party", n: 15 }], lose: [] },
    { win: [{ k: "gold", n: 40 }, { k: "loyalty", who: "party", n: -5 }] },
  ] },
  mushrooms: { at: "road", regions: ["marsh", "wood"], hero: "any", choices: [
    { check: { stat: "int", dc: 10 }, win: [{ k: "wound", who: "party", n: -35 }], lose: [{ k: "wound", who: "party", n: 10 }, { k: "bond", who: "party", n: 10 }] },
    { win: [] },
  ] },
  duel: { at: "road", hero: "warrior", choices: [
    { check: { stat: "str", dc: 12 }, win: [{ k: "xp", who: "hero", n: 60 }, { k: "rep", n: 8 }], lose: [{ k: "wound", who: "hero", n: 35 }, { k: "xp", who: "hero", n: 25 }] },
    { win: [{ k: "loyalty", who: "hero", n: -5 }] },
  ] },
  frozenCamp: { at: "road", regions: ["pass"], choices: [
    { win: [{ k: "item", rarity: "uncommon" }, { k: "corruption", who: "party", n: 6 }] },
    { win: [{ k: "loyalty", who: "party", n: 8 }, { k: "days", n: 1 }] },
  ] },
  // ---- In a delve. Rewards go in the pot until you climb out. ----
  dTrap: { at: "delve", repeat: true, choices: [
    { check: { stat: "dex", dc: 11 }, win: [{ k: "gold", n: 34 }], lose: [{ k: "wound", who: "hero", n: 28 }] },
    { check: { stat: "con", dc: 10 }, win: [{ k: "gold", n: 22 }, { k: "wound", who: "hero", n: 8 }], lose: [{ k: "wound", who: "hero", n: 24 }] },
  ] },
  dRunes: { at: "delve", repeat: true, choices: [
    { check: { stat: "int", dc: 11 }, win: [{ k: "xp", who: "party", n: 22 }, { k: "gold", n: 18 }], lose: [{ k: "corruption", who: "party", n: 7 }] },
    { check: { stat: "str", dc: 12 }, win: [{ k: "gold", n: 38 }], lose: [{ k: "wound", who: "party", n: 14 }] },
  ] },
  dIdol: { at: "delve", repeat: true, choices: [
    { win: [{ k: "gold", n: 55 }, { k: "corruption", who: "party", n: 10 }] },
    { check: { stat: "fai", dc: 11 }, win: [{ k: "xp", who: "party", n: 25 }, { k: "corruption", who: "party", n: -8 }], lose: [{ k: "corruption", who: "hero", n: 14 }] },
  ] },
  dChest: { at: "delve", repeat: true, choices: [
    { check: { stat: "dex", dc: 12 }, win: [{ k: "item", rarity: "uncommon" }], lose: [{ k: "wound", who: "hero", n: 22 }, { k: "gold", n: 10 }] },
    { check: { stat: "str", dc: 11 }, win: [{ k: "gold", n: 30 }], lose: [{ k: "wound", who: "hero", n: 15 }] },
  ] },
  dGhost: { at: "delve", repeat: true, choices: [
    { check: { stat: "cha", dc: 11 }, win: [{ k: "gold", n: 40 }, { k: "xp", who: "party", n: 10 }], lose: [{ k: "corruption", who: "party", n: 8 }] },
    { check: { stat: "fai", dc: 11 }, win: [{ k: "embers", n: 1 }], lose: [{ k: "wound", who: "party", n: 15 }] },
  ] },
  dRiver: { at: "delve", repeat: true, choices: [
    { check: { stat: "con", dc: 11 }, win: [{ k: "gold", n: 32 }, { k: "xp", who: "party", n: 10 }], lose: [{ k: "wound", who: "party", n: 16 }] },
    { check: { stat: "int", dc: 12 }, win: [{ k: "item", rarity: "common" }, { k: "gold", n: 20 }], lose: [{ k: "wound", who: "hero", n: 20 }] },
  ] },
  dCollapse: { at: "delve", repeat: true, choices: [
    { check: { stat: "str", dc: 11 }, win: [{ k: "xp", who: "party", n: 20 }, { k: "gold", n: 25 }], lose: [{ k: "wound", who: "party", n: 18 }] },
    { win: [{ k: "gold", n: -20 }] },
  ] },
  dHeart: { at: "delve", weight: 0, repeat: true, choices: [
    { win: [{ k: "item", rarity: "rare" }, { k: "gold", n: 60 }] },
    { win: [{ k: "embers", n: 3 }, { k: "xp", who: "party", n: 40 }] },
  ] },
  // ---- Story beats, placed by the rules ----
  oldCaptain: { at: "story", hero: "any", choices: [{ win: [] }, { check: { stat: "cha", dc: 9 }, win: [{ k: "loyalty", who: "all", n: 8 }], lose: [{ k: "loyalty", who: "all", n: -4 }] }] },
  captainYours: { at: "story", hero: "any", choices: [{ win: [] }, { check: { stat: "cha", dc: 9 }, win: [{ k: "loyalty", who: "all", n: 8 }], lose: [{ k: "loyalty", who: "all", n: -4 }] }] },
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
  shamanFire: { at: "story", choices: [
    { win: [{ k: "embers", n: 1 }, { k: "threat", n: -30, region: "marsh" }] },
    { win: [{ k: "gold", n: 90 }, { k: "corruption", who: "all", n: 5 }] },
  ] },
  ledgerBook: { at: "story", choices: [
    { win: [{ k: "rep", n: 30 }, { k: "loyalty", who: "all", n: 10 }] },
    { win: [{ k: "gold", n: 220 }, { k: "loyalty", who: "all", n: -6 }] },
  ] },
  kingsCrown: { at: "story", choices: [
    { win: [{ k: "embers", n: 3 }, { k: "threat", n: -40, region: "barrows" }] },
    { win: [{ k: "item", rarity: "rare" }, { k: "corruption", who: "all", n: 12 }] },
  ] },
};
export const BOSS_AFTERMATH: Record<string, string> = { grukthak: "shamanFire", redLedger: "ledgerBook", barrowKing: "kingsCrown" };
