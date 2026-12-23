import type { Mods } from "../rules/types";

/** Renown it takes for each level of the guild. */
export const REP_LEVELS = [0, 40, 100, 180, 280, 400, 600, 900, 1300];

/** What the guild itself learns. One a level, and each branch from the top down. */
export const TREE = {
  house: ["table", "coals", "rest"],
  road: ["maps", "horses", "five"],
  name: ["crest", "word", "glory"],
} as const;
export type BranchId = keyof typeof TREE;
export const BRANCH_IDS = Object.keys(TREE) as BranchId[];
export type NodeId = (typeof TREE)[BranchId][number];
/** The numbers behind them. What each says it does is in locale/*.guild.ts, and has to agree with this. */
export const NODE = {
  /** Percent off wages. */
  table: 12,
  coals: 1,
  /** Beds, and extra healing a night. */
  rest: { beds: 1, heal: 0.08 },
  /** Days off a longer road. */
  horses: 1,
  maps: { gold: 10, notices: 1 },
  /** How many can go. */
  five: 5,
  /** Percent more renown. */
  crest: 20,
  word: { strangers: 1, quality: 1 },
  /** How many times over the trophies count. */
  glory: 2,
};

/** What is nailed up over the fire, and what everybody who has walked past it carries out of the door. */
export const TROPHY = {
  grukthak: { mods: { vsBeast: 10, hpPct: 2 }, icon: "skull" },
  redLedger: { mods: { goldPct: 8, dodge: 1 }, icon: "scales" },
  barrowKing: { mods: { vsUndead: 12, hpPct: 2 }, icon: "crown" },
  salt: { mods: { xpPct: 5 }, icon: "cup" },
  bell: { mods: { dodge: 2, xpPct: 2 }, icon: "cup" },
  wolf: { mods: { dmgPct: 4 }, icon: "ward" },
  widow: { mods: { corruptPct: -10 }, icon: "cup" },
} as const satisfies Record<string, { mods: Mods; icon: string }>;
export type TrophyId = keyof typeof TROPHY;

/** What Braneth can keep on the shelf, how often he makes one, and how much of somebody it mends, by rank. */
export const POTION = { most: 3, every: 4, heals: [0, 0.3, 0.35, 0.42, 0.5, 0.6] };

/** Places in the yard, and nights until it shows. */
export const TRAINING = { places: 3, nights: 4, perLevel: 1.5, gain: [1, 1, 1, 2, 2, 3] };

/** Somebody Kirel knows goes and has a look at another house. */
export const AGENT = { every: 4, cost: 45, chance: (rank: number) => 42 + rank * 9, spoil: (rank: number, day: number) => Math.round((6 + rank * 5) * (1 + day / 24)), fee: 1.5 };

/** Nine nights are a month here, and it ends with something that has to be done. */
export const MONTH = 9;
export const monthOf = (day: number) => Math.ceil(day / MONTH);
export const dayOfMonth = (day: number) => ((day - 1) % MONTH) + 1;
/** After the Long Night the guild goes on for as long as a year has months. */
export const YEAR = 13 * MONTH;
/** After the last night: the thirty-nine other houses, and what it takes to have a fire in the next one. */
export const HEARTHS = { all: 40, cost: (lit: number) => 380 + lit * 110, rep: 12, calm: 0.012 };
/** What a known name adds to a wage for every month after the last night. */
export const FAME_PAY = 0.4;
