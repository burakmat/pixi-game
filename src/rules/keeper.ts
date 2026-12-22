import { HOUSEHOLD, LOST, type LostId } from "../content/keeper";
import { KITS, ORIGIN_KIT } from "../content/moves";
import { CLASS } from "../content/people";
import { ORIGINS, packFace, unpackFace, type FaceBits, type OriginId } from "../pixel/face";
import type { BattleSetup } from "./battle";
import { addBond, autoSpend, growStats, isKeeper, KEEPER, LEVEL_XP, POINTS_PER_LEVEL } from "./people";
import type { Adventurer, Game, Quest, RaceId } from "./types";

/** You. One of the people in the book like any other, except that you are not paid and cannot leave. */
export interface KeeperChoice {
  name: string;
  origin: OriginId;
  race: RaceId;
  face: FaceBits;
  lost: LostId;
}
export const keeperOf = (g: Pick<Game, "roster">): Adventurer => g.roster.find(isKeeper)!;
/** Everybody who works for you. */
export const others = (g: Pick<Game, "roster">): Adventurer[] => g.roster.filter((a) => !isKeeper(a));
export const originOf = (g: Pick<Game, "roster">): OriginId => unpackFace(keeperOf(g).look).origin;

function blank(id: string, name: string, race: RaceId, cls: Adventurer["cls"], look: number): Adventurer {
  return { id, name, race, cls, look, traits: [], stats: { ...CLASS[cls].base }, xp: 0, points: 0, skills: [], gear: {}, pay: 0, loyalty: 100, corruption: 0, wounds: 0, joined: 1, quests: 0, kills: 0 };
}
export function makeKeeper(c: Pick<KeeperChoice, "name" | "origin" | "race" | "face">): Adventurer {
  const a = blank(KEEPER, c.name, c.race, ORIGIN_KIT[c.origin].cls, packFace(c.origin, c.face));
  growStats({ rng: 11 }, a, 9);
  return a;
}
/** Writes the answers from the first night into the game. */
export function setKeeper(g: Game, c: KeeperChoice): true {
  g.roster = [makeKeeper(c), ...others(g)];
  for (const o of ORIGINS) delete g.flags[`origin:${o}`];
  for (const l of LOST) delete g.flags[`lost:${l}`];
  g.flags[`origin:${c.origin}`] = g.flags[`lost:${c.lost}`] = 1;
  return true;
}
export const anyKeeper = (seed: number): KeeperChoice => ({ name: "Rowan", origin: ORIGINS[Math.abs(seed) % ORIGINS.length], race: "human", face: [0, 1, 2, 0, 1, 1, 0, 2, 0], lost: LOST[Math.abs(seed) % LOST.length] });

/** The fire has to be kept, so you are never more than a night from it. */
export const mayGo = (a: Adventurer, q: Quest) => !a.questId && (!isKeeper(a) || q.days <= 1);

/** The people you kept the last house with, as strong as they are remembered. */
export const household = (level: number): Adventurer[] =>
  HOUSEHOLD.map((h, i) => {
    const a = blank(h.id, h.name, h.race, h.cls, h.look);
    a.xp = LEVEL_XP[Math.min(LEVEL_XP.length, level) - 1];
    growStats({ rng: 100 + i }, a, 7 + (level - 1) * 2);
    a.points = (level - 1) * POINTS_PER_LEVEL;
    autoSpend(a);
    return a;
  });
/** The first night: things that were not hunting, only running, until they saw a light. */
export const firstNight = (keeper: Adventurer): BattleSetup => ({
  seed: 39, level: 1, region: "siege", enemies: ["wolf", "wolf", "boar"], party: [keeper, ...household(1)], later: [{ enemies: ["wolf", "wolf", "wolf"] }],
  tougher: 0.85, noRecall: true, door: 60, hold: 4, guild: { hung: [], bonds: {}, embers: 1 },
});

// ---- the evenings ----
export const TEACH_AT = 70;
const SHARED = new Set(Object.values(KITS).flat().filter((k, _, all) => all.filter((x) => x === k).length > 1));
/** Everybody has something only they can do. The last of a kit is who they are, and cannot be shown. The one before it can. */
export const lessonOf = (g: Game, a: Adventurer): string | undefined =>
  a.cast ? KITS[a.cast].slice(0, -1).filter((k) => !SHARED.has(k) && !ORIGIN_KIT[originOf(g)].kit.includes(k)).at(-1) : undefined;
export const canSit = (g: Game, a: Adventurer) => !isKeeper(a) && !a.questId && !keeperOf(g).questId && g.flags.sat !== g.day;
/** One evening, one person. */
export function sit(g: Game, id: string): boolean {
  const a = g.roster.find((x) => x.id === id);
  if (!a || !canSit(g, a)) return false;
  g.flags.sat = g.day;
  a.loyalty = Math.min(100, a.loyalty + 7);
  a.corruption = Math.max(0, a.corruption - 3);
  addBond(g, KEEPER, id, 12);
  return true;
}
/** You can only carry one of these at a time. */
export function learnFrom(g: Game, id: string): boolean {
  const a = g.roster.find((x) => x.id === id);
  const k = keeperOf(g);
  const move = a && lessonOf(g, a);
  if (!a || !move || a.loyalty < TEACH_AT || k.learned === move) return false;
  k.learned = move;
  addBond(g, KEEPER, id, 5);
  return true;
}
