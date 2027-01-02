import { AGENT, BEACONS, BRANCH_IDS, NODE, REP_LEVELS, TRAINING, TREE, type NodeId, type TrophyId } from "../content/guild";
import { PAST } from "../content/keeper";
import { RIVALS, type RivalId } from "../content/powers";
import { rankOf } from "./company";
import { blank, seasoned } from "./keeper";
import { log } from "./log";
import { LEVEL_XP, levelOf } from "./people";
import { chance } from "./rng";
import { third } from "./rooms";
import { isOpen } from "./story";
import { LONG_NIGHT, REGION_IDS } from "../content/world";
import type { Adventurer, Game, RegionId, StatKey } from "./types";

/** The guild as a thing of its own: what it has learned, what hangs on its wall, who is in its yard, and whom it has watched. */
export const guildLevel = (g: Pick<Game, "rep">) => REP_LEVELS.filter((r) => g.rep >= r).length;
export const has = (g: Pick<Game, "tree">, id: NodeId) => !!g.tree?.includes(id);
export const treePoints = (g: Pick<Game, "rep" | "tree">) => guildLevel(g) - 1 - (g.tree?.length ?? 0);
/** The next thing down each branch, and nothing further. */
export const nextNodes = (g: Pick<Game, "tree">): NodeId[] => BRANCH_IDS.flatMap((b) => (TREE[b] as readonly NodeId[]).find((n) => !has(g, n)) ?? []);
export function grow(g: Game, id: NodeId): boolean {
  if (!isOpen(g, "tree") || treePoints(g) < 1 || !nextNodes(g).includes(id)) return false;
  (g.tree ??= []).push(id);
  // The horses are for the jobs that are already up there, too.
  if (id === "horses") for (const q of g.board) if (q.days > 1) q.days -= NODE.horses;
  if (id === "coals") g.embers++;
  log(g, "grew", { node: id });
  return true;
}

export const trophies = (g: Pick<Game, "trophies">) => g.trophies ?? [];
export function mount(g: Game, id: TrophyId): boolean {
  if (trophies(g).includes(id)) return false;
  (g.trophies ??= []).push(id);
  return true;
}

// ---- the yard ----
export const inYard = (g: Pick<Game, "roster">) => g.roster.filter((a) => a.train);
export const places = (g: Game) => (third(g, "yard", 0) ? 5 : TRAINING.places);
export const nightsOf = (g: Game) => (third(g, "yard", 1) ? 2 : TRAINING.nights) - (g.flags["origin:deserter"] ? PAST.deserter.nights : 0);
/** There is only so much in a yard. The rest is learned on the road, and then there is more to be had here. */
export const mayTrain = (a: Adventurer) => (a.drilled ?? 0) < TRAINING.perLevel * levelOf(a);
/** Put somebody to work on one thing, or, with nothing named, let them stop. */
export function train(g: Game, id: string, stat?: StatKey): boolean {
  const a = g.roster.find((x) => x.id === id);
  if (!a || !g.rooms.yard) return false;
  if (!stat || a.train?.stat === stat) return a.train ? delete a.train : false;
  if (!mayTrain(a) || (!a.train && inYard(g).length >= places(g))) return false;
  a.train = { stat, nights: 0 };
  return true;
}
/** A night of it, and two if you sat up with them. Whoever is out, or cannot stand, gets nothing. */
export function drill(g: Game): { name: string; stat: StatKey; n: number }[] {
  const out: { name: string; stat: StatKey; n: number }[] = [];
  // If there is less room than there was, whoever joined the guild last watches.
  for (const a of inYard(g).slice(0, places(g))) {
    if (a.questId || a.wounds > 0 || !mayTrain(a) || (a.train!.nights += a.evening === g.day - 1 ? 2 : 1) < nightsOf(g)) continue;
    const n = TRAINING.gain[rankOf(g, "solira")];
    a.stats[a.train!.stat] += n;
    a.drilled = (a.drilled ?? 0) + n;
    a.train!.nights = 0;
    out.push({ name: a.name, stat: a.train!.stat, n });
    if (!mayTrain(a)) delete a.train;
  }
  return out;
}

