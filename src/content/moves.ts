import type { OriginId } from "../pixel/face";
import type { ClassId } from "../rules/types";
import type { CompanyId } from "./company";
import { DEEP } from "./deep";

export type Fx = "quake" | "fire" | "ice" | "light" | "shadow" | "blood" | "blades" | "bell" | "roots" | "storm";
export type Status = "stun" | "root" | "slow" | "weak" | "mark" | "poison" | "burn" | "hidden" | "taunt" | "brace" | "roused";
type On = "foes" | "allies" | "self" | "all";

/** One thing a move does. A move is a short list of these, so rules, forecast, bot and tooltips all read the same data. */
export type Effect =
  | { e: "hit"; pow: number; drain?: number; execute?: number; pierce?: true }
  | { e: "push" | "pull"; n: number }
  | { e: "set"; s: Status; n: number; on?: On }
  | { e: "heal" | "shield" | "raise"; pct: number; on?: On }
  | { e: "ward" | "again" | "clear"; on?: On }
  /** Walk once more. */
  | { e: "fleet"; on?: On }
  | { e: "fire"; n: number }
  | { e: "lay"; tile: "pit" | "wall" | "stone" | "trap" | "thorn" | "lamp"; n?: number }
  | { e: "leap" | "swap" | "ember" }
  | { e: "pay"; pct: number }
  | { e: "cool"; n: number }
  | { e: "call"; who: string; n: number }
  /** Everything on the other side, and you. */
  | { e: "given" };

export interface Move {
  /** Whom or what may be pointed at. */
  aim: "foe" | "ally" | "other" | "any" | "self" | "spot" | "empty";
  range?: [number, number];
  /** What is caught by it, around the point aimed at (or around the one using it, for self). */
  area?: "one" | "cross" | "square" | "ring" | "disc" | "line" | "path" | "arc" | "row" | "foes" | "party" | "bolt" | "dark" | "rest";
  /** Length of a line. */
  len?: number;
  /** Only this many of them, weakest first. */
  most?: number;
  does: Effect[];
  /** Rounds before it can be used again. */
  cd?: number;
  /** Once in a fight. */
  once?: true;
  /** Leaves the action for something else. */
  free?: true;
  melee?: true;
  /** Only once what you are fighting is under half. */
  low?: true;
  fx: Fx;
  icon: string;
  /** Enemies: the ground is marked a round before, and whoever has left it is safe. */
  ground?: true;
}

