import type { RaceId } from "../rules/types";
import type { Look } from "./look";
import { blob, ellipse, limb, line, Mask, poly, Px, rect, type Paint, type Ramp, type Rgb } from "./px";

/** Room for a tall elf in a tall hat, or for a yeti. */
export const DOLL_W = 72;
export const DOLL_H = 84;
/** The row the soles stand on. One more is kept for the outline. */
export const GROUND = 82;
export type P = [number, number];

/** Where a body's joints are, in canvas pixels. Everything worn is placed from these, so one coat fits four races. */
export interface Rig {
  cx: number;
  hip: number;
  waist: number;
  sh: number;
  /** Half widths of shoulder, waist and hip. */
  sw: number;
  ww: number;
  hw: number;
  /** Middle of the head and its half width and half height. */
  hx: number;
  hy: number;
  hr: number;
  hh: number;
  leg: number;
  arm: number;
  /** Weapon hand and free hand. */
  hand: P;
  off: P;
  lean: number;
  crouch: number;
  /** How far apart the feet are. */
  gait: number;
}
const RIGS: Record<RaceId, [man: Partial<Rig>, woman: Partial<Rig>]> = {
  human: [
    { hip: 57, waist: 51, sh: 38, sw: 8, ww: 5.6, hw: 6, hx: 38, hy: 29, hr: 5, hh: 6.5, leg: 5.6, arm: 4.8, gait: 13 },
    { hip: 57, waist: 50, sh: 40, sw: 6.4, ww: 4.2, hw: 6.4, hx: 37.5, hy: 31, hr: 4.5, hh: 6, leg: 5, arm: 4, gait: 11 },
  ],
  elf: [
    { hip: 50, waist: 43, sh: 30, sw: 7, ww: 4.2, hw: 5, hx: 37.5, hy: 21, hr: 4.5, hh: 6.5, leg: 4.8, arm: 3.8, gait: 12 },
    { hip: 50, waist: 42, sh: 31, sw: 6, ww: 3.8, hw: 5.4, hx: 37.5, hy: 22, hr: 4.3, hh: 6, leg: 4.4, arm: 3.4, gait: 10 },
  ],
  dwarf: [
    { hip: 70, waist: 66, sh: 55, sw: 12, ww: 11.5, hw: 10, hx: 38, hy: 50, hr: 6.5, hh: 7.5, leg: 8, arm: 7, gait: 16 },
    { hip: 70, waist: 65, sh: 56, sw: 10, ww: 9, hw: 11, hx: 37.5, hy: 51, hr: 6, hh: 7, leg: 7, arm: 6, gait: 15 },
  ],
  halforc: [
    { cx: 33, hip: 58, waist: 49, sh: 30, sw: 13, ww: 9, hw: 8.5, hx: 44, hy: 25, hr: 6.2, hh: 8, leg: 7.6, arm: 7.4, gait: 18 },
    { cx: 34, hip: 58, waist: 48, sh: 32, sw: 10.8, ww: 7, hw: 9, hx: 42, hy: 25.5, hr: 5.7, hh: 7.6, leg: 6.8, arm: 6, gait: 15 },
  ],
};
export function rigOf(race: RaceId, fem: boolean, tweak: Partial<Rig> = {}): Rig {
  const r = { cx: 36, lean: 0, crouch: 0, ...RIGS[race][fem ? 1 : 0], ...tweak } as Rig;
  const low = r.crouch;
  for (const k of ["hip", "waist", "sh", "hy"] as const) r[k] += k === "hip" ? low * 0.8 : low;
  r.hx += r.lean * 1.4;
  const long = race === "halforc" ? 5 : 0;
  r.hand = tweak.hand ? [r.cx + tweak.hand[0], r.waist + tweak.hand[1]] : [r.cx + r.lean + r.sw + (race === "elf" ? 10 : race === "halforc" ? 12 : 9), r.waist - 1 + long];
  r.off = tweak.off ? [r.cx + tweak.off[0], r.waist + tweak.off[1]] : [r.cx + r.lean - r.sw - (race === "dwarf" ? 3.5 : 5), r.hip + long];
  return r;
}

