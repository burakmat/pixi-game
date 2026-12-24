import { BEACONS } from "../content/guild";
import { REGION_IDS } from "../content/world";
import { keeperOf, others } from "./keeper";
import { levelOf } from "./people";
import type { Ending, Game, Legacy } from "./types";

const KEY = "thirteenth-flame.save";
const PAST = "thirteenth-flame.past";
const LEGACY = "thirteenth-flame.legacy";
const store = () => (typeof localStorage === "undefined" ? undefined : localStorage);

export const encode = (g: Game) => JSON.stringify(g);
export function decode(text: string | null | undefined): Game | undefined {
  if (!text) return undefined;
  try {
    const g = JSON.parse(text) as Game;
    if (g?.v !== 4 || !Array.isArray(g.roster)) return undefined;
    // They used to be lit from the house outwards, for money, and only counted.
    if (g.flags.lit12) REGION_IDS.forEach((r, i) => { g.flags[`hills:${r}`] = Math.max(0, Math.min(BEACONS.each, g.flags.lit12 - i * BEACONS.each)); });
    delete g.flags.lit12;
    return g;
  } catch {
    return undefined;
  }
}
export function save(g: Game) {
  try {
    store()?.setItem(KEY, encode(g));
  } catch {
    // Storage can be full or blocked. The game still plays, it just will not be there tomorrow.
  }
}
export const load = () => decode(store()?.getItem(KEY));
/** The last evening, kept to one side, so that the last night can be fought again. */
export const DUSK = "thirteenth-flame.dusk";
export function keepDusk(g: Game) {
  try {
    store()?.setItem(DUSK, encode(g));
  } catch {
    // See save().
  }
}
export const loadDusk = () => decode(store()?.getItem(DUSK));
export const forgetDusk = () => store()?.removeItem(DUSK);
export const wipe = () => store()?.removeItem(KEY);

export interface PastGuild {
  guild: string;
  day: number;
  win: boolean;
  difficulty: string;
  quests: number;
  ending?: Ending;
}
export function pastGuilds(): PastGuild[] {
  try {
    return JSON.parse(store()?.getItem(PAST) ?? "[]") as PastGuild[];
  } catch {
    return [];
  }
}
export function remember(g: Game) {
  const entry: PastGuild = { guild: g.guild, day: g.day, win: !!g.over?.win, difficulty: g.difficulty, quests: g.totals.quests, ending: g.over?.ending };
  try {
    store()?.setItem(PAST, JSON.stringify([entry, ...pastGuilds()].slice(0, 12)));
    // Whoever lost the house is the one who walks. Otherwise it is the best of the people they had.
    const lost = !g.over?.win;
    const best = lost ? keeperOf(g) : [...others(g), ...g.fallen.filter((f) => f.day > 0).map((f) => f.who)].sort((a, b) => levelOf(b) - levelOf(a) || b.kills - a.kills)[0];
    if (best && g.day > 10) store()?.setItem(LEGACY, JSON.stringify({ who: best, guild: g.guild } satisfies Legacy));
  } catch {
    // See save().
  }
}
export function lastKeeper(): Legacy | undefined {
  try {
    const l = JSON.parse(store()?.getItem(LEGACY) ?? "null") as Legacy | null;
    return l?.who?.name ? l : undefined;
  } catch {
    return undefined;
  }
}
