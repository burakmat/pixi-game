import { keeperOf, others } from "./keeper";
import { TROPHY, type TrophyId } from "../content/guild";
import { newFavor, newRivals } from "../content/powers";
import { levelOf } from "./people";
import type { Game, Legacy } from "./types";

const KEY = "last-hearth.save";
const PAST = "last-hearth.past";
const LEGACY = "last-hearth.legacy";
const store = () => (typeof localStorage === "undefined" ? undefined : localStorage);

export const encode = (g: Game) => JSON.stringify(g);
export function decode(text: string | null | undefined): Game | undefined {
  if (!text) return undefined;
  try {
    const g = JSON.parse(text) as Game;
    if (g?.v !== 3 || !Array.isArray(g.roster)) return undefined;
    // Games begun before the Flamebearers had a sixth.
    if (g.flags["lost:spouse"]) {
      delete g.flags["lost:spouse"];
      g.flags["lost:pupil"] = 1;
    }
    // And before there was anybody to run the house with, or anything outside the door.
    const fresh = { staff: { kirel: 1, aeris: 1, braneth: +(g.day >= 4), mavren: +(g.day >= 5), solira: +(g.day >= 10) }, favor: newFavor(), rivals: newRivals(g.day) };
    for (const k of ["staff", "favor", "rivals"] as const) Object.assign(g, { [k]: { ...fresh[k], ...g[k] } });
    // Or anything over the fire.
    g.trophies ??= g.bosses.filter((b): b is TrophyId => b in TROPHY);
    if (g.seen.includes("lucanComes")) g.flags["open:tree"] ??= 1;
    if (g.day > 6) for (const d of ["company", "world"]) g.flags[`open:${d}`] ??= 1;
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
export const wipe = () => store()?.removeItem(KEY);

export interface PastGuild {
  guild: string;
  day: number;
  win: boolean;
  difficulty: string;
  quests: number;
}
export function pastGuilds(): PastGuild[] {
  try {
    return JSON.parse(store()?.getItem(PAST) ?? "[]") as PastGuild[];
  } catch {
    return [];
  }
}
export function remember(g: Game) {
  const entry: PastGuild = { guild: g.guild, day: g.day, win: !!g.over?.win, difficulty: g.difficulty, quests: g.totals.quests };
  try {
    store()?.setItem(PAST, JSON.stringify([entry, ...pastGuilds()].slice(0, 12)));
    // A keeper who lost the house is the one who walks. Otherwise it is the best of the people they had.
    const lost = !g.over?.win || g.over.ending === "dark";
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
