import type { CompanyId } from "./company";

/** The old friends who run the house with you. What each rank says it does is in locale/*.company.ts, and has to agree with this. */
export const STAFF_IDS = ["kirel", "aeris", "braneth", "mavren", "solira"] as const satisfies readonly CompanyId[];
export type StaffId = (typeof STAFF_IDS)[number];
export const RANKS = ["bronze", "silver", "gold", "diamond", "platinum"] as const;
/** What it takes to get from each rank to the next. */
export const RANK_COSTS = [90, 260, 900, 2200];
/** Everybody can be made good. Only so many of them can be made better than that, and what those two are is what the house is. */
export const FIRST_RATE = { from: 3, most: 2 };

type Ranked = readonly [none: number, bronze: number, silver: number, gold: number, diamond: number, platinum: number];
const by = (...n: Ranked) => n;
/** One number for each rank, the first for when they are not here. */
export const SCOUT = {
  /** How far off his guess at a stranger can be, as a share. */
  blur: by(0.35, 0.3, 0.18, 0.08, 0, 0),
  strangers: by(0, 0, 0, 1, 1, 1),
  quality: by(0, 0, 0, 0, 2, 4),
  /** Percent off what they ask. */
  haggle: by(0, 0, 0, 0, 30, 45),
};
export const TAPROOM = { loyalty: by(0, 0.3, 0.5, 0.8, 1.6, 2.4), gold: by(0, 4, 8, 13, 35, 70), rep: by(0, 0, 0, 0, 1, 4),
  /** What living in the same house as her does to people, in points a night. Nobody has worked out that it is that. */
  dark: by(0, 0.12, 0.2, 0.32, 0.46, 0.65) };
export const HEALER = { heal: by(0, 0.04, 0.08, 0.12, 0.22, 0.32), rested: by(0, 0, 6, 9, 16, 26), saves: by(0, 0.05, 0.12, 0.2, 0.4, 0.6) };
export const TRADER = { goods: by(0, 1, 1, 2, 3, 4), off: by(0, 0, 5, 10, 20, 30), sells: by(0, 10, 20, 30, 45, 60), rare: by(0, 0, 3, 6, 14, 24) };
export const TEACHER = { xp: by(0, 5, 9, 14, 30, 48), cleanse: by(0, 0, 0, 6, 14, 22) };
/** On the last night they fight again, this strong. */
export const VETERAN = by(0, 4, 5, 6, 9, 12);
