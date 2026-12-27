import { FAVOR, POWER_IDS, POWERS, PRIZE_EVERY, prizeFor, RING, RIVAL_IDS, RIVALS, type PowerId, type RivalId, gainOn } from "../content/powers";
import { monthOf } from "../content/guild";
import { LONG_NIGHT } from "../content/world";
import { grown, takeIn, withThem } from "./passed";
import { companyOf } from "../content/company";
import { log } from "./log";
import { blank, companion, seasoned } from "./keeper";
import { dayLevel, makeQuest } from "./quests";
import { chance, next, pick } from "./rng";
import { isOpen } from "./story";
import type { Adventurer, DayReport, Game, Quest } from "./types";

// ---- the three powers ----
export const favor = (g: Pick<Game, "favor">, id: PowerId) => g.favor[id];
export const standsBy = (g: Pick<Game, "favor">, id: PowerId) => g.favor[id] >= FAVOR.stands;
export const isCold = (g: Pick<Game, "favor">, id: PowerId) => g.favor[id] <= FAVOR.cold;
/** Before the licence nobody has heard of you, and nobody minds. */
export function please(g: Game, id: PowerId, n: number) {
  if (!isOpen(g, "world")) return;
  g.favor[id] = Math.max(0, Math.min(100, g.favor[id] + n));
}
/** Somebody who thinks well of you sends one of their own. Once. */
export function powersCall(g: Game): boolean {
  const id = POWER_IDS.find((p) => g.favor[p] >= FAVOR.sends && !g.seen.includes(`${p}Sends`));
  if (!id) return false;
  g.seen.push(`${id}Sends`);
  g.pending.push({ t: "event", event: `${id}Sends` });
  return true;
}
/** Who has put their seal on a notice, if anybody has. */
export function sponsorFor(g: Game, q: Quest): PowerId | undefined {
  if (!isOpen(g, "world") || q.kind !== "hunt" || !chance(g, 45)) return undefined;
  return POWER_IDS.find((p) => POWERS[p].regions.includes(q.region) && chance(g, 75)) ?? pick(g, POWER_IDS);
}

// ---- the other guilds ----
export interface Standing { id: RivalId | "you"; rep: number; place: number }
export function ladder(g: Pick<Game, "rivals" | "rep">): Standing[] {
  const rows: Omit<Standing, "place">[] = [{ id: "you", rep: g.rep }, ...RIVAL_IDS.map((id) => ({ id, rep: Math.round(g.rivals[id]) }))];
  return rows.sort((a, b) => b.rep - a.rep).map((r, i) => ({ ...r, place: i + 1 }));
}
export const yourPlace = (g: Pick<Game, "rivals" | "rep">) => ladder(g).find((r) => r.id === "you")!.place;
export const prizeIn = (g: Pick<Game, "day">) => PRIZE_EVERY - (g.day % PRIZE_EVERY);
export function rivalsWork(g: Game, report: DayReport) {
  for (const id of RIVAL_IDS) g.rivals[id] += gainOn(id, g.day) * (0.5 + next(g));
  if (g.day % PRIZE_EVERY || !isOpen(g, "world") || g.day >= LONG_NIGHT) return;
  const place = yourPlace(g);
  const n = prizeFor(place, monthOf(g.day));
  g.gold += n;
  report.prize = { place, n };
  log(g, "prize", { place });
}
/** What another house wants for going in your place, and which. They ask more every time in the same month. */
export const HAND_OVER = { price: 1.5, rep: 3 };
export function handing(g: Game, q: Quest): { n: number; to: RivalId } | undefined {
  if (q.kind !== "hunt" || q.guest || !isOpen(g, "world") || !g.board.includes(q)) return undefined;
  const near = [...RIVAL_IDS].sort((a, b) => Math.abs(g.rivals[a] - g.rep) - Math.abs(g.rivals[b] - g.rep))[0];
  return { n: Math.round((q.gold * (HAND_OVER.price + (g.flags[`handed:${monthOf(g.day)}`] ?? 0))) / 5) * 5, to: near };
}
/** Nobody has to die of it, and nobody has to thank you for it either. */
export function handOver(g: Game, id: string): boolean {
  const q = g.board.find((x) => x.id === id);
  const deal = q && handing(g, q);
  if (!deal || g.gold < deal.n) return false;
  g.gold -= deal.n;
  g.rivals[deal.to] += q.rep * HAND_OVER.rep;
  const key = `handed:${monthOf(g.day)}`;
  g.flags[key] = (g.flags[key] ?? 0) + 1;
  g.board = g.board.filter((x) => x !== q);
  return true;
}

// ---- the ring ----
export const nextRing = (g: Pick<Game, "day">) => RING.find((r) => r.day >= g.day);
/** Which ring is roped off today, if any is. */
export const ringToday = (g: Pick<Game, "day">) => RING.findIndex((r) => r.day === g.day);
export function ringQuest(g: Game, n: number): Quest {
  const r = RING[n];
  // They send their best, and the Red Wolf has better.
  const level = Math.max(2, Math.round(dayLevel(g.day))) + (n > 1 ? 2 : 1);
  return takeIn(g, makeQuest(g, "road", "tourney", { rival: r.rival, title: n, level, enemies: [], gold: r.gold, xp: 70 + level * 20, rep: 24 + n * 8, loot: n === 2 ? "rare" : "uncommon", days: 1, expires: g.day + 4 }));
}
/** Theirs, and then anybody of yours that they have bought. */
export function ringTeam(g: Game, q: Quest): Adventurer[] {
  const bought = q.rival === "wolf" ? g.fallen.filter((f) => g.flags[`wolf:${f.who.id}`]).map((f) => f.who) : [];
  const own = RIVALS[q.rival!].team.filter((m) => !g.flags[`took:${m.name}`]).map((m, i) => {
    const as = companyOf(m.look);
    const a = as ? companion(as, q.level) : seasoned(blank("", m.name, m.race, m.cls, m.look), q.level);
    return { ...a, id: `rival:${i}` };
  });
  const theirs = [withThem(g, q), ...bought.slice(-2)].filter((a): a is Adventurer => !!a).map((a) => grown(a, q.level, "rival"));
  return [...own.slice(0, Math.max(1, 4 - theirs.length)), ...theirs];
}
