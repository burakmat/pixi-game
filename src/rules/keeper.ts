import { COMPANY, type CompanyId } from "../content/company";
import { HOUSEHOLD, type KeepId } from "../content/keeper";
import { KITS, ORIGIN_KIT } from "../content/moves";
import { CLASS, SKILL_TREE } from "../content/people";
import { ORIGINS, packFace, unpackFace, type FaceBits, type OriginId } from "../pixel/face";
import type { BattleSetup } from "./battle";
import { growing, kitOf } from "./kit";
import { log } from "./log";
import { third } from "./rooms";
import { addBond, autoSpend, BLACK_LEG, growStats, isKeeper, KEEPER, LEVEL_XP, openSkillTier, POINTS_PER_LEVEL, warm } from "./people";
import type { Adventurer, Game, Quest, RaceId } from "./types";

/** You. One of the people in the book like any other, except that you are not paid and cannot leave. */
export interface KeeperChoice {
  name: string;
  origin: OriginId;
  race: RaceId;
  face: FaceBits;
}
export const keeperOf = (g: Pick<Game, "roster">): Adventurer => g.roster.find(isKeeper)!;
/** Everybody who works for you. */
export const others = (g: Pick<Game, "roster">): Adventurer[] => g.roster.filter((a) => !isKeeper(a));
export const originOf = (g: Pick<Game, "roster">): OriginId => unpackFace(keeperOf(g).look).origin;

export function blank(id: string, name: string, race: RaceId, cls: Adventurer["cls"], look: number): Adventurer {
  return { id, name, race, cls, look, traits: [], stats: { ...CLASS[cls].base }, xp: 0, points: 0, skills: [], gear: {}, loyalty: 100, corruption: 0, wounds: 0, joined: 1, quests: 0, kills: 0 };
}
export function makeKeeper(c: Pick<KeeperChoice, "name" | "origin" | "race" | "face">): Adventurer {
  const a = blank(KEEPER, c.name, c.race, ORIGIN_KIT[c.origin].cls, packFace(c.origin, c.face));
  growStats({ rng: 11 }, a, 9);
  a.corruption = BLACK_LEG;
  return a;
}
/** Writes the answers from the first night into the game. */
export function setKeeper(g: Game, c: KeeperChoice): true {
  g.roster = [makeKeeper(c), ...others(g)];
  for (const o of ORIGINS) delete g.flags[`origin:${o}`];
  g.flags[`origin:${c.origin}`] = 1;
  return true;
}
/** The one in the song: big, red, and forty by now. */
export const KAEL: KeeperChoice = { name: "Kael", origin: "sellsword", race: "human", face: [0, 0, 4, 0, 0, 2, 1, 1, 0] };
export const anyKeeper = (seed: number): KeeperChoice => ({ ...KAEL, origin: ORIGINS[Math.abs(seed) % ORIGINS.length] });

/** Under this they will not walk out of the door for you, except for their own reasons. */
export const WONT_GO = 26;
export const wontGo = (a: Adventurer, q: Pick<Quest, "kind" | "hero">) => !isKeeper(a) && a.loyalty < WONT_GO && q.kind !== "siege" && q.kind !== "raid" && q.hero !== a.id;
/** Whether the keeper has found that they still have it. */
export const still = (g: Pick<Game, "roster">, k: KeepId) => !!g.roster.find(isKeeper)?.still?.includes(k);
/** The leg will not take you further than a night from the house, unless you know a shorter way. */
export const mayGo = (a: Adventurer, q: Quest) => !a.questId && (!isKeeper(a) || q.days <= (a.still?.includes("way") ? 2 : 1)) && !wontGo(a, q);
export const daysWith = (q: Quest, party: Adventurer[]) => (q.days === 2 && party.some((a) => a.still?.includes("way")) ? 1 : q.days);

/** The people of the farm, as strong as they are remembered. */
export const household = (level: number): Adventurer[] =>
  HOUSEHOLD.map((h, i) => {
    const a = blank(h.id, h.name, h.race, h.cls, h.look);
    a.xp = LEVEL_XP[Math.min(LEVEL_XP.length, level) - 1];
    growStats({ rng: 100 + i }, a, 7);
    a.points = (level - 1) * POINTS_PER_LEVEL;
    autoSpend(a);
    return a;
  });
