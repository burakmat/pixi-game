/** Things you have said you would do, by a day. Each is `days` long and is done at `goal`. What it takes to get there is in rules/promises.ts. */
export const PROMISES = {
  /** Take in new people. */
  beds: { days: 8, goal: 2 },
  /** Levels, among those who were here when the Crown asked. */
  crown: { days: 8, goal: 3 },
  /** Nights with three at home. One night short and it is over. */
  watch: { days: 4, goal: 4 },
  /** Lose a job, and have it look like bad luck. */
  lose: { days: 6, goal: 1 },
} as const;
export type PromiseId = keyof typeof PROMISES;
export const PROMISE_IDS = Object.keys(PROMISES) as PromiseId[];
/** How many have to be in the house for a gang to walk past it. */
export const WATCHERS = 3;

/** What the house is talking about, and for how many days it goes on. */
export const MOODS = { pride: 3, quarrel: 3, curse: 4 } as const;
export type MoodId = keyof typeof MOODS;
export const MOOD_IDS = Object.keys(MOODS) as MoodId[];