// ---- the other houses, from inside ----
export const agentIn = (g: Pick<Game, "flags" | "day">) => (g.flags.agent ? Math.max(0, g.flags.agent + AGENT.every - g.day) : 0);
export const agentCost = (g: Pick<Game, "staff">) => AGENT.cost + rankOf(g, "kirel") * 15;
/** Send one of Kirel's people to look, or to do harm. You hear in the morning. */
export function spy(g: Game, rival: RivalId, how: "look" | "spoil"): boolean {
  if (!isOpen(g, "agents") || agentIn(g) || g.gold < agentCost(g) || !rankOf(g, "kirel")) return false;
  if (how === "look" && !RIVALS[rival].team.length) return false;
  g.gold -= agentCost(g);
  g.flags.agent = g.day;
  g.flags.spy = Object.keys(RIVALS).indexOf(rival) * 2 + (how === "spoil" ? 2 : 1);
  return true;
}
/** What came of it. Returns the scene to tell. */
export function agentBack(g: Game): { event: string; rival: RivalId } | undefined {
  const n = g.flags.spy;
  if (!n) return undefined;
  delete g.flags.spy;
  const spoil = n % 2 === 0;
  const rival = Object.keys(RIVALS)[Math.floor((n - 1) / 2)] as RivalId;
  const rank = rankOf(g, "kirel");
  if (!chance(g, AGENT.chance(rank))) {
    g.rep = Math.max(0, g.rep - 6);
    g.rivals[rival] += 8;
    return { event: "agentCaught", rival };
  }
  if (spoil) {
    g.rivals[rival] = Math.max(0, g.rivals[rival] - AGENT.spoil(rank, g.day));
    return { event: "agentSpoiled", rival };
  }
  g.flags[`eye:${rival}`] = 1;
  // Somebody over there would rather be here. They want paying for it, and Kirel has a way of putting things.
  const m = RIVALS[rival].team.find((x) => x.look >= 0 && !g.flags[`took:${x.name}`]);
  if (rank >= 2 && m) {
    const level = Math.max(2, Math.round(g.day / 7.5));
    const a = seasoned(blank(`a${g.nextId++}`, m.name, m.race, m.cls, m.look), Math.min(LEVEL_XP.length, level));
    g.candidates.unshift({ ...a, loyalty: 45, joined: g.day, from: rival });
  }
  return { event: "agentLooked", rival };
}
export const known = (g: Pick<Game, "flags">, r: RivalId) => !!g.flags[`eye:${r}`];

// ---- the hills, once the stars start to go ----
export const hillsLit = (g: Pick<Game, "flags">, r: RegionId) => g.flags[`hills:${r}`] ?? 0;
export const beacons = (g: Pick<Game, "flags">) => REGION_IDS.reduce((n, r) => n + hillsLit(g, r), 0);
/** Two fires on its hills, and a country can be seen by them, and nothing more creeps into it. */
export const bright = (g: Pick<Game, "flags">, r: RegionId) => hillsLit(g, r) >= BEACONS.each;
/** For as long as there is a dark hill left, that is what the work is. */
export const hillsCall = (g: Pick<Game, "flags">) => !!g.flags.beacons && beacons(g) < BEACONS.all;
export function kindle(g: Game, r: RegionId) {
  if (bright(g, r)) return;
  g.flags[`hills:${r}`] = hillsLit(g, r) + 1;
  if (beacons(g) % 4 === 0) log(g, "beacons", { n: beacons(g) });
}
/** Whoever stayed up there is on no job, and in no room. `fire:<country>:<which hill>`, and `down` for the night that it takes to come home. */
export const FIRE = "fire:";
export const DOWN = "down";
export const atFire = (a: Pick<Adventurer, "questId">) => !!a.questId?.startsWith(FIRE);
export const hillOf = (a: Pick<Adventurer, "questId">) => { const [r, n] = a.questId!.slice(FIRE.length).split(":"); return { region: r as RegionId, hill: +n }; };
/** Whether anybody is up there in that country. */
export const seenTo = (g: Pick<Game, "roster">, r: RegionId) => g.roster.some((a) => atFire(a) && hillOf(a).region === r);
/** What the fires come to between them on the last night. */
export const glow = (g: Pick<Game, "flags" | "roster">) => { const sat = g.roster.filter(atFire); return sat.reduce((n, a) => n + levelOf(a), 0) + Math.max(0, beacons(g) - sat.length) * BEACONS.alone; };
/** Say who stays, or that nobody does. It is asked once. */
export function stayBy(g: Game, id?: string): boolean {
  const p = g.pending[0];
  if (p?.t !== "fire") return false;
  if (id !== undefined) {
    const a = g.roster.find((x) => x.id === id);
    if (!a || !p.who.includes(id)) return false;
    a.questId = `${FIRE}${p.region}:${p.hill}`;
    delete a.train;
    log(g, "sits", { name: a.name });
  }
  g.pending.shift();
  return true;
}
/** They leave it to burn as it will, and nobody goes up to it again. */
export function callDown(g: Game, id: string): boolean {
  const a = g.roster.find((x) => x.id === id);
  if (!a || !atFire(a) || g.day >= LONG_NIGHT) return false;
  a.questId = DOWN;
  return true;
}