const near: [number, number] = [1, 1];
/** On everybody of theirs who has nowhere to stand. */
const GREAT_POW = 0.9;
export const MOVES: Record<string, Move> = {
  // ---- what a trade teaches ----
  strike: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 1 }], fx: "blades", icon: "sword" },
  shove: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 0.4 }, { e: "push", n: 2 }], fx: "quake", icon: "shove" },
  brace: { aim: "self", does: [{ e: "shield", pct: 0.2, on: "self" }, { e: "set", s: "brace", n: 1, on: "self" }, { e: "set", s: "taunt", n: 1, on: "self" }], cd: 2, fx: "quake", icon: "ward" },
  bolt: { aim: "foe", range: [1, 4], does: [{ e: "hit", pow: 0.9 }], fx: "storm", icon: "bolt" },
  burst: { aim: "spot", range: [2, 4], area: "cross", does: [{ e: "hit", pow: 0.75 }, { e: "fire", n: 2 }], cd: 2, fx: "fire", icon: "flame" },
  frost: { aim: "foe", range: [1, 4], does: [{ e: "hit", pow: 0.5 }, { e: "set", s: "root", n: 1 }], cd: 2, fx: "ice", icon: "frost" },
  smite: { aim: "foe", range: [1, 3], does: [{ e: "hit", pow: 0.8 }], fx: "light", icon: "bolt" },
  mend: { aim: "ally", range: [0, 3], does: [{ e: "heal", pct: 0.3, on: "allies" }], cd: 1, fx: "light", icon: "mend" },
  ward: { aim: "ally", range: [0, 3], does: [{ e: "ward", on: "allies" }], cd: 2, fx: "light", icon: "ward" },
  stab: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 1 }], fx: "blades", icon: "dagger" },
  knife: { aim: "foe", range: [2, 4], does: [{ e: "hit", pow: 0.65 }], fx: "blades", icon: "knife" },
  slip: { aim: "empty", range: [1, 4], does: [{ e: "leap" }, { e: "set", s: "hidden", n: 1, on: "self" }], cd: 3, free: true, fx: "shadow", icon: "slip" },
  shot: { aim: "foe", range: [2, 5], does: [{ e: "hit", pow: 0.95 }], fx: "blades", icon: "bow" },

  // ---- warriors ----
  barway: { aim: "empty", range: [1, 2], does: [{ e: "lay", tile: "wall", n: 2 }], cd: 2, free: true, fx: "quake", icon: "wall" },
  gateShut: { aim: "self", area: "ring", does: [{ e: "hit", pow: 0.8 }, { e: "push", n: 2 }, { e: "shield", pct: 0.2, on: "allies" }, { e: "set", s: "taunt", n: 2, on: "self" }], once: true, fx: "quake", icon: "sig" },
  dig: { aim: "empty", range: near, does: [{ e: "lay", tile: "pit" }], cd: 2, free: true, fx: "quake", icon: "pit" },
  belowFrost: { aim: "foe", range: near, area: "arc", melee: true, does: [{ e: "hit", pow: 1.7 }, { e: "set", s: "stun", n: 1 }, { e: "shield", pct: 0.3, on: "self" }], once: true, fx: "quake", icon: "sig" },
  millburner: { aim: "empty", range: [1, 3], area: "ring", melee: true, does: [{ e: "pay", pct: 0.08 }, { e: "leap" }, { e: "hit", pow: 0.8 }], cd: 2, fx: "blood", icon: "leap" },
  allOfThem: { aim: "self", area: "ring", melee: true, does: [{ e: "pay", pct: 0.12 }, { e: "hit", pow: 1.7 }, { e: "again", on: "self" }], once: true, fx: "blood", icon: "sig" },
  inHisPlace: { aim: "other", range: [1, 4], does: [{ e: "swap" }, { e: "ward", on: "self" }], cd: 2, free: true, fx: "light", icon: "swap" },
  whereHeStood: { aim: "self", area: "party", does: [{ e: "shield", pct: 0.6, on: "self" }, { e: "set", s: "taunt", n: 2, on: "self" }, { e: "set", s: "brace", n: 2, on: "self" }, { e: "cool", n: 2 }], once: true, fx: "light", icon: "sig" },
  longBlade: { aim: "foe", range: near, area: "line", len: 3, melee: true, does: [{ e: "hit", pow: 1.1, pierce: true }], cd: 1, fx: "blades", icon: "line" },
  theOath: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 3.4 }, { e: "set", s: "stun", n: 1 }], once: true, fx: "blades", icon: "sig" },
  noMaam: { aim: "self", area: "disc", does: [{ e: "set", s: "weak", n: 2 }, { e: "set", s: "taunt", n: 1, on: "self" }], cd: 2, free: true, fx: "shadow", icon: "hush" },
  answerHer: { aim: "self", area: "foes", does: [{ e: "hit", pow: 0.7 }, { e: "set", s: "weak", n: 2 }, { e: "set", s: "slow", n: 1 }], once: true, fx: "shadow", icon: "sig" },

  // ---- mages ----
  shutDoors: { aim: "spot", range: near, area: "line", len: 5, does: [{ e: "hit", pow: 0.5 }, { e: "fire", n: 3 }], cd: 3, fx: "fire", icon: "wallfire" },
  schoolFire: { aim: "self", area: "foes", does: [{ e: "hit", pow: 1 }, { e: "fire", n: 2 }], once: true, fx: "fire", icon: "sig" },
  seenTheDay: { aim: "foe", range: [1, 7], does: [{ e: "set", s: "mark", n: 2 }], cd: 1, free: true, fx: "shadow", icon: "eye" },
  threeNames: { aim: "self", area: "foes", most: 3, does: [{ e: "hit", pow: 1.5, execute: 60 }], once: true, fx: "shadow", icon: "sig" },
  footnote: { aim: "foe", range: [1, 4], does: [{ e: "hit", pow: 0.6 }, { e: "push", n: 3 }], cd: 1, fx: "storm", icon: "shove" },
  lastPage: { aim: "self", area: "foes", most: 5, does: [{ e: "hit", pow: 1.15 }], once: true, fx: "storm", icon: "sig" },
  otherDoor: { aim: "other", range: [1, 5], does: [{ e: "swap" }], cd: 1, free: true, fx: "shadow", icon: "swap" },
  twentieth: { aim: "spot", range: [1, 5], area: "square", does: [{ e: "hit", pow: 1.1 }, { e: "fire", n: 2 }, { e: "ember" }], once: true, fx: "fire", icon: "sig" },
  oneBean: { aim: "spot", range: [1, 5], area: "square", does: [{ e: "pay", pct: 0.1 }, { e: "set", s: "poison", n: 3 }, { e: "set", s: "slow", n: 2 }], cd: 2, fx: "roots", icon: "poison" },
  aYear: { aim: "self", area: "foes", does: [{ e: "pay", pct: 0.2 }, { e: "hit", pow: 1.35 }, { e: "set", s: "poison", n: 2 }], once: true, fx: "roots", icon: "sig" },
  otherVoice: { aim: "foe", range: [2, 6], does: [{ e: "hit", pow: 0.5 }, { e: "pull", n: 3 }, { e: "set", s: "slow", n: 1 }], cd: 1, fx: "ice", icon: "pull" },
  lullaby: { aim: "self", area: "foes", does: [{ e: "hit", pow: 0.5 }, { e: "set", s: "root", n: 2 }, { e: "set", s: "weak", n: 1 }], once: true, fx: "ice", icon: "sig" },

  // ---- clerics ----
  toll: { aim: "self", area: "disc", does: [{ e: "hit", pow: 0.55 }, { e: "push", n: 1 }], cd: 1, fx: "bell", icon: "bell" },
  comeHome: { aim: "self", area: "party", does: [{ e: "raise", pct: 0.45, on: "allies" }, { e: "heal", pct: 0.2, on: "allies" }], once: true, fx: "bell", icon: "sig" },
  patentCure: { aim: "ally", range: [0, 1], does: [{ e: "clear", on: "allies" }, { e: "heal", pct: 0.55, on: "allies" }], cd: 2, fx: "light", icon: "bottle" },
  oneOfThem: { aim: "self", area: "party", does: [{ e: "clear", on: "allies" }, { e: "heal", pct: 0.4, on: "allies" }], once: true, fx: "light", icon: "sig" },
  untie: { aim: "ally", range: [0, 4], does: [{ e: "clear", on: "allies" }, { e: "fleet", on: "allies" }, { e: "heal", pct: 0.1, on: "allies" }], cd: 1, free: true, fx: "light", icon: "knot" },
  notYet: { aim: "self", area: "party", does: [{ e: "raise", pct: 0.6, on: "allies" }, { e: "shield", pct: 0.18, on: "allies" }], once: true, fx: "light", icon: "sig" },
  wash: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 1, drain: 80 }, { e: "set", s: "weak", n: 1 }], cd: 1, fx: "roots", icon: "wash" },
  layOut: { aim: "self", area: "foes", does: [{ e: "hit", pow: 0.7 }, { e: "set", s: "slow", n: 2 }, { e: "raise", pct: 0.4, on: "allies" }], once: true, fx: "roots", icon: "sig" },
  lampLit: { aim: "ally", range: [0, 5], does: [{ e: "shield", pct: 0.2, on: "allies" }, { e: "fleet", on: "allies" }], cd: 1, free: true, fx: "light", icon: "lamp" },
  behindMe: { aim: "self", area: "party", does: [{ e: "heal", pct: 0.2, on: "allies" }, { e: "shield", pct: 0.2, on: "allies" }, { e: "fleet", on: "allies" }], once: true, fx: "light", icon: "sig" },
  shortStraw: { aim: "other", range: [1, 3], does: [{ e: "pay", pct: 0.12 }, { e: "again", on: "allies" }], cd: 2, fx: "blood", icon: "again" },
  markedStraw: { aim: "self", area: "party", does: [{ e: "pay", pct: 0.3 }, { e: "heal", pct: 0.45, on: "allies" }, { e: "cool", n: 2 }], once: true, fx: "blood", icon: "sig" },

  // ---- rogues ----
  snare: { aim: "empty", range: [1, 3], does: [{ e: "lay", tile: "trap" }], cd: 1, free: true, fx: "roots", icon: "trap" },
  lastFarm: { aim: "foe", range: [1, 6], does: [{ e: "hit", pow: 2.6 }, { e: "set", s: "root", n: 2 }], once: true, fx: "blades", icon: "sig" },
  runOn: { aim: "empty", range: [2, 4], area: "path", melee: true, does: [{ e: "hit", pow: 0.8 }, { e: "leap" }], cd: 1, fx: "shadow", icon: "dash" },
  ownGrave: { aim: "self", area: "foes", most: 4, does: [{ e: "hit", pow: 0.7 }, { e: "again", on: "self" }, { e: "set", s: "hidden", n: 1, on: "self" }], once: true, fx: "shadow", icon: "sig" },
  politeWord: { aim: "foe", range: [1, 5], does: [{ e: "set", s: "mark", n: 1 }, { e: "set", s: "hidden", n: 1, on: "self" }], cd: 2, free: true, fx: "shadow", icon: "eye" },
  contract: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 2.8, execute: 80 }], once: true, fx: "blades", icon: "sig" },
  tunnel: { aim: "empty", range: [1, 8], area: "ring", does: [{ e: "leap" }, { e: "hit", pow: 0.5 }], cd: 2, free: true, fx: "roots", icon: "pit" },
  roofFall: { aim: "spot", range: [1, 6], area: "square", does: [{ e: "hit", pow: 1.2 }, { e: "set", s: "stun", n: 1 }], once: true, fx: "roots", icon: "sig" },
  collect: { aim: "foe", range: [2, 4], does: [{ e: "hit", pow: 0.6 }, { e: "pull", n: 3 }], cd: 1, fx: "blood", icon: "pull" },
  inFull: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 2.6, drain: 60 }], once: true, fx: "blood", icon: "sig" },
  fiveNotes: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 0.9 }, { e: "fleet", on: "self" }], cd: 1, fx: "blades", icon: "dash" },
  endPart: { aim: "self", area: "foes", most: 4, does: [{ e: "hit", pow: 0.8 }, { e: "fleet", on: "allies" }], once: true, fx: "blades", icon: "sig" },

  // ---- the keeper ----
  halberd: { aim: "foe", range: [1, 2], melee: true, does: [{ e: "hit", pow: 1 }], fx: "blades", icon: "spear" },
  hook: { aim: "foe", range: [2, 3], does: [{ e: "hit", pow: 0.5 }, { e: "pull", n: 2 }], cd: 1, fx: "blades", icon: "pull" },
  breakRanks: { aim: "foe", range: near, area: "line", len: 4, melee: true, does: [{ e: "hit", pow: 1.4 }, { e: "push", n: 1 }, { e: "again", on: "self" }], once: true, fx: "blades", icon: "sig" },
  headstone: { aim: "empty", range: [1, 4], does: [{ e: "lay", tile: "stone", n: 3 }], cd: 1, free: true, fx: "quake", icon: "wall" },
  fillItIn: { aim: "spot", range: [1, 4], area: "square", does: [{ e: "hit", pow: 1.4 }, { e: "set", s: "root", n: 2 }], once: true, fx: "quake", icon: "sig" },
  pin: { aim: "foe", range: [2, 5], does: [{ e: "hit", pow: 0.5 }, { e: "set", s: "root", n: 1 }], cd: 1, fx: "blades", icon: "knife" },
  openSeason: { aim: "self", area: "foes", does: [{ e: "hit", pow: 0.95 }], once: true, fx: "blades", icon: "sig" },
  bramble: { aim: "spot", range: [1, 4], area: "cross", does: [{ e: "lay", tile: "thorn", n: 3 }], cd: 2, free: true, fx: "roots", icon: "thorn" },
  letItBurn: { aim: "spot", range: [1, 5], area: "square", does: [{ e: "hit", pow: 1.4 }, { e: "fire", n: 3 }], once: true, fx: "fire", icon: "sig" },
  pole: { aim: "foe", range: [1, 2], does: [{ e: "hit", pow: 0.85 }], fx: "light", icon: "spear" },
  setLamp: { aim: "empty", range: [1, 3], does: [{ e: "lay", tile: "lamp", n: 3 }], cd: 3, free: true, fx: "light", icon: "lamp" },
  allLamps: { aim: "self", area: "party", does: [{ e: "raise", pct: 0.4, on: "allies" }, { e: "heal", pct: 0.25, on: "allies" }, { e: "clear", on: "allies" }, { e: "ward", on: "allies" }], once: true, fx: "light", icon: "sig" },
  oneMoreVerse: { aim: "other", range: [1, 4], does: [{ e: "again", on: "allies" }], cd: 2, fx: "bell", icon: "again" },
  sourNote: { aim: "foe", range: [1, 4], does: [{ e: "hit", pow: 0.4 }, { e: "set", s: "weak", n: 1 }], cd: 1, free: true, fx: "bell", icon: "hush" },
  /** It goes up, at the end. */
  lastVerse: { aim: "self", area: "party", does: [{ e: "heal", pct: 0.3, on: "allies" }, { e: "clear", on: "allies" }, { e: "again", on: "allies" }], once: true, fx: "bell", icon: "sig" },
  unfinishedSong: { aim: "self", area: "party", does: [{ e: "fleet", on: "allies" }, { e: "shield", pct: 0.2, on: "allies" }, { e: "again", on: "allies" }], once: true, fx: "bell", icon: "sig" },

  wideSwing: { aim: "foe", range: near, area: "arc", melee: true, does: [{ e: "hit", pow: 0.85 }], fx: "blades", icon: "sword" },
  onMe: { aim: "self", area: "party", does: [{ e: "set", s: "roused", n: 1, on: "allies" }, { e: "set", s: "taunt", n: 1, on: "self" }], cd: 3, free: true, fx: "fire", icon: "again" },
  carryFlame: { aim: "foe", range: near, area: "line", len: 4, melee: true, does: [{ e: "hit", pow: 1.9 }, { e: "fire", n: 2 }, { e: "set", s: "burn", n: 2 }], once: true, fx: "fire", icon: "sig" },

  // ---- what a path teaches ----
  getBehind: { aim: "self", area: "disc", does: [{ e: "shield", pct: 0.18, on: "allies" }, { e: "set", s: "taunt", n: 1, on: "self" }], cd: 2, fx: "quake", icon: "ward" },
  redHour: { aim: "foe", range: near, melee: true, does: [{ e: "pay", pct: 0.1 }, { e: "hit", pow: 1.5 }, { e: "fleet", on: "self" }], cd: 2, fx: "blood", icon: "sword" },
  whiteHeat: { aim: "foe", range: [1, 5], does: [{ e: "hit", pow: 1.5 }, { e: "set", s: "burn", n: 2 }], cd: 3, fx: "fire", icon: "flame" },
  forked: { aim: "self", area: "foes", most: 3, does: [{ e: "hit", pow: 0.6 }], cd: 2, fx: "storm", icon: "bolt" },
  overThem: { aim: "ally", range: [0, 4], does: [{ e: "shield", pct: 0.35, on: "allies" }], cd: 2, fx: "light", icon: "ward" },
  onYourFeet: { aim: "other", range: [1, 4], does: [{ e: "set", s: "roused", n: 1, on: "allies" }, { e: "heal", pct: 0.1, on: "allies" }], cd: 2, free: true, fx: "bell", icon: "bell" },
  oneBreath: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 1.2, execute: 90 }], cd: 2, fx: "blades", icon: "dagger" },
  sandInTheEyes: { aim: "foe", range: [1, 2], does: [{ e: "hit", pow: 0.4 }, { e: "set", s: "stun", n: 1 }], cd: 3, fx: "shadow", icon: "hush" },

  // ---- the old party ----
  bothHands: { aim: "self", area: "foes", most: 5, does: [{ e: "hit", pow: 1.1 }, { e: "set", s: "hidden", n: 1, on: "self" }], once: true, fx: "blades", icon: "sig" },
  highNoon: { aim: "self", area: "party", does: [{ e: "raise", pct: 0.5, on: "allies" }, { e: "heal", pct: 0.4, on: "allies" }, { e: "clear", on: "allies" }, { e: "shield", pct: 0.15, on: "allies" }], once: true, fx: "light", icon: "sig" },
  blueFlame: { aim: "spot", range: [1, 6], area: "square", does: [{ e: "hit", pow: 1.8 }, { e: "set", s: "slow", n: 2 }], once: true, fx: "ice", icon: "sig" },

  // ---- the thirteenth flame ----
  /** The one that the opening had on its button. It goes across the whole yard, and nothing turns it aside. */
  oneBlow: { aim: "self", area: "foes", does: [{ e: "hit", pow: 4, pierce: true }], fx: "light", icon: "sword" },
  flameStrike: { aim: "foe", range: [1, 3], area: "line", len: 3, does: [{ e: "hit", pow: 1.15, pierce: true }, { e: "set", s: "burn", n: 1 }], fx: "fire", icon: "sword" },
  letThereBe: { aim: "self", area: "foes", does: [{ e: "hit", pow: 0.9 }, { e: "set", s: "stun", n: 1 }], cd: 2, fx: "light", icon: "flame" },
  getUp: { aim: "self", area: "party", does: [{ e: "raise", pct: 0.6, on: "allies" }, { e: "heal", pct: 0.3, on: "allies" }], cd: 3, fx: "light", icon: "mend" },
  giveMeYourFear: { aim: "self", area: "foes", does: [{ e: "hit", pow: 0.45 }, { e: "set", s: "weak", n: 1 }, { e: "clear", on: "allies" }, { e: "shield", pct: 0.2, on: "allies" }], cd: 3, fx: "shadow", icon: "hush" },
  giveYourself: { aim: "self", does: [{ e: "given" }], once: true, low: true, fx: "fire", icon: "sig" },

  // ---- what comes against you ----
  bite: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 1 }], fx: "blades", icon: "sword" },
  venomBite: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 0.8 }, { e: "set", s: "poison", n: 2 }], fx: "roots", icon: "poison" },
  chill: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 0.9 }, { e: "set", s: "slow", n: 1 }], fx: "ice", icon: "frost" },
  sling: { aim: "foe", range: [1, 4], does: [{ e: "hit", pow: 1 }], fx: "blades", icon: "bow" },
  darkBolt: { aim: "foe", range: [1, 4], does: [{ e: "hit", pow: 0.85 }], fx: "shadow", icon: "bolt" },
  touch: { aim: "foe", range: [1, 2], does: [{ e: "hit", pow: 0.9, pierce: true, drain: 50 }], fx: "shadow", icon: "hush" },
  gnaw: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 1, drain: 60 }], fx: "blood", icon: "sword" },
  mendAlly: { aim: "ally", range: [0, 5], does: [{ e: "heal", pct: 0.35, on: "allies" }], cd: 1, fx: "roots", icon: "mend" },
  web: { aim: "foe", range: [1, 4], does: [{ e: "hit", pow: 0.3 }, { e: "set", s: "root", n: 1 }], cd: 2, fx: "roots", icon: "trap" },
  hex: { aim: "foe", range: [1, 5], does: [{ e: "hit", pow: 0.4 }, { e: "set", s: "weak", n: 1 }], cd: 1, fx: "shadow", icon: "hush" },
  beckon: { aim: "foe", range: [2, 6], does: [{ e: "hit", pow: 0.5 }, { e: "pull", n: 3 }], cd: 2, fx: "shadow", icon: "pull" },
  hurl: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 0.9 }, { e: "push", n: 3 }], fx: "ice", icon: "shove" },
  cudgel: { aim: "foe", range: near, melee: true, does: [{ e: "hit", pow: 1 }, { e: "push", n: 1 }], fx: "quake", icon: "shove" },
  charge: { aim: "foe", range: [1, 5], area: "line", len: 5, melee: true, ground: true, does: [{ e: "hit", pow: 1.5 }, { e: "push", n: 2 }, { e: "leap" }], cd: 1, fx: "quake", icon: "dash" },
  slam: { aim: "foe", range: near, area: "arc", melee: true, ground: true, does: [{ e: "hit", pow: 1.8 }, { e: "push", n: 1 }], cd: 1, fx: "quake", icon: "quake" },
  sweep: { aim: "self", range: [1, 1], area: "ring", melee: true, ground: true, does: [{ e: "hit", pow: 1.5 }, { e: "push", n: 1 }], cd: 1, fx: "blades", icon: "quake" },
  volley: { aim: "foe", range: [2, 7], area: "cross", ground: true, does: [{ e: "hit", pow: 1.4 }], cd: 1, fx: "blades", icon: "bow" },
  aimed: { aim: "foe", range: [1, 8], area: "bolt", ground: true, does: [{ e: "hit", pow: 2 }], cd: 1, fx: "blades", icon: "bow" },
  blizzard: { aim: "foe", range: [1, 6], area: "square", ground: true, does: [{ e: "hit", pow: 1.2 }, { e: "set", s: "slow", n: 2 }], cd: 1, fx: "ice", icon: "frost" },
  gaze: { aim: "foe", range: [1, 9], area: "row", ground: true, does: [{ e: "hit", pow: 1.2 }, { e: "set", s: "stun", n: 1 }], cd: 2, fx: "shadow", icon: "eye" },
  warcry: { aim: "self", area: "party", does: [{ e: "set", s: "roused", n: 2, on: "allies" }, { e: "shield", pct: 0.1, on: "allies" }], cd: 3, fx: "blood", icon: "bell" },
  shadowstep: { aim: "foe", range: [1, 9], does: [{ e: "leap" }, { e: "hit", pow: 1.2 }, { e: "set", s: "mark", n: 2 }], cd: 1, fx: "shadow", icon: "slip" },
  raiseDead: { aim: "self", does: [{ e: "call", who: "skeleton", n: 2 }], cd: 3, fx: "roots", icon: "pit" },
  greatSweep: { aim: "foe", range: near, area: "arc", melee: true, ground: true, does: [{ e: "hit", pow: 1.9, drain: 40 }], cd: 1, fx: "blades", icon: "quake" },
  keepHouse: { aim: "self", range: [1, 2], area: "disc", ground: true, does: [{ e: "hit", pow: 1.5, drain: 40 }], cd: 1, fx: "shadow", icon: "hush" },
  longNight: { aim: "self", area: "dark", ground: true, does: [{ e: "hit", pow: 1.7 }], cd: 2, fx: "shadow", icon: "eye" },
  bury: { aim: "foe", range: [1, 5], area: "cross", ground: true, does: [{ e: "hit", pow: 1.3 }, { e: "set", s: "root", n: 1 }], cd: 1, fx: "roots", icon: "pit" },
  pourOut: { aim: "foe", range: [1, 6], area: "cross", ground: true, does: [{ e: "hit", pow: 1.1 }, { e: "fire", n: 2 }], cd: 1, fx: "fire", icon: "flame" },
  emberRain: { aim: "foe", range: [1, 9], area: "row", ground: true, does: [{ e: "hit", pow: 1.3 }, { e: "fire", n: 1 }], cd: 1, fx: "fire", icon: "wallfire" },
  shortenDay: { aim: "self", area: "foes", does: [{ e: "hit", pow: 0.35 }, { e: "set", s: "slow", n: 1 }, { e: "set", s: "weak", n: 1 }], cd: 3, fx: "shadow", icon: "eye" },
  longCut: { aim: "foe", range: [1, 3], area: "line", len: 4, melee: true, ground: true, does: [{ e: "hit", pow: 1.7, pierce: true }], cd: 1, fx: "blades", icon: "line" },
  // What the great ones wind up for: see content/great.ts.
  lieDown: { aim: "self", area: "rest", ground: true, does: [{ e: "hit", pow: GREAT_POW }], fx: "bell", icon: "bell" },
  oneEach: { aim: "self", area: "rest", ground: true, does: [{ e: "hit", pow: GREAT_POW }], fx: "roots", icon: "pit" },
  littleMore: { aim: "self", area: "rest", ground: true, does: [{ e: "hit", pow: GREAT_POW }], fx: "fire", icon: "sig" },
  endOfDay: { aim: "self", area: "rest", ground: true, does: [{ e: "hit", pow: GREAT_POW }], fx: "ice", icon: "eye" },
  lastQuestion: { aim: "self", area: "rest", ground: true, does: [{ e: "hit", pow: GREAT_POW }], fx: "light", icon: "bell" },
  putDown: { aim: "self", area: "rest", ground: true, does: [{ e: "hit", pow: GREAT_POW }], fx: "fire", icon: "sig" },
  first: { aim: "self", area: "rest", ground: true, does: [{ e: "hit", pow: GREAT_POW }], fx: "blades", icon: "sword" },
  wholeVerse: { aim: "self", area: "rest", ground: true, does: [{ e: "hit", pow: GREAT_POW }], fx: "bell", icon: "bell" },
  lookAtMe: { aim: "self", area: "rest", ground: true, does: [{ e: "hit", pow: GREAT_POW }], fx: "shadow", icon: "eye" },
  verse: { aim: "self", area: "foes", does: [{ e: "hit", pow: 0.4 }, { e: "set", s: "weak", n: 1 }], cd: 2, fx: "bell", icon: "bell" },
  joinIn: { aim: "self", does: [{ e: "call", who: "hollow", n: 1 }], cd: 3, fx: "bell", icon: "pit" },
  /** The same two words, from the other end of the yard. */
  riseForMe: { aim: "self", does: [{ e: "call", who: "hollow", n: 2 }], cd: 4, fx: "shadow", icon: "pit" },
  hisWord: { aim: "foe", range: [1, 9], area: "square", ground: true, does: [{ e: "hit", pow: 1.6 }, { e: "fire", n: 1 }], cd: 1, fx: "shadow", icon: "flame" },
  byTheHand: { aim: "foe", range: [2, 9], does: [{ e: "hit", pow: 0.6 }, { e: "pull", n: 4 }, { e: "set", s: "root", n: 1 }], cd: 1, fx: "shadow", icon: "pull" },
};
/** A move somebody has made their own is a move like any other, called `base~turn`. */
for (const base in DEEP) for (const turn in DEEP[base]) MOVES[`${base}~${turn}`] = { ...MOVES[base], ...DEEP[base][turn] };
/** What comes back to him on the last night comes back as strong as that part of the year was. */
const WEAKER: Record<string, [Move["does"], Move["does"]]> = {
  letThereBe: [[{ e: "hit", pow: 0.5 }, { e: "set", s: "stun", n: 1 }], [{ e: "hit", pow: 0.7 }, { e: "set", s: "stun", n: 1 }]],
  giveMeYourFear: [[{ e: "hit", pow: 0.25 }, { e: "set", s: "weak", n: 1 }, { e: "clear", on: "allies" }], [{ e: "hit", pow: 0.35 }, { e: "set", s: "weak", n: 1 }, { e: "clear", on: "allies" }, { e: "shield", pct: 0.1, on: "allies" }]],
  getUp: [[{ e: "raise", pct: 0.3, on: "allies" }, { e: "heal", pct: 0.1, on: "allies" }], [{ e: "raise", pct: 0.45, on: "allies" }, { e: "heal", pct: 0.2, on: "allies" }]],
  flameStrike: [[{ e: "hit", pow: 1, pierce: true }], [{ e: "hit", pow: 1.05, pierce: true }, { e: "set", s: "burn", n: 1 }]],
};
for (const base in WEAKER) ["faint", "steady"].forEach((k, i) => { MOVES[`${base}~${k}`] = { ...MOVES[base], does: WEAKER[base][i] }; });

