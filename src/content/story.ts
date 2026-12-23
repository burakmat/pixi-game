import type { Game } from "../rules/types";
import { REP_LEVELS } from "./guild";

/**
 * The main story, as a list of things that happen on or after a day, once, if they still can.
 * The writing is in locale/en.story.ts, and why it goes like this is in docs/story.md.
 */
export interface Beat {
  event: string;
  day: number;
  /** After this day it is too late, and it is quietly dropped. */
  until?: number;
  /** Needs somebody at home to be about. "dead" picks someone you lost. */
  hero?: "home" | "dead" | "touched";
  when?: (g: Game) => boolean;
}
const bad = (g: Game) => Math.max(...Object.values(g.regions).map((r) => r.threat));
export const BEATS: Beat[] = [
  { event: "firstKnock", day: 2 },
  { event: "marraBook", day: 3 },
  { event: "marraBeds", day: 4 },
  { event: "marraSmith", day: 5 },
  { event: "oswald", day: 6 },
  { event: "bargainRoad", day: 6, until: 16, when: (g) => bad(g) >= 30 },
  { event: "marraShrine", day: 7, hero: "home", when: (g) => !g.flags.marraGone },
  { event: "marraLine", day: 9 },
  { event: "marraStair", day: 10 },
  // Only when you have kept a house before this one.
  { event: "marraAgain", day: 11, when: (g) => !!g.legacy?.who.cast },
  { event: "secondRank", day: 7, when: (g) => g.rep >= REP_LEVELS[1] },
  // He comes to look at whoever is climbing. By the eleventh he comes anyway: there is a ring to fill.
  { event: "lucanComes", day: 8, when: (g) => g.day >= 11 || g.seen.includes("secondRank") },
  { event: "marraTower", day: 14 },
  { event: "kirelSledge", day: 16 },
  { event: "bargainBorrowed", day: 15, until: 30, hero: "dead" },
  { event: "soliraTells", day: 19, when: (g) => g.staff.solira > 0 },
  { event: "bargainLight", day: 20, until: 32, hero: "touched" },
  { event: "oneTable", day: 24, when: (g) => g.staff.solira > 0 && g.staff.braneth > 0 },
  { event: "whatYouDid", day: 32, when: (g) => !!g.flags.thirtyNinth && !g.flags.marraGone },
  { event: "bargainWoman", day: 33, when: (g) => !g.flags.marraGone },
  { event: "lastEvening", day: 35, when: (g) => !g.flags.marraGone },
  { event: "lastEveningAlone", day: 35, when: (g) => !!g.flags.marraGone },
];
/** Days on which something comes to your own door, if the roads are bad enough to let it. The last is no accident. */
export const RAID_DAYS = [13, 22, 31];
export const CHAPTER_DAYS = [9, 18, 27];
export const OLD_CAPTAIN_DAY = 12;

/** What each of them was carrying, and could not have explained. */
export const BOSS_MEMORY: Record<string, string> = { grukthak: "memoryMarsh", redLedger: "memoryRoad", barrowKing: "memoryBarrows" };
export const BOSS_AFTERMATH: Record<string, string> = { grukthak: "shamanFire", redLedger: "ledgerBook", barrowKing: "kingsCrown" };

/** Parts of the game that stay shut until the story opens them. */
export const DOORS = ["bar", "board", "book", "question", "hall", "room-beds", "room-hearth", "room-bar", "room-forge", "room-yard", "room-shrine", "room-tower", "cleanse", "again", "delve", "banners", "company", "world", "tree"] as const;
export type Door = (typeof DOORS)[number];

export const CLUES = ["knock", "ash", "den", "birds", "captain", "log", "debts", "hand", "hill", "door", "house"] as const;
export const ANSWERS = ["beasts", "greed", "dead", "cold", "her", "keepers"] as const;
/** Fewer than this and there is nothing to write but a guess. */
export const CLUES_NEEDED = 5;
export type Answer = (typeof ANSWERS)[number];
export const RIGHT_ANSWER: Answer = "keepers";
