import type { Game } from "../rules/types";
import { MONTHS, night, REP_LEVELS } from "./guild";

/**
 * The main story, as a list of things that happen on or after a night, once, if they still can.
 * The writing is in locale/en.story.ts, and why it goes like this is in docs/story.md.
 * What comes of a fight is not here, unless it would be true without the fight: that is told on the day it is won (`after` in world.ts).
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
const knew = (event: string) => (g: Game) => g.seen.includes(event);
export const BEATS: Beat[] = [
  // One. The guild.
  { event: "pastTheDoor", day: 2 },
  { event: "kirelBook", day: 3 },
  { event: "branethComes", day: 4 },
  { event: "mavrenComes", day: 5 },
  { event: "oswald", day: 6 },
  { event: "darkHand", day: 7, hero: "home" },
  { event: "secondRank", day: 7, when: (g) => g.rep >= REP_LEVELS[1] },
  // He comes to look at whoever is climbing. By the ninth he comes anyway: there is a ring to fill.
  { event: "lucanComes", day: 8, when: (g) => g.day >= 9 || g.seen.includes("secondRank") },
  { event: "theLine", day: 8 },
  { event: "wishQuiet", day: 9, until: 24, when: (g) => bad(g) >= 30 },
  // A great one is at the crossing since this morning, and somebody has to go.
  { event: "overTheTable", day: 10, until: night(12, 1) },
  { event: "theStair", day: 11 },
  // When there is next to nothing left to send out with them. Or later, when there is not much, and room for more.
  { event: "handInFire", day: 12, until: night(12, 1), when: (g) => g.embers < 2 || (g.day >= night(6, 1) && g.embers < Math.min(4, 3 + g.rooms.hearth)) },
  // From now on somebody has to be the last on the road.
  { event: "atTheGate", day: night(3, 1), until: night(12, 1) },
  { event: "towerLog", day: 14 },
  // Only when you have kept a house before this one.
  { event: "oldWage", day: 14, when: (g) => !!g.legacy?.who.cast },
  { event: "atHome", day: 15, hero: "home" },
  { event: "wishRaise", day: 26, until: 45, hero: "dead", when: (g) => !(g.flags.calledUp > 0) },
  { event: "aerisSong", day: 17 },
  { event: "kirelGone", day: 19 },
  { event: "whoFollows", day: 21 },
  // Two. The flame.
  { event: "theGrave", day: night(5, 1) },
  { event: "atTheDoor", day: night(4, 5), when: knew("theGrave") },
  { event: "oneTable", day: night(5, 3), when: (g) => g.staff.solira > 0 && g.staff.braneth > 0 && g.seen.includes("theGrave") },
  { event: "kirelsPeople", day: night(5, 6), until: 66, when: (g) => g.staff.kirel > 0 },
  { event: "thirteenthLamp", day: night(6, 1) },
  { event: "shortDays", day: night(6, 2) },
  { event: "wishLighten", day: night(6, 3), until: 60, hero: "touched" },
  { event: "aerisWindow", day: night(6, 6) },
  { event: "oswaldPaper", day: night(7, 2) },
  { event: "supperForTwo", day: night(8, 1) },
  { event: "legGrows", day: night(8, 2) },
  { event: "lucanDrinks", day: night(9, 2) },
  { event: "whatYouKilled", day: night(9, 4) },
  // Three. The going out.
  { event: "starsOut", day: night(10, 2) },
  { event: "greatTable", day: night(11, 2) },
  { event: "aerisAsks", day: night(12, 2), when: (g) => !!g.flags.told },
  { event: "aerisFinds", day: night(12, 2), when: (g) => !g.flags.told },
  { event: "sheWalksHome", day: night(13, 1), when: (g) => !g.bosses.includes("her") && !g.seen.includes("bringHerHome") && !g.active.some((q) => q.boss === "her") },
  { event: "twelfth", day: night(13, 2) },
  // She has seen the stone, and she has come home from it. Now she would like to see the rest.
  { event: "herCoat", day: night(12, 5), until: night(13, 4), when: (g) => g.seen.includes("bringHerHome") || g.seen.includes("sheWalksHome") },
  { event: "fears", day: night(13, 4), hero: "home" },
  { event: "lastEvening", day: night(13, 5) },
];
/** Days on which something comes to your own door, if the roads are bad enough to let it. The last is no accident. */
export const RAID_DAYS = [13, 37, 57];
/** The first night of every month but the first. */
export const CHAPTER_DAYS = Array.from({ length: MONTHS - 1 }, (_, i) => night(i + 2, 1));
/** Months that get a page to themselves: where an act begins, and the one with no name. The others are said into the dark. */
export const GRAND_MONTHS = [5, 10, 13];
export const OLD_CAPTAIN_DAY = 13;

/** Parts of the game that stay shut until the story opens them. */
export const DOORS = ["bar", "board", "book", "question", "hall", "room-beds", "room-hearth", "room-bar", "room-forge", "room-yard", "room-shrine", "room-tower", "cleanse", "again", "delve", "banners", "company", "world", "tree", "agents", "lantern", "left", "through", "gate", "hand"] as const;
export type Door = (typeof DOORS)[number];

export const CLUES = ["flee", "faces", "fire", "home", "kept", "song", "captain", "grave", "lamp", "days", "list", "word", "carried"] as const;
/** The other page: who sent you there. Nobody asks you to answer it, and it opens when somebody first does the sum. */
export const TRAIL = ["fee", "noon", "boys", "name", "lamps"] as const;
export const ANSWERS = ["beast", "sorcerer", "dead", "faces", "alive", "god"] as const;
/** Fewer than this and there is nothing to write but a guess. */
export const CLUES_NEEDED = 10;
export type Answer = (typeof ANSWERS)[number];
export const RIGHT_ANSWER: Answer = "god";
