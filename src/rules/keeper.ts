import { COMPANY, type CompanyId } from "../content/company";
import { HOUSEHOLD, WORD } from "../content/keeper";
import { ORIGIN_KIT } from "../content/moves";
import { CLASS, SKILL_TREE } from "../content/people";
import { ORIGINS, packFace, unpackFace, type FaceBits, type OriginId } from "../pixel/face";
import type { BattleSetup } from "./battle";
import { third } from "./rooms";
import { addBond, autoSpend, bondOf, BOND_FRIEND, growStats, isKeeper, KEEPER, LEVEL_XP, levelOf, openSkillTier, POINTS_PER_LEVEL, warm } from "./people";
import type { Adventurer, Game, Quest, RaceId } from "./types";

/** You. In the book with everybody else, but you are not paid, you cannot leave, and between the first night and the last you do not fight. */
export interface KeeperChoice {
  name: string;
  origin: OriginId;
  race: RaceId;
  face: FaceBits;
}
export const keeperOf = (g: Pick<Game, "roster">): Adventurer => g.roster.find(isKeeper)!;
/** Everybody who works for you. Whatever counts people, sends them, pays them or hurts them asks for these. */
export const others = (g: Pick<Game, "roster">): Adventurer[] => g.roster.filter((a) => !isKeeper(a));
export const originOf = (g: Pick<Game, "roster">): OriginId => unpackFace(keeperOf(g).look).origin;

export function blank(id: string, name: string, race: RaceId, cls: Adventurer["cls"], look: number): Adventurer {
  return { id, name, race, cls, look, traits: [], stats: { ...CLASS[cls].base }, xp: 0, points: 0, skills: [], gear: {}, loyalty: 100, corruption: 0, wounds: 0, joined: 1, quests: 0, kills: 0 };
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
  g.flags[`origin:${c.origin}`] = 1;
  return true;
}
/** The one in the song: big, red, and forty by now. */
export const KAEL: KeeperChoice = { name: "Kael", origin: "sellsword", race: "human", face: [0, 0, 4, 0, 0, 2, 1, 1, 0] };
export const anyKeeper = (seed: number): KeeperChoice => ({ ...KAEL, origin: ORIGINS[Math.abs(seed) % ORIGINS.length] });

/** Under this they will not walk out of the door for you, except for their own reasons. */
export const WONT_GO = 26;
export const wontGo = (a: Adventurer, q: Pick<Quest, "kind" | "hero">) => !isKeeper(a) && a.loyalty < WONT_GO && q.kind !== "siege" && q.kind !== "raid" && q.hero !== a.id;
/** You stay. The hand does not close on a sword any more. */
export const mayGo = (a: Adventurer, q: Quest) => !a.questId && !isKeeper(a) && !wontGo(a, q);
/** What is yours to be at when it is over: you come up the road behind them with a lamp. Everything else you see from the fire. */
const YOURS: Quest["kind"][] = ["boss", "tale", "hollow", "tourney"];
export const walksBehind = (q: Pick<Quest, "kind" | "guest">) => YOURS.includes(q.kind) || !!q.guest;
/** You can only walk one road, and you are on it. */
export const roadTaken = (g: Pick<Game, "active">, q: Pick<Quest, "kind" | "guest">) => walksBehind(q) && g.active.some(walksBehind);
/** You, as you come out on the last night: what the best of them has learned, and nothing in your hands. */
export function comesOut(g: Pick<Game, "roster">): Adventurer {
  const k = keeperOf(g);
  const best = Math.max(1, ...others(g).map(levelOf));
  return seasoned({ ...k, stats: { ...k.stats }, skills: [], gear: {}, wounds: 0, corruption: 0 }, best);
}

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
/** Who is in the house tonight that somebody would call a friend, out loud. What they say of a friend is about going out with them, so it is never you. */
export const friendsIn = (g: Game, a: Adventurer) => others(g).filter((b) => b.id !== a.id && !b.questId && bondOf(g, a.id, b.id) >= BOND_FRIEND);
/** One a night, and two with a second chair. None at all on the night after your hand has been in the fire. */
export const eveningLeft = (g: Game) => g.flags.abed !== g.day && (g.flags.sat !== g.day || (third(g, "bar", 1) && g.flags.sat2 !== g.day));
/** To somebody, to a party that is leaving, or to the fire. */
export function spendEvening(g: Game): boolean {
  if (!eveningLeft(g)) return false;
  g.flags[g.flags.sat === g.day ? "sat2" : "sat"] = g.day;
  return true;
}
export const canSit = (g: Game, a: Adventurer) => !isKeeper(a) && !a.questId && eveningLeft(g) && (g.flags.sat !== g.day || a.evening !== g.day);
/** One evening, one person. */
export function sit(g: Game, id: string): boolean {
  const a = g.roster.find((x) => x.id === id);
  if (!a || !canSit(g, a) || !spendEvening(g)) return false;
  g.flags.evenings = (g.flags.evenings ?? 0) + 1;
  a.evening = g.day;
  warm(a, 12);
  a.sat = true;
  a.corruption = Math.max(0, a.corruption - 3);
  addBond(g, KEEPER, id, 12);
  return true;
}

// ---- your word ----
/** How they take what you say at the gate: they look at each other, they nod, or they are out of the door. Nobody says it in numbers. */
export const believed = (g: Pick<Game, "flags">): 0 | 1 | 2 => { const n = g.flags.word ?? 0; return n >= WORD.full ? 2 : n >= WORD.steady ? 1 : 0; };
