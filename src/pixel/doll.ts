import type { ClassId, RaceId } from "../rules/types";
import { CAST_DRESS } from "./cast";
import { COMPANY_DRESS } from "./company";
import { dress, type Figure, type Outfit } from "./dress";
import { KEEPER_DRESS } from "./keepers";
import { lookOf, type Look } from "./look";
import { C, R } from "./palette";
import { ramp } from "./px";
import { stranger } from "./strangers";
import { hollowed } from "./tints";

/**
 * Full figures, facing right, feet on the bottom rows. Who wears what is in cast.ts, keepers.ts and
 * strangers.ts, what is out there is in foes.ts. The weapon is its own picture so the scene can swing it.
 */
export { DOLL_H, DOLL_W } from "./rig";
export { lookOf, pronouns, type Look } from "./look";
export { door, enemyFigure } from "./foes";
export { gilded, hollowed, shaded } from "./tints";
export type { Figure } from "./dress";

/** The one that has hung over the fire since the first day. It is not what any of you used to carry, and it is yours. */
export const overTheFire = { kind: "greatsword", metal: C.tin, trim: R.iron };
/** You, with that in your hand. */
export function withSword(a: Parameters<typeof adventurerFigure>[0]): Figure {
  const l = lookOf(a);
  return dress(l, { ...outfitOf(l), arms: overTheFire });
}

/** What somebody has on. The same clothes for the figure and for the portrait. */
export const outfitOf = (l: Look): Outfit => (l.origin ? KEEPER_DRESS[l.origin](l) : l.who ? (CAST_DRESS[l.who] ?? COMPANY_DRESS[l.who])(l) : stranger(l));

const TIER_METAL = ["#7c6858", "#7c6858", "#949ea8", "#bcc6ce", "#dccf9c", "#e8a468"];
export function adventurerFigure(a: { look: number; race: RaceId; cls: ClassId; gear?: { weapon?: { base: string; tier: number; rarity: string } } }, turned = false): Figure {
  const l = lookOf(a);
  const o = outfitOf(l);
  const w = a.gear?.weapon;
  if (w) {
    const kinds: Record<string, string> = { gravetooth: "greatsword", lastcandle: "lastcandle" };
    const kind = kinds[w.base] ?? w.base;
    const metal = w.rarity === "legendary" ? R.cold : ramp(TIER_METAL[w.tier] ?? TIER_METAL[1], 0.7);
    // The keeper goes on using what they know, in better metal. Only a thing with a name replaces it.
    if (l.origin && w.rarity !== "legendary") o.arms = { ...o.arms, metal };
    else o.arms = { kind, metal: kind === "staff" ? R.fire : kind === "tome" ? l.garb[0] : metal, trim: kind === "tome" ? C.brass : l.garb[1] };
  }
  const f = dress(l, o);
  return turned ? { ...f, body: hollowed(f.body), step: hollowed(f.step), weapon: f.weapon && hollowed(f.weapon) } : f;
}
/** With nothing in their hands. Aeris has put the lute down too. */
export function unarmed(a: Parameters<typeof adventurerFigure>[0]): Figure {
  const l = lookOf(a);
  const o = outfitOf(l);
  return { ...dress(l, l.who === "aeris" ? { ...o, front: undefined } : o), weapon: undefined };
}
