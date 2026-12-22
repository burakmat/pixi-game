import type { Look } from "./look";
import { C } from "./palette";
import { blob, ellipse, fray, limb, noise, poly, ramp, rect, type Paint, type Ramp } from "./px";
import type { P, Pen } from "./rig";

const DARK = "#1a1018";
const HAIR: Paint = { grain: 0.16, seed: 4, round: 1, edge: true };

/** The skull and jaw, turned a little to the right. */
export function skull(d: Pen, l: Look = d.l) {
  const { hx, hy, hr, hh } = d.r;
  const m = ellipse(d.mask(), hx - 0.4, hy - 1.6, hr, hh - 1.6);
  const [t, b] = [hy - 1, hy + hh];
  if (l.race === "halforc") {
    // Low brow, and the jaw goes ahead of it.
    poly(m, [hx - hr + 1, t], [hx + hr, t], [hx + hr + 1.6, b - 4], [hx + hr + 1, b - 1], [hx + hr - 2, b], [hx - 1, b], [hx - hr + 1, b - 4]);
  } else if (l.race === "dwarf") poly(m, [hx - hr, t], [hx + hr, t], [hx + hr, b - 3], [hx + hr - 2, b], [hx - 1, b], [hx - hr, b - 3]);
  else if (l.race === "elf") poly(m, [hx - hr + 1, t], [hx + hr, t], [hx + hr - 0.6, b - 4], [hx + 2.4, b], [hx + 0.6, b], [hx - hr + 1.4, b - 5]);
  else if (l.fem) poly(m, [hx - hr + 1, t], [hx + hr, t], [hx + hr - 0.4, b - 3.4], [hx + 2.6, b], [hx, b], [hx - hr + 1, b - 4]);
  else poly(m, [hx - hr + 1, t], [hx + hr, t], [hx + hr, b - 3], [hx + hr - 1.6, b], [hx - 0.6, b], [hx - hr + 1, b - 4]);
  return m;
}
/** The skull, turned a little to the right. Race is in the bone before it is in the colour. */
export function face(d: Pen, l: Look = d.l) {
  const { hx, hy, hr, hh } = d.r;
  const p = d;
  const m = skull(d, l);
  // Nose
  const nx = Math.round(hx + hr + 0.6);
  const ny = Math.round(hy + 1);
  if (l.race === "dwarf") rect(m, nx, ny - 1, 2, 3);
  else if (l.race === "halforc") rect(m, nx, ny - 3, 1, 2);
  else rect(m, nx, ny, 1, 2);
  d.fill(m, l.skin, { round: undefined, depth: 1 });
  // Eyes sit in the shadow of the brow. No whites: at this size they make dolls of people.
  const ey = Math.round(hy);
  const [e1, e2] = [Math.round(hx + 0.4), Math.round(hx + hr - 1)];
  for (let x = Math.round(hx - 1); x <= hx + hr; x++) p.dot(x, ey - 1, l.skin[1]);
  p.dots(l.race === "halforc" ? l.skin[0] : l.hair[1], [e1 - 1, ey - 1], [e1, ey - 1], [e2, ey - 1]);
  // Dark skin needs a glint, or the eyes are lost in it.
  const [r, g, b2] = l.skin[2];
  p.dots(DARK, [e1, ey], [e2, ey]).dot(e1 - 1, ey, r + g + b2 < 330 || l.race === "halforc" ? "#cdbb9c" : l.skin[1]);
  p.dot(e1 + 1, ey + 2, l.skin[3]);
  // Cheek and jaw
  const my = Math.round(hy + hh * 0.6);
  p.dots(l.skin[1], [Math.round(hx - hr + 2), my - 1], [Math.round(hx - hr + 2), my], [Math.round(hx - hr + 3), my + 1]);
  p.dots(l.skin[0], [e2 - 2, my], [e2 - 1, my]).dot(e2, my, l.skin[1]);
  if (l.fem && l.race !== "halforc") p.dots("#8c4440", [e2 - 2, my], [e2 - 1, my]);
  if (l.race === "halforc") p.dots("#e4d8b8", [e2 - 2, my], [e2 + 1, my], [e2 + 1, my - 1]);
}
/** After the hair, so they stand out of it. */
export function ears(d: Pen, l: Look = d.l) {
  const { hx, hy, hr } = d.r;
  const x = d.view ? hx - hr * 0.72 : Math.round(hx - 2);
  const y = Math.round(hy + 1);
  if (d.view && l.race !== "elf" && l.race !== "halforc") d.oval(l.skin, x, y + 0.4, 0.9, 1.5, { round: undefined, depth: 1 }).seam(l.skin[1], [x + 0.2, y - 0.4], [x + 0.2, y + 0.8]);
  else if (l.race === "elf") d.poly(l.skin, [[x + 1, y + 1], [x - 1, y + 1], [x - hr - 3, y - 6], [x, y - 1.4]], { round: undefined, depth: 1 });
  else if (l.race === "halforc") d.poly(l.skin, [[x + 1, y + 2], [x - 1, y + 2], [x - 6, y - 2], [x + 1, y - 2]], { round: undefined, depth: 1 });
  else d.oval(l.skin, x, y, 0.9, 1.4, { round: undefined, depth: 1 });
}

