import { MOVES } from "../content/moves";
import { alive, canStand, mayWalk, reach, ready, rising, short, targets, unitAt, type Battle, type Unit } from "./battle";
import { dist, solid, TILES, xOf, yOf } from "./field";

/**
 * What one of yours can do from here, and, when something cannot be done, why not.
 * The board never just refuses: every tile that does nothing says one of these.
 */
export type WhyId =
  /** The ground itself, or somebody on it. */
  | "solid" | "pit" | "taken" | "shut" | "guarded" | "burning"
  /** Whoever is asked. */
  | "stun" | "root" | "acted" | "spent" | "tired" | "rising"
  /** How far. */
  | "tooFar" | "foeFar" | "still" | "diagonal" | "range" | "close" | "line" | "sight"
  /** Whom it is for. */
  | "hidden" | "needFoe" | "needFriend" | "needOther" | "needSomebody" | "needEmpty"
  /** An ember or a bottle that would do nothing for them. */
  | "whole" | "fresh";
export interface Why {
  k: WhyId;
  /** What it would take, and what there is. */
  n?: number;
  of?: number;
  /** Who is in the way. */
  who?: Unit;
}
const has = (u: Unit, s: "stun" | "root" | "hidden") => (u.st[s] ?? 0) > 0;
/** Further than anybody walks: the board has forty-five tiles. */
const ANY = 98;

/** The plainest way they have of hitting something. */
const plainOf = (b: Battle, u: Unit) => u.kit.find((k) => MOVES[k].aim === "foe" && !MOVES[k].once && !MOVES[k].cd && ready(b, u, k));
const spots = (b: Battle, u: Unit, id: string, foe: Unit, steps: number) => {
  const r = reach(b, u, steps);
  return [...r.values()].filter((s) => canStand(r, s.tile) && targets(b, u, id, s.tile).includes(foe.tile)).sort((p, q) => p.cost - q.cost);
};
/** Walk up if need be, and strike: with what, and from where. */
export function rush(b: Battle, u: Unit, foe: Unit): { id: string; tile: number } | undefined {
  const id = plainOf(b, u);
  if (!id) return undefined;
  if (targets(b, u, id).includes(foe.tile)) return { id, tile: u.tile };
  if (!mayWalk(b, u)) return undefined;
  const spot = spots(b, u, id, foe, u.steps).find((s) => !b.tiles[s.tile].fire);
  return spot && { id, tile: spot.tile };
}
/** Everybody they could strike this round, if they went for them now. */
export const prey = (b: Battle, u: Unit) => alive(b, 1).filter((v) => rush(b, u, v));

/** Who stands in the way, if there would be a way to any of these without them. */
function holder(b: Battle, tile: number, at: (loose: Battle) => boolean): Unit | undefined {
  const all = alive(b, 1).filter((v) => v.mods.holds && !has(v, "stun"));
  const without = (some: Unit[]): Battle => ({ ...b, units: b.units.map((v) => (some.includes(v) ? { ...v, mods: { ...v.mods, holds: undefined } } : v)) });
  if (!all.length || !at(without(all))) return undefined;
  return all.find((v) => at(without([v]))) ?? all.sort((p, q) => dist(p.tile, tile) - dist(q.tile, tile))[0];
}
/** Why they cannot walk there. */
export function noWalk(b: Battle, u: Unit, tile: number): Why | undefined {
  if (rising(b)) return { k: "rising" };
  const on = unitAt(b, tile);
  if (solid(b.tiles[tile]) || on?.door) return { k: "solid" };
  if (b.tiles[tile].k === "pit") return { k: "pit" };
  if (on && on !== u) return { k: "taken", who: on };
  if (has(u, "stun")) return { k: "stun" };
  if (has(u, "root")) return { k: "root" };
  if (!mayWalk(b, u)) return { k: u.steps > 0 ? "acted" : "tired" };
  const cost = reach(b, u, ANY).get(tile)?.cost ?? 99;
  if (cost < 99) return cost > u.steps ? { k: "tooFar", n: cost, of: u.steps } : undefined;
  const who = holder(b, tile, (loose) => canStand(reach(loose, u, ANY), tile));
  return who ? { k: "guarded", who } : { k: "shut" };
}
/** Why they cannot go up to that one and strike. */
export function noStrike(b: Battle, u: Unit, foe: Unit): Why | undefined {
  if (rising(b)) return { k: "rising" };
  if (has(u, "stun")) return { k: "stun" };
  if (u.acted) return { k: "spent" };
  const id = plainOf(b, u);
  if (!id || rush(b, u, foe)) return undefined;
  if (has(foe, "hidden")) return { k: "hidden" };
  if (!mayWalk(b, u)) {
    const why = short(b, id, u.tile, foe.tile);
    if (why === "far" && !has(u, "root") && dist(u.tile, foe.tile) === 2 && xOf(u.tile) !== xOf(foe.tile) && yOf(u.tile) !== yOf(foe.tile)) return { k: "diagonal" };
    return why === "far" ? { k: has(u, "root") ? "root" : "still" } : why === "near" ? { k: "close", n: dist(u.tile, foe.tile), of: MOVES[id].range?.[0] } : { k: why ?? "shut" };
  }
  const near = spots(b, u, id, foe, ANY);
  if (!near.length) {
    const who = holder(b, foe.tile, (loose) => spots(loose, u, id, foe, ANY).length > 0);
    return who ? { k: "guarded", who } : { k: "shut" };
  }
  return near[0].cost > u.steps ? { k: "foeFar", n: near[0].cost, of: u.steps } : { k: "burning" };
}
/** Why the move in their hand cannot be pointed at that. */
export function noAim(b: Battle, u: Unit, id: string, tile: number): Why | undefined {
  if (rising(b)) return { k: "rising" };
  if (targets(b, u, id).includes(tile)) return undefined;
  const m = MOVES[id];
  const v = tile === u.tile ? u : unitAt(b, tile);
  if (m.aim === "foe" && v?.side !== 1) return { k: "needFoe" };
  if (m.aim === "foe" && has(v!, "hidden")) return { k: "hidden" };
  // As in targets(): a door can be mended, and so can whoever has to be kept alive. A lantern cannot, but it can be warded.
  const shut = !!v?.door && !m.does.some((e) => (e.e === "heal" && !v.lantern) || e.e === "ward");
  if (m.aim === "ally" && (v?.side !== 0 || shut)) return { k: "needFriend" };
  if (m.aim === "other" && (v?.side !== 0 || v.door || v === u)) return { k: "needOther" };
  if (m.aim === "any" && (!v || (v.door && m.does.some((e) => e.e === "swap")))) return { k: "needSomebody" };
  if (m.aim === "spot" && solid(b.tiles[tile])) return { k: "solid" };
  if (m.aim === "empty" && (v || solid(b.tiles[tile]) || b.tiles[tile].k === "pit")) return { k: "needEmpty" };
  const why = short(b, id, u.tile, tile);
  const [lo, hi] = m.range ?? [1, 1];
  const n = dist(u.tile, tile);
  return why === "far" ? { k: "range", n, of: hi } : why === "near" ? { k: "close", n, of: lo } : { k: why ?? "shut" };
}
/** All the ground a move gets to from where they stand, whoever is on it: what "in reach" looks like. */
export const scope = (b: Battle, u: Unit, id: string) =>
  MOVES[id].aim === "self" ? [] : Array.from({ length: TILES }, (_, k) => k).filter((k) => k !== u.tile && !solid(b.tiles[k]) && !short(b, id, u.tile, k));
