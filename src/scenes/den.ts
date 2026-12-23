import { Container, Graphics, Sprite } from "pixi.js";
import { COMPANY } from "../content/company";
import { adventurerFigure } from "../pixel/doll";
import { den, VIEW_H, VIEW_W } from "../pixel/scenery";
import { Someone, type Who } from "./kitchen";
import { Motes } from "./motes";
import { glow, silhouette, tex } from "./pix";
import { calm, rand, W, type Scene } from "./stage";

export type DenView = "follow" | "face";

/** The place where it lived. There is one of them in it, and then there is another one. */
export class Den implements Scene {
  readonly root = new Container();
  private world = new Container();
  private you = new Someone(214, 184, 1);
  private it = new Container();
  private her = new Someone(20, 184, 1);
  private motes = new Motes(80);
  private dark = new Graphics().rect(0, 0, VIEW_W, VIEW_H).fill(0x04040a);
  private cam = { x: VIEW_W / 2, y: VIEW_H / 2, z: 1 };
  private clock = 0;
  private quiet = calm();
  constructor(private view: DenView, you: Who) {
    this.root.scale.set(W / VIEW_W);
    this.world.addChild(new Sprite(tex("bg:den", den)));
    const moon = new Sprite(glow());
    moon.anchor.set(0.5);
    moon.position.set(40, 120);
    moon.scale.set(1.5);
    moon.tint = 0x5c80c0;
    moon.alpha = 0.5;
    moon.blendMode = "add";
    // It is sitting down. It is about as big as a child of ten.
    const body = new Sprite(silhouette("den:it", () => adventurerFigure({ look: 102961048, race: "human", cls: "rogue" }).body));
    body.anchor.set(0.5, 1);
    body.scale.set(-0.62, 0.5);
    body.tint = 0x020206;
    this.it.addChild(body, new Graphics().rect(-4, -34, 2, 2).rect(0, -34, 2, 2).fill(0xb8d8e8));
    this.it.position.set(306, 186);
    const f = adventurerFigure(COMPANY.aeris);
    this.her.wear("den:her", { ...f, weapon: undefined });
    this.you.wear(`den:${you.look}:${you.race}`, adventurerFigure(you));
    this.you.tint(0x6c7898);
    this.her.root.alpha = 0;
    this.world.addChild(moon, this.it, this.you.root, this.her.root, this.motes.root);
    this.root.addChild(this.world, this.dark);
    this.show(view);
  }
  show(v: DenView) {
    this.view = v;
    this.you.dir = v === "follow" ? 1 : -1;
  }
  update(dt: number) {
    this.clock += dt;
    const face = this.view === "face";
    const goal = face ? { x: 118, y: 132, z: 1.9 } : { x: 222, y: 128, z: 1.3 };
    const e = this.quiet ? 1 : Math.min(1, dt / (face ? 1100 : 1600));
    for (const k of ["x", "y", "z"] as const) this.cam[k] += (goal[k] - this.cam[k]) * e;
    this.world.scale.set(this.cam.z);
    this.world.position.set(VIEW_W / 2 - this.cam.x * this.cam.z, VIEW_H / 2 - this.cam.y * this.cam.z);
    this.it.alpha += ((face ? 0 : 1) - this.it.alpha) * Math.min(1, dt / 300);
    this.it.children[1].alpha = this.clock % 3700 < 140 ? 0 : 1;
    if (face) {
      // Out of the snow, breathing hard.
      this.her.root.alpha = Math.min(1, this.her.root.alpha + dt / 500);
      this.her.root.x = this.quiet ? 96 : Math.min(96, this.her.root.x + (dt / 1000) * 34);
      this.her.tint(0xa8b4d8);
      if (this.clock % 1100 < dt) this.motes.burst(5, () => ({ x: this.her.root.x + 8 + rand(-1, 3), y: 131, vx: rand(4, 12), vy: rand(-7, -1), life: rand(500, 900), size: 1, color: 0xc8d8e8, alpha: 0.5 }));
    }
    this.you.update(dt);
    this.her.update(dt);
    if (!this.quiet && Math.random() < dt / 70) this.motes.add({ x: rand(-6, 70), y: rand(28, 60), vx: rand(3, 16), vy: rand(12, 26), wave: 6, life: 4200, size: 1, color: 0xc8d4e8, alpha: 0.6 });
    this.motes.update(dt);
    this.dark.alpha += -this.dark.alpha * Math.min(1, dt / 900);
  }
  destroy() {
    this.root.destroy({ children: true });
  }
}
