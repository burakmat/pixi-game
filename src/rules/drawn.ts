import { monthOf } from "../content/guild";
import { ENEMIES, REGIONS } from "../content/world";
import { seenTo } from "./lodge";
import { third } from "./rooms";
import type { DayReport, Game, Quest, RegionId } from "./types";

/** So many of them find room beside a great one, and one more comes every so many nights that it is left standing. */
export const DRAWN = { most: 3, every: 3, ground: 4, full: 8 };
/** Men do not take in what comes to them out of the dark. */
const ALONE = ["lucan"];
/** The great one that is out there now, whom the rest go to. Whoever is on the way to it already finds what was there when they left. */
export const hostOf = (g: Pick<Game, "board">) => g.board.find((q) => q.boss && !ALONE.includes(q.boss));
const beside = (g: Pick<Game, "board" | "drawn">) => { const host = hostOf(g); return (host ? host.drawn : g.drawn) ?? []; };
const worst = (list: string[]) => list.reduce((x, y) => (ENEMIES[y].cost > ENEMIES[x].cost ? y : x));
const least = (list: string[]) => list.reduce((x, y) => (ENEMIES[y].cost < ENEMIES[x].cost ? y : x));
const cost = (e: string) => ENEMIES[e].cost;
/** Until one great one is down, there is nothing for anybody to be drawn to. */
const stirs = (g: Pick<Game, "bosses">) => g.bosses.length > 0;

/** Who leaves a notice that nobody goes to, and whether there is any room for them. */
export function wouldGo(g: Game, q: Quest): { enemy: string; to?: string; room: boolean } | undefined {
  if (q.kind !== "hunt" || q.guest || !q.enemies.length || !stirs(g)) return undefined;
  const enemy = worst(q.enemies);
  const there = beside(g);
  return { enemy, to: hostOf(g)?.boss, room: there.length < DRAWN.most || cost(least(there)) < cost(enemy) };
}
/** One more beside it. If there is no room, the least of them makes some. */
function join(g: Game, enemy: string, report?: DayReport): boolean {
  const host = hostOf(g);
  let there = beside(g);
  let foes = host?.enemies ?? [];
  if (there.length >= DRAWN.most) {
    const out = least(there);
    if (cost(out) >= cost(enemy)) return false;
    there = there.toSpliced(there.indexOf(out), 1);
    foes = foes.toSpliced(foes.lastIndexOf(out), 1);
  }
  // Always a new list: what stands beside the great one to begin with is written down once, for every game.
  (host ?? g).drawn = [...there, enemy];
  if (host) host.enemies = [...foes, enemy];
  if (report) (report.drawn ??= []).push({ enemy, to: host?.boss });
  return true;
}
/** Nobody went. What it does to the place, and where the worst of them has gone. */
export function lapse(g: Game, q: Quest, report: DayReport) {
  const goes = wouldGo(g, q);
  const joined = !!goes?.room && join(g, goes.enemy, report);
  g.regions[q.region].threat = Math.min(99, g.regions[q.region].threat + (goes && !joined ? DRAWN.full : DRAWN.ground));
}
/** Those who were waiting for it. */
export function gathered(g: Game, q: Quest): Quest {
  if (!q.boss || ALONE.includes(q.boss) || !g.drawn?.length) return q;
  q.drawn = g.drawn;
  q.enemies = [...q.enemies, ...g.drawn];
  delete g.drawn;
  return q;
}
/** Who comes next if a great one is left standing, or a hill is left dark, and in how many nights. */
export function nextDrawn(g: Game, q: Quest): { enemy: string; nights: number } | undefined {
  if (!(q.kind === "hill" || (q.boss && q === hostOf(g))) || q.posted === undefined || !stirs(g) || third(g, "tower", 1)) return undefined;
  const pool = REGIONS[q.region].pool.filter((e) => cost(e) > 2);
  const n = Math.floor((g.day - q.posted) / DRAWN.every);
  const enemy = pool[(q.seed + n) % pool.length];
  const there = beside(g);
  if (there.length >= DRAWN.most && cost(least(there)) >= cost(enemy)) return undefined;
  return { enemy, nights: DRAWN.every - ((g.day - q.posted) % DRAWN.every) };
}
/** The night itself. Called once the day has turned. */
export function drawIn(g: Game, report: DayReport) {
  for (const q of g.board) {
    const was = nextDrawn({ ...g, day: g.day - 1 }, q);
    if (was?.nights === 1) join(g, was.enemy, report);
  }
}

// ---- the cold ----
/** From this month on it is winter for good. What the road takes out of everybody who goes, and how much of a night's care is left. */
const COLD = { from: 4, each: 0.02, less: 2, care: 0.5 };
export const cold = (day: number) => (monthOf(day) >= COLD.from ? COLD.each * (monthOf(day) - COLD.less) : 0);
export const care = (day: number) => (monthOf(day) >= COLD.from ? COLD.care : 1);
/** The same, with what the house does about it. Where somebody sits by a fire on a hill, there is somewhere to get warm on the way. */
export const chilled = (g: Game, day = g.day, r?: RegionId) => (r && seenTo(g, r) ? 0 : cold(day) * (third(g, "beds", 1) ? 0.5 : 1));
export const tended = (g: Game) => (third(g, "beds", 0) ? 1 : care(g.day));
/** The cellar is out of the wind, and nobody goes anywhere to be at the ring or at your own door. */
export const freezes = (q: Pick<Quest, "kind">) => !["siege", "raid", "tourney", "delve"].includes(q.kind);
