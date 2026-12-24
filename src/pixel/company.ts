import type { CompanyId } from "../content/company";
import type { Outfit } from "./dress";
import * as G from "./garb";
import * as H from "./heads";
import type { Look } from "./look";
import { C, R } from "./palette";
import { ramp } from "./px";
import type { P, Pen } from "./rig";

const flat = { round: undefined, depth: 1 } as const;
const mark = { round: undefined, depth: 0, edge: false, rim: false } as const;
const at = (n: number) => Math.round(n);
/** What the dark left where it touched. */
const DEAD = ramp("#2c2a34", 0.5);
const moustache = (d: Pen, wide: number, curl = 0) => {
  const { hx, hy, hh } = d.r;
  const y = hy + hh * 0.46;
  d.limb(d.l.hair, [[hx + 1.8 - wide, y + 1 + curl, 0.9], [hx + 1.8, y - 0.2, 1.3], [hx + 1.8 + wide * 0.8, y + 1 + curl, 0.9]], { ...flat, edge: false });
};
const chinTuft = (d: Pen, long: number) => {
  const { hx, hy, hh } = d.r;
  d.poly(d.l.hair, [[hx + 0.4, hy + hh - 1.4], [hx + 3.4, hy + hh - 1.4], [hx + 2.2, hy + hh + long]], { ...flat, edge: false });
};

