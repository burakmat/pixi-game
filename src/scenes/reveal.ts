import { Container, Graphics, Sprite } from "pixi.js";
import { play } from "../audio/audio";
import { COMPANY } from "../content/company";
import { unarmed } from "../pixel/doll";
import { bigTable, drift, grave, headstone, longRoom, plate, proof, STONE, type Proof } from "../pixel/reveal";
import { VIEW_H, VIEW_W } from "../pixel/scenery";
import { Someone, type Who } from "./kitchen";
import { Motes } from "./motes";
import { glow, tex } from "./pix";
import { calm, rand, W, type Scene } from "./stage";

const halo = (x: number, y: number, tint: number, scale: number) => {
  const g = new Sprite(glow());
  g.anchor.set(0.5);
  g.position.set(x, y);
  Object.assign(g, { tint, blendMode: "add" });
  g.scale.set(scale);
  return g;
};
const toward = (from: number, to: number, dt: number, ms: number) => from + (to - from) * Math.min(1, dt / ms);

export type GraveView = "path" | "stone" | "words";
/** The clearing under the big pine, the stone in it, and the snow coming down. */
class Clearing implements Scene {
  readonly root = new Container();
  protected world = new Container();
  protected name = new Sprite(tex("r:stone", () => headstone(true)));
  protected motes = new Motes(220);
  private dark = new Graphics().rect(0, 0, VIEW_W, VIEW_H).fill(0x04040a);
  protected cam = { x: 192, y: 108, z: 1 };
  protected quiet = calm();
  constructor(people: Container[]) {
    this.root.scale.set(W / VIEW_W);
    const stone = new Sprite(tex("r:blank", () => headstone(false)));
    const foot = new Sprite(tex("r:drift", drift));
    for (const s of [stone, this.name]) { s.anchor.set(0.5, 1); s.position.set(STONE.x, STONE.y); }
    foot.anchor.set(0.5, 1);
    foot.position.set(STONE.x, STONE.y + 7);
    const moon = halo(STONE.x, 120, 0x88a8e0, 1.1);
    moon.alpha = 0.34;
    this.world.addChild(new Sprite(tex("r:grave", grave)), stone, this.name, foot, moon, ...people, this.motes.root);
    this.root.addChild(this.world, this.dark);
  }
  protected goal = () => ({ x: 192, y: 108, z: 1 });
  update(dt: number) {
    const goal = this.goal();
    for (const k of ["x", "y", "z"] as const) this.cam[k] = toward(this.cam[k], goal[k], dt, this.quiet ? 1 : 1500);
    this.world.scale.set(this.cam.z);
    this.world.position.set(VIEW_W / 2 - this.cam.x * this.cam.z, VIEW_H / 2 - this.cam.y * this.cam.z);
    if (!this.quiet && Math.random() < dt / 34) this.motes.add({ x: rand(-10, VIEW_W + 10), y: -4, vx: rand(-9, 3), vy: rand(14, 34), wave: 8, life: 9000, size: Math.random() > 0.8 ? 2 : 1, color: 0xc8d4e8, alpha: 0.75 });
    this.motes.update(dt);
    this.dark.alpha = toward(this.dark.alpha, 0, dt, 1100);
  }
  destroy() {
    this.root.destroy({ children: true });
  }
}
/** For a while there is nobody in the picture. */
export class Grave extends Clearing {
  private near = false;
  private people: Someone[];
  constructor(private view: GraveView, you: Who) {
    const people = [new Someone(76, 182, 1), new Someone(118, 178, 1)];
    super(people.map((s) => s.root));
    this.people = people;
    people[0].wear(`g:${you.look}:${you.race}`, unarmed(you));
    people[1].wear("g:kirel", unarmed(COMPANY.kirel));
    for (const s of people) { s.tint(0x7c88a8); s.root.alpha = 0; }
    this.name.alpha = view === "path" ? 0 : 1;
    if (view !== "path") Object.assign(this.cam, this.goal());
  }
  protected goal = () => (this.view === "stone" ? { x: 192, y: 138, z: 2.35 } : this.view === "words" ? { x: 168, y: 122, z: 1.15 } : { x: 192, y: 108, z: 1 });
  show(v: GraveView) {
    this.view = v;
  }
  update(dt: number) {
    super.update(dt);
    for (const s of this.people) {
      s.update(dt);
      s.root.alpha = toward(s.root.alpha, this.view === "words" ? 1 : 0, dt, 700);
    }
    // The snow comes off it when you are near enough to read.
    if (this.view !== "path" && this.cam.z > 1.6) this.near = true;
    if (this.near) this.name.alpha = toward(this.name.alpha, 1, dt, 700);
  }
}