/** What hangs behind the shoulders. Drawn before the body. */
export function hairBack(d: Pen, l: Look = d.l) {
  const { hx, hy, hr, hh, sh } = d.r;
  const s = l.hairStyle;
  if (s === 1) d.fill(fray(blob(d.mask(), [hx - hr - 1, hy - 3], [hx + 1, hy - 5], [hx + hr - 1, hy + 2], [hx + 1, sh + 7], [hx - hr - 3, sh + 11], [hx - hr - 4, sh]), 4, 5), l.hair, HAIR);
  if (s === 3) d.limb(l.hair, [[hx - hr + 1, hy + 1, 4], [hx - hr - 3, sh + 2, 4.5], [hx - hr - 4, sh + 12, 3.5], [hx - hr - 3, sh + 17, 1.5]], HAIR);
  if (s === 2) d.oval(l.hair, hx - hr - 1, hy - hh * 0.4, 3, 3, HAIR);
}
export function hair(d: Pen, l: Look = d.l) {
  const { hx, hy, hr, hh, sh } = d.r;
  const s = l.hairStyle;
  const top = hy - hh - 0.6;
  if (s === 5 && !l.fem) {
    d.dots(l.skin[4], [Math.round(hx - 1), Math.round(top + 2)], [Math.round(hx), Math.round(top + 2)]);
    return;
  }
  if (s === 4) {
    // Shaved at the sides, a crest left standing.
    d.poly(l.hair, [[hx - hr, hy - 2], [hx - hr - 1, top + 1], [hx - 1, top - 3], [hx + hr - 1, top - 0.5], [hx + hr, top + 3], [hx, top + 3]], HAIR);
    return;
  }
  const m = d.mask();
  poly(m, [hx - hr - 0.8, hy + 2], [hx - hr - 1, hy - 3], [hx - hr + 1.5, top + 1], [hx - 0.5, top], [hx + hr - 1, top + 0.6], [hx + hr + 0.6, hy - 3.4], [hx + hr - 0.4, hy - 3], [hx + 1, hy - 3.4], [hx - 1, hy - 1.6], [hx - 2, hy + 2]);
  if (s === 1 || (l.fem && s === 0)) limb(m, [hx - hr, hy, 3], [hx - hr - 0.4, sh + (s === 1 ? 5 : 0), 3]);
  if (l.fem && s === 5) rect(m, hx - hr - 1, hy, 3, 4);
  d.fill(m, l.hair, HAIR);
}
export function beard(d: Pen, l: Look = d.l) {
  if (!l.beard) return;
  const { hx, hy, hr, hh } = d.r;
  const b = hy + hh;
  const m = d.mask();
  const p = d;
  if (l.race === "dwarf") {
    const long = 3 + l.beard * 2.6;
    poly(m, [hx - hr, hy + 1], [hx - hr + 2.4, hy + 2], [hx, hy + 3], [hx + hr, hy + 2.4], [hx + hr + 0.8, hy + 4], [hx + hr, b + long * 0.5], [hx + 2, b + long], [hx - 2, b + long * 0.8], [hx - hr, b + 1]);
    d.fill(fray(m, 2, l.beard), l.hair, HAIR);
    p.dots(l.skin[0], [Math.round(hx + 2), Math.round(hy + 4)], [Math.round(hx + 3), Math.round(hy + 4)], [Math.round(hx + 4), Math.round(hy + 4)]);
    if (l.beard === 2) d.box(C.brass, hx, b + long - 4, 4, 2, { round: undefined, depth: 1 });
    if (l.beard === 3) for (const x of [-3, 3]) d.box(C.brass, hx + x, b + long * 0.45, 2, 2, { round: undefined, depth: 1 });
  } else if (l.beard === 1) {
    for (let y = Math.round(hy + 3); y < b; y++) for (let x = Math.round(hx - 2); x <= hx + hr; x++) if (noise(x, y, 3) < 0.45 && p.alpha(x, y)) p.dot(x, y, l.skin[1]);
  } else {
    poly(m, [hx - hr + 1, hy + 1], [hx - hr + 3, hy + 3], [hx + 1, hy + 2.6], [hx + hr, hy + 2.6], [hx + hr + 0.4, b - 1], [hx + hr - 1.6, b + (l.beard - 1) * 3 - 1], [hx, b + (l.beard - 2) * 4 + 1], [hx - hr + 2, b - 1]);
    d.fill(l.beard > 2 ? fray(m, 2, 3) : m, l.hair, HAIR);
    p.dots(l.skin[0], [Math.round(hx + 2), Math.round(hy + hh * 0.6)], [Math.round(hx + 3), Math.round(hy + hh * 0.6)]);
  }
}

