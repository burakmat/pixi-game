import { BEACONS } from "../content/guild";
import { ITEMS } from "../content/items";
import { REGION_IDS } from "../content/world";
import { keeperOf, others } from "./keeper";
import type { Battle } from "./battle";
import { KEEPER, levelOf } from "./people";
import type { Ending, Game, Legacy, Quest } from "./types";

const KEY = "thirteenth-flame.save";
const PAST = "thirteenth-flame.past";
const LEGACY = "thirteenth-flame.legacy";
/** Where it is blocked, even asking for it is an error. */
const store = () => {
  try {
    return typeof localStorage === "undefined" ? undefined : localStorage;
  } catch {
    return undefined;
  }
};
const read = (key: string) => {
  try {
    return store()?.getItem(key);
  } catch {
    return undefined;
  }
};
const parsed = <T>(key: string): T | undefined => {
  try {
    return (JSON.parse(read(key) ?? "null") as T | null) ?? undefined;
  } catch {
    return undefined;
  }
};
/** Storage can be full or blocked. The game still plays, it just will not be there tomorrow. */
function write(key: string, text: string): boolean {
  try {
    const s = store();
    s?.setItem(key, text);
    return !!s;
  } catch {
    return false;
  }
}
const drop = (key: string) => {
  try {
    store()?.removeItem(key);
  } catch {
    // Then it was never there.
  }
};

export const encode = (g: Game) => JSON.stringify(g);
export function decode(text: string | null | undefined): Game | undefined {
  if (!text) return undefined;
  try {
    const g = JSON.parse(text) as Game;
    if (g?.v !== 4 || ![g.day, g.gold].every(Number.isFinite) || typeof g.flags !== "object" || !g.flags) return undefined;
    if (![g.roster, g.board, g.active, g.pending, g.candidates, g.fallen, g.stash].every(Array.isArray) || !g.roster.some((a) => a?.id === KEEPER)) return undefined;
    // They used to be lit from the house outwards, for money, and only counted.
    if (g.flags.lit12) REGION_IDS.forEach((r, i) => { g.flags[`hills:${r}`] = Math.max(0, Math.min(BEACONS.each, g.flags.lit12 - i * BEACONS.each)); });
    delete g.flags.lit12;
    // The smith has been here longer than his lantern has.
    if (g.flags["open:room-forge"]) g.flags["open:lantern"] = 1;
    if (g.flags["open:banners"]) g.flags["open:left"] = 1;
    // What the crown says about her was not counted as something you know.
    if (g.seen?.includes("kingsCrown")) g.flags["clue:kept"] ??= 1;
    // It used to be written down only in the book.
    for (const a of [...g.roster, ...(g.hollows ?? []), ...g.fallen.map((f) => f.who)]) if (a.cast && !a.ended && g.flags[`end:${a.cast}`]) a.ended = g.flags[`end:${a.cast}`] > 1 ? 2 : 1;
    // Anything used to be able to make somebody quicker. Now it is their boots or nothing.
    for (const i of [...g.stash, ...(g.shop ?? []), g.debt?.item, ...[...g.board, ...g.active].map((q) => q.owed?.item), ...[...g.roster, ...(g.hollows ?? [])].flatMap((a) => Object.values(a.gear ?? {}))]) if (i?.affix === "swift" && ITEMS[i.base]?.slot !== "boots") i.affix = "keen";
    return g;
  } catch {
    return undefined;
  }
}
/** Whether what was last written down is really there. */
export let safe = true;
export function save(g: Game) {
  safe = write(KEY, encode(g));
}
export const SAVE = KEY;
/** Set when something was there and could not be read. It is not thrown away. */
export let unread = false;
export function load(): Game | undefined {
  const text = read(KEY);
  const g = decode(text);
  unread = !!text && !g;
  if (unread) write(`${KEY}.unread`, text!);
  return g;
}
/** The last evening, kept to one side, so that the last night can be fought again. */
export const DUSK = "thirteenth-flame.dusk";
export const keepDusk = (g: Game) => write(DUSK, encode(g));
export const loadDusk = () => decode(read(DUSK));
export const forgetDusk = () => drop(DUSK);
export function wipe() {
  drop(KEY);
  drop(FIGHT);
}

/** The fight that is going on, as it stood when the round began. */
const FIGHT = "thirteenth-flame.fight";
interface Kept { quest: string; seed: number; tried: number; b: Battle }
export const keepFight = (q: Quest, b: Battle) => write(FIGHT, JSON.stringify({ quest: q.id, seed: q.seed, tried: 0, b } satisfies Kept));
export const forgetFight = () => drop(FIGHT);
export function keptFight(q: Quest): Battle | undefined {
  const k = parsed<Kept>(FIGHT);
  // If it does not open the third time, it is the fight that is broken.
  if (k?.quest !== q.id || k.seed !== q.seed || k.tried > 2 || !k.b?.units?.length) return undefined;
  write(FIGHT, JSON.stringify({ ...k, tried: k.tried + 1 }));
  return k.b;
}

export interface PastGuild {
  guild: string;
  day: number;
  win: boolean;
  difficulty: string;
  quests: number;
  ending?: Ending;
}
export const pastGuilds = (): PastGuild[] => {
  const past = parsed<PastGuild[]>(PAST);
  return Array.isArray(past) ? past : [];
};
export function remember(g: Game) {
  const entry: PastGuild = { guild: g.guild, day: g.day, win: !!g.over?.win, difficulty: g.difficulty, quests: g.totals.quests, ending: g.over?.ending };
  write(PAST, JSON.stringify([entry, ...pastGuilds()].slice(0, 12)));
  // Whoever lost the house is the one who walks. Otherwise it is the best of the people they had.
  const lost = !g.over?.win;
  const best = lost ? keeperOf(g) : [...others(g), ...g.fallen.filter((f) => f.day > 0).map((f) => f.who)].sort((a, b) => levelOf(b) - levelOf(a) || b.kills - a.kills)[0];
  if (best && g.day > 10) write(LEGACY, JSON.stringify({ who: best, guild: g.guild } satisfies Legacy));
}
export function lastKeeper(): Legacy | undefined {
  const l = parsed<Legacy>(LEGACY);
  return l?.who?.name ? l : undefined;
}
