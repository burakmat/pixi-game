import { dayOfMonth, MONTH, monthOf } from "../content/guild";
import { FAVOR, POWER_IDS, POWERS, PRIZE_EVERY, PRIZES, RING, RING_DAY, RIVAL_IDS, RIVALS, type PowerId, type RivalId, gainOn } from "../content/powers";
import { LONG_NIGHT } from "../content/world";
import { companyOf } from "../content/company";
import { log } from "./log";
import { blank, companion, seasoned } from "./keeper";
import { levelOf } from "./people";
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
  if (g.day % PRIZE_EVERY || !isOpen(g, "world") || (g.day >= LONG_NIGHT && !g.flags.after)) return;
  const place = yourPlace(g);
  const n = PRIZES[place - 1];
  g.gold += n;
  report.prize = { place, n };
  log(g, "prize", { place });
}
/** A notice you left too long. Once the Red Wolf is on the road, it is likely to be them who took it. */
export function takenByWolf(g: Game, q: Quest): boolean {
  if (!g.flags.lucan || !chance(g, 60)) return false;
  g.rivals.wolf += q.rep;
  return true;
}

// ---- the ring ----
export const nextRing = (g: Pick<Game, "day" | "flags">): { day: number; rival: RivalId } | undefined => {
  if (!g.flags.after) return RING.find((r) => r.day >= g.day);
  const day = g.day + ((RING_DAY - dayOfMonth(g.day) + MONTH) % MONTH);
  return { day, rival: RING[monthOf(day) % RING.length].rival };
};
/** Which ring is roped off today, if any is. */
export const ringToday = (g: Pick<Game, "day" | "flags">) => (g.flags.after ? (dayOfMonth(g.day) === RING_DAY ? monthOf(g.day) % RING.length : -1) : RING.findIndex((r) => r.day === g.day));
export function ringQuest(g: Game, n: number): Quest {
  const r = RING[n];
  // They send their best, and the Red Wolf has better.
  const level = Math.max(2, Math.round(dayLevel(g.day))) + (n > 1 ? 2 : 1);
  return makeQuest(g, "road", "tourney", { rival: r.rival, title: n, level, enemies: [], gold: r.gold, xp: 70 + level * 20, rep: 24 + n * 8, loot: n === 2 ? "rare" : "uncommon", days: 1, expires: g.day + 4 });
}
/** Theirs, and then anybody of yours that they have bought. */
export function ringTeam(g: Game, q: Quest): Adventurer[] {
  const bought = q.rival === "wolf" ? g.fallen.filter((f) => g.flags[`wolf:${f.who.id}`]).map((f) => f.who) : [];
  const own = RIVALS[q.rival!].team.filter((m) => !g.flags[`took:${m.name}`]).map((m, i) => {
    const as = companyOf(m.look);
    const a = as ? companion(as, q.level) : seasoned(blank("", m.name, m.race, m.cls, m.look), q.level);
    return { ...a, id: `rival:${i}` };
  });
  const theirs = bought.slice(-2).map((a) => ({ ...(levelOf(a) < q.level ? seasoned({ ...structuredClone(a), points: 0 }, q.level) : a), id: `rival:${a.id}`, wounds: 0, corruption: 0 }));
  return [...own.slice(0, Math.max(1, 4 - theirs.length)), ...theirs];
}
