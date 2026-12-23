import type { ClassId, RaceId } from "../rules/types";
import { CAST_DRESS } from "./cast";
import { COMPANY_DRESS } from "./company";
import { dress, type Figure, type Outfit } from "./dress";
import { KEEPER_DRESS } from "./keepers";
import { lookOf, type Look } from "./look";
import { C, R } from "./palette";
import { Px, ramp } from "./px";
import { stranger } from "./strangers";

/**
 * Full figures, facing right, feet on the bottom rows. Who wears what is in cast.ts, keepers.ts and
 * strangers.ts, what is out there is in foes.ts. The weapon is its own picture so the scene can swing it.
 */
export { DOLL_H, DOLL_W } from "./rig";
export { lookOf, MARRA, pronouns, type Look } from "./look";
export { enemyFigure } from "./foes";
export type { Figure } from "./dress";

/** What somebody has on. The same clothes for the figure and for the portrait. */
export const outfitOf = (l: Look): Outfit => (l.origin ? KEEPER_DRESS[l.origin](l) : l.who ? (CAST_DRESS[l.who] ?? COMPANY_DRESS[l.who])(l) : stranger(l));

const TIER_METAL = ["#7c6858", "#7c6858", "#949ea8", "#bcc6ce", "#dccf9c"];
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

/** Only the shape of somebody, and what is wrong with it. */
export function shaded(src: Px): Px {
  const p = new Px(src.w, src.h);
  p.draw(src, 0, 0);
  p.each((x, y, [r, g, b]) => {
    const l = (r * 0.3 + g * 0.55 + b * 0.15) / 255;
    return (x + y * 2) % 11 === 0 && l > 0.45 ? [58, 104, 104] : [9 + l * 22, 8 + l * 24, 18 + l * 34];
  });
  return p;
}
/** Drained of warmth, with the cold showing through the eyes. */
export function hollowed(src: Px): Px {
  const p = new Px(src.w, src.h);
  p.draw(src, 0, 0);
  p.each((_, __, [r, g, b]) => {
    const l = r * 0.3 + g * 0.55 + b * 0.15;
    return [l * 0.5 + r * 0.08, l * 0.62 + 6, l * 0.72 + 18];
  });
  return p;
}
