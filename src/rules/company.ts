import { FIRST_RATE, RANK_COSTS, SCOUT, STAFF_IDS, VETERAN, type StaffId } from "../content/staff";
import { log } from "./log";
import { companion } from "./keeper";
import { seeded } from "./rng";
import { CLASSES, type Adventurer, type ClassId, type Game } from "./types";

/** 0 while they are somewhere else, then 1 to 5. */
export const rankOf = (g: Pick<Game, "staff">, id: StaffId) => g.staff[id] ?? 0;
/** There are two at the top already, and there is no room up there for this one. */
export const crowded = (g: Pick<Game, "staff">, id: StaffId) => rankOf(g, id) === FIRST_RATE.from && STAFF_IDS.filter((x) => rankOf(g, x) > FIRST_RATE.from).length >= FIRST_RATE.most;
export const staffCost = (g: Pick<Game, "staff">, id: StaffId): number | undefined => (rankOf(g, id) && !crowded(g, id) ? RANK_COSTS[rankOf(g, id) - 1] : undefined);
/** From the night she goes to look at the stone until the morning she is back. Nobody is behind the bar. */
export const sheIsOut = (g: Pick<Game, "seen">) => ["aerisAsks", "aerisFinds"].some((e) => g.seen.includes(e)) && !sheIsBack(g);
export const sheIsBack = (g: Pick<Game, "seen">) => ["bringHerHome", "sheWalksHome"].some((e) => g.seen.includes(e));
export const here = (g: Pick<Game, "staff" | "seen">) => STAFF_IDS.filter((id) => rankOf(g, id) > 0 && !(id === "aeris" && sheIsOut(g)));

/** Gold buys them what they work with: better boots, a second still, a goat that is less ill. */
export function promote(g: Game, id: StaffId): boolean {
  const cost = staffCost(g, id);
  if (cost === undefined || g.gold < cost || !g.flags["open:company"]) return false;
  g.gold -= cost;
  g.staff[id]++;
  log(g, "promoted", { who: id, rank: g.staff[id] });
  return true;
}

/** What Kirel makes of a number he has only seen across a room: always between the two, and never the same distance from both. */
export function guess(g: Pick<Game, "staff">, a: Adventurer, what: string, n: number): [number, number] {
  const blur = SCOUT.blur[rankOf(g, "kirel")];
  if (!blur) return [n, n];
  const lean = seeded(`${a.id}${a.name}${what}`);
  return [Math.max(1, Math.floor(n * (1 - blur * lean))), Math.ceil(n * (1 + blur * (1 - lean)))];
}
/** At first there are things about people that he has to leave you to find out. */
export const vouches = (g: Pick<Game, "staff">) => rankOf(g, "kirel") >= 2;

/** Ask him to look for somebody in particular. He brings two of them if he can, and then forgets that you asked. */
export const seeking = (g: Pick<Game, "flags">): ClassId | undefined => CLASSES[(g.flags.seek ?? 0) - 1];
export function seek(g: Game, cls?: ClassId): boolean {
  if (rankOf(g, "kirel") < 2) return false;
  if (!cls || seeking(g) === cls) delete g.flags.seek;
  else g.flags.seek = CLASSES.indexOf(cls) + 1;
  return true;
}

/** Three who never left. */
export const OLD = ["braneth", "kirel", "solira"] as const;
/** Those of the old party who are in the house, as they fight on the last night. */
export const veterans = (g: Pick<Game, "staff" | "flags">): Adventurer[] => [
  ...OLD.filter((id) => rankOf(g, id)).map((id) => companion(id, VETERAN[rankOf(g, id)])),
  ...(g.flags.wolfsWord ? [companion("lucan", 6)] : []),
];
