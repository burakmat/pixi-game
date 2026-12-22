import type { Game } from "./types";

const KEY = "last-hearth.save";
const PAST = "last-hearth.past";
const store = () => (typeof localStorage === "undefined" ? undefined : localStorage);

export const encode = (g: Game) => JSON.stringify(g);
export function decode(text: string | null | undefined): Game | undefined {
  if (!text) return undefined;
  try {
    const g = JSON.parse(text) as Game;
    return g?.v === 1 && Array.isArray(g.roster) ? g : undefined;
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
  } catch {
    // See save().
  }
}
