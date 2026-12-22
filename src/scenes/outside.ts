import { Container, Graphics, Sprite } from "pixi.js";
import { adventurerFigure, enemyFigure, hollowed } from "../pixel/doll";
import { backdrop, VIEW_H, VIEW_W } from "../pixel/scenery";
import { Motes } from "./motes";
import { glow, tex } from "./pix";
import { calm, rand, W, type Scene } from "./stage";

/** The house is small from out here, and so are they. */
const NEAR = 0.625;

/** The hall from outside, one lit house and a dark that has started looking back. */
export class Outside implements Scene {
  readonly root = new Container();
  private motes = new Motes(220);
  private eyes: { s: Container; at: number }[] = [];
  private lamps: Sprite[] = [];
  private clock = 0;
  private quiet = calm();
  constructor() {
    this.root.scale.set(W / VIEW_W);
    this.root.addChild(new Sprite(tex("bg:siege", () => backdrop("siege"))));
    const lamp = (x: number, y: number, s: number, a: number) => {
      const l = new Sprite(glow());
      l.anchor.set(0.5);
      l.position.set(x, y);
      l.tint = 0xff9a3c;
      l.scale.set(s);
      l.alpha = a;
      l.blendMode = "add";
      this.root.addChild(l);
      this.lamps.push(l);
    };
    lamp(132, 143, 0.55, 0.6);
    lamp(30, 190, 0.7, 0.6);
    lamp(40, 98, 0.7, 0.4);
    const doll = (key: string, x: number, y: number, make: () => ReturnType<typeof adventurerFigure>, dir: 1 | -1, alpha = 1, tint = 0xffffff) => {
      const f = make();
      const c = new Container();
      const b = new Sprite(tex(`o:${key}`, () => f.body));
      b.anchor.set(0.5, 1);
      c.addChild(b);
      if (f.weapon) {
        const w = new Sprite(tex(`ow:${key}`, () => f.weapon!));
        w.position.set(f.hand[0] - f.body.w / 2 - f.grip[0], f.hand[1] - f.body.h - f.grip[1]);
        c.addChild(w);
        w.tint = tint;
      }
      b.tint = tint;
      c.scale.set(dir * NEAR, NEAR);
      c.position.set(x, y);
      c.alpha = alpha;
      c.addChildAt(new Graphics().ellipse(0, 0, 18, 5).fill({ color: 0, alpha: 0.4 }), 0);
      this.root.addChild(c);
      return c;
    };
    doll("w", 158, 170, () => adventurerFigure({ look: 771, race: "human", cls: "warrior", gear: { weapon: { base: "sword", tier: 3, rarity: "rare" } } }), 1, 1, 0xf0d8c8);
    doll("c", 122, 186, () => adventurerFigure({ look: 9120, race: "dwarf", cls: "cleric" }), 1, 1, 0xf8dcc0);
    doll("m", 92, 170, () => adventurerFigure({ look: 442, race: "elf", cls: "mage" }), 1, 1, 0xf0d0b8);
    // Shapes with cold eyes: they come closer when you are not looking.
    const far: [number, number, string][] = [[236, 160, "hollow"], [336, 166, "cultist"], [214, 150, "wraith"], [300, 152, "hollow"], [366, 158, "cultist"]];
    far.forEach(([x, y, k], i) => {
      const f = enemyFigure(k);
      const s = doll(`e${i}`, x, y, () => ({ ...f, body: hollowed(f.body) }), -1, 0, 0x5c6890);
      this.eyes.push({ s, at: 2500 + i * 2300 });
    });
    this.root.addChild(this.motes.root);
  }
  update(dt: number) {
    this.clock += dt;
    this.lamps.forEach((l, i) => { if (!this.quiet) l.alpha = 0.55 + Math.sin(this.clock / 90 + i * 2) * 0.05 + Math.sin(this.clock / 37 + i) * 0.04; });
    for (const e of this.eyes) {
      const t = (this.clock + e.at) % 14000;
      e.s.alpha = this.clock < e.at ? 0 : t < 1800 ? t / 1800 : t < 9000 ? 1 : Math.max(0, 1 - (t - 9000) / 1500);
      e.s.alpha *= 0.85;
    }
    if (!this.quiet) {
      if (Math.random() < dt / 50) this.motes.add({ x: rand(0, VIEW_W + 60), y: -3, vy: rand(16, 36), vx: rand(-16, -6), wave: 8, life: 11000, size: Math.random() > 0.8 ? 2 : 1, color: 0xb8c4d8, alpha: 0.7 });
      for (const [x, y] of [[132, 140], [30, 186]]) if (Math.random() < dt / 260) this.motes.add({ x: x + rand(-5, 5), y, vy: rand(-46, -20), wave: 14, life: rand(1200, 2600), size: 1.5, color: 0xffb050, add: true });
    }
    this.motes.update(dt);
    void VIEW_H;
  }
  destroy() {
    this.root.destroy({ children: true });
  }
}
