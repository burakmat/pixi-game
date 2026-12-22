import type { Figure } from "./dress";
import { C, R } from "./palette";
import { blob, ellipse, fray, limb, noise, Px, ramp, type Ramp } from "./px";
import { DOLL_H, DOLL_W, type P } from "./rig";

/** Things on more than two legs, or on none. */
const flat = { depth: 1, edge: true } as const;
const PIT = ramp("#140c18");
const dim = (c: Ramp): Ramp => [c[0], c[0], c[1], c[1], c[2]];
export const beast = (f: (stride: number) => Px): Figure => ({ body: f(0), step: f(1), hand: [0, 0], grip: [0, 0] });

function pen() {
  const p = new Px(DOLL_W, DOLL_H);
  return {
    p,
    soft: (c: Ramp, pts: P[], o = {}) => p.paint(blob(p.mask(), ...pts), c, { round: 1, edge: true, ...o }),
    shag: (c: Ramp, pts: P[], n: number, seed: number, o = {}) => p.paint(fray(blob(p.mask(), ...pts), n, seed), c, { round: 1, edge: true, grain: 0.25, seed, ...o }),
    limb: (c: Ramp, pts: [number, number, number][], o = {}) => p.paint(limb(p.mask(), ...pts), c, { round: 1, edge: true, ...o }),
    /** Spikes out of an edge: hackles, bristles, ice. */
    spikes: (c: Ramp, pts: [number, number, number, number][]) => { for (const [x, y, dx, dy] of pts) p.paint(limb(p.mask(), [x, y, 3], [x + dx, y + dy, 1]), c, flat); },
  };
}
/** Low and long, and thin enough to come in under a door. */
export function wolf(stride: number, o: { fur: Ramp; mane: Ramp; eyes: string; ice?: boolean }): Px {
  const { p, soft, shag, limb: leg, spikes } = pen();
  const s = stride * 4;
  const far = dim(o.fur);
  leg(far, [[17, 62, 7], [13 - s, 70, 4], [16 - s, 76, 3], [15 - s, 81, 3.4]]);
  leg(far, [[45, 62, 6], [47 + s, 71, 3.6], [46 + s, 81, 3.4]]);
  shag(o.fur, [[12, 57], [6, 60], [2, 68 - s], [0, 74 - s], [6, 70 - s], [13, 64]], 3, 4);
  soft(o.fur, [[10, 60], [15, 54], [27, 55], [40, 51], [50, 53], [51, 62], [44, 68], [34, 65], [24, 63], [15, 67]], { grain: 0.18 });
  for (let i = 0; i < 4; i++) for (let y = 0; y < 5; y++) if (p.alpha(33 + i * 3, 59 + y)) p.dot(33 + i * 3 - (y > 2 ? 1 : 0), 59 + y, o.fur[1]);
  shag(o.mane, [[29, 53], [38, 46], [48, 45], [53, 51], [52, 62], [45, 66], [39, 58]], 5, 7);
  spikes(o.mane, [[20, 55, -4, -3], [26, 54, -4, -4], [31, 52, -4, -5], [36, 49, -4, -5], [41, 47, -3, -5]]);
  if (o.ice) spikes(C.frost, [[24, 55, -5, -8], [31, 52, -5, -10], [38, 48, -4, -12], [45, 46, -2, -9]]);
  leg(o.fur, [[15, 61, 9], [20 + s, 70, 4.6], [16 + s, 76, 3.2], [18 + s, 81, 4]]);
  leg(o.fur, [[43, 60, 8], [41 - s, 71, 4], [43 - s, 81, 4]]);
  for (const x of [18 + s, 43 - s]) p.paint(limb(p.mask(), [x, 81, 3], [x + 3, 82, 2]), o.fur, flat);
  // The head hangs lower than the shoulder.
  soft(o.fur, [[47, 50], [53, 48], [58, 51], [59, 57], [54, 60], [48, 58]]);
  p.paint(blob(p.mask(), [56, 60], [62, 61], [67, 62], [62, 64], [56, 63]), dim(o.fur), flat);
  soft(o.fur, [[55, 52], [62, 55], [69, 57], [70, 60], [63, 61], [55, 60]]);
  p.paint(limb(p.mask(), [51, 50, 4], [48, 42, 1.4]), o.mane, flat).paint(limb(p.mask(), [54, 49, 4], [54, 41, 1.4]), o.fur, flat);
  p.dots("#140c18", [70, 57], [69, 57], [70, 58], [61, 61], [62, 61], [63, 61], [64, 61], [65, 61], [66, 61], [57, 53], [58, 54], [59, 54]).dots("#e4dcc4", [62, 62], [65, 62], [67, 61], [60, 62]).dots(o.eyes, [58, 53], [57, 54]);
  return p.outline();
}
/** All shoulder. */
export function boar(stride: number): Px {
  const { p, soft, shag, limb: leg, spikes } = pen();
  const [hide, mane] = [ramp("#64483a", 0.35), ramp("#3c2e2c", 0.35)];
  const s = stride * 3;
  leg(dim(hide), [[16, 64, 7], [15 - s, 73, 4.6], [16 - s, 81, 4]]);
  leg(dim(hide), [[42, 66, 7], [45 + s, 74, 5], [45 + s, 81, 4]]);
  leg(hide, [[8, 56, 2], [3, 60, 1.6], [4, 65, 1.6]]);
  soft(hide, [[7, 60], [12, 52], [24, 46], [36, 38], [50, 42], [56, 54], [52, 68], [38, 73], [20, 70], [10, 68]], { grain: 0.2 });
  shag(mane, [[14, 52], [24, 44], [36, 34], [47, 37], [53, 45], [46, 52], [36, 52], [24, 54]], 5, 4);
  spikes(mane, [[17, 50, -4, -5], [22, 46, -4, -7], [27, 42, -4, -8], [32, 38, -3, -9], [37, 35, -2, -9], [42, 35, 0, -8]]);
  leg(hide, [[19, 65, 9], [19 + s, 74, 5], [18 + s, 81, 4.4]]);
  leg(hide, [[40, 67, 9], [39 - s, 75, 5.6], [40 - s, 81, 4.6]]);
  for (const x of [18 + s, 40 - s]) p.paint(limb(p.mask(), [x, 81, 4], [x + 2, 82, 3]), PIT, flat);
  soft(hide, [[46, 48], [54, 44], [62, 52], [69, 60], [69, 65], [60, 67], [50, 65], [45, 58]], { grain: 0.12 });
  p.paint(ellipse(p.mask(), 68, 62, 2, 3), ramp("#8c6858"), flat); p.dots("#140c18", [69, 61], [69, 64]);
  p.paint(limb(p.mask(), [52, 46, 5], [47, 37, 1.6]), mane, flat);
  p.dots("#140c18", [58, 53], [57, 52], [59, 54], [56, 52], [60, 66], [61, 66], [62, 66], [63, 66]).dots("#e07040", [58, 54]);
  for (const [x, y] of [[60, 67], [65, 66]]) p.paint(limb(p.mask(), [x, y, 3], [x + 4, y - 2, 2.6], [x + 5, y - 9, 1.2]), R.bone, flat);
  for (const [x, y] of [[36, 58], [37, 59], [38, 61], [39, 62]]) p.dot(x, y, hide[3]).dot(x + 1, y, hide[0]);
  return p.outline();
}
/** Wider than it is anything else. */
export function spider(stride: number): Px {
  const { p, soft, limb: leg } = pen();
  const r = ramp("#4a404e", 0.45);
  const s = stride * 2.4;
  const l = (from: P, knee: P, foot: P, c: Ramp, k: number) => leg(c, [[from[0], from[1], 3.4], [knee[0], knee[1] - s * k * 0.5, 2.8], [knee[0], knee[1] - s * k * 0.5, 3.6], [(knee[0] + foot[0]) / 2, (knee[1] + foot[1]) / 2 + 2, 2.2], [foot[0] + s * k, foot[1], 1]], { round: undefined, depth: 1 });
  l([44, 66], [57, 46], [70, 80], dim(r), 1);
  l([42, 65], [50, 41], [60, 78], dim(r), -1);
  l([36, 65], [20, 42], [12, 78], dim(r), 1);
  l([34, 66], [12, 48], [2, 80], dim(r), -1);
  soft(r, [[6, 60], [10, 50], [20, 46], [31, 51], [34, 62], [28, 71], [15, 72], [8, 67]], { grain: 0.25 });
  // Something pale on its back that is nearly a face.
  p.paint(blob(p.mask(), [14, 54], [20, 52], [26, 55], [26, 60], [23, 66], [18, 66], [14, 60]), ramp("#8c8478", 0.3), { depth: 1, rim: false, onto: true });
  p.paint(ellipse(p.mask(), 17.4, 58, 1.4, 1.8), PIT, { depth: 0, rim: false }).paint(ellipse(p.mask(), 23, 58.6, 1.4, 1.8), PIT, { depth: 0, rim: false }); p.dots("#140c18", [19, 63], [20, 64], [21, 64], [22, 63]);
  for (let i = 0; i < 26; i++) { const [x, y] = [Math.round(7 + noise(i, 1, 2) * 26), Math.round(46 + noise(i, 2, 2) * 6)]; if (p.alpha(x, y + 2) && !p.alpha(x, y)) p.dot(x, y, r[1]).dot(x, y + 1, r[1]); }
  soft(r, [[33, 62], [38, 57], [46, 58], [50, 64], [46, 70], [37, 70]]);
  l([46, 67], [61, 54], [66, 82], r, -1);
  l([44, 69], [54, 58], [54, 82], r, 1);
  l([36, 69], [26, 58], [24, 82], r, -1);
  l([35, 68], [16, 60], [9, 82], r, 1);
  p.dots("#c84830", [45, 62], [48, 63], [46, 65], [49, 66], [43, 61]).dots("#f0a070", [45, 61], [48, 62]);
  for (const x of [46, 50]) p.paint(limb(p.mask(), [x, 68, 3], [x + 2, 72, 2.4], [x + 1, 76, 1]), C.horn, flat);
  return p.outline();
}
/** It hangs where a lamp would hang. */
export function gazer(blink: number): Px {
  const { p, soft, limb: root } = pen();
  const r = ramp("#54485c", 0.4);
  const b = blink * 3;
  for (let i = 0; i < 9; i++) { const x = 16 + i * 5; const end = 58 + noise(i, 1, 4) * 16; root(i % 2 ? r : dim(r), [[24 + i * 3, 44, 4], [x + (i % 2 ? b : -b) * 0.4, 54, 2.6], [x + (i % 2 ? -b : b), end, 1]], { round: undefined, depth: 1 }); }
  for (const [x, y, k] of [[17, 40, -1], [54, 37, 1], [26, 16, -1], [46, 13, 1], [58, 24, 1], [12, 25, -1]]) root(dim(r), [[36, 30, 5], [x, y, 3], [x + k * (5 + b * 0.5), y - 4, 1]], { round: undefined, depth: 1 });
  soft(r, [[15, 32], [18, 19], [30, 12], [45, 13], [56, 22], [58, 34], [51, 45], [36, 50], [22, 45]], { grain: 0.14 });
  // Smaller ones, some of them shut.
  for (const [x, y, open] of [[22, 21, 1], [21, 38, 0], [31, 15, 0], [30, 46, 1], [52, 43, 0]]) { p.paint(ellipse(p.mask(), x, y, 3, 2.2), open ? R.bone : dim(r), { depth: 1, edge: true }); if (open) p.dots("#140c18", [x, y], [x + 1, y]); else for (const i of [-2, -1, 0, 1, 2]) p.dot(x + i, y + (Math.abs(i) < 2 ? 1 : 0), r[0]); }
  p.paint(ellipse(p.mask(), 42, 30, 13.5, 11), PIT, { depth: 0, edge: true });
  p.paint(ellipse(p.mask(), 42, 30, 12.4, blink ? 6 : 9.4), ramp("#b8b0a4", 0.4), { round: 1 });
  for (const [x1, y1, x2, y2] of [[31, 27, 36, 29], [32, 34, 37, 32], [42, 38, 42, 35], [52, 24, 49, 27]]) p.paint(limb(p.mask(), [x1, y1, 1], [x2, y2, 1]), R.blood, { depth: 0, rim: false, onto: true });
  p.paint(ellipse(p.mask(), 45, 30, 5.4, blink ? 5.4 : 6), ramp("#4c9c94", 0.6), { round: 1, edge: true });
  p.paint(ellipse(p.mask(), 46, 30, 1.6, blink ? 4 : 5), PIT, { depth: 0, rim: false }); p.dots("#d8fff4", [43, 27], [44, 27], [43, 28]);
  p.paint(blob(p.mask(), [28, 28], [32, 21], [42, 17 + blink * 3], [52, 21], [56, 28], [52, 24 + blink * 3], [42, 21 + blink * 4], [33, 24 + blink * 3]), r, { round: 1, edge: true });
  return p.outline();
}
/** The whole of the canvas, and leaning forward to fit. */
export function yeti(stride: number): Px {
  const { p, soft, shag, limb: arm, spikes } = pen();
  const [fur, skin] = [ramp("#9cacb8", 0.5), ramp("#566472", 0.4)];
  const s = stride * 3;
  /** Locks of fur in rows, lying the way the light falls. */
  const locks = (x0: number, y0: number, x1: number, y1: number, seed: number) => {
    for (let y = y0; y < y1; y += 5) for (let x = x0 + ((y / 5) & 1) * 4; x < x1; x += 8) {
      const [i, j] = [Math.round(x + noise(x, y, seed) * 4), Math.round(y + noise(x, y, seed + 1) * 3)];
      if (!p.alpha(i, j) || !p.alpha(i + 4, j + 3)) continue;
      p.dots(fur[1], [i, j], [i + 1, j + 1], [i + 2, j + 2], [i + 3, j + 1]).dots(fur[4], [i, j - 1], [i + 1, j]);
    }
  };
  arm(dim(fur), [[14, 30, 14], [8, 48, 11], [7 - s, 65, 10]]);
  for (const i of [-3, 0, 3]) p.paint(limb(p.mask(), [6 + i - s, 69, 2.6], [7 + i - s, 76, 1.4]), PIT, flat);
  for (const [x, c] of [[22 - s, dim(fur)], [42 + s, fur]] as [number, Ramp][]) { shag(c, [[x - 8, 58], [x + 8, 58], [x + 8, 75], [x - 8, 75]], 4, 3, { grain: 0 }); soft(skin, [[x - 7, 77], [x + 4, 75], [x + 11, 79], [x + 11, 83], [x - 7, 83]]); }
  shag(fur, [[8, 38], [14, 18], [28, 8], [44, 12], [54, 26], [55, 48], [48, 65], [32, 70], [16, 65], [9, 52]], 6, 5, { grain: 0 });
  locks(10, 16, 52, 64, 3);
  spikes(C.frost, [[15, 22, -7, -8], [21, 15, -6, -11], [29, 10, -4, -10]]);
  arm(fur, [[53, 38, 14], [62, 52, 11], [61 + s, 64, 11]]);
  locks(50, 38, 66, 62, 4);
  soft(skin, [[55 + s, 65], [61 + s, 63], [67 + s, 67], [65 + s, 73], [56 + s, 73]]);
  for (const i of [-4, 0, 4]) p.paint(limb(p.mask(), [60 + i + s, 72, 2.8], [62 + i + s, 79, 1.4]), PIT, flat);
  // The face is small, and low between the shoulders.
  for (const [x1, k] of [[36, -1], [52, 1]]) p.paint(limb(p.mask(), [x1, 19, 5.4], [x1 + k * 7, 14, 4.6], [x1 + k * 10, 6, 3], [x1 + k * 7, 2, 1.4]), C.horn, flat);
  shag(fur, [[33, 26], [37, 17], [46, 14], [55, 18], [58, 28], [55, 40], [46, 47], [37, 41]], 5, 8, { grain: 0 });
  soft(skin, [[39, 25], [45, 21], [54, 23], [56, 29], [53, 37], [45, 38], [39, 33]]);
  p.paint(blob(p.mask(), [38, 25], [45, 22], [55, 24], [55, 26], [47, 26], [39, 28]), dim(skin), { depth: 0, rim: false });
  p.dots("#140c18", [42, 27], [43, 27], [44, 28], [45, 28], [51, 28], [52, 27], [53, 27], [43, 28], [52, 28]).dots("#b0f4ff", [44, 28], [51, 28]).dots(skin[0], [47, 30], [49, 30], [48, 29]);
  p.paint(blob(p.mask(), [42, 32], [48, 31], [54, 32], [52, 37], [44, 37]), PIT, { depth: 0, rim: false }); p.dots("#dcd4bc", [43, 32], [43, 33], [46, 32], [49, 32], [52, 32], [52, 33], [45, 36], [50, 36], [45, 35], [50, 35]);
  return p.outline();
}
