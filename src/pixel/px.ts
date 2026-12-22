/**
 * A tiny pixel-art engine. Shapes are drawn as masks, then every mask gets the same treatment:
 * light from the top left, shade to the bottom right, a dark rim. That one rule is what makes
 * a goblin, a ring and a bishop look like they came from the same hand.
 */
export type Rgb = [number, number, number];
/** Darkest to lightest: rim, shade, base, light, shine. */
export type Ramp = [Rgb, Rgb, Rgb, Rgb, Rgb];

export const hex = (h: string): Rgb => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t)) as Rgb;
const COLD: Rgb = [22, 14, 38];
const WARM: Rgb = [255, 236, 190];

/** Shadows lean plum and lights lean candle, so everything sits in the same room. */
export function ramp(base: string | Rgb, shine = 0.35): Ramp {
  const c = typeof base === "string" ? hex(base) : base;
  return [mix(c, COLD, 0.72), mix(c, COLD, 0.36), c, mix(c, WARM, shine * 0.55), mix(c, WARM, shine)];
}

export class Mask {
  readonly d: Uint8Array;
  constructor(readonly w: number, readonly h: number) {
    this.d = new Uint8Array(w * h);
  }
  get(x: number, y: number) {
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0;
  }
  set(x: number, y: number, v = 1) {
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = v;
  }
}

export interface Paint {
  /** 0 flat, 1 normal rounding, 2 deeper. */
  depth?: number;
  rim?: boolean;
  /** Keep only where something is already drawn. */
  onto?: boolean;
  behind?: boolean;
  /** 0 to 1: scatter shade pixels, for fur, chain and cloth. */
  grain?: number;
  seed?: number;
}

export class Px {
  readonly data: Uint8ClampedArray<ArrayBuffer>;
  constructor(readonly w: number, readonly h: number) {
    this.data = new Uint8ClampedArray(w * h * 4);
  }
  mask() {
    return new Mask(this.w, this.h);
  }
  alpha(x: number, y: number) {
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.data[(y * this.w + x) * 4 + 3] : 0;
  }
  dot(x: number, y: number, c: Rgb | string, a = 255) {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return this;
    const [r, g, b] = typeof c === "string" ? hex(c) : c;
    this.data.set([r, g, b, a], (y * this.w + x) * 4);
    return this;
  }
  dots(c: Rgb | string, ...points: [number, number][]) {
    for (const [x, y] of points) this.dot(x, y, c);
    return this;
  }

  paint(m: Mask, r: Ramp, o: Paint = {}) {
    const depth = o.depth ?? 1;
    const out = (x: number, y: number) => !m.get(x, y);
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++) {
        if (!m.get(x, y)) continue;
        if (o.onto && !this.alpha(x, y)) continue;
        if (o.behind && this.alpha(x, y)) continue;
        let tone = 2;
        if (depth > 0) {
          if (out(x + 1, y + 1) || out(x, y + 1) || out(x + 1, y)) tone = 1;
          else if (depth > 1 && (out(x + 2, y + 2) || out(x + 1, y + 2))) tone = 1;
          else if (out(x - 1, y - 1) && out(x, y - 1)) tone = 4;
          else if (out(x - 1, y) || out(x, y - 1) || out(x - 1, y - 1)) tone = 3;
        }
        if (o.grain && noise(x, y, o.seed ?? 1) < o.grain) tone = Math.max(1, tone - 1);
        this.dot(x, y, r[tone]);
      }
    if (o.rim !== false) this.rim(m, r[0]);
    return this;
  }
  /** Dark pixels just outside a mask, wherever they fall on something else or on nothing. */
  rim(m: Mask, c: Rgb) {
    for (let y = -1; y <= this.h; y++)
      for (let x = -1; x <= this.w; x++) {
        if (m.get(x, y)) continue;
        if (m.get(x - 1, y) || m.get(x + 1, y) || m.get(x, y - 1) || m.get(x, y + 1)) if (!this.alpha(x, y)) this.dot(x, y, c);
      }
    return this;
  }
  /** One dark line round the whole drawing. */
  outline(c: Rgb = [18, 11, 26]) {
    const m = this.mask();
    for (let i = 0; i < m.d.length; i++) m.d[i] = this.data[i * 4 + 3] ? 1 : 0;
    return this.rim(m, c);
  }
  each(f: (x: number, y: number, rgb: Rgb) => Rgb | null) {
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++) {
        const i = (y * this.w + x) * 4;
        if (!this.data[i + 3]) continue;
        const c = f(x, y, [this.data[i], this.data[i + 1], this.data[i + 2]]);
        if (c) this.data.set(c, i);
        else this.data[i + 3] = 0;
      }
    return this;
  }
  draw(src: Px, dx: number, dy: number, flip = false) {
    for (let y = 0; y < src.h; y++)
      for (let x = 0; x < src.w; x++) {
        const i = (y * src.w + x) * 4;
        if (src.data[i + 3]) this.dot(dx + (flip ? src.w - 1 - x : x), dy + y, [src.data[i], src.data[i + 1], src.data[i + 2]], src.data[i + 3]);
      }
    return this;
  }
}

export function noise(x: number, y: number, seed: number) {
  let h = (x * 374761393 + y * 668265263 + seed * 2246822519) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

// ---- shapes ----
export function ellipse(m: Mask, cx: number, cy: number, rx: number, ry: number) {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
    for (let x = Math.floor(cx - rx); x <= cx + rx; x++) if (((x - cx) / (rx + 0.2)) ** 2 + ((y - cy) / (ry + 0.2)) ** 2 <= 1) m.set(x, y);
  return m;
}
export function rect(m: Mask, x: number, y: number, w: number, h: number) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) m.set(Math.round(x) + i, Math.round(y) + j);
  return m;
}
export function poly(m: Mask, ...p: [number, number][]) {
  const ys = p.map((q) => q[1]);
  for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const xs: number[] = [];
    for (let i = 0; i < p.length; i++) {
      const [x1, y1] = p[i];
      const [x2, y2] = p[(i + 1) % p.length];
      const yc = y + 0.01;
      if (y1 <= yc !== y2 <= yc) xs.push(x1 + ((yc - y1) / (y2 - y1)) * (x2 - x1));
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x <= Math.round(xs[i + 1]); x++) m.set(x, y);
  }
  return m;
}
export function line(m: Mask, x1: number, y1: number, x2: number, y2: number, width = 1) {
  const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);
  const r = (width - 1) / 2;
  for (let i = 0; i <= n; i++) {
    const x = x1 + ((x2 - x1) * i) / n;
    const y = y1 + ((y2 - y1) * i) / n;
    if (width <= 1) m.set(Math.round(x), Math.round(y));
    else for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) m.set(Math.round(x + dx), Math.round(y + dy));
  }
  return m;
}
