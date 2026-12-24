import * as G from "./garb";
import * as H from "./heads";
import type { Look } from "./look";
import { C, R } from "./palette";
import type { Outfit } from "./dress";
import { GROUND } from "./rig";

const knee = (r: { hip: number }) => r.hip + (GROUND - r.hip) * 0.45;
const ankle = GROUND - 2;

/** Four ways to look like each trade, and hats to go with them. */
export function stranger(l: Look): Outfit {
  const [main, trim, legs] = l.garb;
  const v = l.cut;
  if (l.cls === "warrior") {
    const hat = (d: Parameters<NonNullable<Outfit["hat"]>>[0]) => (l.hat === 0 ? H.helm(d, v === 0 ? "kettle" : v === 1 ? "great" : "nasal", main, trim) : v === 1 ? H.helm(d, "sallet", main, trim) : undefined);
    const helmed = l.hat === 0 || v === 1;
    if (v === 0)
      return { cloth: legs, legs, sleeve: C.linen, upper: trim, glove: R.leather, hat, noHair: helmed, noEars: helmed, arms: { kind: "sword" },
        mid: (d) => G.mail(d, main, knee(d.r), 1),
        body: (d) => { G.mail(d, main, d.r.hip + 3); G.belt(d, R.leather, C.brass); G.mantle(d, main, { low: 4, wide: 0, grain: 0.35 }); },
        front: (d) => G.shield(d, "round", trim, R.iron, d.r.off[0] + 1, d.r.off[1] - 4, d.r.sw > 9 ? 1.1 : 1) };
    if (v === 1)
      return { cloth: main, legs: main, boots: main, cuff: trim, sleeve: main, glove: R.iron, hat, noHair: true, noEars: true, noFace: l.hat === 0, arms: { kind: "axe" },
        back: (d) => G.cape(d, trim, { hem: knee(d.r) + 4, torn: 3 }),
        body: (d) => G.plate(d, main, trim, { tasset: 8 }),
        over: (d) => { G.pauldron(d, main, -1, 1.2, trim); }, front: (d) => G.pauldron(d, main, 1, 1, trim) };
    if (v === 2)
      return { cloth: C.hide, legs, boots: R.fur, cuff: C.hide, bare: 1, arms: { kind: "axe" }, hat: l.hat === 0 ? hat : undefined, noHair: l.hat === 0,
        mid: (d) => G.skirt(d, trim, { hem: knee(d.r) - 1, flare: 2, torn: 3, folds: 4 }),
        body: (d) => { G.strap(d, R.leather, { w: 3 }); G.belt(d, R.leather, R.iron); H.fur(d, R.fur, 1.5); } };
    return { cloth: C.linen, legs, sleeve: C.linen, glove: R.leather, hat, noHair: helmed, arms: { kind: "sword" },
      back: (d) => G.shield(d, "heater", trim, main, d.r.cx + d.r.lean - d.r.sw - 2, d.r.sh + 9, 1.05),
      mid: (d) => G.skirt(d, trim, { hem: knee(d.r) + 2, flare: 2.4, open: true, trim: main }),
      body: (d) => { d.poly(trim, [[d.r.cx - d.r.sw + 3, d.r.sh + 1], [d.r.cx + d.r.sw - 2, d.r.sh + 1], [d.r.cx + d.r.ww, d.r.waist], [d.r.cx - d.r.ww, d.r.waist]]); G.belt(d, R.leather, C.brass); },
      over: (d) => G.pauldron(d, main, -1, 0.4), front: (d) => G.pauldron(d, main, 1, 0.2) };
  }
  if (l.cls === "mage") {
    const glow = R.fire;
    if (v === 0)
      return { cloth: main, long: true, bell: 2, arms: { kind: "staff" }, noEars: false,
        mid: (d) => G.skirt(d, main, { hem: ankle, flare: 4, trim, folds: 4 }),
        body: (d) => { G.belt(d, R.leather, C.brass); G.pouch(d, d.r.cx - d.r.ww - 1, d.r.waist + 1); G.pouch(d, d.r.cx + 2, d.r.waist + 1, C.hide, 0.8); G.mantle(d, trim, { low: 5, wide: 1 }); },
        hat: (d) => H.brim(d, main, trim, { wide: 12, lift: 13, tip: 1, crook: 4, droop: 1 }) };
    if (v === 1)
      return { cloth: main, long: true, bell: 3, noHair: true, arms: { kind: "staff" },
        back: (d) => G.cape(d, legs, { hem: ankle - 4, wide: 3, torn: 3 }),
        mid: (d) => G.skirt(d, main, { hem: ankle, flare: 3, folds: 4, torn: 2 }),
        body: (d) => { d.line(trim, d.r.cx + 1, d.r.sh + 2, d.r.cx + 1, ankle - 3, 2, { edge: false }); G.belt(d, C.rope); G.book(d, d.r.cx - d.r.ww - 4, d.r.waist + 1, 6, 8, C.red); },
        hat: (d) => H.hood(d, main, { peak: 6, deep: l.hat === 0 }) };
    if (v === 2)
      return { cloth: C.linen, legs, long: false, boots: C.hide, bell: 1.6, arms: { kind: "tome", metal: trim }, sleeve: main,
        mid: (d) => G.skirt(d, main, { hem: ankle - 6, flare: 4, open: true, folds: 3, trim }),
        body: (d) => { d.poly(main, [[d.r.cx - d.r.sw, d.r.sh + 2], [d.r.cx - 1, d.r.sh], [d.r.cx + 1, d.r.waist], [d.r.cx - d.r.ww, d.r.waist]]).poly(main, [[d.r.cx + 4, d.r.sh + 1], [d.r.cx + d.r.sw, d.r.sh + 2], [d.r.cx + d.r.ww, d.r.waist], [d.r.cx + 4, d.r.waist]]); G.belt(d, R.leather, C.brass); for (const i of [0, 4, 8]) d.box(i === 4 ? C.moss : R.blood, d.r.cx - d.r.ww + i, d.r.waist + 1, 2, 4, { round: undefined, depth: 1 }); },
        hat: (d) => { d.oval(trim, d.r.hx - 1, d.r.hy - d.r.hh + 0.6, d.r.hr + 2.6, 3); d.oval(main, d.r.hx - 1.5, d.r.hy - d.r.hh - 1.6, d.r.hr + 1, 2.6); } };
    return { cloth: main, long: true, bell: 3.4, arms: { kind: "staff", metal: R.cold }, glove: undefined,
      back: (d) => G.cape(d, trim, { hem: ankle - 2, wide: 2, high: l.race === "dwarf" ? 4 : 6 }),
      mid: (d) => G.skirt(d, legs, { hem: ankle, flare: 3, folds: 3 }),
      body: (d) => { d.poly(trim, [[d.r.cx - 2, d.r.sh + 1], [d.r.cx + 5, d.r.sh + 1], [d.r.cx + 4, ankle - 6], [d.r.cx + 1, ankle - 3], [d.r.cx - 2, ankle - 6]]); G.belt(d, main, C.brass); d.chain(C.brass, [d.r.cx - d.r.ww, d.r.waist + 1], [d.r.cx - 1, d.r.waist + 6], [d.r.cx + d.r.ww, d.r.waist + 1]); },
      hat: (d) => { const { hx, hy, hr, hh } = d.r; d.poly(main, [[hx - hr - 1, hy - 3], [hx - hr - 1.4, hy - hh - 6], [hx + 0.4, hy - hh - 11], [hx + hr + 1.4, hy - hh - 6], [hx + hr + 0.6, hy - 3]]); d.box(trim, hx - hr - 1, hy - 5, hr * 2 + 2.6, 2, { round: undefined, depth: 1 }); d.oval(glow, hx + 1.4, hy - hh - 5, 1.2, 1.6, { edge: false, round: undefined, depth: 0 }); } };
  }
  if (l.cls === "cleric") {
    if (v === 0)
      return { cloth: main, long: true, bell: 2.4, arms: { kind: "censer" },
        mid: (d) => G.skirt(d, main, { hem: ankle, flare: 3.4, folds: 3, trim }),
        body: (d) => { const { cx, sh } = d.r; for (const x of [-4, 3]) d.poly(trim, [[cx + x, sh], [cx + x + 3, sh], [cx + x + 3.4, ankle - 8], [cx + x - 0.4, ankle - 8]], { round: undefined, depth: 1 }); G.belt(d, C.rope); },
        carry: (d, x, y) => G.book(d, x - 4, y - 6, 8, 10, trim),
        hat: (d) => { const { hx, hy, hr, hh } = d.r; d.poly(main, [[hx - hr - 1, hy - 2], [hx - hr - 1, hy - hh - 2], [hx - 1, hy - hh - 7], [hx + hr + 0.6, hy - hh - 1], [hx + hr + 0.6, hy - 3]]); d.box(trim, hx - 1, hy - hh - 6, 2, 7, { round: undefined, depth: 1, onto: true, edge: false, rim: false }); d.box(trim, hx - hr - 1, hy - 4, hr * 2 + 2, 2, { round: undefined, depth: 1 }); } };
    if (v === 1)
      return { cloth: legs, long: true, bell: 3, noHair: true, arms: { kind: "censer" },
        mid: (d) => G.skirt(d, legs, { hem: ankle, flare: 2.6, folds: 4 }),
        body: (d) => { G.belt(d, C.rope); d.limb(C.rope, [[d.r.cx + 2, d.r.waist, 1.6], [d.r.cx + 3, d.r.hip + 9, 1.6]]); d.poly(main, [[d.r.cx - 3, d.r.sh + 2], [d.r.cx + 4, d.r.sh + 2], [d.r.cx + 4, ankle - 9], [d.r.cx - 3, ankle - 9]]); },
        hat: (d) => H.hood(d, legs, { peak: 2, cowl: 5 }), carry: (d, x, y) => G.lantern(d, x - 1, y + 3, 1.1) };
    if (v === 2)
      return { cloth: main, long: true, bell: 1, noHair: true, arms: { kind: "censer" }, noEars: true,
        mid: (d) => G.skirt(d, main, { hem: ankle, flare: 4.6, folds: 4 }),
        body: (d) => { d.poly(C.linen, [[d.r.cx - d.r.ww + 1, d.r.waist], [d.r.cx + d.r.ww, d.r.waist], [d.r.cx + d.r.hw, ankle - 7], [d.r.cx - d.r.hw + 1, ankle - 7]]); G.belt(d, trim); G.bell(d, d.r.cx - d.r.hw - 1, d.r.waist + 1, 0.8); },
        hat: (d) => H.wimple(d, C.linen, trim, 12) };
    return { cloth: main, boots: C.hide, cuff: C.wool, bell: 1, arms: { kind: "censer" },
      back: (d) => { G.cape(d, trim, { hem: knee(d.r) + 4, wide: 2 }); d.limb(C.wool, [[d.r.cx - d.r.sw - 3, d.r.sh + 3, 6], [d.r.cx - d.r.sw + 5, d.r.sh - 1, 6]]); },
      mid: (d) => G.skirt(d, main, { hem: knee(d.r) + 3, flare: 3, folds: 3 }),
      body: (d) => { G.belt(d, R.leather); G.strap(d, R.leather); G.mantle(d, trim, { low: 6, wide: 1 }); d.oval(C.brass, d.r.cx + 1, d.r.sh + 9, 1.6, 2, { round: undefined, depth: 1 }); },
      hat: (d) => { H.brim(d, C.hide, trim, { wide: 10, lift: 6, tip: 4, droop: 2 }); d.dots(C.linen[4], [Math.round(d.r.hx + 1), Math.round(d.r.hy - 7)], [Math.round(d.r.hx + 2), Math.round(d.r.hy - 6)]); } };
  }
  const low = { crouch: d(l), lean: l.race === "halforc" ? 1 : 2 };
  if (v === 0)
    return { rig: low, cloth: main, legs, cuff: C.hide, glove: R.leather, noHair: true, arms: { kind: "dagger" },
      back: (p) => G.cape(p, trim, { hem: knee(p.r) - 4, torn: 3, blow: 4 }),
      mid: (p) => G.skirt(p, main, { hem: p.r.hip + 6, flare: 2, open: true, folds: 2 }),
      body: (p) => { G.strap(p, R.leather, { w: 3, loads: R.steel }); G.belt(p, R.leather, C.brass); G.pouch(p, p.r.cx - p.r.ww - 2, p.r.waist + 1); },
      hat: (p) => H.hood(p, main, { peak: 5, deep: false }) };
  if (v === 1)
    return { rig: low, cloth: C.linen, legs, sleeve: C.linen, bootTall: 14, glove: C.soot, arms: { kind: "dagger" },
      mid: (p) => G.skirt(p, main, { hem: knee(p.r) + 6, flare: 4, open: true, folds: 3 }),
      body: (p) => { p.poly(main, [[p.r.cx + p.r.lean - p.r.sw + 1, p.r.sh + 2], [p.r.cx + p.r.lean + p.r.sw - 1, p.r.sh + 2], [p.r.cx + p.r.ww + 1, p.r.waist], [p.r.cx - p.r.ww - 1, p.r.waist]]); G.strap(p, R.leather, { loads: C.brass }); G.strap(p, R.leather, { back: true, loads: R.steel }); G.belt(p, trim, C.brass); },
      over: (p) => H.scarf(p, trim, { tail: 12, blow: 3 }) };
  if (v === 2)
    return { rig: { ...low, crouch: 1 }, cloth: main, legs, bootTall: 13, cuff: trim, glove: R.leather, arms: { kind: "dagger" },
      back: (p) => G.cape(p, main, { hem: knee(p.r) + 5, wide: 4, high: 4 }),
      body: (p) => { G.belt(p, R.leather, C.brass); G.belt(p, R.leather, undefined, 4); G.pouch(p, p.r.cx + 1, p.r.waist + 4); G.mantle(p, main, { low: 8, wide: 2 }); },
      hat: (p) => H.brim(p, C.soot, trim, { wide: 10, lift: 6, tip: 3.6, droop: 0 }), over: (p) => H.scarf(p, trim) };
  return { rig: low, cloth: C.hide, legs, cuff: R.fur, bare: 0.7, upper: undefined, glove: C.linen, noHair: l.hat === 0, arms: { kind: "dagger" },
    back: (p) => { const { cx, sw, sh, lean } = p.r; p.blob(C.wool, [[cx + lean - sw - 6, sh + 4], [cx + lean - sw + 2, sh - 1], [cx, sh + 6], [cx - 2, sh + 17], [cx - sw - 5, sh + 16]]); p.limb(C.rope, [[cx - sw - 5, sh + 9, 1.6], [cx, sh + 8, 1.6]]); },
    mid: (p) => G.skirt(p, main, { hem: p.r.hip + 5, flare: 1.4, torn: 3 }),
    body: (p) => { G.strap(p, R.leather, { w: 3 }); G.belt(p, C.rope); G.ropeCoil(p, p.r.cx - p.r.hw, p.r.hip + 2, 4); },
    hat: l.hat === 0 ? (p) => H.hood(p, trim, { peak: 1, cowl: 2 }) : undefined, over: (p) => { const { hx, hy, hr, hh } = p.r; if (l.hat !== 1) return; p.poly(trim, [[hx - hr, hy + 2], [hx + hr + 1, hy + 1.4], [hx + hr, hy + hh], [hx + 1, hy + hh + 2], [hx - hr, hy + hh]]); } };
}
const d = (l: Look) => (l.race === "dwarf" ? 1 : 3);
