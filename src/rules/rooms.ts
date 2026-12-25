import { ROOMS } from "../content/world";
import type { Game, RoomId } from "./types";

/**
 * The third step of every room is one of two, and never both. Each is worth having, and what it is worth changes with the year:
 * so it can be turned round, for half of what it cost.
 */
type Housed = { rooms?: Game["rooms"]; third?: Game["third"] };
export const third = (g: Housed, room: RoomId, way: 0 | 1) => (g.rooms?.[room] ?? 0) > 2 && g.third?.[room] === way;
/** What it costs to have it the other way. Whoever built it before there was a choice makes theirs for nothing. */
export const turnCost = (g: Game, room: RoomId): number | undefined => (g.rooms[room] < 3 ? undefined : g.third?.[room] === undefined ? 0 : Math.round(ROOMS[room].costs[2] / 20) * 10);
export function turn(g: Game, room: RoomId, way: 0 | 1): boolean {
  const cost = turnCost(g, room);
  if (cost === undefined || g.gold < cost || g.third?.[room] === way) return false;
  g.gold -= cost;
  (g.third ??= {})[room] = way;
  return true;
}