const SOLID: Paint = { round: 1, edge: true };
/** A pen that knows whose body it is drawing on. */
export class Pen {
  /** A close-up: how many pixels to a unit, and the unit in the top left corner. The hearth lights it from below. */
  constructor(readonly p: Px, readonly r: Rig, readonly l: Look, readonly stride = 0, readonly view?: { k: number; x: number; y: number }) {}
  mask() {
    const m = this.p.mask();
    if (this.view) [m.k, m.ox, m.oy] = [this.view.k, this.view.x, this.view.y];
    return m;
  }
  /** From drawing units to pixels. */
  px(x: number, y: number): P {
    const v = this.view;
    return v ? [Math.round((x - v.x) * v.k), Math.round((y - v.y) * v.k)] : [Math.round(x), Math.round(y)];
  }
  fill(m: Mask, c: Ramp, o: Paint = {}) {
    this.p.paint(m, c, this.view ? { ...SOLID, low: true, strand: true, ...o } : { ...SOLID, ...o });
    return this;
  }
  poly(c: Ramp, pts: P[], o?: Paint) {
    return this.fill(poly(this.mask(), ...pts), c, o);
  }
  blob(c: Ramp, pts: P[], o?: Paint) {
    return this.fill(blob(this.mask(), ...pts), c, o);
  }
  limb(c: Ramp, pts: [number, number, number][], o?: Paint) {
    return this.fill(limb(this.mask(), ...pts), c, o);
  }
  oval(c: Ramp, x: number, y: number, rx: number, ry: number, o?: Paint) {
    return this.fill(ellipse(this.mask(), x, y, rx, ry), c, o);
  }
  box(c: Ramp, x: number, y: number, w: number, h: number, o?: Paint) {
    return this.fill(rect(this.mask(), x, y, w, h), c, o);
  }
  /** Thin things: straps, seams, chains, twigs. */
  line(c: Ramp, x1: number, y1: number, x2: number, y2: number, w = 1, o: Paint = {}) {
    return this.fill(line(this.mask(), x1, y1, x2, y2, w), c, { round: undefined, depth: w > 1 ? 1 : 0, edge: w > 1, ...o });
  }
  /** Marks on whatever is already there. */
  seam(c: Rgb, ...pts: P[]) {
    const m = this.p.mask();
    const to = this.mask();
    for (let i = 0; i + 1 < pts.length; i++) line(m, ...to.mid(...pts[i]), ...to.mid(...pts[i + 1]), 1);
    for (let y = m.y0; y <= m.y1; y++) for (let x = m.x0; x <= m.x1; x++) if (m.get(x, y) && this.p.alpha(x, y)) this.p.dot(x, y, c);
    return this;
  }
  dot(x: number, y: number, c: Rgb | string) {
    if (!this.view) this.p.dot(x, y, c);
    else {
      const [a, b] = [this.px(Math.round(x), Math.round(y)), this.px(Math.round(x) + 1, Math.round(y) + 1)];
      for (let j = a[1]; j < b[1]; j++) for (let i = a[0]; i < b[0]; i++) this.p.dot(i, j, c);
    }
    return this;
  }
  dots(c: Rgb | string, ...points: P[]) {
    for (const [x, y] of points) this.dot(x, y, c);
    return this;
  }
  alpha(x: number, y: number) {
    return this.p.alpha(...this.px(Math.round(x), Math.round(y)));
  }
  shine(x: number, y: number, radius: number, c: Rgb | string, power?: number) {
    this.p.shine(...this.px(x, y), radius * (this.view?.k ?? 1), c, power);
    return this;
  }
  /** Links: every other pixel bright, so it reads as chain at any size. */
  chain(c: Ramp, ...pts: P[]) {
    let n = 0;
    for (let i = 0; i + 1 < pts.length; i++) {
      const [[x1, y1], [x2, y2]] = [pts[i], pts[i + 1]];
      const len = Math.max(1, Math.round(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1))));
      for (let k = 0; k <= len; k++) {
        const [x, y] = [Math.round(x1 + ((x2 - x1) * k) / len), Math.round(y1 + ((y2 - y1) * k) / len)];
        this.dot(x, y, c[n % 2 ? 1 : 4]).dot(x, y + 1, c[n++ % 2 ? 2 : 0]);
      }
    }
    return this;
  }
}

