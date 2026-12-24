import { Container, Graphics, Sprite } from "pixi.js";
import { play } from "../audio/audio";
import { COMPANY } from "../content/company";
import { adventurerFigure } from "../pixel/doll";
import { FARMS, FLAMES, HILLS, INN, skyFlame, specks, vale, VIEW_H, VIEW_W } from "../pixel/scenery";
import type { Ending } from "../rules/types";
import { Motes } from "./motes";
import { glow, silhouette, tex } from "./pix";
import { calm, rand, W, type Scene } from "./stage";

export type VigilView = { k: "prologue" } | { k: "chapter"; n: number; hills?: number } | { k: "star"; n: 1 | 12; hills?: number } | { k: Ending | "lost" };

/** Something that burns, or did. */
interface Light {
  x: number;
  y: number;
  halo: Sprite;
  core: Container;
  size: number;
  on: number;
  want: number;
  /** Clock at which `want` changes to `next`. */
  at: number;
  next: number;
  /** Clock at which it began to go. A star takes its time about it: yellow, and then red. */
  dying?: number;
  color: number;
}
/** In what order the twelve go: the one over everybody's door first, and last of them the Grave's. */
const OUT = [0, 2, 5, 8, 3, 6, 9, 1, 4, 7, 10, 11];
const gone = (month: number) => (month < 11 ? 0 : [5, 8, 11][month - 11]);
const DYING = 3400;
const mix = (a: number, b: number, k: number) => [16, 8, 0].reduce((c, s) => c | (Math.round(((a >> s) & 255) * (1 - k) + ((b >> s) & 255) * k) << s), 0);
const LAST = 12;

