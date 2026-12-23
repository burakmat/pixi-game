import { Container, Graphics, Sprite } from "pixi.js";
import { play } from "../audio/audio";
import { longRoad, roadHouse, VIEW_H, VIEW_W } from "../pixel/scenery";
import { Motes } from "./motes";
import { glow, tex } from "./pix";
import { calm, rand, W, type Scene } from "./stage";

export type VigilView = { k: "prologue"; page: number } | { k: "chapter"; n: number } | { k: "burn" | "name" | "dark" | "lost" } | { k: "year"; lit: number };

interface Lamp {
  halo: Sprite;
  pane: Graphics;
  on: number;
  want: number;
  /** Clock at which `want` changes to `next`. */
  at: number;
  next: number;
  /** Less light where they stand close. */
  room: number;
}
interface Walker {
  s: Sprite;
  from: number;
  to: number;
  t: number;
  ms: number;
  /** On its way to going out. */
  out?: boolean;
  left?: number;
}

/** Forty houses on one road, and how many of them still have a light. It is told here, not in the text. */
export class Vigil implements Scene {
  readonly root = new Container();
  private lamps: Lamp[] = [];
  private walkers: Walker[] = [];
  private motes = new Motes(260);
  private dawn: Graphics;
  private clock = 0;
  private quiet = calm();
  private warm = 0;
  constructor(view: VigilView) {
    this.root.scale.set(W / VIEW_W);
    this.root.addChild(new Sprite(tex("bg:road40", longRoad)));
    this.dawn = new Graphics().rect(0, 0, VIEW_W, VIEW_H).fill(0xff9a6c);
    this.dawn.blendMode = "add";
    this.dawn.alpha = 0;
    this.root.addChild(this.dawn);
    for (let i = 39; i >= 0; i--) {
      const h = roadHouse(i);
      // Where the road bends the houses crowd, and their light would add up to a bonfire.
      const near = Math.min(...[i - 2, i - 1, i + 1, i + 2].filter((k) => k >= 0 && k < 40).map((k) => Math.hypot(roadHouse(k).x - h.x, roadHouse(k).y - h.y)));
      const halo = new Sprite(glow());
      halo.anchor.set(0.5);
      halo.position.set(h.x, h.y - 6 * h.s);
      halo.scale.set(0.045 + h.s * 0.42);
      halo.tint = 0xff9a3c;
      halo.blendMode = "add";
      const pane = new Graphics();
      const w = Math.max(1, Math.round(4 * h.s));
      const at = Math.round(h.y - Math.max(1, 9 * h.s));
      pane.rect(Math.round(h.x - 9 * h.s), at, w, w + (h.s > 0.4 ? 1 : 0)).fill(0xffe0a0);
      if (h.s > 0.3) pane.rect(Math.round(h.x + 5 * h.s), at, w, w + 1).fill(0xffc870);
      this.lamps[i] = { halo, pane, on: 0, want: 0, at: Infinity, next: 0, room: Math.min(1, near / (34 * h.s)) ** 1.4 };
      this.root.addChild(halo, pane);
    }
    this.root.addChild(this.motes.root);
    this.show(view, true);
  }
  private light(i: number, on: boolean, after = 0) {
    const l = this.lamps[i];
    if (after) [l.at, l.next] = [this.clock + after, on ? 1 : 0];
    else [l.at, l.want] = [Infinity, on ? 1 : 0];
  }
  show(v: VigilView, now = false) {
    const all = (f: (i: number) => boolean) => this.lamps.forEach((l, i) => {
      this.light(i, f(i));
      if (now) l.on = l.want;
    });
    if (v.k === "prologue") {
      // From the mountains down: the first page has them all, and then it does not.
      const out = [38, 39, 39, 40][v.page] ?? 40;
      if (v.page === 0) all(() => true);
      let after = 500;
      for (let i = 39; i >= 0; i--) {
        if (39 - i >= out || !this.lamps[i].want) continue;
        this.light(i, false, after);
        after += 90 + i * 4;
      }
      if (v.page === 1) this.walk(1, 0.5, 5200, 0xffb050, after + 200);
      if (v.page === 3) for (const w of this.walkers) w.out = true;
    } else if (v.k === "chapter") {
      all((i) => i === 0);
      // The others are on their way too, and each chapter they are nearer.
      const head = [30, 21, 12, 5][v.n] ?? 5;
      for (let k = 0; k < 5 + v.n * 3; k++) this.walk(39, head + k * 1.3 + rand(-0.3, 0.3), 9000 + k * 500, 0x7fe0cc, 200 + k * 160);
    } else {
      all((i) => i === 0 && v.k !== "lost");
      if (v.k === "year") {
        this.warm = 0.1 + v.lit * 0.006;
        for (let i = 1; i < v.lit; i++) this.light(i, true, 900 + i * 200);
      }
      if (v.k === "burn") this.warm = 0.34;
      if (v.k === "name") {
        this.warm = 0.14;
        for (let i = 1; i < 40; i++) this.light(i, true, 1200 + i * 260);
      }
      if (v.k === "dark") for (const [d, c] of [[0, 0xffb050], [700, 0x7fe0cc]] as const) this.walk(0, 26, 26000, c, 900 + d);
    }
  }
  private walk(from: number, to: number, ms: number, color: number, after: number) {
    const s = new Sprite(glow());
    s.anchor.set(0.5);
    s.tint = color;
    s.blendMode = "add";
    s.alpha = 0;
    this.root.addChild(s);
    this.walkers.push({ s, from, to, t: -after / ms, ms });
  }
  update(dt: number) {
    this.clock += dt;
    this.lamps.forEach((l, i) => {
      if (this.clock >= l.at) {
        [l.want, l.at] = [l.next, Infinity];
        if (i < 6 || i % 3 === 0) play(l.want ? "ignite" : "click");
      }
      const h = roadHouse(i);
      if (l.on > 0.5 && l.want === 0 && l.on - dt / 260 <= 0.5) this.motes.burst(Math.round(3 + h.s * 8), () => ({ x: h.x + rand(-3, 3) * h.s, y: h.y - 14 * h.s, vy: rand(-14, -5), wave: 5, life: rand(900, 2200), size: Math.max(0.7, h.s * 1.8), color: 0x7c8498, alpha: 0.7 }));
      l.on += Math.max(-dt / 260, Math.min(dt / 420, l.want - l.on));
      const flick = this.quiet ? 1 : 0.92 + Math.sin(this.clock / 110 + i * 4) * 0.05 + Math.sin(this.clock / 43 + i) * 0.03;
      l.halo.alpha = l.on * (0.3 + h.s * 0.6) * flick * l.room;
      l.pane.alpha = l.on;
    });
    for (const w of this.walkers) {
      w.t = Math.min(1, w.t + dt / w.ms);
      if (w.t < 0) continue;
      const h = roadHouse(w.from + (w.to - w.from) * w.t);
      w.s.position.set(h.x + 3 * h.s, h.y - 1 * h.s);
      w.s.scale.set(0.025 + h.s * 0.11);
      w.s.alpha = Math.min(0.95, w.t * 9) * (this.quiet ? 1 : 0.85 + Math.sin(this.clock / 160 + w.ms) * 0.15) * (w.left ?? 1);
      if (w.out) w.left = Math.max(0, (w.left ?? 1) - dt / 1400);
    }
    this.dawn.alpha += (this.warm - this.dawn.alpha) * Math.min(1, dt / 4200);
    if (!this.quiet && Math.random() < dt / 40) this.motes.add({ x: rand(0, VIEW_W + 70), y: -3, vy: rand(14, 34), vx: rand(-18, -6), wave: 8, life: 13000, size: Math.random() > 0.75 ? 2 : 1, color: 0xc8d4e8, alpha: 0.75 });
    this.motes.update(dt);
  }
  destroy() {
    this.root.destroy({ children: true });
  }
}