/** The dark side of anything, for limbs and cloth that are further away. */
export const dim = (c: Ramp): Ramp => [c[0], c[0], c[1], c[1], c[2]];

export function legs(d: Pen, cloth: Ramp, boots: Ramp, o: { cuff?: Ramp; bare?: boolean; tall?: number } = {}) {
  const { r } = d;
  const bend = r.crouch * 0.7;
  for (const s of [-1, 1] as const) {
    const top = r.cx + s * r.hw * 0.5;
    const foot = r.cx + s * (r.gait / 2 + d.stride * 3.4) + (s > 0 ? 0.5 : -0.5);
    const knee = (r.hip + GROUND) / 2 + 1;
    const w = r.leg;
    d.limb(cloth, [[top, r.hip, w + 1.5], [(top + foot) / 2 + bend + 0.6, knee, w - 0.4], [foot, GROUND - 4, w - 1.4]]);
    const tall = o.tall ?? (GROUND - r.hip) * 0.42;
    const at = GROUND - tall;
    const kx = (top + foot) / 2 + bend * 0.5 + (foot - top) * 0.25;
    if (!o.bare) d.limb(boots, [[kx, at, w + 0.2], [foot, GROUND - 3, w - 0.8]]);
    const len = w * 0.75 + 2.2;
    d.poly(o.bare ? cloth : boots, [[foot - w / 2, GROUND - 3.5], [foot + w / 2 - 1, GROUND - 3.5], [foot + len, GROUND - 1.4], [foot + len, GROUND], [foot - w / 2 - 0.4, GROUND]], { depth: 1, round: undefined });
    if (o.cuff) d.box(o.cuff, kx - w / 2 - 0.6, at - 1, w + 1.4, 2, { depth: 1, round: undefined });
  }
}
export function torso(d: Pen, c: Ramp, o: Paint & { belly?: number } = {}) {
  const { cx, sh, sw, waist, ww, hip, hw, lean } = d.r;
  const mid = sh + (waist - sh) * 0.45;
  const b = o.belly ?? 0;
  if (d.l.race === "halforc") {
    // The back climbs over the neck, and the head hangs in front of it.
    const { hx, hy } = d.r;
    d.blob(c, [[cx + lean - sw, sh + 7], [cx + lean - sw + 3, sh], [cx + lean, sh - 4], [hx - 3, hy - 1], [hx + 1, hy + 7], [cx + lean + sw, sh + 4], [cx + lean + sw, mid + 2], [cx + ww + b, waist], [cx + hw, hip + 1], [cx - hw, hip + 1], [cx - ww, waist], [cx + lean - sw + 0.6, mid + 2]], o);
    return;
  }
  d.poly(c, [[cx + lean - sw, sh + 2.4], [cx + lean - sw + 3, sh], [cx + lean + sw - 3, sh], [cx + lean + sw, sh + 2.4], [cx + lean * 0.6 + sw - 0.4 + b * 0.4, mid], [cx + ww + b, waist], [cx + hw, hip + 1], [cx - hw, hip + 1], [cx - ww, waist], [cx + lean * 0.6 - sw + 0.8, mid]], o);
}
export function neck(d: Pen, c = d.l.skin) {
  const { cx, lean, hx, hy, hh, sh, hr } = d.r;
  if (d.view) {
    // The jaw keeps the top of it dark, the hearth finds the rest.
    const w = hr * (d.l.fem || d.l.race === "elf" ? 0.5 : 0.62);
    const half = c[1].map((v, i) => (v + c[2][i]) >> 1) as Rgb;
    d.poly([c[0], c[1], half, c[2], c[2]], [[cx + lean - w, sh + 4], [cx + lean + 2 + w, sh + 4], [hx + w * 0.8, hy + hh - 3], [hx - w * 1.2, hy + hh - 3]], { strand: false });
    d.poly([c[0], c[0], c[1], c[1], c[1]], [[hx - w * 1.1, hy + hh - 2], [hx + w * 0.8, hy + hh - 2], [hx + w * 0.7, hy + hh + 0.8], [hx - w * 0.6, hy + hh + 1.8]], { round: undefined, depth: 0, edge: false, rim: false });
    return;
  }
  d.poly(dim(c), [[cx + lean + 1 - hr * 0.6, sh + 2], [cx + lean + 1 + hr * 0.6, sh + 2], [hx + hr * 0.35, hy + hh - 2], [hx - hr * 0.75, hy + hh - 3]], { round: undefined, depth: 0, edge: false });
}
/** Shoulder, elbow, wrist, hand. `bell` is how much a sleeve opens towards the hand. */
export function arm(d: Pen, side: "hand" | "off", sleeve: Ramp, o: { glove?: Ramp; bell?: number; bare?: number; fist?: boolean; upper?: Ramp } = {}) {
  const { r } = d;
  const s = side === "hand" ? 1 : -1;
  const [x, y] = r[side];
  // An orc's arms hang from under the jaw, not beside it.
  const orc = d.l.race === "halforc" && s > 0;
  const [sx, sy] = [r.cx + r.lean + s * (r.sw - (orc ? 1.6 : 0.6)), r.sh + r.arm * 0.7 + (orc ? 4.5 : 0)];
  const drop = Math.hypot(x - sx, y - sy);
  const [ex, ey] = [(sx + x) / 2 + (s > 0 ? -1 : -2.4 - r.arm * 0.14), (sy + y) / 2 + (s > 0 ? Math.max(2, 9 - drop * 0.25) : 0)];
  const w = r.arm;
  if (d.view) {
    // From near by an arm is a shoulder and a line going down out of the picture.
    const top = r.sh + w * 0.62 + (orc ? 5 : d.l.race === "dwarf" ? 4.4 : 1.6);
    const [ax, bx] = [r.cx + r.lean + s * (r.sw - w * 0.3), r.cx + r.lean + s * (r.sw + 1.4)];
    d.limb(o.bare && o.bare >= 1 ? d.l.skin : o.upper ?? sleeve, [[ax, top, w], [bx + s * 0.6, top + w, w + 2], [bx + s * 2, top + 20, w + 2]]);
    return;
  }
  const bell = o.bell ?? 0;
  const near = s > 0 ? sleeve : sleeve;
  const skin = o.glove ?? d.l.skin;
  if (o.bare) {
    d.limb(d.l.skin, [[sx, sy, w + 0.6], [ex, ey, w - 0.6], [x, y, w - 1.6]]);
    if (o.bare < 1) d.limb(near, [[sx, sy, w + 1.2], [sx + (ex - sx) * 0.8, sy + (ey - sy) * 0.8, w + 0.4]]);
  } else {
    const [wx, wy] = [x - (x - ex) * 0.16, y - (y - ey) * 0.16];
    d.limb(near, [[sx, sy, w + 1], [ex, ey, w + bell * 0.4], [wx, wy, w - 1 + bell]]);
  }
  if (o.upper) d.limb(o.upper, [[sx, sy, w + 1.4], [ex, ey, w + 0.4]]);
  const h = Math.max(3, w * 0.42 + 2);
  if (o.fist !== false) d.oval(skin, x, y, h / 2 - 0.1, h / 2 - 0.1, { round: undefined, depth: 1 });
}
