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
  /** The corner to corner box of everything set, so painting can skip the empty rest. */
  x0: number;
  y0: number;
  x1 = -1;
  y1 = -1;
  /** Shapes are given in the drawing's own units. A close-up is the same drawing through a bigger `k`. */
  k = 1;
  ox = 0;
  oy = 0;
  constructor(readonly w: number, readonly h: number) {
    this.d = new Uint8Array(w * h);
    this.x0 = w;
    this.y0 = h;
  }
  /** Where the middle of a unit lands. */
  mid(x: number, y: number): [number, number] {
    return this.k === 1 ? [x, y] : [(x + 0.5 - this.ox) * this.k - 0.5, (y + 0.5 - this.oy) * this.k - 0.5];
  }
  get(x: number, y: number) {
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0;
  }
  set(x: number, y: number, v = 1) {
    if (!(x >= 0 && y >= 0 && x < this.w && y < this.h)) return;
    this.d[y * this.w + x] = v;
    if (x < this.x0) this.x0 = x;
    if (x > this.x1) this.x1 = x;
    if (y < this.y0) this.y0 = y;
    if (y > this.y1) this.y1 = y;
  }
  /** Take another shape out of this one. */
  cut(o: Mask) {
    for (let i = 0; i < this.d.length; i++) if (o.d[i]) this.d[i] = 0;
    return this;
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
  /** Light the whole volume in bands and not just its edges. For anything bigger than a few pixels. 2 is polished metal. */
  round?: 1 | 2;
  /** Press a dark line into whatever this lies on top of. */
  edge?: boolean;
  /** The light comes from the lower right, as from a hearth. */
  low?: boolean;
  /** Grain that runs downwards in threads. */
  strand?: boolean;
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
    if (o.edge) this.press(m);
    if (o.round) this.volume(m, r, o);
    else {
      const depth = o.depth ?? 1;
      const out = (x: number, y: number) => !m.get(x, y);
      const n = o.low ? -1 : 1;
      for (let y = m.y0; y <= m.y1; y++)
        for (let x = m.x0; x <= m.x1; x++) {
          if (!m.get(x, y)) continue;
          if (o.onto && !this.alpha(x, y)) continue;
          if (o.behind && this.alpha(x, y)) continue;
          let tone = 2;
          if (depth > 0) {
            if (out(x + n, y + n) || out(x, y + n) || out(x + n, y)) tone = 1;
            else if (depth > 1 && (out(x + 2 * n, y + 2 * n) || out(x + n, y + 2 * n))) tone = 1;
            else if (out(x - n, y - n) && out(x, y - n)) tone = 4;
            else if (out(x - n, y) || out(x, y - n) || out(x - n, y - n)) tone = 3;
          }
          if (o.grain && noise(x, o.strand ? y >> 2 : y, o.seed ?? 1) < o.grain) tone = Math.max(1, tone - 1);
          this.dot(x, y, r[tone]);
        }
    }
    if (o.rim !== false) this.rim(m, r[0]);
    return this;
  }
  /** Bands of light across a whole shape, measured from its lit edge to its dark one. */
  private volume(m: Mask, r: Ramp, o: Paint) {
    const w = m.x1 - m.x0 + 3;
    const h = m.y1 - m.y0 + 3;
    if (w < 3 || h < 3) return;
    const near = new Uint8Array(w * h);
    const far = new Uint8Array(w * h);
    for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) if (m.get(m.x0 + i - 1, m.y0 + j - 1)) near[j * w + i] = near[(j - 1) * w + i - 1] + 1;
    for (let j = h - 2; j > 0; j--) for (let i = w - 2; i > 0; i--) if (near[j * w + i]) far[j * w + i] = far[(j + 1) * w + i + 1] + 1;
    const deep = mix(r[0], r[1], 0.45);
    for (let j = 1; j < h - 1; j++)
      for (let i = 1; i < w - 1; i++) {
        const k = j * w + i;
        const [x, y] = [m.x0 + i - 1, m.y0 + j - 1];
        if (!near[k] || (o.onto && !this.alpha(x, y)) || (o.behind && this.alpha(x, y))) continue;
        const [a, b] = o.low ? [far[k], near[k]] : [near[k], far[k]];
        const at = a / (a + b);
        const thick = a + b > 7;
        let tone = at < 0.24 ? 3 : at < 0.6 ? 2 : at < 0.86 || !thick ? 1 : 0;
        if (o.round === 2) tone = at < 0.16 ? 2 : at < 0.34 ? 4 : at < 0.46 ? 3 : at < 0.64 ? 2 : at < 0.86 ? 1 : thick ? 0 : 1;
        if (o.grain && noise(x, o.strand ? y >> 2 : y, o.seed ?? 1) < o.grain) tone = Math.max(0, tone - 1);
        this.dot(x, y, tone ? r[tone] : deep);
      }
  }
  /** The dark line where one thing lies on another. */
  press(m: Mask, t = 0.62) {
    const under: Rgb = [18, 11, 26];
    for (let y = m.y0 - 1; y <= m.y1 + 1; y++)
      for (let x = m.x0 - 1; x <= m.x1 + 1; x++) {
        if (m.get(x, y) || !this.alpha(x, y)) continue;
        if (!(m.get(x - 1, y) || m.get(x + 1, y) || m.get(x, y - 1) || m.get(x, y + 1))) continue;
        const i = (y * this.w + x) * 4;
        this.data.set(mix([this.data[i], this.data[i + 1], this.data[i + 2]], under, t), i);
      }
    return this;
  }
  /** Dark pixels just outside a mask, wherever they fall on nothing. */
  rim(m: Mask, c: Rgb) {
    for (let y = m.y0 - 1; y <= m.y1 + 1; y++)
      for (let x = m.x0 - 1; x <= m.x1 + 1; x++) {
        if (m.get(x, y)) continue;
        if (m.get(x - 1, y) || m.get(x + 1, y) || m.get(x, y - 1) || m.get(x, y + 1)) if (!this.alpha(x, y)) this.dot(x, y, c);
      }
    return this;
  }
  /** Warm (or cold) light falling on whatever is already drawn near a point. */
  shine(cx: number, cy: number, radius: number, c: Rgb | string, power = 0.6) {
    const to = typeof c === "string" ? hex(c) : c;
    for (let y = Math.max(0, Math.floor(cy - radius)); y <= Math.min(this.h - 1, cy + radius); y++)
      for (let x = Math.max(0, Math.floor(cx - radius)); x <= Math.min(this.w - 1, cx + radius); x++) {
        const i = (y * this.w + x) * 4;
        // Three steps of light and no smooth ramp, or it stops looking like pixels.
        const f = Math.ceil((1 - Math.hypot(x - cx, y - cy) / radius) * 3) / 3;
        if (!this.data[i + 3] || f <= 0) continue;
        for (let k = 0; k < 3; k++) {
          const v = this.data[i + k];
          this.data[i + k] = v + (255 - v) * (to[k] / 255) * f * power * (0.35 + v / 400);
        }
      }
    return this;
  }
  /** One dark line round the whole drawing. */
  outline(c: Rgb = [18, 11, 26]) {
    const m = this.mask();
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (this.data[(y * this.w + x) * 4 + 3]) m.set(x, y);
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
  /** The box round everything drawn. */
  bounds() {
    let [x0, y0, x1, y1] = [this.w, this.h, -1, -1];
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++)
        if (this.data[(y * this.w + x) * 4 + 3]) [x0, y0, x1, y1] = [Math.min(x0, x), Math.min(y0, y), Math.max(x1, x), Math.max(y1, y)];
    return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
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
  if (m.k !== 1) {
    [cx, cy] = m.mid(cx, cy);
    [rx, ry] = [(rx + 0.4) * m.k - 0.4, (ry + 0.4) * m.k - 0.4];
  }
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
    for (let x = Math.floor(cx - rx); x <= cx + rx; x++) if (((x - cx) / (rx + 0.2)) ** 2 + ((y - cy) / (ry + 0.2)) ** 2 <= 1) m.set(x, y);
  return m;
}
export function rect(m: Mask, x: number, y: number, w: number, h: number) {
  if (m.k !== 1) {
    const [x1, y1] = [Math.round((x - m.ox) * m.k), Math.round((y - m.oy) * m.k)];
    [w, h] = [Math.max(1, Math.round((x + w - m.ox) * m.k) - x1), Math.max(1, Math.round((y + h - m.oy) * m.k) - y1)];
    [x, y] = [x1, y1];
  }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) m.set(Math.round(x) + i, Math.round(y) + j);
  return m;
}
export function poly(m: Mask, ...p: [number, number][]) {
  if (m.k !== 1) p = p.map(([x, y]) => m.mid(x, y));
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
  if (m.k !== 1) {
    [x1, y1] = m.mid(x1, y1);
    [x2, y2] = m.mid(x2, y2);
    width = Math.max(1, Math.round(width * m.k * 0.8));
  }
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
/** A chain of thick points: arms, horns, tails, braids. Each point is x, y and how wide it is there. */
export function limb(m: Mask, ...p: [number, number, number][]) {
  if (m.k !== 1) p = p.map(([x, y, w]) => [(x - m.ox) * m.k, (y - m.oy) * m.k, w * m.k]);
  for (let i = 0; i + 1 < p.length || (i === 0 && p.length === 1); i++) {
    const [x1, y1, w1] = p[i];
    const [x2, y2, w2] = p[i + 1] ?? p[i];
    const n = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) * 1.6));
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      const [x, y, r] = [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, (w1 + (w2 - w1) * t) / 2];
      for (let j = Math.ceil(y - r); j < Math.ceil(y + r); j++)
        for (let k2 = Math.ceil(x - r); k2 < Math.ceil(x + r); k2++) if (r < 1.8 || (k2 + 0.5 - x) ** 2 + (j + 0.5 - y) ** 2 <= r * r + 0.35) m.set(k2, j);
    }
  }
  return m;
}
/** A closed shape through its points without corners: cloth, bellies, backs. */
export function blob(m: Mask, ...p: [number, number][]) {
  const q: [number, number][] = [];
  const n = p.length;
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [p[(i + n - 1) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]];
    for (let k = 0; k < 5; k++) {
      const t = k / 5;
      const at = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      q.push([at(0), at(1)]);
    }
  }
  return poly(m, ...q);
}
/** Let the lower edge of a shape run out in uneven threads: torn hems, fur, beards, straw. */
export function fray(m: Mask, len: number, seed = 1, wide = 1) {
  len *= m.k;
  wide = Math.max(1, Math.round(wide * m.k * 0.8));
  const low: number[] = [];
  for (let x = m.x0; x <= m.x1; x++) {
    let y = m.y1;
    while (y >= m.y0 && !m.get(x, y)) y--;
    low[x] = y;
  }
  for (let x = m.x0, end = m.x1; x <= end; x++) {
    const n = Math.round(noise(Math.floor(x / wide), 7, seed) * len);
    if (low[x] >= m.y0) for (let k = 1; k <= n; k++) m.set(x, low[x] + k);
  }
  return m;
}
