import type { Kept } from "../content/goals";
import { dress, type Figure, type Outfit } from "./dress";
import { enemyFigure } from "./foes";
import * as G from "./garb";
import * as H from "./heads";
import { C, R } from "./palette";
import { ellipse, line, poly, Px, ramp, rect } from "./px";
import { lookOf, type Look } from "./look";
import { DOLL_H, DOLL_W, Pen, rigOf, type P } from "./rig";

/** Whoever, or whatever, has to be still standing at the end of it. Nobody here is any use in a fight. */
export function keptFigure(k: Kept): Figure {
  switch (k) {
    case "door": return enemyFigure("door");
    // Old, in a shawl, and not indoors.
    case "widow": return still(widow().body);
    case "girl": return still(girl(true));
    case "mules": return still(cart());
    case "plot": return still(boards());
    case "tunnel": return still(three());
  }
}
/** What they carry in front of them, stood on its iron foot in the snow. The flames are put in by whoever draws it, for as many as there are. */
export function lanternFigure(): Figure {
  const p = new Px(DOLL_W, DOLL_H);
  const d = pen(p);
  // Three legs and a post, as a smith would make it who had to carry it himself.
  for (const x of [20, 36, 52]) d.line(R.iron, 36, 56, x, x === 36 ? 82 : 79, 3);
  d.line(R.iron, 36, 34, 36, 60, 4);
  // A cage with glass in it, and a lid with a ring.
  d.poly(R.iron, [[17, 34], [21, 8], [51, 8], [55, 34]], { round: 1, edge: true });
  d.fill(poly(d.mask(), [22, 31], [25, 12], [47, 12], [50, 31]), ramp("#5c4430", 0.3), { depth: 0, rim: false });
  d.poly(R.iron, [[17, 9], [36, -1], [55, 9]], { round: 1, edge: true });
  d.box(R.iron, 14, 33, 44, 5, { round: undefined, depth: 2 });
  for (const x of [28, 36, 44]) d.line(R.dark, x, 27, x, 31, 2);
  return still(p.outline());
}
/** Where each of the three burns, from the middle of the foot up. */
export const WICK_AT: [number, number][] = [[0, 58], [-8, 58], [8, 58]];
/** What whoever was here before you had with them, half in the snow. */
export function leftFigure(what: "chest" | "bottle" | "ember"): Px {
  const p = new Px(DOLL_W, DOLL_H);
  const d = pen(p);
  const snow = ramp("#c8d0e4", 0.3);
  if (what === "chest") {
    d.poly(R.wood, [[10, 54], [52, 46], [62, 53], [60, 76], [18, 80], [10, 72]], { round: 1, edge: true, grain: 0.24 });
    d.poly(C.hide, [[8, 56], [12, 46], [28, 38], [46, 38], [62, 46], [63, 54], [20, 60]], { round: 1, edge: true, grain: 0.2 });
    for (const [x, y] of [[20, 58], [50, 54]]) d.line(R.iron, x, y - 14, x + 1, y + 20, 3);
    d.box(R.gold, 33, 55, 7, 9, { round: 1, edge: true });
  } else {
    // A pack, with the straps still done up.
    d.poly(C.hide, [[8, 78], [10, 56], [20, 46], [36, 45], [46, 54], [48, 78]], { round: 1, edge: true, grain: 0.18 });
    d.poly(R.leather, [[9, 60], [20, 47], [37, 46], [47, 58], [44, 64], [12, 66]], { round: 1, edge: true });
    d.line(C.rope, 22, 52, 24, 72, 2); d.line(C.rope, 36, 51, 36, 72, 2);
    if (what === "bottle") {
      d.poly(ramp("#4c9c64", 0.7), [[52, 78], [51, 62], [55, 56], [55, 49], [60, 49], [60, 56], [64, 62], [64, 78]], { round: 1, edge: true });
      d.box(R.leather, 54, 44, 7, 6, { round: 1 });
    } else {
      // A hand lamp, on its side.
      d.poly(R.iron, [[48, 78], [50, 64], [66, 62], [69, 78]], { round: 1, edge: true });
      d.fill(poly(d.mask(), [53, 75], [54, 67], [63, 66], [65, 75]), R.fire, { depth: 0, rim: false });
      p.shine(59, 71, 16, R.fire[2], 0.5);
    }
  }
  d.poly(snow, [[2, 82], [12, 74], [30, 77], [46, 74], [68, 77], [71, 82]], { round: 1 });
  return p.outline();
}
const pen = (p: Px) => new Pen(p, rigOf("human", false), lookOf({ look: 0, race: "human", cls: "rogue" }));
const still = (p: Px): Figure => ({ body: p, step: p, hand: [36, 48], grip: [0, 0] });
/** Somebody in ordinary clothes. */
const someone = (skin: string, hair: string, hairStyle: number, o: (l: Look) => Partial<Outfit>) => {
  const l: Look = { ...lookOf({ look: 0, race: "human", cls: "rogue" }), skin: ramp(skin), hair: ramp(hair, 0.4), fem: true, hairStyle, mark: 0 };
  const { body, step } = dress(l, { cloth: C.wool, long: true, arms: {}, ...o(l) });
  return { body, step };
};
const widow = () => {
  const [gown, shawl] = [ramp("#3c3444", 0.35), ramp("#6c5468", 0.4)];
  return someone("#c89a7c", "#b8b0a8", 1, () => ({ rig: { lean: 1.5, crouch: 3, hand: [5, -6], off: [4, -4] }, cloth: gown, sleeve: shawl,
    mid: (d) => { G.skirt(d, gown, { hem: 81, flare: 5, folds: 5 }); }, body: (d) => { d.poly(C.linen, [[d.r.cx - 1, d.r.waist], [d.r.cx + 6, d.r.waist], [d.r.cx + 8, 75], [d.r.cx, 76]], { round: 1, edge: true }); G.mantle(d, shawl, { low: 13, wide: 2, torn: 3 }); }, hat: (d) => H.wimple(d, shawl, undefined, 10), noHair: true, noEars: true }));
};
/** The thirteenth, as she was before they poured anything into her. */
export const barefoot = (): Figure => still(girl(false));
const girl = (tied: boolean) => {
  const shift = ramp("#b4a890", 0.4);
  const f = someone("#d8b090", "#8c5c34", 3, () => ({ rig: { hand: [4, 2], off: [2, 3] }, cloth: shift, long: false, barefoot: true, legs: shift, sleeve: shift,
    mid: (d) => { G.skirt(d, shift, { hem: 72, flare: 4, folds: 3, torn: 3 }); } }));
  if (!tied) return f.body.outline();
  const d = pen(f.body);
  d.line(C.rope, 32, 55, 44, 54, 3); d.line(C.rope, 32, 56, 23, 67, 2); d.line(C.rope, 23, 67, 10, 78, 2); d.line(C.rope, 10, 78, 2, 80, 2);
  return f.body.outline();
};
const wheel = (d: Pen, x: number, y: number, r: number) => {
  d.fill(ellipse(d.mask(), x, y, r, r).cut(ellipse(d.mask(), x, y, r - 3, r - 3)), R.wood, { round: 1, edge: true });
  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 4 + 0.2; d.line(R.wood, x - Math.cos(a) * (r - 2), y - Math.sin(a) * (r - 2), x + Math.cos(a) * (r - 2), y + Math.sin(a) * (r - 2), 1); }
  d.oval(R.iron, x, y, 2.5, 2.5);
};
function cart() {
  const p = new Px(DOLL_W, DOLL_H);
  const d = pen(p);
  for (const [x, y, r] of [[18, 42, 10], [36, 39, 11], [54, 43, 10], [28, 33, 9], [46, 32, 9]]) { d.oval(C.linen, x, y, r, r * 0.86, { round: 1, edge: true, grain: 0.12 }); d.line(C.rope, x - 2, y - r * 0.8, x + 3, y - r * 0.8, 2); }
  d.dots("#f4f0ec", [40, 45], [41, 46], [39, 47], [42, 49], [40, 50], [41, 52]);
  d.box(R.wood, 4, 47, 64, 14, { round: undefined, depth: 2, grain: 0.22 }); for (const x of [6, 26, 46, 64]) d.box(C.hide, x, 44, 3, 18, { round: undefined, depth: 2 }); d.seam(R.wood[0], [5, 54], [67, 54]);
  d.line(R.wood, 66, 60, 71, 76, 2);
  wheel(d, 18, 70, 11); wheel(d, 53, 70, 11);
  return p.outline();
}
/** Boards over fresh earth, and the first marker. There is no name on it yet. */
function boards() {
  const p = new Px(DOLL_W, DOLL_H);
  const d = pen(p);
  d.poly(R.dark, [[2, 80], [8, 64], [64, 62], [70, 80]], { round: 1, grain: 0.3 });
  for (let i = 0; i < 5; i++) d.poly(i % 2 ? R.wood : C.hide, [[7 + i * 11, 79], [11 + i * 10.4, 62], [20 + i * 10.4, 61], [18 + i * 11, 78]] as P[], { round: undefined, depth: 2, grain: 0.22, seed: i, edge: true });
  d.poly(C.hide, [[5, 72], [67, 69], [67, 73], [5, 76]], { round: 1, edge: true }); for (const x of [11, 25, 39, 53, 63]) d.dots(R.iron[4], [x, 73 - Math.round(x / 20)]);
  d.poly(ramp("#7c8494", 0.4), [[25, 62], [25, 32], [30, 25], [42, 24], [47, 31], [47, 61]], { round: 1, grain: 0.14, edge: true }); d.seam([60, 66, 80], [31, 40], [41, 40]); d.seam([60, 66, 80], [31, 46], [41, 46]);
  return p.outline();
}
/** Osk and Dree and Bettan, as they were left, and somebody's lamp. */
function three() {
  const p = new Px(DOLL_W, DOLL_H);
  const d = pen(p);
  for (const [i, x, y, c] of [[0, 9, 42, C.linen], [1, 5, 58, C.wool], [2, 1, 74, C.linen]] as const) {
    // Head, shoulders, and the feet together.
    d.limb(c, [[x + 4, y, 9], [x + 9, y, 10], [x + 15, y + 1, 14], [x + 28, y + 1, 15], [x + 45, y + 1, 11], [x + 55, y, 9], [x + 58, y - 2, 8]], { round: 1, edge: true, grain: 0.14, seed: i });
    for (const [k, r] of [[12, 5], [27, 7], [43, 5], [53, 4]]) d.line(C.rope, x + k, y - r + 1, x + k + 1, y + r, 2);
  }
  d.box(R.iron, 60, 58, 9, 12, { round: 1, edge: true }); d.fill(rect(d.mask(), 62, 61, 5, 6), R.fire, { depth: 0 }); d.fill(line(d.mask(), 61, 56, 67, 56, 1), R.iron); p.shine(64, 64, 34, R.fire[2], 0.5);
  return p.outline();
}