/** The last one is the thing they are known for: once in a fight. Its name is their `heroic` in locale/cast. */
export const KITS: Record<string, string[]> = {
  halla: ["strike", "shove", "brace", "barway", "gateShut"],
  torga: ["strike", "shove", "dig", "brace", "belowFrost"],
  krusk: ["strike", "millburner", "brace", "allOfThem"],
  edmund: ["strike", "shove", "brace", "inHisPlace", "whereHeStood"],
  vaelis: ["strike", "longBlade", "shove", "theOath"],
  hodur: ["strike", "shove", "noMaam", "brace", "answerHer"],
  sabine: ["bolt", "burst", "shutDoors", "schoolFire"],
  nimue: ["bolt", "frost", "seenTheDay", "threeNames"],
  orsik: ["bolt", "footnote", "burst", "lastPage"],
  ulric: ["bolt", "burst", "otherDoor", "twentieth"],
  shautha: ["bolt", "oneBean", "frost", "aYear"],
  ithil: ["bolt", "otherVoice", "frost", "lullaby"],
  maud: ["smite", "mend", "toll", "comeHome"],
  leof: ["smite", "mend", "patentCure", "ward", "oneOfThem"],
  kelda: ["smite", "mend", "untie", "ward", "notYet"],
  holga: ["wash", "mend", "smite", "layOut"],
  elowen: ["smite", "mend", "lampLit", "ward", "behindMe"],
  yorick: ["smite", "mend", "shortStraw", "markedStraw"],
  corin: ["shot", "stab", "snare", "lastFarm"],
  joss: ["stab", "runOn", "slip", "ownGrave"],
  sylvar: ["stab", "knife", "politeWord", "contract"],
  norri: ["stab", "knife", "tunnel", "roofFall"],
  vola: ["stab", "collect", "slip", "inFull"],
  tamsin: ["stab", "fiveNotes", "knife", "slip", "endPart"],
};
export const CLASS_KIT: Record<ClassId, string[]> = {
  warrior: ["strike", "shove", "brace", "belowFrost"],
  mage: ["bolt", "burst", "frost", "schoolFire"],
  cleric: ["smite", "mend", "ward", "comeHome"],
  rogue: ["stab", "knife", "slip", "contract"],
};
/** The Flamebearers, and the man who would like to be one. */
export const COMPANY_KIT: Partial<Record<CompanyId, string[]>> = {
  kirel: ["stab", "knife", "slip", "politeWord", "bothHands"],
  braneth: ["smite", "mend", "ward", "toll", "highNoon"],
  solira: ["bolt", "burst", "frost", "otherDoor", "blueFlame"],
  aeris: ["stab", "sourNote", "oneMoreVerse", "lastVerse"],
  lucan: ["strike", "longBlade", "shove", "brace", "theOath"],
};
export const ORIGIN_KIT: Record<OriginId, { cls: ClassId; kit: string[]; row: number }> = {
  deserter: { cls: "warrior", kit: ["halberd", "shove", "hook", "brace", "breakRanks"], row: 1 },
  sexton: { cls: "warrior", kit: ["strike", "shove", "dig", "headstone", "fillItIn"], row: 1 },
  poacher: { cls: "rogue", kit: ["shot", "pin", "snare", "slip", "openSeason"], row: 0 },
  witch: { cls: "mage", kit: ["bolt", "burst", "bramble", "frost", "letItBurn"], row: 0 },
  lamplighter: { cls: "cleric", kit: ["pole", "mend", "setLamp", "ward", "allLamps"], row: 1 },
  fiddler: { cls: "rogue", kit: ["stab", "sourNote", "oneMoreVerse", "slip", "unfinishedSong"], row: 1 },
  sellsword: { cls: "warrior", kit: ["wideSwing", "shove", "onMe", "brace", "carryFlame"], row: 1 },
};
/** How somebody's own story ended is how the last thing they can do goes from then on: something of it for the others, or all of it, and it costs them. */
export const ENDED = ["theirs", "alone"] as const;
/** What only mends or shields is worth less of itself than a blow, so it gets more of it. */
export const LAST = { shield: 0.1, more: 1.2, mend: 1.5, pay: 0.1, roused: 2 };
/** One of them has as much as anybody can have of what they do already, and gets angry instead. */
const FULL = "whereHeStood";
/** How much more of it, in percent, or nothing if it is something else. */
export const moreOf = (k: string): number | undefined => (k === FULL ? undefined : Math.round(((MOVES[k].does.some((e) => e.e === "hit") ? LAST.more : LAST.mend) - 1) * 100));
for (const id in KITS) {
  const k = KITS[id].at(-1)!;
  const m = MOVES[k];
  const paid = m.does.reduce((n, e) => n + (e.e === "pay" ? e.pct : 0), 0);
  MOVES[`${k}~theirs`] = { ...m, does: [...m.does, { e: "shield", pct: LAST.shield, on: "all" }] };
  MOVES[`${k}~alone`] = { ...m, does: [{ e: "pay", pct: paid + LAST.pay }, ...m.does.filter((e) => e.e !== "pay").map((e) => { const by = 1 + (moreOf(k) ?? 0) / 100; return "pow" in e ? { ...e, pow: e.pow * by } : "pct" in e ? { ...e, pct: e.pct * by } : e; }), ...(k === FULL ? [{ e: "set", s: "roused", n: LAST.roused, on: "self" } as const] : [])] };
}
