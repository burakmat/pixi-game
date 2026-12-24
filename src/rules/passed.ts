import { levelOf } from "./people";
import { seasoned } from "./keeper";
import { log } from "./log";
import type { RivalId } from "../content/powers";
import type { Adventurer, Game, Quest } from "./types";

/** Before this nobody has gone anywhere yet, and more of them than this nobody would remember. */
const FROM = 6;
const MOST = 4;
/** The rings they may turn up in, and Lucan, who comes after the last of them. */
const RINGS = [1, 2];
const LUCAN = 3;
/** Whoever was waiting at the bar and is not any more. One of them, and rather somebody with a past. */
export function passOver(g: Game) {
  if (g.day < FROM) return;
  const who = g.candidates.filter((a) => !a.from).sort((x, y) => +!!y.cast - +!!x.cast || levelOf(y) - levelOf(x))[0];
  if (!who) return;
  const all = (g.passed ??= []);
  all.push({ who });
  const old = all.findIndex((p) => p.ring === undefined);
  if (all.length > MOST && old >= 0) all.splice(old, 1);
}
const where = (q: Pick<Quest, "kind" | "title" | "boss">) => (q.kind === "tourney" && RINGS.includes(q.title) ? q.title : q.kind === "boss" && q.boss === "lucan" ? LUCAN : undefined);
/** It is settled when the notice goes up, so that the board and the fight say the same. */
export function takeIn(g: Game, q: Quest): Quest {
  const n = where(q);
  const p = n === undefined ? undefined : g.passed?.find((x) => x.ring === undefined);
  if (p) p.ring = n;
  return q;
}
export const withThem = (g: Pick<Game, "passed">, q: Quest): Adventurer | undefined => { const n = where(q); return n === undefined ? undefined : g.passed?.find((p) => p.ring === n)?.who; };
/** As they are by now, over there. */
export const grown = (a: Adventurer, level: number, as: string): Adventurer => ({ ...(levelOf(a) < level ? seasoned({ ...structuredClone(a), points: 0 }, level) : a), id: `${as}:${a.id}`, wounds: 0, corruption: 0 });
/** They lost, and they have been thinking. */
export function askAgain(g: Game, q: Quest): string | undefined {
  const who = withThem(g, q);
  if (!who) return undefined;
  g.passed = g.passed!.filter((p) => p.who !== who);
  const { id, ...rest } = grown(who, q.level - 2, "x");
  g.candidates.unshift({ ...rest, id: id.slice(2), loyalty: 45, joined: g.day, from: (q.rival ?? "wolf") as RivalId });
  log(g, "asks", { name: who.name });
  return who.name;
}
