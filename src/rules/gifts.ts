import { GIFT_ORDER, GIFTS, type Gift, type Strength } from "../content/gifts";
import { KEEPER, bondOf } from "./people";
import { believed, others } from "./keeper";
import { atFire } from "./lodge";
import { flame } from "./story";
import type { Game } from "./types";

/** What the year was worth: whom he could spare, his evenings, his word, and himself. */
export function giftsOf(g: Game): Gift[] {
  const up = others(g).filter(atFire);
  const [near] = [...others(g), ...g.fallen.filter((f) => f.cause !== "left").map((f) => f.who)].filter((a) => a.evening !== undefined).sort((x, y) => bondOf(g, KEEPER, y.id) - bondOf(g, KEEPER, x.id));
  const count = { hills: up.length, told: g.flags.evenings ?? 0, word: Math.max(0, g.flags.word ?? 0), leg: Math.floor(flame(g)) };
  const of = (k: keyof typeof count): Strength => (k === "word" ? believed(g) : count[k] >= GIFTS[k].full ? 2 : count[k] >= GIFTS[k].steady ? 1 : 0);
  const names = { hills: up.slice(0, of("hills") === 1 ? 2 : 3).map((a) => a.name), told: [(near ?? others(g)[0])?.name ?? "Kirel"], word: undefined, leg: undefined };
  return GIFT_ORDER.map((k) => ({ k, s: of(k), n: count[k], ...((k === "word" ? g.flags.word === undefined : !count[k]) && { none: true as const }), names: names[k] }));
}
