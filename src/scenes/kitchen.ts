import { Container, Graphics, Sprite, Texture } from "pixi.js";
import { play } from "../audio/audio";
import { COMPANY } from "../content/company";
import { HOUSEHOLD } from "../content/keeper";
import { adventurerFigure, enemyFigure, type Figure } from "../pixel/doll";
import { FRONT, frontDoor, GRATE, hearthFire, kitchen, longTable, PANE, windowNight } from "../pixel/house";
import { VIEW_H, VIEW_W } from "../pixel/scenery";
import type { Adventurer } from "../rules/types";
import { Motes } from "./motes";
import { glow, tex } from "./pix";
import { calm, rand, W, type Scene } from "./stage";

export type Who = Pick<Adventurer, "look" | "race" | "cls">;
export type KitchenView = "night" | "wolves" | "who" | "after" | "left" | "knock" | "alone" | "letter" | "supper" | "hand";

/** One person standing in the firelight. */
export class Someone {
  readonly root = new Container();
  private body = new Sprite();
  private arm = new Sprite();
  private t = Math.random() * 9;
  friend = false;
  front = false;
  constructor(readonly x: number, readonly y: number, public dir: 1 | -1) {
    this.body.anchor.set(0.5, 1);
    this.root.addChild(new Graphics().ellipse(0, 0, 18, 4).fill({ color: 0, alpha: 0.4 }), this.arm, this.body);
    this.root.addChild(this.arm);
    this.root.position.set(x, y);
  }
  wear(key: string, f: Figure) {
    this.body.texture = tex(`k:${key}`, () => f.body);
    this.arm.visible = !!f.weapon;
    if (f.weapon) {
      this.arm.texture = tex(`kw:${key}`, () => f.weapon!);
      this.arm.anchor.set(f.grip[0] / f.weapon.w, f.grip[1] / f.weapon.h);
      this.arm.position.set(f.hand[0] - f.body.w / 2, f.hand[1] - f.body.h);
    } else this.arm.texture = Texture.EMPTY;
  }
  tint(c: number) {
    this.body.tint = this.arm.tint = c;
  }
  update(dt: number) {
    this.t += dt / 1000;
    this.root.scale.x = this.dir;
    const y = Math.round(Math.sin(this.t * 1.7) * 0.6);
    this.body.y = y;
  }
}

type Spot = [who: Who & { id?: string; name: string }, x: number, y: number, dir: 1 | -1, front?: true];
const [Bertram, Birgit, Tobias] = HOUSEHOLD;
/** Who is in the room, and where. Whoever is in front of the table is drawn after it. */
const THIRTY_NINTH: Spot[] = [[COMPANY.braneth, 46, 180, 1], [Bertram, 240, 172, -1], [Birgit, 274, 172, -1], [COMPANY.solira, 322, 176, -1, true], [COMPANY.kirel, 356, 180, -1, true], [Tobias, 138, 182, 1, true]];
/** Your own kitchen, four years on. It is a smaller house, but a kitchen is a kitchen. */
const HOME: Spot[] = [[COMPANY.aeris, 138, 180, 1, true], [COMPANY.kirel, 262, 172, -1]];

/** The last evening at the thirty-ninth house, and one at your own, when they came to ask you. */
export class Kitchen implements Scene {
  readonly root = new Container();
  private world = new Container();
  private outside = new Container();
  private wolves: { s: Sprite; at: number }[] = [];
  private flames: Sprite;
  private hearth: Sprite;
  private cold: Sprite;
  private front: Sprite;
  private dark: Graphics;
  private gloom: Graphics;
  private motes = new Motes(160);
  private snow = new Motes(60);
  private people: Someone[] = [];
  private you = new Someone(186, 178, -1);
  private view: KitchenView = "night";
  private cam = { x: VIEW_W / 2, y: VIEW_H / 2, z: 1 };
  private clock = 0;
  private shade = 0;
  private low = 0;
  private near = 0;
  private quiet = calm();
  private nextWolf = 1500;

