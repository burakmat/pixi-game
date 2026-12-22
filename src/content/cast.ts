import type { ClassId, Mods, RaceId, RegionId } from "../rules/types";

/** One step of a heroic move. A move is a short list of these, which is what makes each person's their own. */
export type Part =
  | { do: "hit"; who: "all" | "front" | "back" | "one" | "weakest" | "random"; power: number; n?: number; burn?: true; poison?: true; slow?: true; stun?: number; drain?: number; execute?: number }
  | { do: "shield"; who: "self" | "all"; pct: number }
  | { do: "heal" | "raise"; pct: number }
  | { do: "haste"; who: "self" | "all"; ticks: number }
  | { do: "taunt" | "weaken"; ticks: number }
  | { do: "valor"; n: number }
  | { do: "pay"; pct: number }
  | { do: "clear" }
  | { do: "ember" };
export type Fx = "quake" | "fire" | "ice" | "light" | "shadow" | "blood" | "blades" | "bell" | "roots" | "storm";
export interface Heroic {
  fx: Fx;
  parts: Part[];
}

export interface CastDef {
  name: string;
  race: RaceId;
  cls: ClassId;
  /** [fem, skin, hair, garb, hairStyle, beard, brow, eyes, mark], read by pixel/doll.ts. */
  look: [0 | 1, number, number, number, number, number, number, number, number];
  traits: string[];
  /** What nobody else has. */
  quirk: Mods;
  heroic: Heroic;
  /** First day they might come through the door. */
  from: number;
  tale: { region: RegionId; enemies: string[] };
}

