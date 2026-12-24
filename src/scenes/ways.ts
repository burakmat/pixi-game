import { H, W } from "./stage";

export type P = [number, number];
type Box = [x0: number, y0: number, x1: number, y1: number];

/** Where a person can put their feet in the hall, and how to get from one place to another. */
const CELL = 12;
const [NX, NY] = [Math.ceil(W / CELL), Math.ceil(H / CELL)];
export class Ways {
  private shut: boolean[];
  constructor(private floor: Box, private blocks: Box[]) {
    this.shut = Array.from({ length: NX * NY }, (_, i) => !this.open((i % NX + 0.5) * CELL, (Math.floor(i / NX) + 0.5) * CELL));
  }
  open(x: number, y: number) {
    const [a, b, c, d] = this.floor;
    return x >= a && y >= b && x <= c && y <= d && !this.blocks.some((k) => x > k[0] && y > k[1] && x < k[2] && y < k[3]);
  }
  /** One step, sliding along whatever is in the way. */
  slide([x, y]: P, dx: number, dy: number): P {
    // Somebody who starts inside a table is let out of it.
    if (!this.open(x, y)) return this.near([x, y]);
    if (this.open(x + dx, y + dy)) return [x + dx, y + dy];
    if (this.open(x + dx, y)) return [x + dx, y];
    if (this.open(x, y + dy)) return [x, y + dy];
    return [x, y];
  }
  near(p: P): P {
    if (this.open(...p)) return p;
    let best: P = p;
    let far = Infinity;
    for (let i = 0; i < this.shut.length; i++) {
      if (this.shut[i]) continue;
      const c: P = [(i % NX + 0.5) * CELL, (Math.floor(i / NX) + 0.5) * CELL];
      const d = Math.hypot(c[0] - p[0], c[1] - p[1]);
      if (d < far) [best, far] = [c, d];
    }
    return best;
  }
  private clear(a: P, b: P) {
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4);
    for (let i = 1; i < n; i++) if (!this.open(a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n)) return false;
    return true;
  }
  path(from: P, to: P): P[] {
    const [a, b] = [this.near(from), this.near(to)];
    if (this.clear(a, b)) return [b];
    const cell = (p: P) => Math.min(NY - 1, Math.floor(p[1] / CELL)) * NX + Math.min(NX - 1, Math.floor(p[0] / CELL));
    const [s, e] = [cell(b), cell(a)];
    const back = new Map<number, number>([[s, -1]]);
    const queue = [s];
    for (let q = 0; q < queue.length && !back.has(e); q++) {
      const i = queue[q];
      for (const d of [1, -1, NX, -NX]) if (!this.shut[i + d] && !back.has(i + d) && Math.abs((i + d) % NX - (i % NX)) < 2) { back.set(i + d, i); queue.push(i + d); }
    }
    if (!back.has(e)) return [b];
    const all: P[] = [];
    for (let i = back.get(e)!; i >= 0; i = back.get(i)!) all.push([(i % NX + 0.5) * CELL, (Math.floor(i / NX) + 0.5) * CELL]);
    all[all.length - 1] = b;
    // Then cut the corners that can be cut.
    const out: P[] = [];
    let at = a;
    for (let i = 0; i < all.length; i++) {
      if (i < all.length - 1 && this.clear(at, all[i + 1])) continue;
      out.push((at = all[i]));
    }
    return out;
  }
}
