import { AFFIXES, BANNERS, ITEMS, RARITY, type BannerCond } from "../content/items";
import { CAST } from "../content/cast";
import { KNACKS, knacksIn } from "../content/knacks";
import { MASTER_LEVEL, PATH, PATH_LEVEL, PATHS, type PathId } from "../content/paths";
import { NODE, TROPHY } from "../content/guild";
import { ORIGIN } from "../content/keeper";
import { CLASS, NAMES, RACE, ROLLED_BAD, ROLLED_GOOD, SKILLS, SKILL_LEVELS, SKILL_TREE, TRAITS } from "../content/people";
import { isKeeperLook, unpackFace } from "../pixel/face";
import type { MoodId } from "../content/promises";
import { PLEAS } from "../content/pleas";
import { chance, int, pick, weighted } from "./rng";
import { third } from "./rooms";
import { CLASSES, RACES, STATS, type Adventurer, type ClassId, type Game, type Item, type ModKey, type Mods, type RaceId, type StatKey, type Stats } from "./types";

/** You are in the book like everybody else, under this. */
export const KEEPER = "keeper";
export const isKeeper = (a: { id: string }) => a.id === KEEPER;
/** What has been in your leg since that night, and does not come out. */
export const BLACK_LEG = 12;
export const cleanest = (a: { id: string }) => (isKeeper(a) ? BLACK_LEG : 0);
/** You can be taken a long way, but not all of it, and you cannot be brought all the way back. */
export const taint = (a: Adventurer, n: number) => void (a.corruption = Math.max(cleanest(a), Math.min(isKeeper(a) ? 90 : 100, Math.round(n))));

export const LEVEL_XP = [0, 100, 250, 480, 830, 1340, 2050, 3000, 4250, 5850, 7850, 10300, 13250, 16750, 20900];
export const POINTS_PER_LEVEL = 5;
/** Of those five, no more than this into any one thing. */
export const POINTS_IN_ONE = 3;
export const mayRaise = (a: Adventurer, stat: StatKey) => {
  const spent = Object.values(a.put ?? {}).reduce((x, y) => x + y, 0);
  return a.points > 0 && (a.put?.[stat] ?? 0) < POINTS_IN_ONE * Math.ceil((a.points + spent) / POINTS_PER_LEVEL);
};
export function raise(a: Adventurer, stat: StatKey): boolean {
  if (!mayRaise(a, stat)) return false;
  a.stats[stat]++;
  a.points--;
  if (a.points) (a.put ??= {})[stat] = (a.put[stat] ?? 0) + 1;
  else delete a.put;
  return true;
}

export const levelOf = (a: { xp: number }) => {
  let level = 1;
  while (level < LEVEL_XP.length && a.xp >= LEVEL_XP[level]) level++;
  return level;
};

export function addMods(into: Mods, from: Mods | undefined, scale = 1): Mods {
  for (const key in from) {
    const k = key as ModKey;
    into[k] = (into[k] ?? 0) + from[k]! * scale;
  }
  return into;
}

export function itemMods(item: Item): Mods {
  const def = ITEMS[item.base];
  if (def.legendary) return def.mods;
  const scale = item.tier * RARITY[item.rarity].scale;
  const out: Mods = {};
  for (const key in def.mods) out[key as ModKey] = Math.round(def.mods[key as ModKey]! * scale);
  addMods(out, def.flat);
  if (item.named) addMods(out, AFFIXES[item.named.affix].mods);
  // Affixes grow more slowly than the base, so an old one is not dead weight.
  if (item.affix) addMods(out, AFFIXES[item.affix].mods, 1);
  return out;
}

/** For every ten of it, two more of whatever they are best at, and one less of what keeps them standing. The Hollow are past all that. */
export function darkMods(a: Pick<Adventurer, "corruption" | "stats">): Mods {
  const n = a.corruption >= 100 ? 0 : Math.floor(a.corruption / 10);
  if (!n) return {};
  const best = STATS.filter((s) => s !== "con").reduce((x, y) => (a.stats[y] > a.stats[x] ? y : x));
  return { [best]: n * 2, con: -n };
}

