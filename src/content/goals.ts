import type { Quest } from "../rules/types";

/**
 * What a fight is about, when it is about something else than killing everybody.
 * What the notice says about it is in the locale, under the same key (`goal`).
 */
export type Goal =
  /** Stand there for some rounds. More of them come while you do. */
  | { k: "hold" }
  /** One of them is what you came for. The rest run when it falls. */
  | { k: "mark"; enemy: string }
  /** Somebody, or something, that cannot fight and must not fall. */
  | { k: "keep"; what: Kept };
export type Kept = "widow" | "girl" | "door" | "mules" | "plot" | "tunnel";

const GOALS: Record<string, Goal> = {
  "marsh:1": { k: "mark", enemy: "goblinShield" },
  "marsh:3": { k: "hold" },
  "wood:0": { k: "mark", enemy: "wolf" },
  "wood:1": { k: "keep", what: "widow" },
  "road:3": { k: "mark", enemy: "bandit" },
  "road:4": { k: "keep", what: "mules" },
  "barrows:3": { k: "keep", what: "door" },
  "barrows:4": { k: "hold" },
  "pass:0": { k: "mark", enemy: "raider" },
  "pass:4": { k: "hold" },
  "deep:3": { k: "mark", enemy: "gazer" },
  "deep:4": { k: "hold" },
  reclaim: { k: "hold" },
  hill: { k: "hold" },
  "tale:halla": { k: "mark", enemy: "brute" },
  "tale:yorick": { k: "mark", enemy: "brute" },
  "tale:shautha": { k: "mark", enemy: "shaman" },
  "tale:sylvar": { k: "mark", enemy: "crossbow" },
  "tale:vola": { k: "mark", enemy: "crossbow" },
  "tale:edmund": { k: "hold" },
  "tale:vaelis": { k: "hold" },
  "tale:elowen": { k: "hold" },
  "tale:krusk": { k: "keep", what: "door" },
  "tale:torga": { k: "keep", what: "plot" },
  "tale:leof": { k: "keep", what: "girl" },
  "tale:norri": { k: "keep", what: "tunnel" },
};
export const goalKey = (q: Pick<Quest, "kind" | "region" | "title" | "tale">) => (q.kind === "tale" ? `tale:${q.tale}` : q.kind === "hunt" ? `${q.region}:${q.title}` : q.kind);
export const goalOf = (q: Pick<Quest, "kind" | "region" | "title" | "tale" | "owed">): Goal | undefined => (q.owed ? { k: "mark", enemy: q.owed.enemy } : GOALS[goalKey(q)]);

/** From here on, one of them may give the orders, and all of the others keep to them for as long as it stands. */
export const LEADS = ["hunt", "close", "blood"] as const;
export type Lead = (typeof LEADS)[number];
export const GOAL_KEYS = Object.keys(GOALS);
/** Rounds to stand, and the rounds in which more of them come. */
export const HOLD = { rounds: 5, due: [2, 4] };
