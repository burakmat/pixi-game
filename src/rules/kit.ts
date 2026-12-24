import { companyOf } from "../content/company";
import { DEEP, DEEP_LEVELS, OWN, PLAIN, TRADE } from "../content/deep";
import { KEEP_LEVELS, KEEPS, type KeepId } from "../content/keeper";
import { CLASS_KIT, COMPANY_KIT, ENDED, KITS, ORIGIN_KIT } from "../content/moves";
import { PATH } from "../content/paths";
import { isKeeperLook, unpackFace } from "../pixel/face";
import { isKeeper, levelOf, openPath, openSkillTier } from "./people";
import type { Adventurer } from "./types";

type Who = Pick<Adventurer, "cast" | "cls" | "look">;
/** What they came with. */
const baseKit = (a: Who): string[] =>
  isKeeperLook(a.look) ? ORIGIN_KIT[unpackFace(a.look).origin].kit : (a.cast && KITS[a.cast]) || COMPANY_KIT[companyOf(a.look)!] || CLASS_KIT[a.cls];
/** What somebody can do, before anything they carry. The last one is theirs alone. */
export const kitOf = (a: Who & Pick<Adventurer, "learned" | "path" | "deep" | "ended">): string[] => {
  const plain = baseKit(a);
  const kit = a.ended && a.cast && plain === KITS[a.cast] ? [...plain.slice(0, -1), `${plain.at(-1)}~${ENDED[a.ended - 1]}`] : plain;
  const more = [a.learned, a.path && PATH[a.path].move].filter((m): m is string => !!m);
  const all = more.length ? [...kit.slice(0, -1), ...more, kit.at(-1)!] : kit;
  return a.deep ? all.map((k) => a.deep!.find((d) => d.startsWith(`${k}~`)) ?? k) : all;
};
/** Which of theirs grows at the first of these levels, and which at the second: the plain one, and then the one only they have. */
export const growing = (a: Who, step: number): string => {
  const kit = baseKit(a).slice(0, -1);
  return step ? kit.filter((k) => OWN[k]).at(-1) ?? kit.find((k) => TRADE[k])! : kit.find((k) => PLAIN[k])!;
};
export const turnsOf = (a: Who, step: number): string[] => { const k = growing(a, step); return Object.keys(DEEP[k]).map((turn) => `${k}~${turn}`); };
/** What one of their moves could become, from the level where it is ready until something is taken. */
export function openDeep(a: Adventurer): string[] | undefined {
  const step = a.deep?.length ?? 0;
  return step < DEEP_LEVELS.length && levelOf(a) >= DEEP_LEVELS[step] ? turnsOf(a, step) : undefined;
}
/** The two things the keeper may have kept, until one of them turns out to be the one. */
export function openStill(a: Adventurer): readonly KeepId[] | undefined {
  const step = a.still?.length ?? 0;
  return isKeeper(a) && step < KEEP_LEVELS.length && levelOf(a) >= KEEP_LEVELS[step] ? KEEPS[step] : undefined;
}
/** Something to be decided in the book. */
export const undecided = (a: Adventurer) => openSkillTier(a) !== undefined || !!openPath(a) || !!openDeep(a) || !!openStill(a);