  constructor(view: KitchenView, private home = false) {
    this.root.scale.set(W / VIEW_W);
    const pane = new Graphics().rect(PANE.x, PANE.y, PANE.w, PANE.h).fill(0xffffff);
    const night = new Sprite(tex("k:night", windowNight));
    night.position.set(PANE.x, PANE.y);
    this.outside.addChild(night, this.snow.root, pane);
    this.outside.mask = pane;
    const room = new Sprite(tex("k:room", kitchen));
    this.front = new Sprite(tex("k:door0", () => frontDoor(false)));
    this.front.position.set(FRONT.x, FRONT.y);
    this.flames = new Sprite(tex("k:fire", hearthFire));
    this.flames.anchor.set(0.5, 1);
    this.flames.position.set(GRATE.x, GRATE.y);
    const table = new Sprite(tex("k:table", longTable));
    table.position.set(214, 158);
    this.world.addChild(this.outside, room, this.front, this.flames);
    for (const [who, x, y, dir, front] of home ? HOME : THIRTY_NINTH) {
      const s = new Someone(x, y, dir);
      const f = adventurerFigure(who);
      // Nobody brings a knife to this table.
      s.wear(`${who.name}${home}`, home ? { ...f, weapon: undefined } : f);
      s.friend = Object.values(COMPANY).some((c) => c.name === who.name);
      s.front = !!front;
      this.people.push(s);
    }
    this.world.addChild(...this.people.filter((p) => !p.front).map((p) => p.root), table, ...this.people.filter((p) => p.front).map((p) => p.root), this.you.root);
    this.you.wear("you0", adventurerFigure({ look: 90210, race: "human", cls: "cleric" }));
    this.you.tint(0x140e18);
    const lamp = (x: number, y: number, c: number, s: number) => {
      const g = new Sprite(glow());
      g.anchor.set(0.5);
      g.position.set(x, y);
      g.tint = c;
      g.scale.set(s);
      g.blendMode = "add";
      this.world.addChild(g);
      return g;
    };
    // Only the fire is lit. The corners belong to somebody else.
    const gloom = this.gloom = new Graphics().rect(-10, -10, VIEW_W + 20, VIEW_H + 20).fill(0x5a4a70);
    gloom.blendMode = "multiply";
    this.world.addChild(gloom);
    this.hearth = lamp(GRATE.x, GRATE.y - 16, 0xff8a34, 1.15);
    this.cold = lamp(FRONT.x + 28, FRONT.y + 66, 0x5fd8c4, 0.7);
    this.cold.alpha = 0;
    this.dark = new Graphics().rect(0, 0, VIEW_W, VIEW_H).fill(0x07050c);
    this.world.addChild(this.motes.root);
    this.root.addChild(this.world, this.dark);
    this.dark.alpha = this.shade = 1;
    this.show(view);
  }
  show(v: KitchenView) {
    this.view = v;
    const there = v === "knock" || v === "alone";
    this.front.texture = tex(there ? "k:door1" : "k:door0", () => frontDoor(there));
    if (!this.home) for (const p of this.people) p.dir = there ? 1 : p.x < 150 ? 1 : -1;
    this.you.dir = there || v === "who" || v === "supper" ? 1 : -1;
  }
  /** Before you have said it you are only a shape by the fire. */
  wear(a: Who, sure: boolean) {
    const f = adventurerFigure(a);
    this.you.wear(`${a.look}:${a.race}`, this.home ? { ...f, weapon: undefined } : f);
    this.you.tint(sure ? 0xffffff : 0xa08c94);
  }
  update(dt: number) {
    this.clock += dt;
    const near = this.view === "who";
    const door = this.view === "alone";
    const goal = this.view === "hand" ? { x: 168, y: 142, z: 2 } : near ? { x: 232, y: 146, z: 2.1 } : door ? { x: 262, y: 128, z: 1.35 } : { x: VIEW_W / 2, y: VIEW_H / 2, z: 1 };
    const e = this.quiet ? 1 : Math.min(1, dt / (near ? 420 : 900));
    this.cam.x += (goal.x - this.cam.x) * e;
    this.cam.y += (goal.y - this.cam.y) * e;
    this.cam.z += (goal.z - this.cam.z) * e;
    this.world.scale.set(this.cam.z);
    this.world.position.set(VIEW_W / 2 - this.cam.x * this.cam.z, VIEW_H / 2 - this.cam.y * this.cam.z);
    for (const p of this.people) {
      p.update(dt);
      const gone = this.home ? this.view === "letter" && p !== this.people[0] : door || near || (p.friend && (this.view === "left" || this.view === "knock"));
      p.root.alpha += ((gone ? 0 : 1) - p.root.alpha) * Math.min(1, dt / 500);
    }
    this.you.update(dt);
    // The fire lowers itself when she is at the door.
    this.low += ((this.view === "knock" ? 0.55 : door ? 0.8 : 0) - this.low) * Math.min(1, dt / 900);
    const beat = this.quiet ? 0 : Math.sin(this.clock / 90) * 0.04 + Math.sin(this.clock / 37) * 0.03;
    this.hearth.alpha = (0.85 + beat) * (1 - this.low * 0.75);
    // Close to, the same light would wash the face out.
    this.near += ((near ? 1 : 0) - this.near) * e;
    this.hearth.alpha *= 1 - this.near * 0.35;
    this.gloom.alpha = 1 - this.near * 0.6;
    this.hearth.scale.set((2.1 + beat * 2) * (1 - this.low * 0.4) * (1 - this.near * 0.3));
    this.flames.scale.set((this.quiet ? 1 : Math.sin(this.clock / 260) > 0 ? 1 : -1) * (1 - this.low * 0.4), (1 + beat * 1.6) * (1 - this.low * 0.55));
    this.cold.alpha += (((this.view === "knock" || door) ? 0.8 + beat * 2 : 0) - this.cold.alpha) * Math.min(1, dt / 700);
    if (!this.quiet && Math.random() < (dt / 150) * (1 - this.low)) this.motes.add({ x: GRATE.x + rand(-14, 14), y: GRATE.y - rand(6, 24), vy: rand(-34, -14), wave: 10, life: rand(600, 1500), size: 1, color: 0xffb040, add: true });
    if (!this.home && !this.quiet && Math.random() < dt / 90) this.snow.add({ x: rand(PANE.x, PANE.x + PANE.w + 14), y: PANE.y - 2, vy: rand(12, 26), vx: rand(-14, -4), life: 3200, size: 1, color: 0xd8e4f0 });
    this.motes.update(dt);
    this.snow.update(dt);
    this.nextWolf -= dt;
    if (this.nextWolf < 0 && (this.view === "night" || this.view === "wolves")) {
      this.nextWolf = this.view === "wolves" ? rand(260, 800) : rand(2400, 4200);
      const s = new Sprite(tex("k:wolf", () => enemyFigure(Math.random() > 0.3 ? "wolf" : "boar").body));
      s.anchor.set(0.5, 1);
      s.scale.set(-0.42, 0.42);
      s.tint = 0x0a0c18;
      s.position.set(PANE.x + PANE.w + 20, PANE.y + rand(24, 31));
      this.outside.addChild(s);
      this.wolves.push({ s, at: 0 });
      if (this.view === "wolves" && Math.random() < 0.4) play("step");
    }
    this.wolves = this.wolves.filter((w) => {
      w.at += dt;
      w.s.x -= (dt / 1000) * 74;
      w.s.y += Math.sin(w.at / 60) * 0.25;
      if (w.s.x > PANE.x - 24) return true;
      w.s.destroy();
      return false;
    });
    this.shade += -this.shade * Math.min(1, dt / 900);
    this.dark.alpha = this.shade;
  }
  destroy() {
    this.root.destroy({ children: true });
  }
}
