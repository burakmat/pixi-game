import type { CastId } from "./cast";

/** How somebody leads when you are not there to do it. Each of them learned it somewhere, and it is in their story if you look. */
export const WAYS = ["home", "on", "alone"] as const;
export type Way = (typeof WAYS)[number];
export const LEADS: Record<Way, CastId[]> = {
  // Each of these has been where the others did not come back from.
  home: ["halla", "torga", "edmund", "hodur", "maud", "kelda", "holga", "elowen"],
  on: ["krusk", "vaelis", "sabine", "orsik", "ulric", "shautha", "yorick", "vola"],
  alone: ["corin", "joss", "sylvar", "norri", "tamsin", "nimue", "ithil", "leof"],
};
/** `gold` is what comes of the purse. `spent` is the share of their health it takes out of everybody. `find` is a chance of something nobody had asked for. */
export const LANTERN: Record<Way, { gold: number; spent: number; find: number }> = {
  home: { gold: 0.75, spent: 0, find: 0 },
  on: { gold: 1.35, spent: 0.12, find: 0 },
  alone: { gold: 1, spent: 0, find: 35 },
};