/** The old party and the visitors. See content/company.ts. */
export const COMPANY_DRESS: Record<string, (l: Look) => Outfit> = {
  /** A black coat with one empty-looking sleeve, and the arm in it is not empty. */
  kirel: () => {
    const [cloak, coat] = [ramp("#2c2832", 0.4), ramp("#3a363e", 0.35)];
    return {
      rig: { sw: 7, ww: 4.8, arm: 4.2, lean: 1, off: [-6, -4] }, cloth: coat, legs: C.soot, boots: ramp("#2c2628", 0.4), bootTall: 17, sleeve: coat, offSleeve: DEAD, offGlove: DEAD, glove: C.hide, arms: { kind: "dagger", metal: ramp("#8c949c", 0.6), trim: C.soot },
      back: (d) => G.cape(d, cloak, { hem: 78, wide: 4, torn: 4, blow: 1 }),
      mid: (d) => G.skirt(d, coat, { hem: 72, flare: 2.6, open: true, folds: 2 }),
      body: (d) => { const { cx, sh, waist } = d.r; d.seam(coat[4], [cx + 2, sh + 5], [cx + 2, waist - 1]); G.belt(d, R.leather, R.iron); G.strap(d, C.hide, { w: 2 }); for (const x of [2, 5]) d.limb(R.steel, [[cx + x, waist + 3, 1.6], [cx + x + 0.6, waist + 7, 1]], flat); },
      over: (d) => { // The cowl is down. The dead arm hangs in a loop of cloth.
        const { cx, sh, hx, hr } = d.r; G.mantle(d, cloak, { low: 9, wide: 2, torn: 2 }); d.blob(cloak, [[hx - hr - 4, sh + 3], [hx - hr - 2, sh - 4], [hx - 1, sh - 1], [hx + hr, sh - 1], [hx + hr + 2, sh + 3], [hx, sh + 5]]); d.limb(C.linen, [[cx + 4, sh + 1, 2], [cx - 3, sh + 12, 2.6], [cx - 9, sh + 12, 2]], flat);
        d.limb(DEAD, [[cx - 8, sh + 9, 4.4], [cx + 1, sh + 12, 4]]); for (const [x, y] of [[1, 11], [3, 12], [2, 13.6]] as P[]) d.limb(DEAD, [[cx + x, sh + y, 1.6], [cx + x + 3, sh + y + 0.6, 1.2]], flat); d.dots("#7fb8b0", [at(cx - 4), at(sh + 10)], [at(cx - 1), at(sh + 12)], [at(cx - 6), at(sh + 9)]);
      },
      hat: (d) => { moustache(d, 2, 0.6); const { hx, hy, hr } = d.r; d.poly(d.l.hair, [[hx - hr, hy - 2], [hx - hr - 1.6, hy + 4], [hx - hr + 1, hy + 3], [hx - hr + 2, hy - 1]], { grain: 0.2, edge: false }); },
    };
  },
  /** Blue and gold and too bright for this road. She does it on purpose, and you would know the sleeve anywhere. */
  aeris: (l) => {
    const [blue, red, gold] = [ramp("#2c5c8c", 0.5), ramp("#7c2c30", 0.45), ramp("#c89a44", 0.6)];
    return {
      rig: { off: [-6, 4], hand: [9, 1] }, cloth: blue, long: true, sleeve: blue, bell: 3, arms: {},
      back: (d) => { G.cape(d, red, { hem: 74, wide: 3, blow: 2 }); },
      mid: (d) => { G.skirt(d, blue, { hem: 81, flare: 6, folds: 5, trim: gold }); },
      body: (d) => { const { cx, sh, waist } = d.r; d.poly(l.skin, [[cx - 2, sh], [cx + 5, sh], [cx + 2, sh + 6]], { ...flat, edge: false }); d.seam(gold[3], [cx - 3, sh], [cx + 2, sh + 7]).seam(gold[3], [cx + 6, sh], [cx + 2, sh + 7]); d.seam(gold[2], [cx + 2, sh + 7], [cx + 2, waist]); G.belt(d, gold, red); },
      hat: (d) => { // Half of her is elf, and it is this half.
        const { hx, hy, hr, sh } = d.r; const x = d.view ? hx - hr * 0.6 : at(hx - 2);
        for (const [dx, dy, w] of [[-1, 6, 4], [-3, 12, 4.4], [-1, 18, 3.4]]) d.oval(l.hair, hx - hr + dx, hy + dy, w * 0.7, w * 0.8, { grain: 0.25 });
        d.limb(l.hair, [[hx - hr, hy, 3], [hx - hr - 1, sh + 4, 3.6], [hx - hr + 1, sh + 12, 2.4]], { grain: 0.25 });
        d.poly(l.skin, [[x + 1, hy + 2], [x - 1, hy + 2], [x - 5, hy - 3.4], [x + 0.6, hy - 1]], flat); d.dots(gold[4], [at(x), at(hy + 3)]);
      },
      over: (d) => { const { cx, sh, sw } = d.r; d.limb(red, [[cx - sw - 1, sh + 3, 5], [cx - sw + 1, sh + 9, 5]]); d.limb(gold, [[cx - sw - 1, sh + 7, 1.4], [cx - sw + 4, sh + 1, 1.4]], flat); },
      front: (d) => { // The lute.
        const { cx, waist } = d.r; const w = ramp("#b07838", 0.5); d.limb(R.wood, [[cx + 2, waist + 1, 2.4], [cx + 17, waist - 16, 2]]); d.limb(R.wood, [[cx + 17, waist - 16, 2.4], [cx + 15, waist - 20, 2]], flat);
        d.oval(w, cx - 1, waist + 5, 7, 6, { round: 2 }); d.oval(ramp("#3a2420"), cx + 0.6, waist + 3.4, 1.8, 1.8, mark); d.seam(C.linen[4], [cx - 4, waist + 8], [cx + 16, waist - 15]); d.limb(l.skin, [[cx + 6, waist + 5, 3], [cx + 3, waist + 5, 2.4]], flat); d.limb(l.skin, [[cx + 11, waist - 8, 2.6], [cx + 12, waist - 10, 2]], flat);
      },
    };
  },
  /** Noon, beaten into a breastplate. */
  braneth: (l) => {
    const [plate, gold, red] = [ramp("#98a0a0", 0.55), ramp("#dca438", 0.65), ramp("#94382c", 0.4)];
    const sun = (d: Pen, x: number, y: number, r: number) => {
      for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + 0.2; d.poly(gold, [[x + Math.cos(a - 0.4) * r * 0.7, y + Math.sin(a - 0.4) * r * 0.7], [x + Math.cos(a) * r * 1.9, y + Math.sin(a) * r * 1.9], [x + Math.cos(a + 0.4) * r * 0.7, y + Math.sin(a + 0.4) * r * 0.7]], flat); }
      d.oval(gold, x, y, r, r, { round: 2 });
    };
    return {
      cloth: plate, legs: plate, boots: R.leather, cuff: plate, sleeve: ramp("#7c6c44", 0.4), glove: R.leather, arms: { kind: "hammer", metal: ramp("#a4a8ac", 0.6), trim: gold },
      mid: (d) => { G.mail(d, R.iron, 77); d.poly(red, [[d.r.cx - 5, d.r.waist], [d.r.cx + 6, d.r.waist], [d.r.cx + 6, 79], [d.r.cx - 5, 79]]); d.seam(gold[2], [d.r.cx - 5, 78], [d.r.cx + 6, 78]); },
      body: (d) => { G.plate(d, plate, gold, { tasset: 4, ridge: false }); G.belt(d, R.leather, gold); G.pouch(d, d.r.cx - 11, d.r.waist + 1); },
      over: (d) => { G.pauldron(d, plate, -1, 2.6, gold); if (!d.view) sun(d, d.r.cx - 5, d.r.sh + 8, 1.8); else sun(d, d.r.hx - 9, d.r.sh + 7, 2); },
      front: (d) => G.pauldron(d, plate, 1, 2.2, gold),
      hat: (d) => { const { hx, hy, hr } = d.r; d.limb(l.hair, [[hx - hr + 0.6, hy - 1, 2.4], [hx - hr, hy + 3, 3]], { grain: 0.2 }); },
    };
  },
  /** Seven hundred winters, and a blue flame that has never been out. */
  solira: () => {
    const [gown, robe, gold] = [ramp("#5a4064", 0.4), ramp("#2c3c60", 0.45), ramp("#b89048", 0.6)];
    return {
      cloth: robe, long: true, bell: 4, sleeve: robe, arms: { kind: "staff", metal: ramp("#4a9cf0", 0.8), trim: gold },
      back: (d) => { G.cape(d, robe, { hem: 81, wide: 6, blow: 3 }); d.shine(d.r.hand[0], d.r.hand[1] - 34, 24, ramp("#4a9cf0", 0.8)[2], 0.45); },
      mid: (d) => { G.skirt(d, robe, { hem: 81, flare: 5, folds: 4 }); d.poly(gown, [[d.r.cx - 1, d.r.waist], [d.r.cx + 4, d.r.waist], [d.r.cx + 6, 80], [d.r.cx - 2, 80]]); },
      body: (d) => { const { cx, sh, waist } = d.r; d.poly(gown, [[cx - 2, sh], [cx + 5, sh], [cx + 4, waist], [cx - 1, waist]]); G.belt(d, R.leather, gold); G.mantle(d, robe, { low: 9, wide: 2, trim: gold }); d.oval(gold, cx + 1.6, sh + 2, 1.8, 1.8, { round: 2 }); },
      over: (d) => { const { hx, hr, hy, sh } = d.r; for (const [x, k] of [[-hr + 0.4, -1], [hr - 0.6, 0.6]]) d.limb(d.l.hair, [[hx + x, hy + 3, 2.4], [hx + x + k, sh + 5, 3], [hx + x + k * 2, sh + 14, 1.6]], { grain: 0.24 }); },
    };
  },
  /** He carried everything they owned up nine mountains, and sold most of it at the top. */
  mavren: () => {
    const [apron, shirt, iron] = [ramp("#6a452c", 0.4), ramp("#b8a884", 0.4), ramp("#666058", 0.5)];
    return {
      rig: { sw: 9.6, ww: 7.8, hw: 7.6, arm: 6 }, belly: 2, cloth: shirt, legs: ramp("#483a34"), boots: R.leather, bare: 0.55, sleeve: shirt, arms: {},
      back: (d) => { // The shop, folded up.
        const { cx, sh } = d.r; d.box(R.wood, cx - 21, sh - 6, 13, 26); d.box(C.hide, cx - 22, sh - 9, 15, 5, flat); d.limb(C.wool, [[cx - 21, sh - 12, 6], [cx - 8, sh - 13, 6]], { grain: 0.2 }); for (const [y, c] of [[-1, R.cold], [4, R.blood], [9, C.moss]] as const) d.box(c, cx - 20, sh + y, 3, 4, flat); G.scroll(d, cx - 24, sh + 18, cx - 24, sh - 2, 3); d.limb(R.iron, [[cx - 23, sh + 12, 2], [cx - 26, sh + 17, 4]], flat);
      },
      mid: (d) => { G.skirt(d, apron, { hem: 72, flare: 1.6, folds: 2 }); },
      body: (d) => { const { cx, sh, waist } = d.r; d.poly(apron, [[cx - 6, sh + 5], [cx + 6, sh + 5], [cx + 8, waist], [cx - 8, waist]]); d.limb(apron, [[cx - 5, sh + 6, 2], [cx - 6, sh, 2]], flat).limb(apron, [[cx + 5, sh + 6, 2], [cx + 5, sh, 2]], flat); G.belt(d, R.leather, C.brass); G.pouch(d, cx + 5, waist + 2); G.pouch(d, cx - 9, waist + 2, C.hide, 1.2); },
      over: (d) => G.pauldron(d, iron, -1, 2.4, R.leather),
      carry: (d, x, y) => { d.poly(ramp("#4c8c7c", 0.6), [[x - 2, y - 3], [x + 2, y - 3], [x + 3, y + 4], [x - 3, y + 4]], { round: 2 }); d.box(C.rope, x - 1, y - 6, 2, 3, flat); },
      hat: (d) => { const { hx, hy, hr } = d.r; d.limb(d.l.hair, [[hx - hr + 0.6, hy - 2, 2], [hx - hr + 0.4, hy + 3, 2.6]], { grain: 0.2 }); },
    };
  },
  /** The Crown, to a height of five foot four. */
  oswald: () => {
    const [coat, doublet, gold, black] = [ramp("#7c2c28", 0.45), ramp("#2c3a54", 0.4), ramp("#dcae44", 0.65), ramp("#25222c", 0.4)];
    return {
      rig: { sw: 9.6, ww: 10, hw: 9.4, arm: 5.8, hy: 30.5, sh: 40, hr: 6.2, hand: [17, 4] }, belly: 6, cloth: doublet, legs: black, boots: black, bootTall: 8, sleeve: doublet, arms: {},
      back: (d) => G.cape(d, coat, { hem: 77, wide: 5 }),
      mid: (d) => { G.skirt(d, doublet, { hem: 66, flare: 2, folds: 3 }); const { cx, waist } = d.r; for (const s of [-1, 1]) d.poly(coat, [[cx + s * 6, waist - 2], [cx + s * 10, waist - 1], [cx + s * 13, 77], [cx + s * 5, 77]]); },
      body: (d) => { const { cx, sh, waist, sw } = d.r; for (const y of [5, 9, 13]) d.dots(gold[3], [at(cx + 2), at(sh + y)]); G.belt(d, R.leather, gold); for (const s of [-1, 1]) d.poly(coat, [[cx + s * 4, sh], [cx + s * (sw + 1), sh + 2], [cx + s * (sw + 2), sh + 8], [cx + s * 8, waist], [cx + s * 5, waist]]); },
      over: (d) => { const { cx, sh, sw } = d.r; for (const s of [-1, 1]) d.oval(coat, cx + s * sw, sh + 5, 4.4, 5, { round: 2 }); d.chain(gold, [cx - 6, sh + 1], [cx - 3, sh + 8], [cx + 1, sh + 11], [cx + 5, sh + 8], [cx + 7, sh + 1]); d.oval(gold, cx + 1, sh + 13, 2.8, 2.8, { round: 2 }); d.dots(gold[1], [at(cx), at(sh + 13)], [at(cx + 1), at(sh + 12)], [at(cx + 2), at(sh + 13)]); },
      hat: (d) => { const { hx, hy, hr } = d.r; d.poly(black, [[hx - hr - 1, hy - 3], [hx + hr + 1, hy - 4], [hx + hr + 0.6, hy - 6.4], [hx - hr - 0.6, hy - 6]], flat); d.blob(black, [[hx - hr - 4, hy - 5], [hx - hr - 1, hy - 10], [hx + 2, hy - 10.6], [hx + hr + 2, hy - 7.6], [hx + hr + 1, hy - 5]]); },
      front: (d) => { const [x, y] = d.r.hand; d.limb(C.paper, [[x - 1, y + 2, 3.4], [x + 3, y - 7, 3.4]]); d.oval(R.blood, x + 1, y - 2, 1.6, 1.6, flat); },
    };
  },
  /** Everything about him has been brushed. */
  lucan: () => {
    const [red, gold, blue, fur] = [ramp("#8a2a2c", 0.5), ramp("#d09c40", 0.65), ramp("#2c3c54", 0.45), ramp("#6c4c34", 0.4)];
    return {
      rig: { sw: 8.6, off: [-10, 1], hand: [18, 0] }, cloth: red, legs: ramp("#2e2830"), boots: ramp("#30262a", 0.5), bootTall: 18, sleeve: blue, glove: R.leather, cuff: gold, arms: { kind: "sabre", metal: ramp("#c4ccd4", 0.6), trim: gold },
      back: (d) => G.cape(d, blue, { hem: 80, wide: 8, blow: 5 }),
      mid: (d) => G.skirt(d, red, { hem: 66, flare: 2.6, open: true, folds: 3, trim: gold }),
      body: (d) => { const { cx, sh, waist } = d.r; G.plate(d, red, gold, { tasset: 5 }); for (const x of [-4, 0, 5]) d.seam(gold[2], [cx + x, sh + 5], [cx + x * 0.8, waist - 2]); G.belt(d, R.leather, gold); },
      over: (d) => { const { cx, sh, sw } = d.r; H.fur(d, fur, 3.4); d.oval(gold, cx + sw - 4, sh + 5, 2.6, 2.6, { round: 2 }); d.dots(gold[1], [at(cx + sw - 4), at(sh + 5)]); },
      hat: (d) => { moustache(d, 3.2, -0.6); chinTuft(d, 1.4); const { hx, hy, hr, hh } = d.r; d.poly(d.l.hair, [[hx - hr + 0.4, hy + 4], [hx - hr - 1.6, hy + 5.4], [hx - hr - 1.4, hy - 2], [hx - hr + 1, hy - 3]], { grain: 0.18, edge: false }); void hh; },
    };
  },
} satisfies Record<CompanyId, (l: Look) => Outfit>;