/** One on each side of it. The thing breathes, because it has seen people do that. She does not. */
export class TwoAtTheGrave extends Clearing {
  private her: Someone;
  private it: Someone;
  private clock = 0;
  private going = 0;
  constructor(private real: 1 | -1, private alone: boolean) {
    const [her, it] = [real, -real].map((side) => new Someone(STONE.x + side * 74, 184, side > 0 ? -1 : 1));
    const fallen = new Sprite(tex("r:fallen", () => unarmed(COMPANY.aeris).body));
    fallen.anchor.set(0.5, 1);
    fallen.rotation = Math.PI / 2;
    fallen.position.set(STONE.x - 40, 194);
    Object.assign(fallen, { tint: 0x5c7498, alpha: alone ? 0 : 0.8 });
    super([fallen, her.root, it.root]);
    [this.her, this.it] = [her, it];
    for (const s of [her, it]) { s.wear("r:her", unarmed(COMPANY.aeris)); s.tint(0xa8b4d8); }
    it.root.visible = !alone;
    Object.assign(this.cam, this.goal());
  }
  protected goal = () => (this.alone ? { x: STONE.x + this.real * 40, y: 128, z: 1.35 } : { x: 192, y: 126, z: 1.2 });
  /** `sure`: it comes apart by itself. Otherwise somebody has to see to it. */
  found(sure: boolean) {
    this.alone = true;
    this.going = sure ? 2600 : 700;
  }
  update(dt: number) {
    super.update(dt);
    this.clock += dt;
    this.her.update(dt);
    this.it.update(dt);
    const { x, y } = this.it.root;
    if (!this.alone && this.clock % 2000 < dt) this.motes.burst(16, () => ({ x: x - this.real * -9 + rand(-1, 2), y: y - 52, vx: this.real * rand(4, 13), vy: rand(-7, -1), life: rand(900, 1900), size: 2, color: 0xe4eef8, alpha: 0.6 }));
    if (!this.alone || !this.it.root.visible) return;
    this.going -= dt;
    this.it.root.alpha = Math.max(0, Math.min(1, this.going / 700));
    if (Math.random() < dt / 24) this.motes.add({ x: x + rand(-9, 9), y: y - rand(0, 54), vx: rand(-6, 6), vy: rand(6, 22), life: rand(700, 1500), size: 2, color: 0x8fa8c8, alpha: 0.7 });
    if (this.going <= 0) this.it.root.visible = false;
  }
}

