import type { Outfit } from "./dress";
import type { OriginId } from "./face";
import * as G from "./garb";
import * as H from "./heads";
import type { Look } from "./look";
import { C, R } from "./palette";
import { blob, ellipse, fray, ramp, type Ramp, type Rgb } from "./px";
import { GROUND, type P, type Rig } from "./rig";

const flat = { round: undefined, depth: 1 } as const;
const mark = { round: undefined, depth: 0, edge: false, rim: false } as const;
const shin = (r: Rig) => r.hip + (GROUND - r.hip) * 0.62;
const at = (n: number) => Math.round(n);
/** The chosen colour, with the winters it has been through. */
export const worn = (c: Ramp, t = 0.3): Ramp => c.map((x) => x.map((v, i) => Math.round(v + ([52, 44, 50][i] - v) * t)) as Rgb) as Ramp;

/** What the keeper was before the songs. Seven outlines nobody else in the hall has. */
export const KEEPER_DRESS: Record<OriginId, (l: Look) => Outfit> = {
  /** An army coat, and a clean square where the badge was. */
  deserter: (l) => {
    const coat = worn(l.garb[1], 0.18);
    const cloth = C.linen;
    return {
      cloth, legs: worn(l.garb[2], 0.1), boots: C.hide, bootTall: (GROUND - 57) * 0.55, sleeve: coat, bell: 1.4, glove: C.linen, offGlove: l.skin, arms: { kind: "halberd", metal: R.steel, trim: coat },
      back: (d) => { const { cx, lean, sw, hip, sh } = d.r; const s = d.stride * 2; d.fill(fray(blob(d.mask(), [cx - sw + 1, sh + 6], [cx + 2, hip - 4], [cx + 3, GROUND - 14], [cx - sw - 6 - s, GROUND - 12], [cx - sw - 4, hip]), 9, 4, 2), G.flat(coat, 1).map((c, i) => (i < 1 ? coat[0] : c)) as Ramp); d.limb(C.wool, [[cx + lean - sw - 1, sh + 13, 6], [cx + lean - sw - 1, sh + 3, 6.4], [cx + lean, sh - 2, 5]]); d.line(C.rope, cx - sw - 4, sh + 9, cx - sw + 2, sh + 9, 1); },
      mid: (d) => G.skirt(d, coat, { hem: shin(d.r) - 4, flare: 4, open: true, folds: 3, torn: 8, seed: 7 }),
      body: (d) => {
        const { cx, sw, sh, waist, ww } = d.r;
        d.poly(coat, [[cx - sw, sh + 2], [cx - 2, sh], [cx + 1, waist + 1], [cx - ww - 1, waist + 1]]).poly(coat, [[cx + sw, sh + 2], [cx + 4, sh], [cx + 3, waist + 1], [cx + ww + 1, waist + 1]]);
        G.strap(d, R.leather, { w: 2 }); G.belt(d, R.leather, R.iron); G.pouch(d, cx - ww - 2, waist + 2, C.hide);
        const [x, y] = [at(cx + 4), at(sh + 6)]; d.box(G.flat(coat, 4), x, y, 4, 5, mark).dots(C.linen[4], [x, y - 1], [x + 3, y - 1], [x + 4, y + 2], [x - 1, y + 5]).dots(coat[0], [x + 4, y + 5], [x - 1, y]);
      },
      over: (d) => { const { hx, hr, cx, sh, sw } = d.r; const y = l.race === "halforc" ? sh + 2 : sh; d.poly(coat, [[cx - sw + 2, y + 4], [hx - hr - 3, y - 6], [hx - hr + 1, y - 1], [hx - 1, y + 5]]).poly(coat, [[hx + 1, y + 5], [hx + hr - 1, y], [hx + hr + 2, y - 3], [cx + sw, y + 4]]); d.dots(C.brass[3], [at(hx - hr + 1), y + 2]); },
      front: (d) => { const [x, y] = d.r.hand; for (const i of [-4, -6]) d.line(C.linen, x + i, y - 3, x + i - 1, y + 2, 1); },
    };
  },
  /** He dug for whoever died, and lit himself there and back. */
  sexton: (l) => {
    const coat = ramp("#40383c", 0.35);
    const cape = worn(l.garb[1], 0.35);
    return {
      cloth: coat, legs: C.soot, boots: C.hide, sleeve: coat, bell: 1, glove: C.hide, arms: { kind: "spade", metal: R.iron },
      mid: (d) => { G.skirt(d, coat, { hem: shin(d.r) + 5, flare: 5, open: true, folds: 3 }); G.soil(d, ramp("#6c5038"), shin(d.r) - 2, GROUND, 6, 0.8); },
      body: (d) => { const { cx, waist, ww, sh } = d.r; G.belt(d, R.leather, R.iron); G.mantle(d, cape, { low: 12, wide: 3 }); d.chain(R.iron, [cx - d.r.sw, sh + 5], [cx + 1, sh + 12], [cx + d.r.sw, sh + 6]); d.chain(R.iron, [cx - ww, waist + 1], [cx, waist + 6], [cx + ww, waist + 1]); G.key(d, cx + ww - 1, waist + 3, 8, C.brass); },
      carry: (d, x, y) => { d.chain(R.iron, [x, y], [x, y + 3]); G.lantern(d, x, Math.min(y + 7, GROUND - 10), 1.35); },
      hat: (d) => H.brim(d, C.soot, cape, { wide: d.r.hr + 9.5, lift: 6, tip: d.r.hr - 0.6, droop: 1.6 }),
    };
  },
  /** Somebody else's deer. */
  poacher: (l) => {
    const [hide, cloth] = [ramp("#66503c", 0.35), worn(l.garb[0], 0.15)];
    return {
      rig: { crouch: l.race === "dwarf" ? 1 : 3, lean: l.race === "halforc" ? 1 : 2 }, cloth, legs: worn(l.garb[2], 0.1), boots: C.hide, cuff: R.fur, bootTall: 13, sleeve: cloth, glove: hide, noHair: true, noEars: l.race !== "elf", arms: { kind: "longbow" },
      back: (d) => { // Quiver high on the shoulder, fletchings up.
        const { cx, sw, sh, lean } = d.r; const [x, y] = [cx + lean - sw, sh]; for (const [i, k] of [[-7, -11], [-4, -13], [-1, -12], [-9, -8]]) { d.limb(C.linen, [[x + i * 0.5 - 1, y + 1, 1], [x + i, y + k, 1]], { ...flat, depth: 0 }); d.limb(l.garb[1], [[x + i * 0.95, y + k + 3, 2.6], [x + i * 1.05, y + k - 1, 1.6]], flat); } d.limb(hide, [[x - 3, y - 1, 7], [x + 3, y + 15, 5.4]]); d.box(R.fur, x - 7, y - 2, 8, 2, flat);
        d.limb(R.fur, [[x + 1, y + 4, 7], [x - 5, y + 17, 8], [x - 6, y + 23, 5]], { grain: 0.3 }); },
      mid: (d) => G.skirt(d, cloth, { hem: d.r.hip + 8, flare: 2.6, open: true, torn: 2, folds: 2 }),
      body: (d) => { const { cx, waist, ww } = d.r; G.strap(d, R.leather, { w: 2 }); G.belt(d, R.leather, R.bone);
        for (const [x, y, r] of [[-ww - 2, 6, 3.4], [-ww + 2, 8, 3]]) { const m = ellipse(d.mask(), cx + x, waist + y, r, r + 1).cut(ellipse(d.mask(), cx + x, waist + y, r - 1, r)); d.fill(m, C.brass, { ...flat, depth: 0 }); }
        const hx = cx + ww + 1; d.limb(R.fur, [[hx, waist + 2, 2], [hx + 1, waist + 7, 4], [hx + 1, waist + 12, 3.4]], { grain: 0.2 }); d.limb(R.fur, [[hx + 0.6, waist + 13, 2], [hx - 1, waist + 17, 1.4]], flat).limb(R.fur, [[hx + 1.6, waist + 13, 2], [hx + 3, waist + 17, 1.4]], flat); },
      hat: (d) => { H.hood(d, hide, { peak: 1, cowl: 2 }); const { hx, hy, hr, hh } = d.r; const m = ellipse(d.mask(), hx + 1, hy + 0.4, hr + 1.8, hh + 1.6).cut(ellipse(d.mask(), hx + 1.6, hy + 0.8, hr - 0.4, hh - 0.6)); d.fill(m, ramp("#9c8468", 0.4), { ...flat, grain: 0.35 }); },
    };
  },
  /** Bundles, bones and what the crows left. */
  witch: (l) => {
    const [main, trim] = [worn(l.garb[0], 0.25), worn(l.garb[1], 0.35)];
    return {
      cloth: main, long: true, bell: 3, arms: { kind: "crook", trim }, sleeve: main,
      mid: (d) => { G.skirt(d, worn(l.garb[2], 0.1), { hem: GROUND - 1, flare: 5, folds: 4, torn: 1 }); G.skirt(d, main, { hem: shin(d.r) - 1, flare: 5.4, folds: 4, torn: 7, seed: 13 }); },
      body: (d) => {
        const { cx, waist, ww, hw } = d.r; G.belt(d, C.rope);
        for (const [x, c, n] of [[-hw - 2, C.moss, 9], [-hw + 2, ramp("#6c5c7c", 0.4), 8], [hw - 1, C.straw, 9]] as [number, Ramp, number][]) { d.limb(C.rope, [[cx + x * 0.8, waist + 1, 1], [cx + x, waist + 4, 1]], { ...flat, depth: 0 }); d.fill(fray(blob(d.mask(), [cx + x - 1, waist + 4], [cx + x + 1.4, waist + 4], [cx + x + 3, waist + n + 2], [cx + x - 3, waist + n + 2]), 3, x + 20), c, { ...flat, grain: 0.35 }); }
        d.limb(R.bone, [[cx - ww + 5, waist + 2, 1.4], [cx - ww + 5, waist + 7, 1.4]], flat);
        G.mantle(d, trim, { low: 11, wide: 3, torn: 5, grain: 0.18 });
      },
      hat: (d) => { // A shawl over the crown, feathers at the nape, a crow's skull at the brow.
        const { hx, hy, hr, hh } = d.r;
        for (const [x, y] of [[-15, -13], [-17, -7], [-10, -17], [-17, -1]] as P[]) d.poly(C.soot, [[hx - hr + 1, hy - 1], [hx - hr + 1 + x * 0.5 - 1.6, hy + y * 0.5 - 1.4], [hx - hr + 1 + x, hy + y], [hx - hr + 1 + x * 0.5 + 1.6, hy + y * 0.5 + 1.8]], flat).seam(C.soot[4], [hx - hr, hy - 1], [hx - hr + x * 0.8, hy + y * 0.8]);
        d.blob(main, [[hx - hr - 2, hy + hh], [hx - hr - 2, hy - 3], [hx - 2, hy - hh - 2.4], [hx + hr - 1, hy - hh], [hx + hr, hy - 4], [hx, hy - 4], [hx - 2.4, hy + 2], [hx - 2, hy + hh + 2]]);
        const y = at(hy - hh * 0.62); d.poly(C.horn, [[hx - 2, y - 1.6], [hx + 2, y - 2.4], [hx + 5, y - 1], [hx + hr + 4, y + 3], [hx + 4, y + 1.4], [hx - 1, y + 1.4]], flat); d.dots("#1a1018", [at(hx + 1), y], [at(hx + 2), y], [at(hx + 2), y - 1], [at(hx + 5), y + 1]);
      },
    };
  },
  /** Every lamp on the road, every dusk, until there was nobody to light them for. */
  lamplighter: (l) => {
    const coat = ramp("#3e383e", 0.4);
    const scarf = worn(l.garb[1], 0.1);
    return {
      cloth: coat, legs: C.soot, boots: C.hide, sleeve: coat, bell: 1, glove: C.hide, arms: { kind: "lamppole" },
      back: (d) => { // A short ladder with hooks to hang it from a bracket.
        const { cx, lean, sw, sh, hip } = d.r; const x = cx + lean - sw - 3; const top = sh - 17; const end = Math.min(hip + 13, GROUND - 4);
        for (const i of [-4, 4]) { d.limb(R.wood, [[x + i + 3, end, 2.2], [x + i - 2, top, 2.2]], flat); d.limb(R.iron, [[x + i - 2, top, 2], [x + i - 3, top - 4, 2], [x + i - 7, top - 4, 1.8], [x + i - 8, top - 1, 1.4]], flat); }
        for (let y = top + 4; y < end - 1; y += 6) { const k = ((y - top) / (end - top)) * 5 - 2; d.limb(R.wood, [[x - 4 + k, y, 2], [x + 4 + k, y, 2]], flat); }
      },
      mid: (d) => { G.skirt(d, coat, { hem: shin(d.r) + 4, flare: 4, open: true, folds: 3 }); },
      body: (d) => { const { cx, waist, ww, sh } = d.r; for (const y of [3, 7, 11]) d.dots(C.brass[3], [cx - 2, sh + y], [cx + 4, sh + y]); G.belt(d, R.leather, C.brass); d.box(C.brass, cx - ww - 3, waist + 2, 4, 6, { round: 2 }); d.limb(C.linen, [[cx + ww - 1, waist + 2, 2.4], [cx + ww, waist + 9, 2]], flat); G.mantle(d, worn(l.garb[0], 0.4), { low: 8, wide: 2 }); },
      hat: (d) => { const { hx, hy, hr, hh } = d.r; d.poly(coat, [[hx - hr - 1, hy - 2], [hx - hr - 2, hy - hh - 1], [hx - 2, hy - hh - 3.4], [hx + hr + 1, hy - hh - 1.4], [hx + hr + 0.6, hy - 3]]); d.box(l.garb[1], hx - hr - 1, hy - 4, hr * 2 + 2, 2, flat); d.poly(C.soot, [[hx + 2, hy - 3.4], [hx + hr + 1, hy - 3.4], [hx + hr + 5, hy - 1], [hx + 3, hy - 1.4]], flat); d.oval(C.brass, hx + 3, hy - 6, 1.2, 1.2, flat); },
      over: (d) => { H.scarf(d, scarf, { tail: 13 }); G.soil(d, C.soot, d.r.hy + 1, d.r.hy + 7, 8, 0.2); d.shine(d.r.hand[0] + 9, d.r.hand[1] - 34, 26, R.fire[2], 0.5); },
    };
  },
  /** Played at weddings, mostly. */
  fiddler: (l) => {
    const [coat, trim] = [worn(l.garb[0], 0.12), l.garb[1]];
    return {
      rig: { lean: 1, gait: l.race === "dwarf" ? 16 : 17 }, cloth: C.linen, legs: worn(l.garb[2], 0.1), boots: R.leather, bootTall: 12, cuff: trim, sleeve: coat, bell: 2.4, arms: { kind: "fiddle" },
      back: (d) => { const { cx, hip, sw, sh } = d.r; const s = d.stride * 2; for (const [x, w] of [[-9, 0], [-2, 2]]) d.poly(coat, [[cx + x * 0.5 - 3, hip - 8], [cx + x * 0.5 + 6, hip - 8], [cx + x + 4 + w, shin(d.r) + 6], [cx + x - 4 - s, GROUND - 3], [cx + x - 5 - s, shin(d.r)]]); // The case, slung low.
        d.limb(C.soot, [[cx - sw + 1, sh + 2, 5], [cx - sw - 5, sh + 12, 6], [cx - sw - 8, sh + 20, 9], [cx - sw - 9, sh + 24, 8]]); d.dots(C.brass[4], [at(cx - sw - 5), at(sh + 14)], [at(cx - sw - 8), at(sh + 22)]); },
      mid: (d) => G.skirt(d, coat, { hem: shin(d.r) - 1, flare: 5, open: true, folds: 2, trim }),
      body: (d) => {
        const { cx, lean, sw, sh, waist, ww } = d.r;
        d.poly(coat, [[cx + lean - sw, sh + 2], [cx + lean - 2, sh], [cx, waist + 1], [cx - ww - 1, waist + 1]]).poly(coat, [[cx + lean + sw, sh + 2], [cx + lean + 5, sh], [cx + 4, waist + 1], [cx + ww + 1, waist + 1]]); G.belt(d, trim, C.brass); G.strap(d, R.leather, { w: 1 });
        G.patches(d, trim, [cx - ww - 2, d.r.hip + 5, 4, 4]); G.patches(d, C.wool, [cx + ww + 1, d.r.hip + 8, 4, 4], [cx - sw + 1, sh + 7, 3, 4]); G.patches(d, C.moss, [cx - 4, shin(d.r) - 5, 3, 3]);
      },
      over: (d) => { const { cx, lean, sw, sh } = d.r; H.scarf(d, trim); for (const [k, c] of [[0, trim], [3, C.linen]] as [number, Ramp][]) d.limb(c, [[cx + lean - sw + 1, sh + 4, 2], [cx - sw - 4, sh + 10 + k, 2], [cx - sw - 7 - k - d.stride, sh + 17 + k, 1.6]], flat); },
      hat: (d) => { const { hx, hy, hr } = d.r; H.brim(d, C.hide, trim, { wide: hr + 5, lift: 6, tip: hr - 1, crook: 1, droop: -1 }); d.limb(R.bone, [[hx - 1, hy - 5, 2], [hx - hr - 4, hy - 14, 3], [hx - hr - 11, hy - 16, 2.4], [hx - hr - 15, hy - 12, 1]], flat); d.seam(R.bone[1], [hx - 2, hy - 6], [hx - hr - 4, hy - 14], [hx - hr - 12, hy - 15]); },
    };
  },
  /** The one in the song. The tunic used to hang straight. */
  sellsword: (l) => {
    const [tunic, cloak] = [worn(l.garb[0], 0.1), ramp("#5a4030", 0.4)];
    return {
      rig: l.race === "human" ? { sw: 10, ww: 8.4, hw: 8, arm: 6 } : { arm: 6 }, belly: l.fem ? 0 : 3, cloth: tunic, legs: ramp("#4a4036", 0.35), boots: R.leather, bootTall: (GROUND - 57) * 0.6, bare: 0.7, sleeve: tunic, glove: R.leather, offGlove: R.leather, cuff: R.leather, arms: { kind: "greatsword", metal: ramp("#a8b0b4", 0.6), trim: C.brass },
      back: (d) => G.cape(d, cloak, { hem: shin(d.r) + 2, wide: 5, torn: 4, blow: 2 }),
      mid: (d) => { G.skirt(d, tunic, { hem: d.r.hip + 10, flare: 3, open: true, folds: 3, torn: 2 }); },
      body: (d) => { const { cx, sh, waist, ww } = d.r; d.poly(l.skin, [[cx - 1, sh], [cx + 5, sh], [cx + 2.6, sh + 6]], { ...flat, edge: false }); G.strap(d, R.leather, { w: 3 }); for (const [x, y] of [[-2, 7], [1.5, 11]]) d.box(C.brass, cx + x, sh + y, 3, 3, flat); d.box(R.leather, cx - ww - 2, waist - 1, ww * 2 + 4, 5, { round: 2 }); d.box(C.brass, cx, waist - 2, 5, 6, flat); G.pouch(d, cx - ww - 1, waist + 4, C.hide, 1.2); },
      over: (d) => { const { cx, sh, sw } = d.r; d.blob(cloak, [[cx - sw - 3, sh + 9], [cx - sw - 2, sh - 1], [cx - 2, sh - 2], [cx + 6, sh], [cx + 1, sh + 4], [cx - 3, sh + 9]]); d.oval(C.brass, cx + 4, sh + 1.6, 2, 2, { round: 2 }); },
      hat: (d) => { const { hx, hy, hr, hh } = d.r; if (l.hairStyle === 5) return; for (const [x, y] of [[-hr - 1, -3], [-hr + 1, -hh], [0, -hh - 1.4], [hr - 1, -hh + 0.4]]) d.poly(l.hair, [[hx + x - 1.6, hy + y + 3], [hx + x - 1, hy + y - 1.4], [hx + x + 2, hy + y + 2.4]], { grain: 0.2, edge: false }); },
    };
  },
};