/** The Vale at night, with the thirteen over it, and one inn. The lights tell it, the text does not have to. */
export class Vigil implements Scene {
  readonly root = new Container();
  private flames: Light[];
  private hills: Light[];
  private farms: Light[];
  private inn: Light;
  private walkers: { s: Sprite; x: number }[] = [];
  /** Twelve of them with something in the middle, once they have turned round. */
  private eyes?: { g: Graphics; at: number };
  private pilgrims: { root: Container; halo: Sprite; at: number }[] = [];
  private motes = new Motes(260);
  private dawn: Graphics;
  private specks: Sprite;
  private clock = 0;
  private get quiet() { return calm(); }
  private warm = 0;
  private snowing = 1;
  private grown = 0;
  private grow = 0;
  constructor(view: VigilView) {
    this.root.scale.set(W / VIEW_W);
    this.root.addChild(new Sprite(tex("bg:vale", vale)));
    this.specks = new Sprite(tex("bg:specks", specks));
    this.root.addChild(this.specks);
    this.dawn = new Graphics();
    // It comes up from behind the ridge, and does not reach the top.
    for (let y = 0; y < 128; y += 4) this.dawn.rect(0, y, VIEW_W, 4).fill({ color: 0xffb678, alpha: (y / 128) ** 1.4 });
    this.dawn.rect(0, 128, VIEW_W, VIEW_H - 128).fill({ color: 0xffb678, alpha: 0.3 });
    this.dawn.blendMode = "add";
    this.dawn.alpha = 0;
    this.root.addChild(this.dawn);
    this.flames = FLAMES.map(({ x, y, color }, i) => {
      const s = new Sprite(tex("sky:flame", skyFlame));
      s.anchor.set(0.5, 0.75);
      s.tint = color;
      return this.light(x, y, color, i === 6 ? 0.42 : 0.34, s);
    });
    const pane = (w: number, h: number) => new Graphics().rect(Math.round(-w / 2), Math.round(-h / 2), w, h).fill(0xffe0a0);
    this.hills = HILLS.map(({ x, y }) => this.light(x, y, 0xff8a34, 0.16, pane(2, 2)));
    this.farms = FARMS.map(({ x, y, s }) => this.light(x - 4 * s, y - 6 * s, 0xff9a3c, 0.16, pane(2, 2)));
    const windows = new Graphics().rect(-7, -2, 3, 3).rect(1, -2, 3, 3).rect(5, -2, 2, 3).fill(0xffd890);
    this.inn = this.light(INN.x, INN.y - 5, 0xff9a3c, 0.5, windows);
    this.root.addChild(this.motes.root);
    this.show(view, true);
  }
  private light(x: number, y: number, color: number, size: number, core: Container): Light {
    const halo = new Sprite(glow());
    halo.anchor.set(0.5);
    halo.tint = color;
    halo.blendMode = "add";
    halo.position.set(x, y);
    core.position.set(x, y);
    this.root.addChild(halo, core);
    return { x, y, halo, core, size, on: 0, want: 0, at: Infinity, next: 0, color };
  }
  private set(l: Light, on: number, after = 0) {
    if (after) [l.at, l.next] = [this.clock + after, on];
    else [l.at, l.want] = [Infinity, on];
  }
  /** The one they are all looking at. */
  fall(n: 1 | 12) {
    const l = this.flames[OUT[n - 1]];
    if (l.dying !== undefined) return;
    l.dying = this.clock + 1500;
    this.set(l, 0, 1500 + DYING);
  }
  /** And what there is to see by, after that. */
  rise() {
    this.grow = 1;
  }
  show(v: VigilView, now = false) {
    const all = (of: Light[], f: (i: number) => number) => of.forEach((l, i) => {
      this.set(l, f(i));
      if (now) l.on = l.want;
    });
    const alone = (on: number) => { this.set(this.inn, on); if (now) this.inn.on = on; };
    if (v.k === "prologue") {
      // They bring you down the road, and one of the lights does not wait for you.
      all(this.flames, () => 0.8);
      all(this.farms, (i) => (i % 3 === 1 ? 1 : 0));
      this.set(this.flames[LAST], 0, 3600);
      this.sledge();
    } else if (v.k === "star") {
      alone(1);
      all(this.hills, (i) => (i < (v.hills ?? 0) ? 1 : 0));
      const left = OUT.slice(v.n - 1);
      all(this.flames, (i) => (left.includes(i) ? (i === left[0] ? 1.4 : 0.6) : 0));
      // Nobody has gone to bed.
      if (v.n === 1) all(this.farms, () => 1);
    } else if (v.k === "chapter") {
      alone(1);
      all(this.hills, (i) => (i < (v.hills ?? 0) ? 1 : 0));
      if (!v.n) {
        // Each of them in turn, and the last one does not stay.
        all(this.flames, () => 0);
        this.flames.forEach((_, i) => this.set(this.flames[i], 1, 300 + i * 170));
        setTimeout(() => this.root.destroyed || this.set(this.flames[LAST], 0, 1), 300 + 13 * 170 + 900);
      } else {
        const before = OUT.slice(0, v.n === 11 ? 1 : gone(v.n - 1)), dark = OUT.slice(0, gone(v.n));
        all(this.flames, (i) => (i === LAST || before.includes(i) ? 0 : i === v.n - 1 ? 1.5 : 0.55));
        dark.filter((i) => !before.includes(i)).forEach((i, k) => this.set(this.flames[i], 0, 900 + k * 700));
      }
    } else {
      all(this.flames, () => 0);
      alone(1);
      if (v.k === "lost") this.set(this.inn, 0, 1800);
      if (v.k === "given") this.warm = 0.95;
      if (v.k === "risen") {
        OUT.toReversed().forEach((i, k) => this.set(this.flames[i], 0.8, 700 + k * 260));
        this.set(this.flames[LAST], 2.1, 4600);
      }
      if (v.k === "shared") {
        this.warm = 1;
        this.farms.forEach((l, i) => this.set(l, 1, 600 + ((i * 5) % 8) * 260));
        this.set(this.flames[LAST], 0.9, 400);
        this.descend();
      }
      if (v.k === "loosed") {
        this.snowing = 0.4;
        // She goes up first. Then all the others, in their order, brighter than anybody has ever seen them.
        this.set(this.flames[LAST], 0.7, 500);
        for (let i = 0; i < LAST; i++) this.set(this.flames[i], 1.35, 2200 + i * 230);
        const g = new Graphics();
        for (const { x, y } of FLAMES.slice(0, LAST)) g.ellipse(x, y - 2.5, 0.8, 3).fill(0x05030a);
        g.alpha = 0;
        this.root.addChild(g);
        this.eyes = { g, at: this.clock + 6200 };
      }
    }
  }
  /** Twelve old people on the road out of the hills, each with a light that they would like to put down. */
  private descend() {
    for (let i = 0; i < LAST; i++) {
      const root = new Container();
      const halo = new Sprite(glow());
      halo.anchor.set(0.5);
      halo.tint = FLAMES[i].color;
      halo.blendMode = "add";
      halo.scale.set(0.1);
      halo.position.set(-2, -4);
      root.addChild(halo, new Graphics().rect(-1, -8, 2, 2).rect(-2, -6, 4, 6).fill(0x0a0812).rect(-4, -6, 2, 3).fill(FLAMES[i].color));
      root.alpha = 0;
      this.root.addChild(root);
      this.pilgrims.push({ root, halo, at: 1500 + i * 850 });
    }
  }
  /** Two in front, one on it, one holding his arm, one behind them all. */
  private sledge() {
    const put = (who: Parameters<typeof adventurerFigure>[0], key: string, x: number, turn = 0) => {
      const s = new Sprite(silhouette(`v:${key}`, () => adventurerFigure(who).body));
      s.anchor.set(0.5, 1);
      s.scale.set(-0.3, 0.3);
      s.rotation = turn;
      s.tint = 0x05040c;
      this.root.addChild(s);
      this.walkers.push({ s, x });
    };
    put(COMPANY.mavren, "mavren", 236);
    put(COMPANY.braneth, "braneth", 250);
    put(COMPANY.solira, "solira", 262);
    put({ look: 90210, race: "human", cls: "warrior" }, "you", 296, -1.45);
    put(COMPANY.aeris, "aeris", 292);
    put(COMPANY.kirel, "kirel", 330);
  }
  update(dt: number) {
    this.clock += dt;
    const beat = (i: number) => (this.quiet ? 1 : 0.92 + Math.sin(this.clock / 170 + i * 4) * 0.05 + Math.sin(this.clock / 63 + i) * 0.03);
    [...this.flames, ...this.hills, ...this.farms, this.inn].forEach((l, i) => {
      if (this.clock >= l.at) {
        const was = l.want;
        [l.want, l.at] = [l.next, Infinity];
        if (!was !== !l.want) play(l.want ? "ember" : "down");
        // What is left of it for a moment.
        if (!l.want) this.motes.burst(9, () => ({ x: l.x + rand(-2, 2), y: l.y - rand(0, 5), vy: rand(-12, -4), wave: 5, life: rand(1200, 2600), size: 1, color: 0x6c7488, alpha: 0.7 }));
      }
      l.on += Math.max(-dt / 700, Math.min(dt / 700, l.want - l.on));
      const b = beat(i);
      if (l.dying !== undefined && this.clock > l.dying) {
        const k = Math.min(1, (this.clock - l.dying) / DYING);
        const c = k < 0.5 ? mix(l.color, 0xffd24a, k * 2) : mix(0xffd24a, 0xd8301c, k * 2 - 1);
        l.halo.tint = c;
        if (l.core instanceof Sprite) l.core.tint = c;
      }
      l.halo.alpha = Math.min(1, l.on) * 0.85 * b;
      l.halo.scale.set(l.size * (0.5 + Math.min(2, l.on) * 0.6) * b);
      l.core.alpha = Math.min(1, l.on * 1.5);
      if (i < 13) l.core.scale.set((0.55 + Math.min(2, l.on) * 0.45) * (Math.sin(this.clock / 340 + i * 2) > 0 ? 1 : -1), (0.55 + Math.min(2, l.on) * 0.45) * b);
    });
    this.grown += (this.grow - this.grown) * Math.min(1, dt / 2600);
    if (this.grown > 0.01) {
      this.specks.alpha = 1 - this.grown;
      this.inn.halo.scale.set(this.inn.halo.scale.x * (1 + this.grown * 2.6));
      this.inn.halo.alpha = Math.min(1, this.inn.halo.alpha + this.grown * 0.15);
      this.dawn.alpha = this.grown * 0.12;
    }
    for (const w of this.walkers) {
      w.x -= (dt / 1000) * 5;
      w.s.position.set(w.x, 137 + Math.sin(w.x / 30) * 1.5 + (w.s.rotation ? 1 : Math.round(Math.abs(Math.sin(w.x * 0.9)) * -1)));
    }
    if (this.eyes) this.eyes.g.alpha = Math.max(0, Math.min(1, (this.clock - this.eyes.at) / 900)) * (this.quiet || this.clock % 5200 > 130 ? 1 : 0);
    this.pilgrims.forEach((p, i) => {
      // Down off the ridge on the right, along the road, and in at the gate. The first is there before the last has set out.
      const k = Math.max(0, Math.min(1 - i * 0.075, (this.clock - p.at) / 15000));
      const x = 372 - k * 158, step = this.quiet ? 0 : Math.abs(Math.sin(this.clock / 210 + i)) * (k < 1 - i * 0.075 ? 1 : 0);
      p.root.position.set(x, 101 + Math.sin(k * 1.5) * 33 - step);
      p.root.alpha = Math.min(1, k * 14);
      p.halo.alpha = 0.65 * beat(i);
    });
    if (!this.grow) this.dawn.alpha += (this.warm - this.dawn.alpha) * Math.min(1, dt / 4200);
    if (!this.quiet && Math.random() < (dt / 40) * this.snowing) this.motes.add({ x: rand(0, VIEW_W + 70), y: -3, vy: rand(14, 34), vx: rand(-18, -6), wave: 8, life: 13000, size: Math.random() > 0.75 ? 2 : 1, color: 0xc8d4e8, alpha: 0.6 });
    this.motes.update(dt);
  }
  destroy() {
    this.root.destroy({ children: true });
  }
}