const SEATS: [keyof typeof COMPANY, number, 1 | -1][] = [["mavren", 74, 1], ["braneth", 122, 1], ["solira", 254, -1], ["kirel", 302, -1]];
const CANDLES = [66, 126, 192, 258, 318];
const LIES: Record<Proof, number> = { lamp: 92, sheet: 150, skin: 226, word: 286 };
/** The night you find out. The lamps on the table go out one after another, and it does not get dark. */
export class LongTable implements Scene {
  readonly root = new Container();
  private world = new Container();
  private seated: Someone[] = [];
  private you = new Someone(192, 170, 1);
  private her = new Someone(342, 150, -1);
  private candles: { halo: Sprite; flame: Graphics; on: number; at: number }[] = [];
  private things = new Map<Proof, Sprite>();
  private pushed?: Proof;
  private own = halo(192, 128, 0xffc868, 0.1);
  private room: Sprite;
  private table: Sprite;
  private behind = halo(342, 116, 0xffa858, 0.6);
  private motes = new Motes(200);
  private cover = new Graphics().rect(0, 0, VIEW_W, VIEW_H).fill(0x04030a);
  private clock = 0;
  private outAt = Infinity;
  private lit = 0;
  private quiet = calm();
  /** `known`: she is in the room, because she asked never to be left out of it. */
  constructor(you: Who, private known: boolean, found: Proof[], out: boolean) {
    this.root.scale.set(W / VIEW_W);
    this.room = new Sprite(tex("r:room", longRoom));
    this.table = new Sprite(tex("r:table", bigTable));
    this.table.position.set(42, 146);
    for (const [k, x, dir] of SEATS) {
      const s = new Someone(x, k === "braneth" ? 164 : 170, dir);
      s.wear(`r:${k}`, unarmed(COMPANY[k]));
      this.seated.push(s);
    }
    this.you.wear(`r:${you.look}:${you.race}`, unarmed(you));
    this.her.wear("r:her", unarmed(COMPANY.aeris));
    this.her.root.alpha = this.behind.alpha = 0;
    this.own.alpha = 0;
    this.world.addChild(this.room, this.behind, this.her.root, this.own, ...this.seated.map((s) => s.root), this.you.root, this.table);
    for (const k of found) {
      const s = new Sprite(tex(`r:${k}`, () => proof(k)));
      s.anchor.set(0.5, 1);
      s.position.set(LIES[k], 168);
      this.things.set(k, s);
      this.world.addChild(s);
    }
    for (const x of CANDLES) {
      const y = 156 + (Math.abs(x - 192) % 5);
      const flame = new Graphics().rect(-1, -7, 3, 4).fill(0xffe8a0).rect(0, -9, 1, 2).fill(0xff9a3c);
      flame.position.set(x, y - 4);
      const h = halo(x, y - 10, 0xff9440, 0.62);
      this.world.addChild(new Graphics().rect(x - 1, y - 7, 3, 8).fill(0xd8ccb0), h, flame);
      this.candles.push({ halo: h, flame, on: 1, at: Infinity });
    }
    this.world.addChild(this.motes.root);
    this.root.addChild(this.world, this.cover);
    if (out) { this.outAt = -9e9; for (const c of this.candles) c.on = 0; this.lit = 1; }
  }
  /** She pushes it across the table to you. */
  push(k: Proof) {
    this.pushed = k;
  }
  /** Nobody has touched them. */
  goOut() {
    if (this.outAt < Infinity) return;
    this.outAt = this.clock + 500;
    this.candles.forEach((c, i) => (c.at = this.outAt + i * 430));
  }
  update(dt: number) {
    this.clock += dt;
    let light = 0;
    this.candles.forEach((c, i) => {
      if (c.on && this.clock >= c.at) {
        c.on = 0;
        play("whisper");
        this.motes.burst(9, () => ({ x: CANDLES[i] + rand(-1, 2), y: 146, vx: rand(-4, 4), vy: rand(-26, -12), wave: 7, life: rand(900, 2000), size: 1.5, color: 0x9a90a0, alpha: 0.6 }));
      }
      c.flame.visible = !!c.on;
      const beat = this.quiet ? 0 : Math.sin(this.clock / 97 + i * 2) * 0.05 + Math.sin(this.clock / 41 + i) * 0.04;
      c.halo.alpha = toward(c.halo.alpha, c.on ? 0.66 + beat : 0, dt, c.on ? 60 : 200);
      light += c.on / this.candles.length;
    });
    const over = this.clock > this.outAt + CANDLES.length * 430 + 500;
    if (over && !this.lit) play("ignite");
    if (over) this.lit = toward(this.lit || 0.001, 1, dt, 1500);
    // What they are seeing by, once the lamps are out, is you.
    const beat = this.quiet ? 0 : Math.sin(this.clock / 700) * 0.04;
    this.own.alpha = this.lit * (0.85 + beat);
    this.own.scale.set(0.3 + this.lit * (1.75 + beat));
    const shade = Math.min(1, 0.16 + light * 0.84 + this.lit * 0.6);
    const mix = (warm: number, gold: number) => {
      const f = (sh: number) => Math.round((((warm >> sh) & 255) * (1 - this.lit) + ((gold >> sh) & 255) * this.lit) * shade);
      return (f(16) << 16) | (f(8) << 8) | f(0);
    };
    this.room.tint = mix(0xffe8d8, 0xb8a078);
    this.table.tint = mix(0xffffff, 0xffe0a0);
    for (const s of this.seated) { s.update(dt); s.tint(mix(0xe8d0c0, 0xffe0a8)); }
    this.you.update(dt);
    this.you.tint(this.lit > 0.02 ? 0xffffff : mix(0xe8d0c0, 0xffffff));
    for (const [k, s] of this.things) {
      s.tint = mix(0xffffff, 0xffe8b8);
      const to = this.pushed === k ? { x: 192 + (LIES[k] < 192 ? -17 : 17), y: 176 } : { x: LIES[k], y: 168 };
      s.x = toward(s.x, to.x, dt, this.quiet ? 1 : 260);
      s.y = toward(s.y, to.y, dt, this.quiet ? 1 : 260);
    }
    if (this.known) {
      this.her.root.alpha = this.behind.alpha = toward(this.her.root.alpha, over ? 1 : 0, dt, 900);
      this.her.update(dt);
    }
    if (this.lit > 0.1 && !this.quiet && Math.random() < dt / 60) this.motes.add({ x: 192 + rand(-16, 16), y: rand(120, 150), vy: rand(-26, -8), wave: 8, life: rand(900, 2200), size: 1.5, color: 0xffd070, add: true });
    this.motes.update(dt);
    this.cover.alpha = toward(this.cover.alpha, 0, dt, 900);
  }
  destroy() {
    this.root.destroy({ children: true });
  }
}

