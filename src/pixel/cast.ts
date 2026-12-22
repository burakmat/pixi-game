import type { Outfit } from "./dress";
import * as G from "./garb";
import * as H from "./heads";
import type { Look } from "./look";
import { C, R } from "./palette";
import { blob, ellipse, fray, limb, ramp, type Rgb } from "./px";
import type { P } from "./rig";

const flat = { round: undefined, depth: 1 } as const;
const mark = { round: undefined, depth: 0, edge: false, rim: false } as const;
const at = (n: number) => Math.round(n);

/** What each of the twenty-four is known by, from docs/story.md. In one black shape you should still know who it is. */
export const CAST_DRESS: Record<string, (l: Look) => Outfit> = {
  // ---- warriors ----
  /** The gate she carries with her, and the key to the one she opened. */
  halla: () => {
    const [steel, blue] = [ramp("#76808c", 0.5), ramp("#3a4e66", 0.4)];
    return {
      rig: { sw: 7.4, ww: 5.4, arm: 4.8, leg: 5.4, off: [-9, 2] }, cloth: steel, legs: blue, sleeve: blue, glove: R.leather, cuff: R.iron, noHair: true, noEars: true, arms: { kind: "sword", trim: R.iron },
      back: (d) => G.cape(d, ramp("#4c2a2c"), { hem: 72, wide: 2, torn: 2 }),
      mid: (d) => G.mail(d, steel, 66, 1),
      body: (d) => { G.plate(d, steel, C.brass, { tasset: 0 }); G.belt(d, R.leather, C.brass);  },
      hat: (d) => { d.limb(d.l.hair, [[d.r.hx - 5, d.r.hy + 2, 3], [d.r.hx - 7, d.r.sh + 3, 2.6]]); H.helm(d, "kettle", steel); },
      over: (d) => G.pauldron(d, steel, 1, 0.6, C.brass),
      front: (d) => { G.key(d, d.r.cx + 6, d.r.waist + 4, 19, ramp("#b08848", 0.5)); G.shield(d, "tower", ramp("#4a3428"), R.iron, d.r.off[0] - 3, 59, 1.22); const [x, y] = [at(d.r.off[0] - 3), 56]; for (const i of [-3, 0, 3]) d.line(C.brass, x + i, y - 6, x + i, y + 4, 1); for (const i of [-5, -1, 3]) d.line(C.brass, x - 4, y + i, x + 4, y + i, 1); },
    };
  },
  /** Four hundred and eleven graves. */
  torga: (l) => ({
    cloth: C.hide, legs: C.wool, boots: ramp("#5c4634"), bare: 0.5, sleeve: C.wool, glove: C.hide, arms: { kind: "mattock", metal: R.iron },
    back: (d) => { // The spade, over the shoulder where another guest would carry a sword.
      const { cx, sh } = d.r;
      d.limb(R.wood, [[cx + 15, sh + 15, 2.6], [cx - 13, sh - 13, 2.6]]);
      d.poly(R.steel, [[cx - 9, sh - 15], [cx - 15, sh - 9], [cx - 24, sh - 18], [cx - 25, sh - 23], [cx - 21, sh - 26], [cx - 17, sh - 24]], { round: 2 });
    },
    mid: (d) => { G.skirt(d, C.wool, { hem: 76, flare: 1, torn: 2, folds: 2 }); G.mail(d, R.iron, 74); },
    body: (d) => { d.poly(C.hide, [[d.r.cx - 6, d.r.sh + 1], [d.r.cx + 7, d.r.sh + 1], [d.r.cx + 9, d.r.waist], [d.r.cx + 8, 78], [d.r.cx - 7, 78], [d.r.cx - 8, d.r.waist]]); G.belt(d, R.leather, R.iron); G.strap(d, R.leather, { back: true, w: 3 }); G.soil(d, ramp("#6c5038"), 72, 82, 5); },
    over: (d) => { const { hx, hy, sh } = d.r; for (const [x, k] of [[-6, -2], d.view ? [7.4, 1] : [4, 1.5]] as P[]) { d.limb(l.hair, [[hx + x, hy + 4, 4.4], [hx + x + k, sh + 7, 4.4], [hx + x + k, sh + 13, 2.6]], { grain: 0.2 }); d.box(R.iron, hx + x + k - 2, sh + 11, 4, 2, flat); } },
  }),
  /** What the paint left. */
  krusk: () => ({
    rig: { sw: 14.5, arm: 9, hand: [24, 7] }, cloth: ramp("#4a3a36"), legs: ramp("#3c3438"), boots: C.hide, cuff: R.fur, bare: 1, arms: { kind: "cleaver", metal: ramp("#7c7f84", 0.5), size: 1.24 },
    mid: (d) => { G.skirt(d, C.hide, { hem: 71, flare: 2, torn: 5, folds: 4 }); },
    body: (d) => { const { cx, sh, waist } = d.r; for (const y of [0, 3, 6]) d.chain(R.iron, [cx - 11, waist - 10 + y], [cx, waist - 7 + y], [cx + 11, waist - 11 + y]); G.belt(d, R.leather, R.iron); d.limb(R.iron, [[cx + 2, sh + 10, 2.4], [cx + 2, sh + 15, 2.4]]); },
    over: (d) => { // One shoulder still wears the warband's iron.
      const [x, y] = [d.r.cx - 13, d.r.sh + 2];
      for (const [dx, dy] of [[-8, -7], [-2, -11], [5, -10]] as P[]) d.poly(R.bone, [[x + dx * 0.3 - 2, y - 2], [x + dx, y + dy], [x + dx * 0.3 + 2.4, y - 2]], flat);
      d.oval(R.iron, x - 1, y + 5, 7, 4.6, { round: 2 }); d.oval(R.iron, x, y, 8, 6, { round: 2 }); if (!d.view) G.soil(d, C.rust, y - 4, y + 9, 9, 0.35);
      const { hx, hy } = d.r; d.seam([44, 32, 40], [hx - 6, hy - 5], [hx + 5, hy - 2]); d.oval(ramp("#2c2028"), hx + 5, hy, 1.2, 1.2, { ...flat, edge: false });
    },
    front: (d) => { const raw: P[] = [[d.r.cx + 16, 44], [d.r.cx + 17, 45], [d.r.cx + 16, 46], [d.r.cx + 18, 47], [d.r.cx - 18, 45], [d.r.cx - 18, 46], [d.r.cx - 19, 48]]; d.dots("#a86050", ...raw.map(([x, y]): P => [x, y])); },
  }),
  /** His brother's armour, and it was made for somebody broader. */
  edmund: () => {
    const [plate, gilt, red] = [ramp("#a0aab4", 0.6), ramp("#c09848", 0.6), ramp("#8a3030", 0.4)];
    return {
      rig: { off: [-13, 3] }, cloth: plate, legs: plate, boots: plate, cuff: gilt, sleeve: plate, glove: plate, arms: { kind: "sword", metal: ramp("#b0bac4", 0.6), trim: gilt, size: 1.15 },
      back: (d) => G.cape(d, red, { hem: 79, wide: 4 }),
      body: (d) => { G.plate(d, plate, gilt, { tasset: 9 }); d.poly(red, [[d.r.cx - 1, d.r.sh + 6], [d.r.cx + 4, d.r.sh + 6], [d.r.cx + 4, d.r.sh + 10], [d.r.cx + 1.5, d.r.sh + 13], [d.r.cx - 1, d.r.sh + 10]], flat); },
      over: (d) => { const { hx, hy, hh } = d.r; H.scarf(d, C.linen); const g = d.view ? 2.4 : 0; d.poly(plate, [[hx - 7, hy + hh + 3 + g], [hx - 7, hy + 3 + g * 0.6], [hx - 5, hy + 5 + g], [hx + 5, hy + 5.4 + g], [hx + 7, hy + 3 + g * 0.6], [hx + 7, hy + hh + 3 + g]], { round: 2 }); G.pauldron(d, plate, -1, 3.4, gilt); },
      front: (d) => {
        G.pauldron(d, plate, 1, 3, gilt);
        const [x, y] = [d.r.off[0] - 2, d.r.off[1] - 2]; // The helm he does not like to put on.
        d.limb(red, [[x + 1, y - 7, 3], [x - 5, y - 9, 4], [x - 9, y - 4, 3], [x - 9, y + 2, 1.6]], { grain: 0.2 });
        d.poly(plate, [[x - 5, y + 6], [x - 5, y - 4], [x - 2, y - 8], [x + 3, y - 8], [x + 6, y - 3], [x + 5, y + 6]], { round: 2 }); d.box(ramp("#120c1a"), x, y - 2, 6, 1, mark); d.line(gilt, x + 2, y - 7, x + 2, y + 5, 1);
      },
    };
  },
  /** Has stood by a road for longer than the road has had a name. */
  vaelis: () => {
    const [green, silver] = [ramp("#4c5c54", 0.4), ramp("#9ca8a8", 0.6)];
    return {
      cloth: silver, legs: ramp("#3a4444"), boots: green, cuff: silver, sleeve: silver, glove: C.hide, bootTall: 18, arms: { kind: "wardenblade", metal: ramp("#a8b8b8", 0.6), trim: ramp("#7c8c7c", 0.6) },
      back: (d) => { G.cape(d, green, { hem: 81, wide: 6, blow: 5, torn: 3 }); const { cx, sh, hx, hy } = d.r; d.poly(green, [[cx - 9, sh + 6], [cx - 12, hy - 4], [hx - 6, hy + 1], [hx, sh + 4]]); },
      mid: (d) => G.skirt(d, green, { hem: 66, flare: 1.6, open: true, folds: 2, trim: silver }),
      body: (d) => { G.plate(d, silver, green, { tasset: 5 }); G.belt(d, C.hide); },
      hat: (d) => { // A winged circlet, of a kind nobody has cast for four hundred years.
        const { hx, hy, hr } = d.r; d.poly(silver, [[hx - hr - 0.6, hy - 2.4], [hx - hr - 0.6, hy - 5], [hx + hr + 0.4, hy - 6], [hx + hr + 1, hy - 3]], flat); d.poly(silver, [[hx + 2, hy - 4], [hx + 3.6, hy - 9], [hx + 5, hy - 4]], flat);
        d.poly(silver, [[hx - 1, hy - 3], [hx - 4, hy - 2], [hx - 11, hy - 8], [hx - 12, hy - 18], [hx - 9, hy - 13], [hx - 8, hy - 15], [hx - 6, hy - 10], [hx - 4, hy - 11]], flat); d.seam(silver[1], [hx - 3, hy - 4], [hx - 10, hy - 12]);
      },
      over: (d) => { G.pauldron(d, silver, -1, 0.6, green); d.poly(green, [[d.r.cx - 6, d.r.sh + 1], [d.r.cx + 3, d.r.sh - 1], [d.r.cx + 8, d.r.sh + 3], [d.r.cx + 1, d.r.sh + 6]]); d.oval(silver, d.r.cx + 2, d.r.sh + 3, 1.4, 1.4, flat); },
      front: (d) => G.pauldron(d, silver, 1, 0.4, green),
    };
  },
  /** Iron over both ears, and nails in the iron. It does not help. */
  hodur: (l) => ({
    rig: { hand: [21, 0] }, cloth: ramp("#54484a"), legs: C.soot, boots: C.hide, sleeve: ramp("#54484a"), glove: C.hide, noHair: true, above: 2, arms: { kind: "maul", metal: ramp("#5c626a", 0.4), trim: C.rust, wood: C.hide },
    back: (d) => { // His stool goes where he goes.
      const { cx, sh } = d.r;
      for (const [y1, x, y] of [[-6, -29, -12], [3, -31, 1], [11, -28, 13]]) d.limb(R.wood, [[cx - 14, sh + y1, 3], [cx + x, sh + y, 2.4]], flat);
      d.limb(R.wood, [[cx - 24, sh - 8, 1.6], [cx - 25, sh + 9, 1.6]], flat); d.oval(R.wood, cx - 14, sh + 3, 3.4, 11); d.oval(R.wood, cx - 13, sh + 3, 2.6, 10);
    },
    mid: (d) => G.skirt(d, C.hide, { hem: 77, flare: 1.4, folds: 3, torn: 1 }),
    body: (d) => { G.mail(d, R.iron, 73); G.belt(d, R.leather, R.iron); H.fur(d, C.wool, 0.5); },
    hat: (d) => {
      const { hx, hy, hr } = d.r;
      const iron = ramp("#5c6470", 0.5);
      const nails: [number, number][] = [[-10, 0], [-10.5, -5], [-8, -10], [-4, -13], [1, -14.5], [6, -12.5], [9, -8]];
      for (const [x, y] of nails) if (d.view) { const n = Math.hypot(x, y) / 1.3; d.poly(R.steel, [[hx + x * 0.55 - y / n, hy - 1 + y * 0.55 + x / n], [hx + x, hy + y], [hx + x * 0.55 + y / n, hy - 1 + y * 0.55 - x / n]], flat); } else d.limb(R.steel, [[hx + x * 0.6, hy - 1 + y * 0.6, 2], [hx + x, hy + y, 1]], flat);
      d.poly(iron, [[hx - hr - 2, hy + 6], [hx - hr - 1.6, hy - 5], [hx - 3, hy - 10], [hx + 3, hy - 10], [hx + hr + 1, hy - 5], [hx + hr + 1, hy - 1.6], [hx, hy - 1.6], [hx - 0.6, hy + 7], [hx - 4, hy + 8]], { round: 2 });
      d.box(C.rust, hx - hr - 1, hy - 4, hr * 2 + 2, 1, mark); for (const x of [-6, -3, 0, 3, 5]) d.dots(R.steel[4], [at(hx + x), at(hy - 3)]);
      d.oval(iron, hx - 3, hy + 2, 2.4, 3, { round: 2 }); d.dots(l.skin[0], [at(hx + 2), at(hy - 1)], [at(hx + 5), at(hy - 1)]);
    },
  }),
  // ---- mages ----
  /** Never warm again. */
  sabine: () => {
    const [wine, ochre, grey] = [ramp("#6c3444", 0.4), ramp("#a86c38", 0.4), ramp("#5c4c50", 0.35)];
    return {
      cloth: grey, long: true, bell: 0.6, glove: C.soot, sleeve: grey, arms: { kind: "charred" },
      back: (d) => { const s = d.stride; d.limb(ochre, [[34, 41, 4], [25, 45, 5], [17, 43 - s, 5], [10, 49 - s * 2, 3.6]]); d.limb(wine, [[33, 44, 4], [24, 51, 5], [18, 60 + s, 5], [11, 65 + s, 4]]); },
      mid: (d) => { G.skirt(d, grey, { hem: 77, flare: 6, folds: 5, torn: 4, seed: 9 }); G.soil(d, ramp("#1c1418"), 66, 82, 4, 1); for (const [x, y] of [[27, 78], [33, 80], [41, 79], [45, 77], [37, 76]] as P[]) d.dots(R.fire[2], [x, y]).dots(R.fire[4], [x, y - 1]); },
      body: (d) => { G.belt(d, C.hide); d.blob(wine, [[27, 42], [36, 38], [46, 42], [45, 48], [36, 52], [28, 48]]); },
      over: (d) => { const { hx, hy, hh } = d.r; const y = hy + hh; d.oval(wine, hx - 0.6, y + 3.4, 8, 3.2); d.oval(ochre, hx - 0.4, y + 0.4, 7, 3); d.seam(ochre[1], [hx - 6, y + 1], [hx + 5, y + 2]); d.limb(ochre, [[hx + 4, y + 2, 4], [hx + 5, y + 12, 3.4]]); for (const i of [0, 2]) d.dots(ochre[3], [at(hx + 4 + i), at(y + 14)]); },
    };
  },
  /** She knows how long you have, so she has covered her eyes. */
  nimue: () => {
    const [dusk, veil, pearl] = [ramp("#565678", 0.4), ramp("#a4a8bc", 0.45), ramp("#b8a888", 0.5)];
    return {
      cloth: dusk, long: true, bell: 4, arms: { kind: "distaff", trim: pearl, metal: R.cold }, sleeve: dusk,
      back: (d) => { const { hx, hy } = d.r; d.fill(fray(blob(d.mask(), [hx - 2, hy - 13], [hx + 2, hy - 2], [hx - 2, 46], [hx - 6, 70], [hx - 17 - d.stride * 2, 72], [hx - 14, 48], [hx - 9, hy + 6], [hx - 9, hy - 10]), 3, 4), G.flat(veil, 1).map((c, i) => (i === 0 ? veil[0] : c)) as typeof veil); d.seam(veil[2], [hx - 8, hy], [hx - 13, 70]).seam(veil[2], [hx - 5, hy + 10], [hx - 9, 70]); },
      mid: (d) => G.skirt(d, dusk, { hem: 81, flare: 5, folds: 4, trim: pearl }),
      body: (d) => { d.line(pearl, d.r.cx - 5, d.r.waist, d.r.cx + 5, d.r.waist + 2, 1); d.limb(pearl, [[d.r.cx + 1, d.r.waist + 2, 1.6], [d.r.cx + 2, d.r.waist + 19, 1.6]]); },
      hat: (d) => { // A tall horned headdress with the veil over it, down to the lip.
        const { hx, hy, hr } = d.r;
        d.limb(pearl, [[hx - 1, hy - 5, 6], [hx - 7, hy - 8, 5], [hx - 11, hy - 14, 3.4], [hx - 11, hy - 20, 1.4]]); d.limb(pearl, [[hx - 1, hy - 5, 6], [hx + 5, hy - 8, 5], [hx + 9, hy - 14, 3.4], [hx + 9, hy - 20, 1.4]]); d.oval(R.cold, hx - 1, hy - 10, 1.4, 1.8, flat);
        d.poly(veil, [[hx - hr - 2, hy - 4], [hx + hr + 1, hy - 4.4], [hx + hr + 2, hy + 1.6], [hx + 1, hy + 2.4], [hx - hr - 2, hy + 4]]); d.dots(R.cold[3], [at(hx + 2), at(hy)], [at(hx + 5), at(hy)]);
      },
    };
  },
  /** Thirty-nine hearths, and no last page. */
  orsik: () => {
    const [coat, ink] = [ramp("#5c4a3c", 0.35), ramp("#2c3048", 0.4)];
    return {
      cloth: coat, legs: ink, boots: C.hide, bell: 1, arms: { kind: "book" },
      back: (d) => {
        const { cx, sh } = d.r;
        const pile: [number, number, number, number, typeof ink][] = [[-25, 9, 16, 5, C.red], [-23, 4, 14, 5, C.moss], [-26, -1, 16, 5, ink], [-23, -6, 13, 5, C.hide], [-25, -11, 14, 5, C.red], [-22, -15, 11, 4, C.slate]];
        d.limb(R.wood, [[cx - 9, sh - 22, 2], [cx - 9, sh + 14, 2]]);
        for (const [x, y, a, b] of [[-24, -21, -12, -31], [-19, -17, -10, -33], [-14, -17, -7, -28]]) G.scroll(d, cx + x + 4, sh + y + 4, cx + b * 0.3, sh + b + (a + 12) * 0.2, 3.4);
        for (const [x, y, w, h, c] of pile) G.book(d, cx + x, sh + y, w, h, c);
        d.line(C.rope, cx - 17, sh - 15, cx - 18, sh + 13, 1);
      },
      mid: (d) => G.skirt(d, coat, { hem: 78, flare: 2, open: true, folds: 2, trim: ink }),
      body: (d) => { G.strap(d, R.leather, { w: 3 }); G.belt(d, R.leather, C.brass); G.pouch(d, d.r.cx - 9, d.r.waist + 2); d.box(ink, d.r.cx + 4, d.r.waist + 2, 3, 4, flat); },
      hat: (d) => { const { hx, hy, hr } = d.r; d.oval(ink, hx - 1, hy - 7, hr + 2, 3); d.limb(C.linen, [[hx - 5, hy - 7, 1.6], [hx - 9, hy - 15, 2], [hx - 8, hy - 20, 1]], flat); d.dots(C.brass[4], [at(hx + 1), at(hy + 1)], [at(hx + 6), at(hy + 1)], [at(hx + 3), at(hy)]).dots(C.brass[2], [at(hx - 1), at(hy)]); },
      over: (d) => d.dots(ink[2], [at(d.r.hx + 1), 63], [at(d.r.hx + 2), 64], [at(d.r.hx + 2), 65], [at(d.r.hx), 65], [at(d.r.hx + 3), 62]),
    };
  },
  /** Banks a fire better than you do, and will not say where he learned. */
  ulric: (l) => {
    const [robe, shawl] = [ramp("#5c504c", 0.35), ramp("#7c5a44", 0.35)];
    return {
      rig: { lean: 5, crouch: 4, hand: [20, -3], off: [-11, 5] }, cloth: robe, long: true, bell: 1.4, arms: { kind: "poker", low: 28 },
      mid: (d) => G.skirt(d, robe, { hem: 79, flare: 3.6, folds: 4, torn: 2 }),
      body: (d) => { G.belt(d, C.rope); d.oval(C.brass, d.r.cx + 5, d.r.waist + 4, 2, 2.4, flat); G.mantle(d, shawl, { low: 13, wide: 3, torn: 3, grain: 0.12 }); },
      carry: (d, x, y) => { d.line(R.iron, x - 3, y + 1, x - 4, y + 5, 1).line(R.iron, x + 3, y + 1, x + 4, y + 5, 1); d.poly(R.iron, [[x - 6, y + 5], [x + 6, y + 5], [x + 4, y + 13], [x - 4, y + 13]], { round: 2 }); d.oval(R.fire, x, y + 4.6, 5, 1.6, { ...flat, edge: false }); d.dots(R.fire[4], [x - 2, y + 4], [x + 1, y + 4]).dots(R.fire[2], [x - 1, y + 1], [x + 2, y - 1]); d.shine(x, y + 3, 18, R.fire[2], 0.8); },
      hat: (d) => { const { hx, hy } = d.r; H.brim(d, C.hide, C.soot, { wide: 9, lift: 5, tip: 4.4, crook: 1, droop: 3 }); d.dots(l.hair[2], [at(hx - 5), at(hy + 3)]); },
      over: (d) => { const { hx, hy } = d.r; d.fill(fray(blob(d.mask(), [hx - 2, hy + 3], [hx + 5, hy + 3], [hx + 6, hy + 10], [hx + 2, hy + 21], [hx - 1, hy + 12]), 3, 2), l.hair, { grain: 0.2 }); d.dots(l.skin[0], [at(hx + 2), at(hy + 4)], [at(hx + 3), at(hy + 4)]); },
    };
  },
  /** A year for each great spell. She has counted. */
  shautha: () => {
    const [reed, moss, dark] = [ramp("#7c7444", 0.45), ramp("#46503a", 0.4), ramp("#3c3430", 0.35)];
    return {
      cloth: dark, long: false, legs: dark, barefoot: false, boots: C.linen, bare: 1, arms: { kind: "root" }, rig: { off: [-17, 9] },
      back: (d) => { const { cx, sh, hx, hy } = d.r; for (const [x, y] of [[-15, -13], [-10, -19], [-3, -22], [4, -22], [10, -18], [13, -12]] as P[]) if (d.view) d.poly(reed, [[hx - 2.4 + x * 0.3, hy - 3], [hx - 2.6 + x * 0.75, hy + y * 0.7], [hx - 1 + x, hy + y + 1], [hx - 0.4 + x * 0.8, hy + y * 0.6], [hx + 0.6 + x * 0.3, hy - 3]], flat); else d.limb(reed, [[hx - 1 + x * 0.3, hy - 3 + y * 0.2, 2.4], [hx - 1 + x, hy + y + 2, 1.2]], flat); d.fill(fray(blob(d.mask(), [cx - 12, sh + 2], [cx, sh - 3], [cx + 8, sh + 2], [cx + 8, 60], [cx - 4, 70], [cx - 19, 68], [cx - 17, 46]), 9, 6), moss, { grain: 0.35 }); },
      mid: (d) => G.skirt(d, moss, { hem: 72, flare: 4, torn: 7, folds: 5, grain: 0.2 }),
      body: (d) => { G.belt(d, C.rope); G.pouch(d, d.r.cx + 1, d.r.waist + 2, C.hide, 1.4); for (const x of [-7, -3]) d.limb(R.bone, [[d.r.cx + x, d.r.waist + 2, 1.6], [d.r.cx + x, d.r.waist + 8, 1.6]], flat); },
      over: (d) => { // A straw cape, laid in rows like thatch.
        const { cx, sh, sw } = d.r;
        for (const [y, w, n] of [[13, 6, 5], [7, 4, 4], [1, 0, 4]]) d.fill(fray(blob(d.mask(), [cx - sw - w + 1, sh + y + 2], [cx - 2, sh + y - 4], [cx + sw * 0.6 + w * 0.4, sh + y], [cx + sw * 0.5 + w * 0.5, sh + y + 6], [cx - 3, sh + y + 8], [cx - sw - w, sh + y + 7]), n, 9 + y), reed, { grain: 0.3, seed: y + 2 });
        const { hx, hy } = d.r; d.box(R.bone, hx - 6, hy - 6, 12, 2, flat); if (!d.view) d.dots("#94302a", [at(hx + 1), at(hy + 2)], [at(hx + 1), at(hy + 3)], [at(hx + 4), at(hy + 2)], [at(hx + 4), at(hy + 3)]);
      },
      front: (d) => { const s = ramp("#a09c8c"); const [x, y] = d.r.hand; d.limb(s, [[x - 6, y - 1, 4.4], [x - 1, y, 3.6]]); },
    };
  },
  /** The voice is not theirs, so the collar covers where it comes from. */
  ithil: () => {
    const [coat, lining] = [ramp("#3c5864", 0.4), ramp("#9c9484", 0.4)];
    return {
      cloth: coat, legs: ramp("#30343c"), bootTall: 16, boots: C.soot, arms: { kind: "fork", metal: ramp("#a4b0b4", 0.6), trim: lining }, rig: { off: [-12, 5], sw: 6 },
      back: (d) => d.limb(coat, [[31, 40, 6], [25 - d.stride, 64, 9], [21 - d.stride * 2, 74, 7]]),
      mid: (d) => G.skirt(d, coat, { hem: 73, flare: 4, open: true, folds: 3 }),
      body: (d) => { d.line(lining, d.r.cx + 2, d.r.sh + 2, d.r.cx + 2, d.r.hip, 1); for (let i = 0; i < 4; i++) d.dots(lining[4], [d.r.cx + 4, d.r.sh + 3 + i * 4]); G.strap(d, C.hide, { w: 1 }); },
      over: (d) => { const { hx, hy, hh, cx, sh } = d.r; d.poly(coat, [[cx - 7, sh + 5], [hx - 9, hy - 5], [hx - 5, hy + 1], [hx + 1, hy + 2.6], [hx + 6, hy + 1.6], [hx + 8, hy - 1], [hx + 6, hy + hh + 2], [cx + 6, sh + 5]]); d.seam(lining[3], [hx - 9, hy - 4], [hx - 5, hy + 1], [hx + 1, hy + 3], [hx + 6, hy + 2]); },
      carry: (d, x, y) => { d.poly(R.wood, [[x - 7, y - 7], [x + 5, y - 9], [x + 7, y + 5], [x - 5, y + 7]], flat); d.poly(C.slate, [[x - 5, y - 5], [x + 4, y - 7], [x + 5, y + 3.4], [x - 4, y + 5]], { ...flat, edge: false, rim: false }); d.dots(C.linen[4], [x - 3, y - 3], [x - 1, y - 3], [x + 1, y - 4], [x - 2, y], [x, y], [x + 2, y - 1], [x - 1, y + 2]); },
    };
  },
  // ---- clerics ----
  /** A bell that has not been rung since the fog. */
  maud: () => {
    const [habit, cream] = [ramp("#54504c", 0.35), ramp("#b8a888", 0.4)];
    return {
      cloth: habit, long: true, bell: 3, noHair: true, noEars: true, arms: { kind: "clapper", metal: R.iron }, rig: { off: [-12, 3] },
      mid: (d) => { G.skirt(d, habit, { hem: 80, flare: 9, folds: 5, trim: C.brass }); },
      body: (d) => { d.poly(cream, [[d.r.cx - 5, d.r.sh + 1], [d.r.cx + 5, d.r.sh + 1], [d.r.cx + 3, d.r.waist], [d.r.cx - 4, d.r.waist]]); G.belt(d, C.rope); },
      hat: (d) => H.wimple(d, cream, ramp("#6c6864", 0.35), 12),
      over: (d) => { const { cx, sh } = d.r; G.ropeCoil(d, cx - 3, sh + 11, 9); G.bell(d, cx - 14, d.r.waist + 6, 2); d.line(R.leather, cx - 8, d.r.waist, cx - 14, d.r.waist + 6, 2); },
    };
  },
  /** Rows of little pockets, and one of them full. */
  leof: () => {
    const [coat, lining, green] = [ramp("#74583c", 0.4), ramp("#7c3c30", 0.4), ramp("#4c5444", 0.4)];
    return {
      cloth: C.linen, legs: ramp("#4c4048"), boots: R.leather, sleeve: coat, bell: 1.4, arms: { kind: "bottles" }, rig: { off: [-13, 1] },
      back: (d) => { // The cart is gone. This is what he could carry.
        const { cx, sh } = d.r; d.box(R.wood, cx - 23, sh - 4, 14, 22).box(green, cx - 24, sh - 7, 17, 4, flat); for (const y of [0, 7]) { d.box(ramp("#241820"), cx - 21, sh + y - 1, 10, 6, mark); [C.moss, R.blood, ramp("#3c6cb0", 0.7), C.brass].forEach((c, i) => d.box(c, cx - 21 + i * 2.6, sh + y + 1 + (i % 2), 2, 4 - (i % 2), mark)); } d.box(C.rope, cx - 23, sh + 14, 14, 1, flat); d.limb(green, [[cx - 22, sh - 6, 2], [cx - 27, sh - 1, 3], [cx - 26, sh + 6, 2]], flat);
      },
      mid: (d) => { G.skirt(d, coat, { hem: 74, flare: 5, open: true, folds: 0, trim: lining }); for (const y of [61, 66]) for (const x of [-10, -6, 5, 9]) d.box(C.hide, d.r.cx + x, y, 3, 3, { ...flat, onto: true, edge: false }); },
      body: (d) => { const { cx, sh, waist } = d.r; d.poly(coat, [[cx - 8, sh + 2], [cx - 2, sh], [cx, waist + 1], [cx - 7, waist + 1]]).poly(coat, [[cx + 5, sh], [cx + 8, sh + 2], [cx + 7, waist + 1], [cx + 4, waist + 1]]); for (const y of [4, 9]) d.box(C.hide, cx - 6, sh + y, 3, 3, { ...flat, edge: false }); d.box(ramp("#3c6cb0", 0.8), cx - 5, sh + 2, 1, 3, mark); },
      hat: (d) => { H.brim(d, C.hide, C.soot, { wide: 10, lift: 8, tip: 4, crook: 3, droop: 2 }); d.limb(C.linen, [[d.r.hx - 5, d.r.hy - 5, 1.6], [d.r.hx - 12, d.r.hy - 13, 2], [d.r.hx - 15, d.r.hy - 14, 1]], flat); },
      over: (d) => H.scarf(d, ramp("#8c7038")),
    };
  },
  /** Three hundred and two knots. */
  kelda: () => {
    const kerchief = ramp("#8c8474", 0.4);
    const [dress, apron, red] = [ramp("#5c5468", 0.35), ramp("#c8c0ac", 0.4), ramp("#a03830", 0.4)];
    return {
      rig: { hand: [20, -1], off: [-16, 4] }, cloth: dress, long: true, belly: 1.5, bare: 0.55, noEars: true, arms: { kind: "stick", low: 20 },
      mid: (d) => { G.skirt(d, dress, { hem: 80, flare: 5, folds: 4 }); d.poly(apron, [[d.r.cx - 8, d.r.waist], [d.r.cx + 9, d.r.waist], [d.r.cx + 12, 78], [d.r.cx - 10, 78]]); d.seam(apron[1], [d.r.cx - 2, 70], [d.r.cx - 3, 77]).seam(apron[1], [d.r.cx + 5, 70], [d.r.cx + 7, 77]); },
      body: (d) => { d.poly(apron, [[d.r.cx - 6, d.r.sh + 3], [d.r.cx + 7, d.r.sh + 3], [d.r.cx + 8, d.r.waist], [d.r.cx - 7, d.r.waist]]); G.belt(d, apron); },
      carry: (d, x, y) => { d.line(R.leather, x - 3, y, x - 5, y + 3, 1).line(R.leather, x + 2, y, x + 4, y + 3, 1); d.poly(C.hide, [[x - 6, y + 3], [x + 5, y + 3], [x + 7, y + 7], [x + 6, y + 11], [x - 7, y + 11], [x - 8, y + 7]]); d.box(C.brass, x - 1, y + 3, 3, 2, flat); },
      hat: (d) => { const { hx, hy, hr } = d.r; d.limb(kerchief, [[hx - hr, hy, 3], [hx - hr - 5, hy + 1 - d.stride, 3.4], [hx - hr - 8, hy + 4, 1.6]]); d.limb(kerchief, [[hx - hr, hy + 1, 3], [hx - hr - 4, hy + 6, 3]]); d.blob(kerchief, [[hx - hr - 1, hy + 2], [hx - hr - 1, hy - 5], [hx - 1, hy - 9], [hx + hr, hy - 6], [hx + hr + 0.6, hy - 3], [hx - 1, hy - 3], [hx - 4, hy + 2]]); d.seam(kerchief[1], [hx - 6, hy - 2], [hx + 1, hy - 7]); },
      front: (d) => { const [x, y] = d.r.hand; for (const i of [-4, -5.4]) d.line(red, x + i, y - 3, x + i - 0.6, y + 2, 1); d.limb(red, [[x - 5, y + 2, 1], [x - 6, y + 10, 1]], { ...flat, depth: 0 }); d.dots(red[4], [at(x - 5), y + 4], [at(x - 6), y + 7], [at(x - 6), y + 10]); },
    };
  },
  /** They talk while she works. She thinks that this is normal. */
  holga: () => {
    const [smock, apron, cloth] = [ramp("#4c5c64", 0.35), ramp("#b4ac98", 0.4), ramp("#c4bca8", 0.45)];
    return {
      cloth: smock, long: true, bare: 0.45, noHair: true, rig: { off: [-17, 6] }, arms: { kind: "paddle", wood: ramp("#a08460") },
      mid: (d) => { G.skirt(d, smock, { hem: 79, flare: 4, folds: 4 }); d.poly(apron, [[d.r.cx - 7, d.r.waist], [d.r.cx + 8, d.r.waist], [d.r.cx + 10, 74], [d.r.cx - 9, 74]]); G.soil(d, ramp("#7c8c94"), 66, 74, 4, 0.3); },
      body: (d) => { const { cx, sh, waist } = d.r; d.poly(apron, [[cx - 4, sh + 4], [cx + 8, sh + 5], [cx + 7, waist], [cx - 6, waist]]); G.belt(d, C.linen); d.box(R.bone, cx + 1, waist + 4, 6, 2, flat); for (let i = 0; i < 6; i += 2) d.line(R.bone, cx + 1 + i, waist + 6, cx + 1 + i, waist + 8, 1); },
      carry: (d, x, y) => { d.poly(C.tin, [[x - 9, y - 3], [x + 6, y - 3], [x + 4, y + 4], [x - 7, y + 4]], { round: 2 }); d.oval(ramp("#7c9ca8", 0.6), x - 1.5, y - 3, 6.6, 1.2, { ...flat, edge: false }); d.poly(cloth, [[x + 1, y - 4], [x + 5, y - 4], [x + 6, y + 8], [x + 2, y + 7]]); },
      hat: (d) => { const { hx, hy, hr } = d.r; d.blob(cloth, [[hx - hr - 1, hy + 1], [hx - hr - 2, hy - 7], [hx - 2, hy - 13], [hx + 5, hy - 11], [hx + hr + 0.6, hy - 6], [hx + 1, hy - 5], [hx - 2, hy - 2]]); d.seam(cloth[1], [hx - 6, hy - 2], [hx - 1, hy - 8], [hx + 5, hy - 7]).seam(cloth[1], [hx - 5, hy - 9], [hx + 1, hy - 11]); d.oval(cloth, hx + 1, hy - 12, 3, 2.6); d.limb(cloth, [[hx - 7, hy - 1, 3.4], [hx - 11, hy + 5, 3]]); },
      over: (d) => { d.limb(cloth, [[d.r.cx - 6, d.r.sh - 2, 5], [d.r.cx - 9, d.r.sh + 13, 5]]); d.seam(R.blood[2], [d.r.cx - 11, d.r.sh + 12], [d.r.cx - 7, d.r.sh + 12]); },
    };
  },
  /** The lamp is for whoever is behind her. */
  elowen: (l) => {
    const [gown, blue] = [ramp("#9c9c8c", 0.45), ramp("#4a5c70", 0.4)];
    return {
      cloth: gown, long: true, bell: 3.4, arms: { kind: "cane", trim: blue }, rig: { off: [-8, -8] },
      back: (d) => { // The pole lies on her shoulder and the light hangs at her back.
        d.limb(R.wood, [[44, 45, 2], [30, 25, 2], [15, 9, 2]]); d.line(R.iron, 15, 9, 13, 15, 1); G.lantern(d, 13, 19, 1.7);
        G.cape(d, blue, { hem: 76, wide: 4, blow: 3 });
      },
      mid: (d) => G.skirt(d, gown, { hem: 81, flare: 5, folds: 4, trim: blue }),
      body: (d) => { d.poly(blue, [[d.r.cx - 2, d.r.sh], [d.r.cx + 3, d.r.sh], [d.r.cx + 3, 68], [d.r.cx - 1, 68]], flat); G.belt(d, C.rope); },
      hat: (d) => { const { hx, hy, hr } = d.r; d.poly(C.linen, [[hx - hr - 1, hy - 2], [hx + hr + 0.6, hy - 1.6], [hx + hr + 0.6, hy + 0.6], [hx - hr - 1, hy + 0.8]], flat); d.limb(C.linen, [[hx - hr - 1, hy, 2.4], [hx - hr - 6, hy + 5, 2.4], [hx - hr - 7 - d.stride, hy + 11, 1.6]], flat); H.ears(d, l); },
      over: (d) => d.shine(13, 22, 22, R.fire[2], 0.5),
    };
  },
  /** He had marked the straws. */
  yorick: () => {
    const [habit, inner] = [ramp("#5c4434", 0.35), ramp("#3a2c28", 0.3)];
    return {
      rig: { sw: 10, ww: 9, hw: 8, arm: 6, hr: 5.4, hy: 28.5 }, cloth: habit, long: true, bell: 4, belly: 2, arms: { kind: "flail" },
      mid: (d) => { G.skirt(d, habit, { hem: 80, flare: 3, folds: 4 }); },
      body: (d) => { const { cx, waist } = d.r; G.belt(d, C.rope); d.limb(C.rope, [[cx + 5, waist, 1.8], [cx + 6, 71, 1.8]], flat); for (const y of [57, 62, 67]) d.oval(C.rope, cx + 5.6, y, 1.3, 1, flat); G.sheaf(d, C.straw, cx - 6, waist + 5, [[-4, -7], [-2, -9], [0, -8], [2, -10]]); d.box(C.rope, cx - 8, waist + 2, 5, 2, flat); },
      hat: (d) => { const { hx, hy, hr } = d.r; d.fill(blob(d.mask(), [hx - hr - 0.6, hy + 1], [hx - hr - 0.4, hy - 4], [hx - 1, hy - 5], [hx + hr, hy - 4.6], [hx + hr, hy - 3], [hx, hy - 3.4], [hx - 3, hy + 1]), ramp("#5c5450"), { ...flat, grain: 0.3 }); },
      over: (d) => { // The cowl he has not put up since.
        const { hx, cx, sh, sw } = d.r; d.blob(habit, [[cx - sw - 1, sh + 6], [cx - sw + 1, sh - 5], [hx - 5, sh - 8], [hx - 4, sh - 1], [hx + 4, sh], [cx + sw, sh], [cx + sw + 1, sh + 6], [cx, sh + 10]]); d.blob(inner, [[cx - sw + 3, sh - 3], [hx - 6, sh - 6], [hx - 5, sh], [hx - 1, sh + 2], [cx - 4, sh + 3]], { ...flat, edge: false, rim: false }); d.oval(R.iron, hx, sh + 8, 1.4, 1.8, flat); },
    };
  },
  // ---- rogues ----
  /** He traps. He walks. He does not sleep in the room nearest the door. */
  corin: () => {
    const [hide, moss] = [ramp("#66503c", 0.35), ramp("#4a5440", 0.35)];
    return {
      rig: { lean: 2, crouch: 1 }, cloth: hide, legs: moss, boots: R.fur, cuff: C.hide, bootTall: 13, sleeve: moss, glove: C.hide, arms: { kind: "billhook" },
      back: (d) => { const { cx, sh } = d.r; G.antlers(d, cx - 11, sh - 3, 1.15, C.horn); d.blob(C.hide, [[cx - 20, sh + 1], [cx - 12, sh - 5], [cx - 3, sh], [cx - 3, sh + 17], [cx - 12, sh + 20], [cx - 20, sh + 16]]); d.limb(R.fur, [[cx - 19, sh + 1, 5], [cx - 4, sh - 2, 5]], { grain: 0.3 });
        for (const [x, y] of [[-20, 9], [-16, 17]] as P[]) { const t = ellipse(d.mask(), cx + x, sh + y, 4.4, 4.4).cut(ellipse(d.mask(), cx + x, sh + y, 2.4, 2.4)); d.fill(t, R.iron, flat); for (let i = 0; i < 6; i++) d.dots(R.steel[4], [at(cx + x + Math.cos(i) * 3), at(sh + y + Math.sin(i) * 3)]); } },
      mid: (d) => G.skirt(d, hide, { hem: d.r.hip + 9, flare: 3, open: true, torn: 2, folds: 2 }),
      body: (d) => { G.strap(d, R.leather); G.belt(d, R.leather, R.bone); d.limb(R.fur, [[d.r.cx + 4, d.r.waist + 2, 3], [d.r.cx + 5, d.r.waist + 12, 4], [d.r.cx + 5, d.r.waist + 15, 2]], { grain: 0.3 }); },
      over: (d) => H.fur(d, ramp("#94785c", 0.4), 2.4),
    };
  },
  /** Drinks standing up, bag still on. */
  joss: () => {
    const [coat, red] = [ramp("#5a5040", 0.35), ramp("#9c4030", 0.4)];
    return {
      rig: { lean: 5, crouch: 2, gait: 22, hand: [17, -5], off: [-14, -5], leg: 5 }, cloth: coat, legs: ramp("#3c3840"), boots: R.leather, bootTall: 9, sleeve: coat, arms: { kind: "sword", size: 0.72 },
      back: (d) => { const { cx, sh } = d.r; const s = d.stride; d.blob(C.wool, [[cx - 16, sh + 2], [cx - 9, sh - 6], [cx + 1, sh - 3], [cx + 1, sh + 9], [cx - 7, sh + 17], [cx - 17, sh + 13]]); d.limb(C.rope, [[cx - 7, sh - 6, 1.6], [cx - 9, sh + 16, 1.6]]); d.limb(R.leather, [[cx - 16, sh + 15, 5], [cx - 4, sh + 19, 5]]); d.limb(red, [[cx + 3, sh, 4], [cx - 9, sh - 7, 4.6], [cx - 18, sh - 6 + s * 2, 4.6], [cx - 25, sh - 12 + s * 3, 3]]); },
      mid: (d) => G.skirt(d, coat, { hem: d.r.hip + 8, flare: 3, open: true, folds: 2 }),
      body: (d) => { G.strap(d, R.leather, { w: 3 }); G.belt(d, R.leather); d.poly(C.paper, [[d.r.cx + 3, d.r.waist - 5], [d.r.cx + 6, d.r.waist - 6], [d.r.cx + 7, d.r.waist - 1], [d.r.cx + 4, d.r.waist]], { ...flat, edge: false }); },
      over: (d) => H.scarf(d, red),
      hat: (d) => { const { hx, hy, hr } = d.r; for (const [x, y, x2, y2] of [[1, -6.4, -10.6, -8.6], [-2, -4, -11.4, -4.4], [-3, -1, -9.6, 0.6]]) d.poly(d.l.hair, [[hx + x, hy + y - 1], [hx - hr - 1, hy + y - 2], [hx + x2, hy + y2], [hx - hr, hy + y + 1.6], [hx + x, hy + y + 1.4]], { grain: 0.2, edge: false }); },
    };
  },
  /** At your disposal, until it falls due. */
  sylvar: () => {
    const [coat, silk] = [ramp("#3c3a4a", 0.45), ramp("#7c8c88", 0.45)];
    return {
      rig: { hand: [18, -1], off: [-9, 7] }, cloth: coat, legs: C.soot, boots: ramp("#2c2830", 0.5), bootTall: 19, sleeve: coat, glove: ramp("#8c8478", 0.4), arms: { kind: "needle", metal: ramp("#b4bcc4", 0.6), trim: silk },
      back: (d) => { for (const [x, k] of [[-9, 0], [0, 3]]) d.poly(coat, [[36 + x, 46], [44 + x * 0.4, 46], [40 + x + k, 62], [32 + x * 1.3 + k - d.stride * 2, 79], [31 + x * 1.1, 62]]); },
      body: (d) => { const { cx, sh, waist } = d.r; d.poly(silk, [[cx - 1, sh + 1], [cx + 4, sh + 1], [cx + 2, sh + 8]], flat); d.seam(coat[4], [cx + 2, sh + 8], [cx + 2, waist]); for (const y of [9, 12]) d.dots(silk[4], [cx + 4, sh + y]); G.belt(d, C.soot, silk); for (const x of [-3, 0]) d.limb(R.steel, [[cx + x - 1, waist + 3, 1.6], [cx + x - 2, waist + 8, 1]], flat); d.poly(C.paper, [[cx - 4, sh + 5], [cx - 1, sh + 5], [cx - 1, sh + 9], [cx - 4, sh + 9]], { ...flat, edge: false }); },
      hat: (d) => H.brim(d, coat, silk, { wide: 13, lift: 5, tip: 4.4, droop: 0 }),
      over: (d) => { const { hx, hy, cx, sh } = d.r; d.poly(coat, [[cx - 6, sh + 4], [hx - 7, hy], [hx - 3, hy + 4], [hx - 1, sh + 4]]).poly(coat, [[hx + 2, sh + 4], [hx + 3, hy + 5], [hx + 6, hy + 1.6], [cx + 6, sh + 4]]); },
    };
  },
  /** Nine days under a fallen roof. */
  norri: () => {
    const [leather, wool] = [ramp("#6c4c34", 0.35), ramp("#4c5058", 0.35)];
    return {
      rig: { crouch: 1, lean: 2 }, cloth: wool, legs: C.soot, boots: C.hide, cuff: leather, sleeve: wool, glove: leather, arms: { kind: "pick", metal: R.iron }, above: 4, noHair: true, noEars: true,
      back: (d) => { const { cx, sh } = d.r; d.blob(leather, [[cx - 20, sh + 3], [cx - 13, sh - 3], [cx - 3, sh + 2], [cx - 5, sh + 17], [cx - 16, sh + 19], [cx - 22, sh + 13]]); G.ropeCoil(d, cx - 15, sh + 9, 6); d.limb(R.wood, [[cx - 9, sh + 6, 2.4], [cx - 19, sh - 14, 2.4]]); d.poly(R.iron, [[cx - 22, sh - 13], [cx - 16, sh - 17], [cx - 18, sh - 22], [cx - 25, sh - 21], [cx - 26, sh - 16]], { round: 2 }); },
      mid: (d) => G.skirt(d, leather, { hem: d.r.hip + 5, flare: 1, folds: 2 }),
      body: (d) => { G.strap(d, C.rope, { w: 3 }); G.belt(d, leather, C.tin); d.box(C.tin, d.r.cx + 3, d.r.waist + 2, 5, 4, flat); },
      hat: (d) => { // A candle in a lump of clay on a leather cap.
        const { hx, hy, hr } = d.r; d.limb(d.l.hair, [[hx - hr, hy, 3.4], [hx - hr - 2, hy + 8, 3]]); d.poly(leather, [[hx - hr - 1.4, hy + 1], [hx - hr - 1, hy - 5], [hx - 3, hy - 9], [hx + 3, hy - 9], [hx + hr + 1, hy - 4], [hx + hr + 3, hy - 2.4], [hx, hy - 2.6], [hx - 3, hy + 1]]); d.oval(C.linen, hx + 3.4, hy - 8, 2.2, 1.8, flat); const y = hy + (d.view ? 5 : 0); if (!d.view) d.box(C.linen, hx + 2.4, hy - 15, 3, 7, flat); else d.box(C.linen, hx + 2.6, hy - 11, 2.6, 3, flat); d.poly(R.fire, [[hx + 2, y - 16], [hx + 4, y - 22], [hx + 6, y - 16]], { ...flat, depth: 0 }); d.dots(R.fire[4], [at(hx + 4), at(y - 17)], [at(hx + 4), at(y - 18)]); d.shine(hx + 4, y - 16, 15, R.fire[2], 0.6); G.soil(d, C.soot, hy + 2, hy + 7, 4, 0.18);
      },
    };
  },
  /** It is not money that she owes. */
  vola: () => {
    const [coat, iron] = [ramp("#5a3c3c", 0.35), ramp("#626a74", 0.5)];
    return {
      rig: { off: [-19, 12], hand: [20, 6] }, cloth: coat, legs: ramp("#3a3434"), boots: C.soot, cuff: R.iron, bootTall: 14, sleeve: coat, glove: C.hide, arms: { kind: "lock", metal: iron, size: 1.1 },
      mid: (d) => G.skirt(d, coat, { hem: 73, flare: 3, open: true, folds: 2 }),
      body: (d) => { const { cx, sh, waist } = d.r; d.poly(C.linen, [[cx, sh + 2], [cx + 6, sh + 4], [cx + 3, sh + 11]], { ...flat, edge: false }); G.strap(d, R.leather, { w: 4 }); G.belt(d, C.soot, C.brass); d.chain(iron, [cx - 9, sh + 13], [cx, sh + 17], [cx + 10, sh + 11]); d.chain(iron, [cx - 8, waist + 2], [cx - 1, waist + 10], [cx + 7, waist + 2]); },
      over: (d) => { // The other hand is iron to the elbow.
        const [x, y] = d.r.off;
        d.limb(iron, [[x + 5, y - 17, 9], [x + 2, y - 5, 10]], { round: 2 }); d.box(C.brass, x - 3, y - 7, 10, 2, flat);
        d.blob(iron, [[x - 6, y - 4], [x + 1, y - 6], [x + 7, y - 3], [x + 7, y + 5], [x + 1, y + 8], [x - 6, y + 5]], { round: 2 }); for (const i of [-4, -1, 2, 5]) d.seam(iron[0], [x + i, y + 2], [x + i, y + 7]); for (const i of [-4, 0, 4]) d.dots(iron[4], [x + i, y + 1]);
        d.chain(iron, [x + 6, y - 14], [x - 3, y - 11], [x + 6, y - 8]);
      },
      hat: (d) => { const { hx, hy, hr } = d.r; d.fill(fray(blob(d.mask(), [hx, hy - 6.4], [hx - 3, hy - 10.6], [hx - hr - 3, hy - 12], [hx - hr - 7, hy - 8], [hx - hr - 8.4, hy + 1], [hx - hr - 5, hy - 2], [hx - hr - 3, hy - 7], [hx - hr + 1, hy - 6]), 2, 5), d.l.hair, { grain: 0.15 }); d.box(C.brass, hx - hr - 3, hy - 10, 2, 4, flat); },
    };
  },
  /** One red mitten. He has the other. */
  tamsin: () => {
    const [coat, wool, red] = [ramp("#485468", 0.4), ramp("#8c8070", 0.4), ramp("#b43c30", 0.5)];
    return {
      rig: { hip: 60, waist: 54, sh: 44, hy: 35.5, sw: 6, arm: 4.4, gait: 10, hr: 4.6, off: [-10, 9] }, cloth: coat, legs: ramp("#443c3c"), boots: R.fur, cuff: wool, bootTall: 11, sleeve: coat, bell: 1.4, offGlove: red, arms: { kind: "knife" },
      back: (d) => { for (const [x1, y1, x2, y2] of [[34, 62, 13, 36], [22, 66, 25, 31]]) { const out = limb(d.mask(), [x1, y1, 3], [(x1 + x2) / 2, (y1 + y2) / 2, 10], [x2 + (x1 - x2) * 0.15, y2 + (y1 - y2) * 0.15, 10], [x2, y2, 5]); const inner = limb(d.mask(), [(x1 * 3 + x2) / 4, (y1 * 3 + y2) / 4, 1], [(x1 + x2) / 2, (y1 + y2) / 2, 6], [x2 + (x1 - x2) * 0.15, y2 + (y1 - y2) * 0.15, 6], [x2 + (x1 - x2) * 0.1, y2 + (y1 - y2) * 0.1, 2]); d.fill(out, C.rope, flat); d.fill(inner, ramp("#2c242c"), mark); for (let i = 1; i < 6; i++) { const [mx, my] = [x2 + ((x1 - x2) * i) / 8, y2 + ((y1 - y2) * i) / 8]; d.seam(C.rope[1], [mx - 4, my], [mx + 4, my]); } } },
      mid: (d) => { G.skirt(d, coat, { hem: 74, flare: 4.6, open: true, folds: 3 }); },
      body: (d) => { d.line(wool, d.r.cx + 2, d.r.sh + 3, d.r.cx + 2, d.r.waist, 1); for (const y of [3, 6, 9]) d.box(R.wood, d.r.cx + 3, d.r.sh + y, 2, 1, mark); G.strap(d, R.leather, { w: 2, back: true }); G.belt(d, R.leather); d.limb(C.tin, [[d.r.cx - 1, d.r.waist + 2, 1.8], [d.r.cx + 1, d.r.waist + 9, 1.8]], flat); },
      hat: (d) => { const { hx, hy, hr } = d.r; for (const x of [-hr - 0.6, hr - 0.4]) if (x < 0) d.limb(wool, [[hx + x, hy, 4], [hx + x - 1, hy + 8, 3.4], [hx + x - 1, hy + 13, 1]], { grain: 0.2 }); d.blob(wool, [[hx - hr - 1.4, hy + 1], [hx - hr - 1, hy - 6], [hx, hy - 9.4], [hx + hr + 0.6, hy - 6], [hx + hr + 0.8, hy - 2], [hx, hy - 2.4], [hx - 3, hy + 1]], { grain: 0.15 }); d.limb(R.fur, [[hx - hr, hy - 3, 3], [hx + hr, hy - 3.6, 3]], { grain: 0.3 }); },
      over: (d) => H.scarf(d, ramp("#6c5c54")),
    };
  },
  /** The woman with the keys. */
  marra: () => {
    const [dress, apron, shawl] = [ramp("#4e444c", 0.35), ramp("#7c7468", 0.35), ramp("#6c3830", 0.4)];
    return {
      rig: { off: [-9, 6] }, cloth: dress, long: true, bare: 0.6, sleeve: dress, arms: {}, above: -3.4, bell: 0.4, noEars: false,
      mid: (d) => { G.skirt(d, dress, { hem: 80, flare: 4.4, folds: 4 }); d.poly(apron, [[d.r.cx - 4, d.r.waist], [d.r.cx + 5, d.r.waist], [d.r.cx + 7, 73], [d.r.cx - 5, 73]]); },
      body: (d) => { G.belt(d, R.leather); const { cx, waist } = d.r; const ring = ellipse(d.mask(), cx - 6, waist + 5, 3.4, 3.4).cut(ellipse(d.mask(), cx - 6, waist + 5, 1.8, 1.8)); d.fill(ring, R.iron, flat); for (const [x, y] of [[-10, 14], [-7, 16], [-4, 15]] as P[]) { d.line(C.brass, cx - 6 + (x + 7) * 0.4, waist + 8, cx + x, waist + y, 1); d.dots(C.brass[3], [cx + x + 1, waist + y], [cx + x + 1, waist + y - 2]); } G.mantle(d, shawl, { low: 10, wide: 2, torn: 2 }); },
      over: (d) => { const { hx, hy, sh } = d.r; d.limb(d.l.hair, [[hx - 5, hy + 2, 3.6], [hx - 4, sh + 3, 4], [hx - 1, sh + 10, 3.4], [hx - 1, sh + 15, 1.6]], { grain: 0.24 }); for (const y of [1, 5, 9]) d.dots(d.l.hair[0], [at(hx - 4 + y * 0.3), sh + y]); d.box(shawl, hx - 2.4, sh + 11, 3, 2, flat); },
      carry: (d, x, y) => { d.oval(ramp("#a04c40"), x, y, 2, 2.2, flat); d.dots("#d08070", [x, y - 1], [x + 1, y + 1]).dots("#6c2c2c", [x - 1, y + 1]); },
      near: (d) => { // She holds the shawl shut with the hand that went into the fire.
        const hx = d.r.hx; const sh = d.r.sh - 3.6; const burn = ramp("#a4584a", 0.4); const scar: Rgb[] = [[86, 34, 38], [206, 134, 112]];
        d.limb(shawl, [[hx + 9, sh + 13, 5], [hx + 4, sh + 8, 4.4]]); d.limb(dress, [[hx + 9, sh + 14, 5], [hx + 6, sh + 10, 4.4]]);
        d.blob(burn, [[hx + 6, sh + 9.6], [hx + 5.4, sh + 5.4], [hx + 2.4, sh + 4.6], [hx + 1.2, sh + 7], [hx + 2.2, sh + 10]], flat);
        [[5.2, -0.6], [6.7, -1.6], [8.2, -1.2], [9.6, 0.2]].forEach(([y, x]) => d.limb(burn, [[hx + 2.6, sh + y, 1.7], [hx + x, sh + y + 0.5, 1.3]], flat));
        d.limb(burn, [[hx + 4.4, sh + 5, 1.8], [hx + 1.6, sh + 3.4, 1.4]], flat);
        d.seam(scar[1], [hx + 3, sh + 5.6], [hx + 4.4, sh + 7.4]).seam(scar[0], [hx + 4, sh + 6], [hx + 5, sh + 8.6]).seam(scar[1], [hx + 3, sh + 8], [hx + 4, sh + 9.2]);
      },
      front: (d) => { const [x, y] = d.r.hand; // A small wooden bird.
        d.limb(R.wood, [[x - 1, y - 3, 3.4], [x + 2, y - 4, 2.4]], flat); d.dots(R.wood[4], [x + 4, y - 5]).dots(R.wood[1], [x - 3, y - 4], [x - 4, y - 5]); },
    };
  },
};
