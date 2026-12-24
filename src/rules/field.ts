import { chance, int, pick } from "./rng";
import type { RegionId } from "./types";

/** The ground a fight happens on: nine by five, and never quite the same twice. */
export const COLS = 9;
export const ROWS = 5;
export const TILES = COLS * ROWS;
export const at = (x: number, y: number) => y * COLS + x;
export const xOf = (i: number) => i % COLS;
export const yOf = (i: number) => (i / COLS) | 0;
export const inside = (x: number, y: number) => x >= 0 && y >= 0 && x < COLS && y < ROWS;
export const dist = (a: number, b: number) => Math.abs(xOf(a) - xOf(b)) + Math.abs(yOf(a) - yOf(b));
export const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
const EACH = Array.from({ length: TILES }, (_, i) => i);
// Asked thousands of times a turn by whoever is thinking ahead, and never different.
const BESIDE = EACH.map((i) => DIRS.map(([dx, dy]) => [xOf(i) + dx, yOf(i) + dy] as const).filter(([x, y]) => inside(x, y)).map(([x, y]) => at(x, y)));
const AROUND = EACH.map((i) => EACH.filter((k) => k !== i && Math.max(Math.abs(xOf(k) - xOf(i)), Math.abs(yOf(k) - yOf(i))) <= 1));
export const beside = (i: number): readonly number[] => BESIDE[i];
export const around = (i: number): readonly number[] => AROUND[i];

export type Ground =
  | "open"
  /** Stops feet, arrows and spells. */
  | "rock" | "wall" | "stone" | "lamp" | "brazier"
  /** Two steps for one. */
  | "bog" | "thorn"
  /** Whoever is shoved in stays down a while. */
  | "pit"
  /** Whoever is shoved on to it keeps sliding. */
  | "ice";
export interface Tile {
  k: Ground;
  /** Rounds left, for what somebody put there. */
  left?: number;
  /** Rounds it goes on burning. */
  fire?: number;
  /** Set by yours: goes off under the first of them to step here. */
  trap?: true;
  /** Which picture. */
  v: number;
}
export const SOLID: Ground[] = ["rock", "wall", "stone", "lamp", "brazier"];
const HARD = new Set<Ground>(SOLID);
export const solid = (t: Tile) => HARD.has(t.k);
export const LIGHTS: Ground[] = ["lamp", "brazier"];

/** What a place puts under your feet. Each asks for a different way of standing. */
const LAY: Record<RegionId | "siege", [Ground, number, number][]> = {
  marsh: [["bog", 5, 8], ["rock", 1, 3]],
  wood: [["rock", 4, 6], ["thorn", 2, 3]],
  road: [["rock", 3, 5], ["pit", 0, 1]],
  barrows: [["rock", 3, 4], ["pit", 2, 3]],
  pass: [["ice", 7, 10], ["rock", 2, 3], ["pit", 1, 2]],
  deep: [["rock", 2, 4], ["pit", 2, 3], ["brazier", 1, 1]],
  siege: [["brazier", 3, 3], ["rock", 1, 2]],
};

/** Three fires somebody lit, for the nights when there is nothing else to see by. */
const FIRES = [[2, 1], [4, 3], [6, 1]];
export function makeField(g: { rng: number }, region: RegionId | "siege", dark = false): Tile[] {
  for (let go = 0; ; go++) {
    const tiles: Tile[] = Array.from({ length: TILES }, () => ({ k: "open", v: int(g, 0, 3) }));
    if (region === "siege") for (const [x, y] of [[2, 0], [2, 4], [5, 2]]) tiles[at(x, y)].k = "brazier";
    if (dark) for (const [x, y] of FIRES) tiles[at(x, y)].k = "brazier";
    for (const [k, lo, hi] of LAY[region]) {
      if (region === "siege" && k === "brazier") continue;
      const n = int(g, lo, hi);
      for (let i = 0; i < n; i++) {
        // Solid things and holes stay out of the corners where people start.
        const x = k === "bog" || k === "ice" ? int(g, 1, COLS - 2) : int(g, 2, COLS - 3);
        const spot = tiles[at(x, int(g, 0, ROWS - 1))];
        if (spot.k !== "open") continue;
        spot.k = k;
        // Marsh water and ice lie in patches, not in dots.
        if ((k === "bog" || k === "ice") && chance(g, 60)) {
          const by = tiles[pick(g, beside(tiles.indexOf(spot)))];
          if (by.k === "open") by.k = k;
        }
      }
    }
    if (go > 30 || joined(tiles)) return tiles;
  }
}
/** Nobody can win a fight against a wall. */
function joined(tiles: Tile[]) {
  const open = tiles.map((t, i) => (solid(t) || t.k === "pit" ? -1 : i)).filter((i) => i >= 0);
  const seen = new Set([open[0]]);
  const todo = [open[0]];
  while (todo.length) for (const n of beside(todo.pop()!)) if (!seen.has(n) && open.includes(n)) { seen.add(n); todo.push(n); }
  return seen.size === open.length;
}
export const lit = (tiles: Tile[], i: number) => [i, ...around(i)].some((k) => tiles[k].fire || LIGHTS.includes(tiles[k].k));