export type SupperView = "asked" | "ate" | "leftIt";
/** The end of the long table, one candle, and two plates. She has made it, and she has not touched it. */
export class TwoPlates implements Scene {
  readonly root = new Container();
  private you: Someone;
  private her = new Someone(236, 170, -1);
  private world = new Container();
  private room = new Sprite(tex("r:room", longRoom));
  private table = new Sprite(tex("r:table", bigTable));
  private flame = new Graphics().rect(-1, -7, 3, 4).fill(0xffe8a0).rect(0, -9, 1, 2).fill(0xff9a3c);
  private lamp = halo(192, 146, 0xff9440, 0.95);
  private moon = halo(342, 100, 0x7898d8, 0.8);
  private plates = [150, 232].map((x) => { const p = new Sprite(); p.anchor.set(0.5, 0.6); p.position.set(x, 160); return p; });
  private motes = new Motes(60);
  private cover = new Graphics().rect(0, 0, VIEW_W, VIEW_H).fill(0x04030a);
  private clock = 0;
  private dark = 0;
  private quiet = calm();
  constructor(you: Who, private view: SupperView) {
    this.root.scale.set(W / VIEW_W);
    this.you = new Someone(146, 170, 1);
    this.you.wear(`r:${you.look}:${you.race}`, unarmed(you));
    this.her.wear("r:her", unarmed(COMPANY.aeris));
    this.table.position.set(42, 146);
    this.serve();
    this.flame.position.set(192, 152);
    this.world.addChild(this.room, this.moon, this.you.root, this.her.root, this.table, ...this.plates, new Graphics().rect(191, 149, 3, 8).fill(0xd8ccb0), this.lamp, this.flame, this.motes.root);
    this.world.pivot.set(192, 122);
    this.world.position.set(192, 108);
    this.world.scale.set(1.35);
    this.root.addChild(this.world, this.cover);
    if (view === "ate") this.dark = 1;
    if (view === "leftIt") this.plates[1].x = 184;
  }
  private serve() {
    this.plates.forEach((p, i) => { const full = i > 0 && this.view === "asked"; p.texture = tex(`r:plate${+full}`, () => plate(full)); });
  }
  show(v: SupperView) {
    if (v === this.view) return;
    this.view = v;
    this.serve();
    if (v !== "ate") return;
    play("whisper");
    this.motes.burst(9, () => ({ x: 192 + rand(-1, 2), y: 142, vx: rand(-4, 4), vy: rand(-26, -12), wave: 7, life: rand(900, 2000), size: 1.5, color: 0x9a90a0, alpha: 0.6 }));
  }
  update(dt: number) {
    this.clock += dt;
    const out = this.view === "ate";
    this.dark = toward(this.dark, out ? 1 : 0, dt, 900);
    this.flame.visible = !out;
    const beat = this.quiet ? 0 : Math.sin(this.clock / 97) * 0.05 + Math.sin(this.clock / 41) * 0.04;
    this.lamp.alpha = (0.8 + beat) * (1 - this.dark);
    this.moon.alpha = 0.16 + this.dark * 0.3;
    const shade = (day: number, night: number) => [16, 8, 0].reduce((c, s) => c | (Math.round(((day >> s) & 255) * (1 - this.dark) + ((night >> s) & 255) * this.dark) << s), 0);
    this.room.tint = shade(0x8a6a5c, 0x28304c);
    this.table.tint = shade(0xf0d0b0, 0x343c58);
    for (const p of this.plates) p.tint = shade(0xffffff, 0x4c5878);
    for (const s of [this.you, this.her]) { s.update(dt); s.tint(shade(0xf0d8c0, 0x3c4868)); }
    // Down to the well, and she is not back yet.
    this.her.root.alpha = 1 - Math.max(0, this.dark - 0.5) * 2;
    if (this.view === "leftIt") this.plates[1].x = toward(this.plates[1].x, 184, dt, this.quiet ? 1 : 320);
    this.motes.update(dt);
    this.cover.alpha = toward(this.cover.alpha, 0, dt, 900);
  }
  destroy() {
    this.root.destroy({ children: true });
  }
}
