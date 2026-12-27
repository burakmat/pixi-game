import type { ClassId, Mods, RaceId, RegionId } from "../rules/types";

export interface CastDef {
  name: string;
  race: RaceId;
  cls: ClassId;
  /** [fem, skin, hair, garb, hairStyle, beard, brow, eyes, mark], read by pixel/doll.ts. */
  look: [0 | 1, number, number, number, number, number, number, number, number];
  traits: string[];
  /** What nobody else has. */
  quirk: Mods;
  /** First day they might come through the door. */
  from: number;
  tale: { region: RegionId; enemies: string[] };
}

/** What nobody would go on saying once their own story is over, by its place among their barks. The late ones are counted on from the six. */
export const SPENT: Record<string, number[]> = { tamsin: [0, 1, 2, 3, 6], edmund: [0, 2], ulric: [1], orsik: [4], joss: [3, 5], shautha: [5], halla: [1, 4], nimue: [1], sylvar: [7], vaelis: [6] };
/** Who they are is in docs/story.md, what they say is in locale/cast. */
export const CAST: Record<string, CastDef> = {
  // ---- warriors ----
  halla: { name: "Halla Dorn", race: "human", cls: "warrior", look: [1, 1, 5, 1, 2, 0, 1, 0, 3], traits: ["brave"], quirk: { startShield: 14, armor: 6 }, from: 1,
    tale: { region: "road", enemies: ["brute", "bandit", "crossbow", "bandit"] } },
  torga: { name: "Torga", race: "dwarf", cls: "warrior", look: [1, 2, 3, 2, 3, 0, 0, 3, 4], traits: ["sturdy"], quirk: { vsUndead: 30, hpPct: 8 }, from: 1,
    tale: { region: "marsh", enemies: ["goblinShield", "slinger", "goblin", "shaman"] } },
  krusk: { name: "Krusk", race: "halforc", cls: "warrior", look: [0, 1, 0, 0, 5, 1, 1, 4, 6], traits: ["ironwill"], quirk: { rage: 70 }, from: 3,
    tale: { region: "marsh", enemies: ["goblin", "goblin", "goblinShield", "slinger"] } },
  edmund: { name: "Edmund Vane", race: "human", cls: "warrior", look: [0, 0, 3, 0, 0, 0, 2, 0, 0], traits: ["frugal"], quirk: { armor: 12, dmgPct: -5 }, from: 1,
    tale: { region: "road", enemies: ["bandit", "brute", "bandit", "crossbow"] } },
  vaelis: { name: "Vaelis", race: "elf", cls: "warrior", look: [1, 3, 1, 1, 1, 0, 0, 1, 5], traits: ["gravewarden"], quirk: { vsBoss: 20, crit: 6 }, from: 9,
    tale: { region: "barrows", enemies: ["skeleton", "ghoul", "boneArcher", "skeleton"] } },
  hodur: { name: "Hodur", race: "dwarf", cls: "warrior", look: [0, 0, 4, 1, 1, 3, 1, 3, 3], traits: ["slow"], quirk: { armor: 6, regen: 1, corruptPct: 30 }, from: 4,
    tale: { region: "wood", enemies: ["wolf", "boar", "wolf", "spider"] } },
  // ---- mages ----
  sabine: { name: "Sabine Roe", race: "human", cls: "mage", look: [1, 0, 4, 1, 1, 0, 1, 5, 3], traits: ["heretic"], quirk: { burn: 35 }, from: 1,
    tale: { region: "road", enemies: ["bandit", "crossbow", "bandit", "brute"] } },
  nimue: { name: "Nimue", race: "elf", cls: "mage", look: [1, 0, 0, 2, 1, 0, 2, 5, 0], traits: ["frail"], quirk: { execute: 50, crit: 5 }, from: 2,
    tale: { region: "wood", enemies: ["spider", "wolf", "spider", "boar"] } },
  orsik: { name: "Orsik", race: "dwarf", cls: "mage", look: [0, 1, 3, 0, 1, 2, 0, 2, 1], traits: ["scholar"], quirk: { mana: 30 }, from: 1,
    tale: { region: "barrows", enemies: ["wraith", "skeleton", "boneArcher", "skeleton"] } },
  ulric: { name: "Ulric Fenn", race: "human", cls: "mage", look: [0, 1, 5, 0, 0, 3, 2, 3, 4], traits: ["drunk"], quirk: { partyRegen: 1 }, from: 10,
    tale: { region: "road", enemies: ["brute", "bandit", "crossbow", "bandit"] } },
  shautha: { name: "Shautha", race: "halforc", cls: "mage", look: [1, 0, 0, 1, 3, 0, 1, 4, 5], traits: ["cursed"], quirk: { dmgPct: 14, hpPct: -6 }, from: 5,
    tale: { region: "marsh", enemies: ["shaman", "goblinShield", "goblin", "shaman"] } },
  ithil: { name: "Ithil", race: "elf", cls: "mage", look: [0, 3, 1, 2, 1, 0, 0, 0, 0], traits: ["quick"], quirk: { slow: 30, dodge: 5 }, from: 4,
    tale: { region: "wood", enemies: ["wolf", "spider", "wolf", "boar"] } },
  // ---- clerics ----
  maud: { name: "Maud", race: "human", cls: "cleric", look: [1, 2, 0, 0, 2, 0, 2, 2, 4], traits: ["devout"], quirk: { healPct: 18, vsUndead: 20 }, from: 1,
    tale: { region: "barrows", enemies: ["ghoul", "wraith", "skeleton"] } },
  leof: { name: "Leof", race: "human", cls: "cleric", look: [0, 0, 2, 1, 0, 2, 0, 1, 1], traits: ["lucky"], quirk: { check: 1, healPct: 8 }, from: 1,
    tale: { region: "road", enemies: ["brute", "crossbow", "bandit", "bandit"] } },
  kelda: { name: "Kelda", race: "dwarf", cls: "cleric", look: [1, 0, 2, 2, 2, 0, 0, 2, 0], traits: ["loyal"], quirk: { healShield: 35 }, from: 1,
    tale: { region: "wood", enemies: ["wolf", "wolf", "boar"] } },
  holga: { name: "Holga", race: "halforc", cls: "cleric", look: [1, 3, 2, 1, 3, 0, 0, 3, 3], traits: ["gravewarden"], quirk: { vsUndead: 25, corruptPct: -30 }, from: 6,
    tale: { region: "barrows", enemies: ["skeleton", "ghoul", "wraith", "ghoul"] } },
  elowen: { name: "Elowen", race: "elf", cls: "cleric", look: [1, 1, 1, 0, 1, 0, 2, 0, 5], traits: ["charming"], quirk: { partyDodge: 8 }, from: 3,
    tale: { region: "wood", enemies: ["wolf", "spider", "boar", "wolf"] } },
  yorick: { name: "Yorick", race: "human", cls: "cleric", look: [0, 3, 6, 2, 5, 1, 1, 3, 3], traits: ["greedy"], quirk: { dmgPct: 20 }, from: 1,
    tale: { region: "road", enemies: ["bandit", "brute", "bandit", "crossbow"] } },
  // ---- rogues ----
  corin: { name: "Corin Vale", race: "human", cls: "rogue", look: [0, 2, 1, 0, 1, 2, 1, 2, 3], traits: ["hunter"], quirk: { vsBeast: 15, crit: 8 }, from: 1,
    tale: { region: "wood", enemies: ["wolf", "boar", "wolf", "wolf"] } },
  joss: { name: "Joss", race: "human", cls: "rogue", look: [0, 1, 1, 1, 3, 0, 2, 4, 0], traits: ["restless"], quirk: { dodge: 12 }, from: 1,
    tale: { region: "wood", enemies: ["spider", "wolf", "boar", "spider"] } },
  sylvar: { name: "Sylvar", race: "elf", cls: "rogue", look: [0, 2, 3, 2, 0, 0, 1, 5, 3], traits: ["quick"], quirk: { crit: 10, critDmg: 25 }, from: 8,
    tale: { region: "road", enemies: ["crossbow", "bandit", "bandit", "brute"] } },
  norri: { name: "Norri", race: "dwarf", cls: "rogue", look: [1, 1, 4, 1, 4, 0, 1, 3, 3], traits: ["sturdy"], quirk: { lastStand: 1 }, from: 5,
    tale: { region: "barrows", enemies: ["ghoul", "ghoul", "skeleton", "ghoul"] } },
  vola: { name: "Vola", race: "halforc", cls: "rogue", look: [1, 2, 1, 0, 0, 0, 1, 4, 5], traits: ["greedy"], quirk: { goldPct: 15, dmgPct: 6 }, from: 11,
    tale: { region: "road", enemies: ["brute", "crossbow", "bandit", "bandit"] } },
  tamsin: { name: "Tamsin", race: "human", cls: "rogue", look: [1, 0, 3, 2, 3, 0, 2, 1, 4], traits: ["quick"], quirk: { move: 1 }, from: 2,
    tale: { region: "marsh", enemies: ["goblin", "slinger", "goblin", "shaman"] } },
};
export type CastId = keyof typeof CAST;
/** The two who came up the road behind you. */
export const FIRST_WARRIOR = ["halla", "torga", "edmund"];
export const FIRST_CLERIC = ["maud", "leof", "kelda", "yorick"];
/** Not one of them. There were forty, and this is what the Crown had left: a boy of nineteen in white armour. */
export const ORRIN = 2348624;