/** What someone brings on their own, before banners and friends. */
export function ownMods(a: Adventurer): Mods {
  const out: Mods = {};
  addMods(out, RACE[a.race]);
  addMods(out, CLASS[a.cls].gift);
  if (a.cast) addMods(out, CAST[a.cast]?.quirk);
  if (isKeeperLook(a.look)) addMods(out, ORIGIN[unpackFace(a.look).origin].mods);
  for (const t of a.traits) addMods(out, TRAITS[t].mods);
  for (const s of a.skills) addMods(out, SKILLS[s]);
  if (a.word) addMods(out, PLEAS[a.word.k][a.word.yes ? 0 : 1]);
  if (a.path) {
    addMods(out, PATH[a.path].mods);
    if (levelOf(a) >= MASTER_LEVEL) addMods(out, PATH[a.path].master);
  }
  for (const item of Object.values(a.gear)) if (item) addMods(out, itemMods(item));
  for (const s of STATS) for (let i = knacksIn(a, s); i--;) addMods(out, KNACKS[s]![i]);
  if (a.rested) addMods(out, { startShield: a.rested });
  addMods(out, darkMods(a));
  return out;
}

export const bondKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`);
export const bondOf = (g: Pick<Game, "bonds">, a: string, b: string) => g.bonds[bondKey(a, b)] ?? 0;
export const BOND_FRIEND = 30;
/** From here on somebody may start to walk beside somebody. */
export const BOND_SWORN = 70;
/** These two walk beside each other, and each of them knows it. */
export const paired = (a: Adventurer, b: Adventurer) => a.beside === b.id && b.beside === a.id;

export function addBond(g: Game, a: string, b: string, n: number) {
  if (a === b) return;
  const key = bondKey(a, b);
  g.bonds[key] = Math.max(0, Math.min(100, (g.bonds[key] ?? 0) + n));
}

export function bannerActive(cond: BannerCond, party: Adventurer[], bonds: Record<string, number>, boss: boolean): boolean {
  switch (cond) {
    case "always": return true;
    case "solo": return party.length === 1;
    case "duo": return party.length === 2;
    case "twoClerics": return party.filter((a) => a.cls === "cleric").length >= 2;
    case "allClasses": return new Set(party.map((a) => a.cls)).size === 4;
    case "kin": return party.length > 1 && new Set(party.map((a) => a.race)).size === 1;
    case "wounded": return party.some((a) => a.wounds > 0);
    case "bonded": return party.some((a) => party.some((b) => a.id < b.id && (bonds[bondKey(a.id, b.id)] ?? 0) >= BOND_FRIEND));
    case "boss": return boss;
    case "keeper": return party.length > 1 && party.some(isKeeper);
  }
}

/** Whatever was said in the taproom last night goes out of the door with them. */
export function moodMods(id: MoodId, a: Adventurer, party: Adventurer[]): Mods {
  const rest = party.filter((b) => b.id !== a.id);
  if (id === "pride") return { dmgPct: 9 * rest.filter((b) => b.cls === a.cls).length };
  if (id === "quarrel") return { dmgPct: -4 * rest.filter((b) => b.race !== a.race).length };
  return Object.fromEntries(STATS.map((s) => [s, -2]));
}

/** Everything that applies to one member of a party. */
export function partyMods(a: Adventurer, party: Adventurer[], g: Pick<Game, "hung" | "bonds" | "mood" | "trophies" | "tree"> & Partial<Pick<Game, "rooms" | "third">>, boss = false): Mods {
  const out = ownMods(a);
  // Everybody has walked past what is over the fire.
  for (const t of g.trophies ?? []) addMods(out, TROPHY[t].mods, g.tree?.includes("glory") ? NODE.glory : 1);
  if (third(g, "forge", 1)) addMods(out, { armor: 6 });
  if (g.mood) addMods(out, moodMods(g.mood.id, a, party));
  for (const b of g.hung) if (bannerActive(BANNERS[b].cond, party, g.bonds, boss)) addMods(out, BANNERS[b].mods);
  for (const other of party) {
    if (other.id === a.id) continue;
    if (paired(a, other)) addMods(out, { dmgPct: 8, armor: 4 });
  }
  if (party.length === 1) addMods(out, { dmgPct: out.soloPct ?? 0, hpPct: out.soloPct ?? 0 });
  return out;
}

export function totalStats(a: Adventurer, mods: Mods = ownMods(a)): Stats {
  const out = { ...a.stats };
  for (const s of STATS) out[s] = Math.max(0, out[s] + Math.round(mods[s] ?? 0));
  return out;
}

export interface Derived {
  hp: number;
  atk: number;
  /** Tiles a turn. */
  move: number;
  /** Extra damage to whoever has one of yours beside them as well. */
  flank: number;
  /** Shares of a blow turned aside: up close, and from afar. */
  armor: number;
  dodge: number;
}

/** The first forty count in full, and after that every other one: enough is enough, and more is still more. */
export const bend = (n: number) => Math.min(75, Math.round(n <= 40 ? n : 40 + (n - 40) / 2));
export function derive(a: Adventurer, mods: Mods = ownMods(a)): Derived {
  const c = CLASS[a.cls];
  const s = totalStats(a, mods);
  const level = levelOf(a);
  return {
    hp: Math.max(8, Math.round((13 + c.hp + s.con * 1.9 + level * 1.4) * (1 + (mods.hpPct ?? 0) / 100))),
    atk: Math.max(1, Math.round((3 + s[c.main] * 0.62 + s[c.second] * 0.15) * (1 + (mods.dmgPct ?? 0) / 100))),
    move: Math.max(1, c.move + (mods.move ?? 0)),
    flank: Math.round(c.flank + s.dex * 0.8 + (mods.crit ?? 0) * 1.5 + (mods.critDmg ?? 0)),
    armor: bend(c.armor + (mods.armor ?? 0)),
    dodge: bend(c.dodge + s.dex * 0.6 + (mods.dodge ?? 0)),
  };
}

export const maxHp = (a: Adventurer) => derive(a).hp;
/** Easy to win over, and hard to keep. The better somebody thinks of you, the less one more good night is worth. */
export function warm(a: Adventurer, n: number) {
  a.loyalty = Math.max(0, Math.min(100, a.loyalty + (n > 0 ? n * Math.min(1, ((100 - a.loyalty) / 50) ** 2) : n)));
}
/** What they think of you, in four steps: dear friends ask for less, and people who have had enough ask for more, and then will not go. */
export const standing = (a: Pick<Adventurer, "loyalty">): 0 | 1 | 2 | 3 => (a.loyalty > 75 ? 3 : a.loyalty > 50 ? 2 : a.loyalty > 25 ? 1 : 0);
export const STANDING_PAY = [1.15, 1.15, 1, 0.9];

/** Daily wage. Grows with level, not with points spent, so building someone up is never a trap. */
export function wageOf(a: Adventurer): number {
  if (isKeeper(a)) return 0;
  const mods = ownMods(a);
  const base = 7 + levelOf(a) * 3;
  return Math.max(0, Math.round(base * Math.max(0, 1 + (mods.wagePct ?? 0) / 100) * STANDING_PAY[standing(a)]));
}
export const hireCost = (a: Adventurer) => 40 + levelOf(a) * 35 + a.traits.filter((t) => TRAITS[t].good).length * 15;

export function growStats(g: { rng: number }, a: Adventurer, times: number) {
  const weights = CLASS[a.cls].base;
  for (let i = 0; i < times; i++) a.stats[weighted(g, STATS, (s) => weights[s])]++;
}

/** Points go to what the class fights with first, then to staying alive. */
export function autoSpend(a: Adventurer) {
  const c = CLASS[a.cls];
  while (a.points > 0) {
    const want = ([c.main, "con", c.main, c.second, c.main] as const)[a.points % POINTS_PER_LEVEL];
    if (!raise(a, want) && !raise(a, "con") && !raise(a, c.second) && !raise(a, "cha")) break;
  }
}

export const openSkillTier = (a: Adventurer): number | undefined => {
  const tier = a.skills.length;
  return tier < SKILL_LEVELS.length && levelOf(a) >= SKILL_LEVELS[tier] ? tier : undefined;
};

/** The two ways open to them, from the level where they part until one is taken. */
export const openPath = (a: Adventurer): readonly PathId[] | undefined => (!a.path && levelOf(a) >= PATH_LEVEL ? PATHS[a.cls] : undefined);

export function giveXp(a: Adventurer, amount: number): number {
  const before = levelOf(a);
  a.xp += Math.round(amount * (1 + (ownMods(a).xpPct ?? 0) / 100));
  const gained = levelOf(a) - before;
  a.points += gained * POINTS_PER_LEVEL;
  return gained;
}

interface Wanted {
  cls?: ClassId;
  race?: RaceId;
  level?: number;
  quality?: number;
  /** Only one of these people. */
  among?: string[];
}
/** Everyone in the cast who has not been part of this guild's story yet. */
export function unmet(g: Game, among = Object.keys(CAST)): string[] {
  const known = new Set([...g.roster, ...g.candidates, ...g.hollows, ...g.fallen.map((f) => f.who), ...(g.passed ?? []).map((p) => p.who), ...(g.legacy ? [g.legacy.who] : [])].map((a) => a.cast));
  return among.filter((id) => !known.has(id) && CAST[id].from <= Math.max(g.day, 1));
}
/** Someone with a name and a past if there is anyone left, and a stranger if not. */
export function newcomer(g: Game, opts: Wanted = {}): Adventurer {
  const free = unmet(g, opts.among).filter((id) => !opts.cls || CAST[id].cls === opts.cls);
  if (!free.length) return makeAdventurer(g, opts);
  const cast = pick(g, free);
  const def = CAST[cast];
  const a = makeAdventurer(g, { ...opts, cls: def.cls });
  return Object.assign(a, { name: def.name, race: def.race, cast, look: -1 - Object.keys(CAST).indexOf(cast), traits: [...def.traits] });
}

const KNOWN = new Set(Object.values(CAST).map((c) => c.name.split(" ")[0]));
export function makeAdventurer(g: Game, opts: Wanted = {}): Adventurer {
  const cls = opts.cls ?? pick(g, CLASSES);
  const race = opts.race ?? weighted(g, RACES, (r) => (r === "human" ? 5 : 2));
  const taken = new Set([...g.roster, ...g.candidates, ...g.hollows, ...g.fallen.map((f) => f.who), ...(g.passed ?? []).map((p) => p.who), ...(g.legacy ? [g.legacy.who] : [])].map((a) => a.name.split(" ")[0]));
  // Nobody has the name of somebody who has a past, and may still be on the road.
  const names = NAMES[race].filter((n) => !KNOWN.has(n));
  const free = names.filter((n) => !taken.has(n));
  const first = pick(g, free.length ? free : names);
  const a: Adventurer = {
    id: `a${g.nextId++}`,
    name: first,
    race,
    cls,
    look: int(g, 1, 2 ** 30),
    traits: [],
    stats: { ...CLASS[cls].base },
    xp: 0,
    points: 0,
    skills: [],
    gear: {},
    loyalty: 55,
    corruption: 0,
    wounds: 0,
    joined: g.day,
    quests: 0,
    kills: 0,
  };
  growStats(g, a, 6 + int(g, 0, 3) + (opts.quality ?? 0));
  a.traits.push(pick(g, ROLLED_GOOD));
  if (!chance(g, 25 + (opts.quality ?? 0) * 10)) {
    const bad = ROLLED_BAD.filter((t) => TRAITS[t].clash !== a.traits[0]);
    a.traits.push(pick(g, bad));
  }
  const level = opts.level ?? 1;
  if (level > 1) {
    a.xp = LEVEL_XP[level - 1];
    a.points = (level - 1) * POINTS_PER_LEVEL;
    autoSpend(a);
    for (let t = openSkillTier(a); t !== undefined; t = openSkillTier(a)) a.skills.push(pick(g, SKILL_TREE[cls][t]));
  }
  return a;
}