/** Who they are is in docs/story.md, what they say is in locale/cast. */
export const CAST: Record<string, CastDef> = {
  // ---- warriors ----
  halla: { name: "Halla Dorn", race: "human", cls: "warrior", look: [1, 1, 5, 1, 2, 0, 1, 0, 3], traits: ["brave"], quirk: { startShield: 14, armor: 6 }, from: 1,
    heroic: { fx: "quake", parts: [{ do: "shield", who: "self", pct: 0.3 }, { do: "shield", who: "all", pct: 0.18 }, { do: "taunt", ticks: 45 }, { do: "hit", who: "all", power: 0.6, stun: 9 }] },
    tale: { region: "road", enemies: ["brute", "bandit", "crossbow", "bandit"] } },
  torga: { name: "Torga", race: "dwarf", cls: "warrior", look: [1, 2, 3, 2, 3, 0, 0, 3, 4], traits: ["sturdy"], quirk: { vsUndead: 30, hpPct: 8 }, from: 1,
    heroic: { fx: "quake", parts: [{ do: "hit", who: "front", power: 2, stun: 12 }, { do: "shield", who: "self", pct: 0.35 }, { do: "taunt", ticks: 30 }] },
    tale: { region: "marsh", enemies: ["goblinShield", "slinger", "goblin", "shaman"] } },
  krusk: { name: "Krusk", race: "halforc", cls: "warrior", look: [0, 1, 0, 0, 5, 1, 1, 4, 6], traits: ["ironwill"], quirk: { rage: 45 }, from: 3,
    heroic: { fx: "blood", parts: [{ do: "pay", pct: 0.12 }, { do: "hit", who: "all", power: 1.6 }, { do: "haste", who: "self", ticks: 60 }, { do: "taunt", ticks: 25 }] },
    tale: { region: "marsh", enemies: ["goblin", "goblin", "goblinShield", "slinger"] } },
  edmund: { name: "Edmund Vane", race: "human", cls: "warrior", look: [0, 0, 3, 0, 0, 0, 2, 0, 0], traits: ["frugal"], quirk: { armor: 12, dmgPct: -5 }, from: 1,
    heroic: { fx: "light", parts: [{ do: "shield", who: "self", pct: 0.7 }, { do: "taunt", ticks: 60 }, { do: "valor", n: 25 }, { do: "hit", who: "front", power: 0.9, stun: 8 }] },
    tale: { region: "road", enemies: ["bandit", "brute", "bandit", "crossbow"] } },
  vaelis: { name: "Vaelis", race: "elf", cls: "warrior", look: [1, 3, 1, 1, 1, 0, 0, 1, 5], traits: ["gravewarden"], quirk: { vsBoss: 20, crit: 6 }, from: 9,
    heroic: { fx: "blades", parts: [{ do: "hit", who: "one", power: 5.4, stun: 14 }, { do: "taunt", ticks: 30 }] },
    tale: { region: "barrows", enemies: ["skeleton", "ghoul", "boneArcher", "skeleton"] } },
  hodur: { name: "Hodur", race: "dwarf", cls: "warrior", look: [0, 0, 4, 1, 1, 3, 1, 3, 3], traits: ["slow"], quirk: { stunResist: 50, regen: 1, corruptPct: 30 }, from: 4,
    heroic: { fx: "shadow", parts: [{ do: "weaken", ticks: 60 }, { do: "hit", who: "all", power: 1.1, stun: 8 }, { do: "taunt", ticks: 40 }] },
    tale: { region: "wood", enemies: ["wolf", "boar", "wolf", "spider"] } },
  // ---- mages ----
  sabine: { name: "Sabine Roe", race: "human", cls: "mage", look: [1, 0, 4, 1, 1, 0, 1, 5, 3], traits: ["heretic"], quirk: { burn: 35 }, from: 1,
    heroic: { fx: "fire", parts: [{ do: "hit", who: "all", power: 2.1, burn: true }] },
    tale: { region: "road", enemies: ["bandit", "crossbow", "bandit", "brute"] } },
  nimue: { name: "Nimue", race: "elf", cls: "mage", look: [1, 0, 0, 2, 1, 0, 2, 5, 0], traits: ["frail"], quirk: { execute: 50, crit: 5 }, from: 2,
    heroic: { fx: "shadow", parts: [{ do: "hit", who: "weakest", n: 3, power: 2.3, execute: 60 }] },
    tale: { region: "wood", enemies: ["spider", "wolf", "spider", "boar"] } },
  orsik: { name: "Orsik", race: "dwarf", cls: "mage", look: [0, 1, 3, 0, 1, 2, 0, 2, 1], traits: ["scholar"], quirk: { mana: 30 }, from: 1,
    heroic: { fx: "storm", parts: [{ do: "hit", who: "random", n: 7, power: 1.25 }] },
    tale: { region: "barrows", enemies: ["wraith", "skeleton", "boneArcher", "skeleton"] } },
  ulric: { name: "Ulric Fenn", race: "human", cls: "mage", look: [0, 1, 5, 0, 0, 3, 2, 3, 4], traits: ["drunk"], quirk: { partyRegen: 1 }, from: 10,
    heroic: { fx: "fire", parts: [{ do: "ember" }, { do: "hit", who: "all", power: 1.3, burn: true }, { do: "heal", pct: 0.12 }] },
    tale: { region: "road", enemies: ["brute", "bandit", "crossbow", "bandit"] } },
  shautha: { name: "Shautha", race: "halforc", cls: "mage", look: [1, 0, 0, 1, 3, 0, 1, 4, 5], traits: ["cursed"], quirk: { dmgPct: 14, hpPct: -6 }, from: 5,
    heroic: { fx: "roots", parts: [{ do: "pay", pct: 0.2 }, { do: "hit", who: "all", power: 2.8, poison: true }] },
    tale: { region: "marsh", enemies: ["shaman", "goblinShield", "goblin", "shaman"] } },
  ithil: { name: "Ithil", race: "elf", cls: "mage", look: [0, 3, 1, 2, 1, 0, 0, 0, 0], traits: ["quick"], quirk: { slow: 30, dodge: 5 }, from: 4,
    heroic: { fx: "ice", parts: [{ do: "hit", who: "all", power: 1.4, slow: true, stun: 9 }] },
    tale: { region: "wood", enemies: ["wolf", "spider", "wolf", "boar"] } },
  // ---- clerics ----
  maud: { name: "Maud", race: "human", cls: "cleric", look: [1, 2, 0, 0, 2, 0, 2, 2, 4], traits: ["devout"], quirk: { healPct: 18, vsUndead: 20 }, from: 1,
    heroic: { fx: "bell", parts: [{ do: "raise", pct: 0.4 }, { do: "heal", pct: 0.2 }, { do: "hit", who: "all", power: 0.4, stun: 6 }] },
    tale: { region: "barrows", enemies: ["ghoul", "wraith", "skeleton"] } },
  leof: { name: "Leof", race: "human", cls: "cleric", look: [0, 0, 2, 1, 0, 2, 0, 1, 1], traits: ["lucky"], quirk: { check: 1, luck: 1, healPct: 8 }, from: 1,
    heroic: { fx: "light", parts: [{ do: "clear" }, { do: "heal", pct: 0.42 }] },
    tale: { region: "road", enemies: ["brute", "crossbow", "bandit", "bandit"] } },
  kelda: { name: "Kelda", race: "dwarf", cls: "cleric", look: [1, 0, 2, 2, 2, 0, 0, 2, 0], traits: ["loyal"], quirk: { healShield: 35 }, from: 1,
    heroic: { fx: "light", parts: [{ do: "raise", pct: 0.55 }, { do: "heal", pct: 0.16 }, { do: "shield", who: "all", pct: 0.12 }] },
    tale: { region: "wood", enemies: ["wolf", "wolf", "boar"] } },
  holga: { name: "Holga", race: "halforc", cls: "cleric", look: [1, 3, 2, 1, 3, 0, 0, 3, 3], traits: ["gravewarden"], quirk: { vsUndead: 25, corruptPct: -30 }, from: 6,
    heroic: { fx: "roots", parts: [{ do: "raise", pct: 0.35 }, { do: "hit", who: "all", power: 1.4, slow: true }, { do: "heal", pct: 0.1 }] },
    tale: { region: "barrows", enemies: ["skeleton", "ghoul", "wraith", "ghoul"] } },
  elowen: { name: "Elowen", race: "elf", cls: "cleric", look: [1, 1, 1, 0, 1, 0, 2, 0, 5], traits: ["charming"], quirk: { partyDodge: 5 }, from: 3,
    heroic: { fx: "light", parts: [{ do: "heal", pct: 0.22 }, { do: "shield", who: "all", pct: 0.2 }, { do: "haste", who: "all", ticks: 35 }] },
    tale: { region: "wood", enemies: ["wolf", "spider", "boar", "wolf"] } },
  yorick: { name: "Yorick", race: "human", cls: "cleric", look: [0, 3, 6, 2, 5, 1, 1, 3, 3], traits: ["greedy"], quirk: { dmgPct: 20 }, from: 1,
    heroic: { fx: "blood", parts: [{ do: "pay", pct: 0.3 }, { do: "heal", pct: 0.4 }, { do: "valor", n: 25 }] },
    tale: { region: "road", enemies: ["bandit", "brute", "bandit", "crossbow"] } },
  // ---- rogues ----
  corin: { name: "Corin Vale", race: "human", cls: "rogue", look: [0, 2, 1, 0, 1, 2, 1, 2, 3], traits: ["hunter"], quirk: { vsBeast: 15, crit: 8 }, from: 1,
    heroic: { fx: "blades", parts: [{ do: "hit", who: "one", n: 5, power: 0.9, slow: true }] },
    tale: { region: "wood", enemies: ["wolf", "boar", "wolf", "wolf"] } },
  joss: { name: "Joss", race: "human", cls: "rogue", look: [0, 1, 1, 1, 3, 0, 2, 4, 0], traits: ["restless"], quirk: { dodge: 12 }, from: 1,
    heroic: { fx: "shadow", parts: [{ do: "hit", who: "weakest", n: 6, power: 0.74 }, { do: "haste", who: "self", ticks: 50 }] },
    tale: { region: "wood", enemies: ["spider", "wolf", "boar", "spider"] } },
  sylvar: { name: "Sylvar", race: "elf", cls: "rogue", look: [0, 2, 3, 2, 0, 0, 1, 5, 3], traits: ["quick"], quirk: { crit: 10, critDmg: 25 }, from: 8,
    heroic: { fx: "blades", parts: [{ do: "hit", who: "one", power: 4.4, execute: 80 }] },
    tale: { region: "road", enemies: ["crossbow", "bandit", "bandit", "brute"] } },
  norri: { name: "Norri", race: "dwarf", cls: "rogue", look: [1, 1, 4, 1, 4, 0, 1, 3, 3], traits: ["sturdy"], quirk: { lastStand: 1 }, from: 5,
    heroic: { fx: "roots", parts: [{ do: "hit", who: "back", n: 2, power: 1.3, stun: 8 }, { do: "shield", who: "all", pct: 0.2 }] },
    tale: { region: "barrows", enemies: ["ghoul", "ghoul", "skeleton", "ghoul"] } },
  vola: { name: "Vola", race: "halforc", cls: "rogue", look: [1, 2, 1, 0, 0, 0, 1, 4, 5], traits: ["greedy"], quirk: { goldPct: 15, dmgPct: 6 }, from: 11,
    heroic: { fx: "blood", parts: [{ do: "hit", who: "one", n: 6, power: 0.72, drain: 45 }] },
    tale: { region: "road", enemies: ["brute", "crossbow", "bandit", "bandit"] } },
  tamsin: { name: "Tamsin", race: "human", cls: "rogue", look: [1, 0, 3, 2, 3, 0, 2, 1, 4], traits: ["quick"], quirk: { haste: 8 }, from: 2,
    heroic: { fx: "blades", parts: [{ do: "hit", who: "random", n: 8, power: 0.62 }, { do: "valor", n: 15 }] },
    tale: { region: "marsh", enemies: ["goblin", "slinger", "goblin", "shaman"] } },
};
export type CastId = keyof typeof CAST;
/** The two who came up the road behind you. */
export const FIRST_WARRIOR = ["halla", "torga", "edmund"];
export const FIRST_CLERIC = ["maud", "leof", "kelda", "yorick"];
/** For anyone without a move of their own. */
export const PLAIN_HEROIC: Record<ClassId, Heroic> = {
  warrior: CAST.halla.heroic, mage: CAST.sabine.heroic, cleric: CAST.maud.heroic, rogue: CAST.corin.heroic,
};
