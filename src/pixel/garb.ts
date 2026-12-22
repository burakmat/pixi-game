import { C, R } from "./palette";
import { blob, ellipse, fray, noise, poly, rect, type Ramp } from "./px";
import { dim, GROUND, type P, type Pen } from "./rig";

/** Cloth from the waist down: coats, robes, hauberks. `hem` is a row, `open` splits it over the legs. */
export function skirt(d: Pen, c: Ramp, o: { hem: number; flare?: number; open?: boolean; torn?: number; trim?: Ramp; folds?: number; from?: number; grain?: number; seed?: number }) {
  const { cx, waist, ww, hw, hip } = d.r;
  const f = o.flare ?? 3;
  const s = d.stride * 2;
  const from = o.from ?? waist - 1;
  const m = poly(d.mask(), [cx - ww, from], [cx + ww, from], [cx + hw + f * 0.5, hip + 2], [cx + hw + f + s, o.hem], [cx - hw - f - s, o.hem], [cx - hw - f * 0.5, hip + 2]);
  if (o.torn) fray(m, o.torn, o.seed ?? 3, 2);
  if (o.open) m.cut(poly(d.mask(), [cx + 1, hip - 1], [cx + 5 + s, GROUND + 4], [cx - 3 - s, GROUND + 4]));
  d.fill(m, c, { grain: o.grain, seed: o.seed });
  const n = o.folds ?? 3;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.7) / n - 0.5;
    if (o.open && Math.abs(t) < 0.12) continue;
    const [x1, x2] = [cx + t * 2 * ww, cx + t * 2 * (hw + f)];
    d.seam(c[1], [x1, from + 4 + ((i * 3) % 5)], [x2, o.hem]);
    d.seam(c[3], [x1 - 1, from + 6 + ((i * 3) % 5)], [x2 - 1, o.hem - 1]);
  }
  if (o.trim) {
    const band = poly(d.mask(), [cx - hw - f - s, o.hem - 2], [cx + hw + f + s, o.hem - 2], [cx + hw + f + s, o.hem], [cx - hw - f - s, o.hem]);
    for (let i = 0; i < band.d.length; i++) if (!m.d[i]) band.d[i] = 0;
    d.fill(band, o.trim, { round: undefined, rim: false, edge: false });
  }
}
export function feet(d: Pen, boots: Ramp) {
  const { cx, leg } = d.r;
  for (const s of [-1, 1]) {
    const x = cx + s * (leg * 0.75 + d.stride * 3) + 0.5;
    d.poly(boots, [[x - leg / 2, GROUND - 4], [x + leg / 2, GROUND - 4], [x + leg / 2 + 3, GROUND - 1], [x + leg / 2 + 3, GROUND], [x - leg / 2, GROUND]], { round: undefined, depth: 1 });
  }
}
/** Hangs behind everything. */
export function cape(d: Pen, c: Ramp, o: { hem: number; wide?: number; torn?: number; blow?: number; high?: number }) {
  const { cx, lean, sw, sh, hx } = d.r;
  const w = o.wide ?? 3;
  const b = (o.blow ?? 0) + d.stride * 2;
  const m = blob(d.mask(), [cx + lean - sw + 1, sh + 1], [cx + lean, sh - 1], [cx + lean + sw - 1, sh + 1], [cx + sw + w * 0.4, (sh + o.hem) / 2], [cx + sw * 0.5 + w * 0.4, o.hem], [cx - sw * 0.6 - b, o.hem + 1], [cx - sw - w - b, o.hem - 1], [cx - sw - w * 0.8 - b * 0.4, (sh + o.hem) / 2]);
  if (o.torn) fray(m, o.torn, 5, 2);
  d.fill(m, dim(c).map((_, i) => c[Math.max(0, i - 1)]) as Ramp);
  d.seam(c[0], [cx - sw + 1, sh + 8], [cx - sw - w * 0.4 - b * 0.7, o.hem - 2]);
  d.seam(c[2], [cx - sw - 1, sh + 9], [cx - sw - w * 0.4 - b * 0.7 - 2, o.hem - 3]);
  if (o.high) d.poly(c, [[cx + lean - sw + 1, sh + 3], [hx - d.r.hr - 3, sh - o.high], [hx - 1, sh - o.high + 2], [hx, sh + 3]]);
}
/** A short cape over the shoulders, worn on top. */
export function mantle(d: Pen, c: Ramp, o: { low?: number; wide?: number; torn?: number; trim?: Ramp; grain?: number } = {}) {
  const { cx, lean, sw, sh } = d.r;
  const y = sh + (o.low ?? 8);
  const w = sw + (o.wide ?? 2);
  const m = blob(d.mask(), [cx + lean - w + 1.4, sh + 3], [cx + lean - 3, sh - 2], [cx + lean + 4, sh - 2], [cx + lean + w - 1, sh + 3], [cx + lean + w + 0.6, y - 1], [cx + lean, y + 2], [cx + lean - w - 0.6, y - 1]);
  if (o.torn) fray(m, o.torn, 8, 2);
  d.fill(m, c, { grain: o.grain, seed: 12 });
  if (o.trim) d.seam(o.trim[3], [cx + lean - w, y - 1], [cx + lean - w * 0.5, y + 0.6], [cx + lean, y + 1.4], [cx + lean + w * 0.5, y + 0.6], [cx + lean + w, y - 1]);
}
export function plate(d: Pen, c: Ramp, trim: Ramp, o: { tasset?: number; ridge?: boolean } = {}) {
  const { cx, lean, sw, sh, waist, ww, hw, hip } = d.r;
  d.poly(c, [[cx + lean - sw + 1, sh + 1], [cx + lean + sw - 1, sh + 1], [cx + lean * 0.7 + sw, sh + 6], [cx + ww + 1.4, waist - 1], [cx - ww - 0.4, waist - 1], [cx + lean * 0.7 - sw + 0.6, sh + 6]], { round: 2 });
  if (o.ridge !== false) d.seam(c[4], [cx + lean + 2, sh + 3], [cx + 2.4, waist - 3]).seam(c[1], [cx + lean + 3, sh + 3], [cx + 3.4, waist - 3]);
  d.seam(trim[3], [cx + lean - 4, sh + 2], [cx + lean, sh + 3], [cx + lean + 4, sh + 2]);
  const t = o.tasset ?? 6;
  if (t) for (const s of [-1, 1]) d.poly(c, [[cx + (s < 0 ? -hw - 1.4 : 1), waist], [cx + (s < 0 ? 0 : hw + 1.4), waist], [cx + (s < 0 ? -0.6 : hw + 2.4), hip + t - 3], [cx + s * (hw * 0.6), hip + t], [cx + (s < 0 ? -hw - 2.4 : 0.6), hip + t - 3]], { round: 2 });
}
export function pauldron(d: Pen, c: Ramp, side: -1 | 1, big = 0, trim?: Ramp) {
  const { cx, lean, sw, sh, arm } = d.r;
  const x = cx + lean + side * (sw + 0.6 + big * 0.3);
  const y = sh + 2 + arm * 0.2;
  const r = arm * 0.62 + 1 + big;
  d.oval(c, x + side * 0.6, y + r * 0.8, r * 0.86, r * 0.6, { round: 2 });
  d.oval(c, x, y, r, r * 0.86, { round: 2 });
  if (trim) d.seam(trim[3], [x - r * 0.8, y + r * 0.5], [x, y + r * 0.8], [x + r * 0.8, y + r * 0.5]);
}
/** Rings: a mesh of light and dark on whatever shape is asked for. */
export function mail(d: Pen, c: Ramp, hem: number, torn = 0) {
  const { cx, lean, sw, sh, waist, ww, hw, hip } = d.r;
  const m = poly(d.mask(), [cx + lean - sw, sh + 2], [cx + lean, sh], [cx + lean + sw, sh + 2], [cx + ww + 1, waist], [cx + hw + 1.6, hip + 1], [cx + hw + 2.4 + d.stride, hem], [cx - hw - 2.4 - d.stride, hem], [cx - hw - 1.6, hip + 1], [cx - ww - 1, waist]);
  if (torn) fray(m, torn, 6);
  d.fill(m, c);
  for (let y = m.y0 + 1; y < m.y1; y++) for (let x = m.x0 + 1; x < m.x1; x++) if (m.get(x, y) && (x + (y >> 1)) % 2 === 0 && y % 2) d.p.dot(x, y, c[1]);
}
export function belt(d: Pen, c: Ramp, buckle?: Ramp, low = 0) {
  const { cx, waist, ww } = d.r;
  d.box(c, cx - ww - 1, waist - 1 + low, ww * 2 + 2, 2 + (d.r.arm > 5.5 ? 1 : 0), { round: undefined, depth: 1, edge: true });
  if (buckle) d.box(buckle, cx, waist - 1 + low, 3, 2 + (d.r.arm > 5.5 ? 1 : 0), { round: undefined, depth: 1 });
}
export function strap(d: Pen, c: Ramp, o: { w?: number; back?: boolean; loads?: Ramp } = {}) {
  const { cx, lean, sw, sh, waist, ww } = d.r;
  const [x1, x2] = o.back ? [cx + lean + sw - 2, cx - ww] : [cx + lean - sw + 2, cx + ww];
  d.line(c, x1, sh + 2, x2, waist - 1, o.w ?? 2);
  if (o.loads) for (let i = 1; i < 5; i++) d.dots(o.loads[i % 2 ? 4 : 3], [x1 + ((x2 - x1) * i) / 5, sh + 2 + ((waist - 3 - sh) * i) / 5]);
}
export function pouch(d: Pen, x: number, y: number, c: Ramp = R.leather, s = 1) {
  d.box(c, x, y, 4 * s, 5 * s, { round: undefined, depth: 1 });
  d.seam(c[0], [x, y + 1.4], [x + 4 * s - 1, y + 1.4]);
}
export function lantern(d: Pen, x: number, y: number, s = 1, glass: Ramp = R.fire) {
  const [w, h] = [Math.round(5 * s), Math.round(6 * s)];
  const l = Math.round(x - w / 2);
  d.poly(R.iron, [[l - 1, y], [x - 0.5, y - 3 * s], [l + w, y]], { round: undefined, depth: 1 });
  d.box(glass, l, y, w, h, { round: undefined, depth: 0 }).box([glass[4], glass[4], glass[4], glass[4], glass[4]], l + (w >> 1), y + 2, 1, h - 3, { round: undefined, depth: 0, rim: false, edge: false });
  d.box(R.iron, l - 1, y + h, w + 2, 1, { round: undefined, depth: 0 }).dots(R.iron[1], ...Array.from({ length: h }, (_, i): P => [l, y + i]), ...Array.from({ length: h }, (_, i): P => [l + w - 1, y + i]));
  d.shine(x, y + h / 2, 13 * s, glass[2], 0.55);
}
export function bell(d: Pen, x: number, y: number, s = 1, c: Ramp = C.brass) {
  d.poly(c, [[x - 1.4 * s, y], [x + 1.4 * s, y], [x + 2.4 * s, y + 4 * s], [x + 4 * s, y + 7 * s], [x - 4 * s, y + 7 * s], [x - 2.4 * s, y + 4 * s]], { round: 2 });
  d.dots(c[0], [x, y + 8 * s], [x + 1, y + 8 * s]);
}
export function key(d: Pen, x: number, y: number, len = 12, c: Ramp = R.iron) {
  const ring = ellipse(d.mask(), x, y, 2.6, 2.6).cut(ellipse(d.mask(), x, y, 0.8, 0.8));
  rect(ring, x - 0.5, y + 3, 2, len - 3);
  rect(ring, x + 1, y + len - 4, 3, 1);
  rect(ring, x + 1, y + len - 2, 3, 2);
  d.fill(ring, c, { round: undefined, depth: 1 });
}
export function ropeCoil(d: Pen, x: number, y: number, r = 6, c: Ramp = C.rope) {
  const m = ellipse(d.mask(), x, y, r, r * 1.15).cut(ellipse(d.mask(), x, y, r - 3, r * 1.15 - 3));
  d.fill(m, c, { round: undefined, depth: 1 });
  for (let yy = m.y0; yy <= m.y1; yy++) for (let xx = m.x0; xx <= m.x1; xx++) if (m.get(xx, yy) && (xx + yy) % 3 === 0) d.p.dot(xx, yy, c[1]);
}
export function shield(d: Pen, kind: "round" | "heater" | "tower", c: Ramp, trim: Ramp, x: number, y: number, s = 1) {
  if (kind === "round") {
    d.oval(c, x, y, 9 * s, 10 * s);
    const rim = ellipse(d.mask(), x, y, 9 * s, 10 * s).cut(ellipse(d.mask(), x, y, 7.6 * s, 8.6 * s));
    d.fill(rim, trim, { round: undefined, depth: 1, edge: false });
    d.oval(trim, x, y, 2.4 * s, 2.6 * s, { round: 2 });
    for (const i of [-4, 4]) d.seam(c[1], [x + i * s, y - 7 * s], [x + i * s, y + 7 * s]);
  } else if (kind === "heater") {
    const at = (k: number): P[] => [[x - 7 * k, y - 8 * k], [x + 7 * k, y - 8 * k], [x + 7 * k, y], [x + 4 * k, y + 7 * k], [x, y + 11 * k], [x - 4 * k, y + 7 * k], [x - 7 * k, y]];
    d.poly(trim, at(s)).poly(c, at(s * 0.78), { edge: false, rim: false });
  } else {
    const [w, h] = [7.5 * s, 18 * s];
    const at = (k: number): P[] => [[x - w + k, y - h + 3 + k], [x - w * 0.5, y - h + k], [x + w * 0.5, y - h + k], [x + w - k, y - h + 3 + k], [x + w - k, y + h - 3 - k], [x, y + h - k], [x - w + k, y + h - 3 - k]];
    d.poly(trim, at(0), { round: 2 }).poly(c, at(2), { edge: false, rim: false, grain: 0.08 });
    for (const i of [-3.6, 0, 3.6]) d.seam(c[1], [x + i * s, y - h + 4], [x + i * s, y + h - 4]);
    for (const i of [-0.55, 0.5]) d.box(trim, x - w + 1, y + h * i, w * 2 - 1, 2, { round: undefined, depth: 1, edge: false, rim: false });
  }
}
export function book(d: Pen, x: number, y: number, w: number, h: number, c: Ramp) {
  d.box(c, x, y, w, h, { round: undefined, depth: 1 }).box(C.paper, x + w - 1, y + 1, 1, h - 2, { round: undefined, depth: 0, edge: false, rim: false });
  if (w > 7) d.dots(C.brass[3], [x + 2, y + 1], [x + 2, y + h - 2]);
}
export function scroll(d: Pen, x1: number, y1: number, x2: number, y2: number, w = 3) {
  d.limb(C.paper, [[x1, y1, w], [x2, y2, w]]);
  d.dots(C.paper[1], [x2, y2], [x1, y1]);
}
/** Tufts of grass, feathers, straw: a fan of thin strokes. */
export function sheaf(d: Pen, c: Ramp, x: number, y: number, strokes: P[], w = 1.4) {
  for (const [dx, dy] of strokes) d.limb(c, [[x, y, w + 0.6], [x + dx * 0.55, y + dy * 0.5, w], [x + dx, y + dy, 1]], { round: undefined, depth: 1 });
}
export function patches(d: Pen, c: Ramp, ...at: [number, number, number, number][]) {
  for (const [x, y, w, h] of at) {
    const m = rect(d.mask(), x, y, w, h);
    d.fill(m, c, { round: undefined, depth: 0, onto: true, rim: false, edge: false });
    d.dots(c[4], [Math.round(x), Math.round(y)], [Math.round(x + w - 1), Math.round(y + h - 1)]);
  }
}
/** Scorch, mud, blood: scattered pixels, thicker towards the bottom row given. */
export function soil(d: Pen, c: Ramp, from: number, to: number, seed = 3, thick = 0.75) {
  const [y0, y1] = [d.px(0, from)[1], d.px(0, to + 1)[1]];
  for (let y = y0; y < y1; y++) for (let x = 0; x < d.p.w; x++) if (d.p.alpha(x, y) && noise(x >> 1, y >> 1, seed) * 0.8 + noise(x, y, seed) * 0.2 < ((y - y0) / Math.max(1, y1 - 1 - y0)) * thick) d.p.dot(x, y, c[noise(x >> 1, y, seed + 1) < 0.5 ? 1 : 2]);
}
export function antlers(d: Pen, x: number, y: number, s = 1, c: Ramp = C.horn, both = true) {
  for (const k of both ? [-1, 1] : [1]) {
    d.limb(c, [[x + k * 1.4, y, 2.4], [x + k * 5 * s, y - 4 * s, 2.2], [x + k * 7 * s, y - 10 * s, 1.8], [x + k * 5 * s, y - 15 * s, 1]], { round: undefined, depth: 1 });
    d.limb(c, [[x + k * 5 * s, y - 4 * s, 1.8], [x + k * 10 * s, y - 7 * s, 1]], { round: undefined, depth: 1 });
    d.limb(c, [[x + k * 6.8 * s, y - 9 * s, 1.6], [x + k * 11 * s, y - 13 * s, 1]], { round: undefined, depth: 1 });
  }
}
export const flat = (c: Ramp, i = 2): Ramp => [c[i], c[i], c[i], c[i], c[i]];
