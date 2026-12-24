import type { CompanyId } from "./company";

/** The old friends who run the house with you. What each rank says it does is in locale/*.company.ts, and has to agree with this. */
export const STAFF_IDS = ["kirel", "aeris", "braneth", "mavren", "solira"] as const satisfies readonly CompanyId[];
export type StaffId = (typeof STAFF_IDS)[number];
export const RANKS = ["bronze", "silver", "gold", "diamond", "platinum"] as const;
/** What it takes to get from each rank to the next. */
export const RANK_COSTS = [90, 260, 620, 1200];

type Ranked = readonly [none: number, bronze: number, silver: number, gold: number, diamond: number, platinum: number];
const by = (...n: Ranked) => n;
/** One number for each rank, the first for when they are not here. */
export const SCOUT = {
  /** How far off his guess at a stranger can be, as a share. */
  blur: by(0.35, 0.3, 0.18, 0.08, 0, 0),
  strangers: by(0, 0, 0, 1, 1, 1),
  quality: by(0, 0, 0, 0, 1, 2),
  /** Percent off what they ask. */
  haggle: by(0, 0, 0, 0, 20, 30),
};
export const TAPROOM = { loyalty: by(0, 0.3, 0.5, 0.8, 1.1, 1.5), gold: by(0, 4, 8, 13, 19, 27), rep: by(0, 0, 0, 0, 0, 1),
  /** What living in the same house as her does to people, in points a night. Nobody has worked out that it is that. */
  dark: by(0, 0.12, 0.2, 0.32, 0.46, 0.65) };
export const HEALER = { heal: by(0, 0.04, 0.08, 0.12, 0.16, 0.22), rested: by(0, 0, 6, 9, 12, 16), saves: by(0, 0.05, 0.12, 0.2, 0.28, 0.4) };
export const TRADER = { goods: by(0, 1, 1, 2, 2, 3), off: by(0, 0, 5, 10, 15, 20), sells: by(0, 10, 20, 30, 40, 50), rare: by(0, 0, 3, 6, 10, 15) };
export const TEACHER = { xp: by(0, 5, 9, 14, 19, 26), cleanse: by(0, 0, 0, 6, 10, 14) };
/** On the last night they fight again, this strong. */
export const VETERAN = by(0, 4, 5, 6, 7, 8);
