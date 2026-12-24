import { SKILL_TREE } from "../content/people";
import { others } from "./keeper";
import { autoSpend, LEVEL_XP, levelOf, openSkillTier, POINTS_PER_LEVEL } from "./people";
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
/** As they are by now, over there. What they had already learned is not learned twice. */
export function grown(a: Adventurer, level: number, as: string): Adventurer {
  const b: Adventurer = { ...structuredClone(a), id: `${as}:${a.id}`, wounds: 0, corruption: 0 };
  const [was, to] = [levelOf(b), Math.min(level, LEVEL_XP.length)];
  if (to <= was) return b;
  delete b.put;
  b.xp = LEVEL_XP[to - 1];
  b.points += (to - was) * POINTS_PER_LEVEL;
  autoSpend(b);
  for (let t = openSkillTier(b); t !== undefined; t = openSkillTier(b)) b.skills.push(SKILL_TREE[b.cls][t][0]);
  return b;
}
/** They lost, and they have been thinking. */
export function askAgain(g: Game, q: Quest): string | undefined {
  const who = withThem(g, q);
  if (!who) return undefined;
  g.passed = g.passed!.filter((p) => p.who !== who);
  // Never further on than the best of those who stayed.
  const { id, ...rest } = grown(who, Math.min(q.level - 2, Math.max(1, ...others(g).map(levelOf))), "x");
  g.candidates.unshift({ ...rest, id: id.slice(2), loyalty: 45, joined: g.day, from: (q.rival ?? "wolf") as RivalId, back: true });
  log(g, "asks", { name: who.name });
  return who.name;
}
