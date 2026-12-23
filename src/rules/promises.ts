import { PROMISES, WATCHERS, type PromiseId } from "../content/promises";
import { isKeeper, levelOf } from "./people";
import type { Game, Vow } from "./types";

const residents = (g: Game) => g.roster.filter((a) => !isKeeper(a));

export function promise(g: Game, id: PromiseId): boolean {
  if (g.vows?.some((v) => v.id === id)) return false;
  const from: Vow["from"] = id === "beds" || id === "crown" ? Object.fromEntries(residents(g).map((a) => [a.id, levelOf(a)])) : id === "lose" ? { lost: g.totals.lost } : { nights: 0 };
  (g.vows ??= []).push({ id, until: g.day + PROMISES[id].days, from });
  return true;
}
/** How far along it is, out of its goal. */
export function progress(g: Game, v: Vow): number {
  const done = v.id === "beds" ? residents(g).filter((a) => !(a.id in v.from)).length
    : v.id === "crown" ? residents(g).reduce((n, a) => n + (a.id in v.from ? levelOf(a) - v.from[a.id] : 0), 0)
    : v.id === "lose" ? g.totals.lost - v.from.lost
    : v.from.nights;
  return Math.min(PROMISES[v.id].goal, Math.max(0, done));
}
/** Who is in tonight, and does it do. */
export const watched = (g: Game) => residents(g).filter((a) => !a.questId).length >= WATCHERS;

/** Morning. Whatever you said you would do has been done by now, or has not. */
export function settle(g: Game, watchedTonight: boolean) {
  g.vows = (g.vows ?? []).filter((v) => {
    if (v.id === "watch" && watchedTonight) v.from.nights++;
    const kept = progress(g, v) >= PROMISES[v.id].goal;
    if (!kept && g.day < v.until && (v.id !== "watch" || watchedTonight)) return true;
    g.pending.push({ t: "event", event: `${v.id}${kept ? "Kept" : "Broken"}` });
    return false;
  });
}