/** One of the old party, at the strength the songs give them. */
export function companion(id: CompanyId, level: number): Adventurer {
  const c = COMPANY[id];
  return seasoned(blank(id, c.name, c.race, c.cls, c.look), level);
}
export function seasoned(a: Adventurer, level: number): Adventurer {
  const rng = { rng: 100 + Math.abs(a.look % 97) };
  a.xp = LEVEL_XP[Math.min(LEVEL_XP.length, level) - 1];
  growStats(rng, a, a.look <= -2000 ? 0 : 9);
  a.points = (level - 1) * POINTS_PER_LEVEL;
  autoSpend(a);
  for (let t = openSkillTier(a); t !== undefined; t = openSkillTier(a)) a.skills.push(SKILL_TREE[a.cls][t][0]);
  return a;
}
const LEGEND = 6;
/** The four they meet, for somebody who has only just learned to walk: whoever does nothing but click what lights up still sees the morning. */
const APPRENTICE = 2;
/**
 * The night they stopped being heroes. First what was running from it, and then what it was: four people they knew.
 * `school` is for somebody who has never played: walking and one blow to begin with, no door to mind, and what comes, comes two at a time.
 */
export function firstNight(keeper: Adventurer, school = false): BattleSetup {
  const all = (level: number) => [seasoned(structuredClone(keeper), level), ...(["braneth", "kirel", "solira"] as const).map((c) => companion(c, level))];
  const faces = { enemies: [], hollows: all(school ? APPRENTICE : LEGEND).map((a) => ({ ...a, id: `shade:${a.id}` })) };
  return {
    seed: 39, level: 4, region: "siege", party: all(LEGEND), noRecall: true, guild: { hung: [], bonds: {}, embers: 3 },
    ...(school ? { school: true, enemies: ["wolf", "wolf"], later: [{ enemies: ["wolf", "boar"] }, faces], tougher: 0.6 } : { enemies: ["wolf", "wolf", "boar"], later: [faces], tougher: 0.8, door: 120 }),
  };
}

// ---- the evenings ----
export const TEACH_AT = 70;
const SHARED = new Set(Object.values(KITS).flat().filter((k, _, all) => all.filter((x) => x === k).length > 1));
/** Everybody has something only they can do. The last of a kit is who they are, and cannot be shown. The one before it can. */
export const lessonOf = (g: Game, a: Adventurer): string | undefined =>
  a.cast ? KITS[a.cast].slice(0, -1).filter((k) => !SHARED.has(k) && !ORIGIN_KIT[originOf(g)].kit.includes(k)).at(-1) : undefined;
export const canSit = (g: Game, a: Adventurer) => !isKeeper(a) && !a.questId && !keeperOf(g).questId && (g.flags.sat !== g.day || (third(g, "bar", 1) && g.flags.sat2 !== g.day && a.evening !== g.day));
/** One evening, one person. With a second chair, two. */
export function sit(g: Game, id: string): boolean {
  const a = g.roster.find((x) => x.id === id);
  if (!a || !canSit(g, a)) return false;
  g.flags[g.flags.sat === g.day ? "sat2" : "sat"] = g.day;
  a.evening = g.day;
  warm(a, 12);
  a.sat = true;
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
/** What you do, as you do it now. */
export const heirloom = (g: Pick<Game, "roster">): string => { const k = keeperOf(g); const m = growing(k, 1); return k.deep?.find((d) => d.startsWith(`${m}~`)) ?? m; };
export const mayHand = (g: Game, a: Adventurer) => still(g, "hand") && !g.flags.handed && !isKeeper(a) && !a.learned && !kitOf(a).some((m) => m.split("~")[0] === heirloom(g).split("~")[0]);
/** Once, and to one person. It goes wherever they go. */
export function handOn(g: Game, id: string): boolean {
  const a = g.roster.find((x) => x.id === id);
  if (!a || !mayHand(g, a) || a.questId || a.loyalty < TEACH_AT) return false;
  a.learned = heirloom(g);
  g.flags.handed = g.day;
  log(g, "handed", { name: a.name });
  return true;
}
