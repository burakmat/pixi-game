import type { ClassId, RaceId } from "../rules/types";
import { hollowed, lookOf, outfitOf, type Look } from "./doll";
import { draw } from "./dress";
import { noise, Px, type Rgb } from "./px";
import type { P, Pen, Rig } from "./rig";
import { places } from "./visage";

export const FACE = 64;
/** How near the eye is. An orc fills the frame, a dwarf sits low in it. */
const NEAR: Record<RaceId, { k: number; up: number; left: number }> = {
  human: { k: 2.6, up: 11.6, left: 13 }, elf: { k: 2.65, up: 12.4, left: 12.8 }, dwarf: { k: 2.15, up: 14.6, left: 15.8 }, halforc: { k: 2.15, up: 13, left: 16.6 },
};

/** Head and shoulders by the light of the hearth, which is low and to the right. Same seed, same person as the little figure. */
export function portrait(a: { look: number; race: RaceId; cls: ClassId; corruption?: number; wounds?: number; traits?: string[] }, turned = false): Px {
  const l = lookOf(a);
  const o = outfitOf(l);
  const n = NEAR[l.race];
  const d = draw(l, o, 0, { px: new Px(FACE, FACE), view: (r: Rig) => ({ k: n.k, x: r.hx - n.left, y: r.hy - n.up - (o.above ?? 0) }) });
  const p = d.p;
  if (!o.noFace) {
    if ((a.wounds ?? 0) > 0) wounds(d);
    if (!turned && (a.corruption ?? 0) >= 30) veins(d, l, a.corruption!);
  }
  firelight(p);
  p.outline();
  return turned ? hollowed(p) : p;
}

/** Warm where the hearth reaches, plum where it does not, in steps so it stays pixels. */
function firelight(p: Px) {
  const [warm, cold]: [Rgb, Rgb] = [[255, 150, 70], [20, 14, 40]];
  p.each((x, y, c) => {
    const at = (x * 0.55 + y * 1.05) / FACE + ((x + y) % 2 ? 0.008 : -0.008);
    const t = Math.round((at - 0.72) * 5) / 5;
    if (t > 0) return c.map((v, i) => Math.min(255, v + warm[i] * t * 0.42 * (0.25 + v / 300))) as Rgb;
    return c.map((v, i) => v + (cold[i] - v) * Math.min(0.42, -t * 0.62)) as Rgb;
  });
}
/** Marks belong to the body, so not on a hood, a scarf or a beard. */
function onSkin(d: Pen, c: Rgb, ...pts: P[]) {
  for (const [x, y] of pts) {
    if (!d.p.alpha(x, y)) continue;
    const i = (y * d.p.w + x) * 4;
    const here = d.p.data.subarray(i, i + 3);
    if (d.l.skin.some((s) => Math.abs(s[0] - here[0]) + Math.abs(s[1] - here[1]) + Math.abs(s[2] - here[2]) < 40)) d.p.dot(x, y, c);
  }
}
function wounds(d: Pen) {
  const { near, far, cy, mouth } = places(d);
  const blood: Rgb = [138, 36, 32];
  onSkin(d, blood, [far + 1, cy - 6], [far + 1, cy - 5], [far + 2, cy - 4], [near - 4, mouth - 1], [near - 3, mouth], [near - 3, mouth + 1]);
  onSkin(d, [92, 24, 28], [far, cy - 6], [far + 2, cy - 5], [near - 4, mouth]);
}
/** The cold gets in at the throat and climbs. */
function veins(d: Pen, l: Look, corruption: number) {
  const { near, cy, chin } = places(d);
  const n = Math.min(34, Math.round((corruption - 16) / 2.4));
  for (const [sx, s] of [[near - 3, 0], [near + 2, 5]]) {
    let [x, y] = [sx, chin + (corruption < 60 ? 0 : 5)];
    for (let i = 0; i < n - s; i++) {
      onSkin(d, i % 4 ? [70, 112, 116] : [142, 236, 214], [x, y]);
      x += noise(i, 1 + s, l.mark + 2) < 0.4 ? (noise(i, 4 + s, l.mark) < 0.6 ? -1 : 1) : 0;
      y -= noise(i, 2 + s, l.mark + 3) < 0.8 ? 1 : 0;
    }
  }
  if (corruption >= 60 && !(l.mark === 6 && (l.eye || !l.fem)) && l.who !== "nimue" && l.who !== "elowen") d.p.dots([142, 236, 214], [near, cy], [near + 1, cy]);
}