// ---- what people put on their heads ----
export function hood(d: Pen, c: Ramp, o: { peak?: number; deep?: boolean; cowl?: number } = {}) {
  const { hx, hy, hr, hh, sh, cx, lean } = d.r;
  const top = hy - hh - 2;
  const pk = o.peak ?? 3;
  const m = blob(d.mask(), [hx - hr - 2, hy - 2], [hx - hr - pk * 0.6, top + 1.5], [hx - 1, top - 0.4], [hx + hr + 0.4, hy - hh + 2], [hx + hr + 1.4, hy + 1], [hx + hr - 0.4, hy + hh + 1], [hx - hr - 1, hy + hh + 2]);
  if (pk > 3) poly(m, [hx - hr, top + 2], [hx - hr - pk, top - pk * 0.2], [hx, top]);
  const hole = ellipse(d.mask(), hx + 1.6, hy + 0.6, hr - 0.6, hh - 0.4);
  m.cut(hole);
  if (o.cowl !== 0) d.blob(c, [[cx + lean - (d.r.sw - 1), sh + 4], [hx - hr - 1, sh - 3], [hx + hr + 1, sh - 3], [cx + lean + d.r.sw, sh + 3], [cx + lean, sh + 3 + (o.cowl ?? 3)]]);
  if (o.deep) d.fill(hole, ramp("#120c1a"), { round: undefined, depth: 0, rim: false, edge: false });
  else {
    // It throws a shadow over the brow.
    const under = d.px(0, hy - 1.6)[1];
    for (let y = hole.y0; y < under; y++) for (let x = hole.x0; x <= hole.x1; x++) if (hole.get(x, y) && d.p.alpha(x, y)) d.p.dot(x, y, d.l.skin[0]);
  }
  d.fill(m, c);
}
/** Any hat with a brim. `lift` is the crown's height, `crook` how far its tip leans back. */
export function brim(d: Pen, c: Ramp, band: Ramp, o: { wide: number; lift: number; tip?: number; crook?: number; droop?: number }) {
  const { hx, hy, hr, hh } = d.r;
  const y = Math.round(hy - hh * 0.42);
  const tip = o.tip ?? hr * 0.8;
  const cr = o.crook ?? 0;
  const dr = o.droop ?? 1;
  d.poly(c, [[hx - hr - 1, y], [hx - tip - cr, y - o.lift], [hx + tip - cr, y - o.lift - (cr ? 0 : 0.6)], [hx + hr + 1, y]]);
  d.box(band, hx - hr - 0.4, y - 3, hr * 2 + 1.4, 2, { round: undefined, depth: 1, onto: true, rim: false, edge: false });
  d.poly(c, [[hx - o.wide, y + dr], [hx - hr, y - 1.6], [hx + hr, y - 1.6], [hx + o.wide, y + dr], [hx + o.wide - 1, y + dr + 1], [hx, y + 0.4], [hx - o.wide + 1, y + dr + 1]], { round: undefined, depth: 1 });
  for (let x = Math.round(hx - 2); x <= hx + hr; x++) if (d.alpha(x, y + 2)) d.dot(x, y + 2, d.l.skin[0]);
}
export function helm(d: Pen, kind: "nasal" | "kettle" | "great" | "sallet" | "coif", c: Ramp, trim: Ramp = C.brass) {
  const { hx, hy, hr, hh, sh } = d.r;
  const top = hy - hh - 1;
  const metal: Paint = { round: 2 };
  if (kind === "coif") {
    const m = blob(d.mask(), [hx - hr - 1, hy], [hx - hr, top + 2], [hx, top], [hx + hr, hy - hh + 2.4], [hx + hr + 1, hy], [hx + hr, sh + 3], [hx, sh + 5], [hx - hr - 2, sh + 2]);
    d.fill(m.cut(ellipse(d.mask(), hx + 1.6, hy + 0.8, hr - 1, hh - 1.8)), c, { grain: 0.4 });
  } else if (kind === "nasal") {
    d.poly(c, [[hx - hr - 1, hy - 1], [hx - hr, top + 2], [hx - 0.5, top - 2.4], [hx + hr, top + 2.4], [hx + hr + 1, hy - 2]], metal);
    d.box(trim, hx - hr - 1, hy - 3, hr * 2 + 3, 2, { round: undefined, depth: 1 });
    d.box(c, hx + 2, hy - 2, 2, 5, { round: undefined, depth: 1 });
  } else if (kind === "kettle") {
    d.poly(c, [[hx - hr, hy - 2], [hx - hr + 1, top], [hx, top - 1.6], [hx + hr, top + 1], [hx + hr, hy - 2]], metal);
    d.poly(c, [[hx - hr - 4, hy - 0.6], [hx - hr, hy - 3.4], [hx + hr, hy - 3.4], [hx + hr + 4.6, hy - 0.6]], { round: undefined, depth: 1 });
  } else if (kind === "sallet") {
    d.poly(c, [[hx - hr - 5, hy + 3], [hx - hr - 1, hy - 3], [hx - hr + 1, top + 1], [hx, top - 1], [hx + hr, top + 2], [hx + hr + 1.4, hy + 1], [hx + hr, hy + 2.6], [hx - 1, hy + 2]], metal);
    d.dots(DARK, ...[0, 1, 2, 3, 4].map((i) => [Math.round(hx + 0.6 + i), Math.round(hy)] as P));
  } else {
    d.poly(c, [[hx - hr - 1, hy + hh], [hx - hr - 1, top + 2], [hx - hr + 1, top - 1], [hx + hr - 1, top - 1], [hx + hr + 1, top + 2], [hx + hr + 2, hy], [hx + hr, hy + hh + 1], [hx, hy + hh + 2]], metal);
    d.box(ramp("#120c1a"), hx - 1, hy - 1, hr + 2.4, 1, { round: undefined, depth: 0, edge: false, rim: false });
    d.box(trim, hx + 2, top, 1, hh * 2, { round: undefined, depth: 0, onto: true, edge: false, rim: false });
    d.dots(DARK, [Math.round(hx + 4), Math.round(hy + 3)], [Math.round(hx + 4), Math.round(hy + 5)], [Math.round(hx), Math.round(hy + 3)], [Math.round(hx), Math.round(hy + 5)]);
  }
}
/** Cloth over the hair and round the throat. */
export function wimple(d: Pen, c: Ramp, veil?: Ramp, long = 8) {
  const { hx, hy, hr, hh, sh } = d.r;
  const top = hy - hh - 1.4;
  const hole = ellipse(d.mask(), hx + 1.6, hy + 0.6, hr - 0.6, hh - 1.2);
  if (veil) d.fill(fray(blob(d.mask(), [hx - hr - 1.6, hy], [hx - hr, top], [hx, top - 1.4], [hx + hr, top + 2], [hx + 1, hy], [hx - 1, sh + long * 0.6], [hx - hr - 4, sh + long]), 1).cut(hole), veil);
  const m = blob(d.mask(), [hx - hr - 1, hy], [hx - hr, top + 1], [hx, top], [hx + hr, hy - hh + 2], [hx + hr + 1, hy + 2], [hx + hr, sh + 2], [hx, sh + 4], [hx - hr - 1, sh + 1]);
  d.fill(m.cut(hole), c);
}
export function scarf(d: Pen, c: Ramp, o: { tail?: number; high?: number; blow?: number } = {}) {
  const { hx, hy, hr, hh, sh, cx, lean } = d.r;
  const y = (d.l.race === "halforc" ? hy + hh : Math.min(sh + 1, hy + hh + 1)) - (o.high ?? 0);
  if (o.tail) d.limb(c, [[cx + lean - 2, sh + 1, 4], [cx + lean - d.r.sw - 2 - (o.blow ?? 0) * 0.6, sh + 4, 4], [cx + lean - d.r.sw - 3 - (o.blow ?? 0) - d.stride, sh + o.tail, 3.4]]);
  d.oval(c, hx - 0.5, y, hr + 1.6, 2.6);
  d.oval(c, hx - 1, y + 2.4, hr + 2, 2);
}
export const fur = (d: Pen, c: Ramp, big = 0) => {
  const { cx, lean, sw, sh } = d.r;
  const m = blob(d.mask(), [cx + lean - sw - 2 - big, sh + 4], [cx + lean - sw, sh - 2 - big * 0.5], [cx + lean, sh - 1], [cx + lean + sw, sh - 2 - big * 0.4], [cx + lean + sw + 2 + big, sh + 4], [cx + lean, sh + 5 + big]);
  d.fill(fray(m, 3, 11), c, { grain: 0.3, seed: 7 });
};
