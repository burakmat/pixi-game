import { Container, Graphics, Sprite } from "pixi.js";
import { COMPANY } from "../content/company";
import { adventurerFigure, unarmed } from "../pixel/doll";
import { innTable, LAMPS, stool, taproom } from "../pixel/house";
import { VIEW_H, VIEW_W } from "../pixel/scenery";
import { Someone, type Who } from "./kitchen";
import { Motes } from "./motes";
import { glow, tex } from "./pix";
import { calm, rand, W, type Scene } from "./stage";

export type InnView = "inn" | "aeris";
/** Three people who have never been anywhere near the Vale. */
const KEEPER_OF_IT: Who = { look: 74301877, race: "dwarf", cls: "cleric" };
const GOSSIPS: [Who, number, 1 | -1][] = [[{ look: 5120331, race: "human", cls: "rogue" }, 74, 1], [{ look: 88120547, race: "human", cls: "warrior" }, 122, -1]];

/** Four winters later. */
export class Inn implements Scene {
  readonly root = new Container();
  private world = new Container();
  private people: Someone[] = [];
  private aeris = new Someone(372, 184, -1);
  private lamps: Sprite[] = [];
  private motes = new Motes(60);
  private dark = new Graphics().rect(0, 0, VIEW_W, VIEW_H).fill(0x07050c);
  private cam = { x: VIEW_W / 2, y: VIEW_H / 2, z: 1 };
  private view: InnView;
  private clock = 0;
  private get quiet() { return calm(); }
  constructor(view: InnView, you: Who) {
    this.view = view;
    this.root.scale.set(W / VIEW_W);
    const someone = (who: Who, x: number, y: number, dir: 1 | -1, key: string, armed = false) => {
      const s = new Someone(x, y, dir);
      const f = adventurerFigure(who);
      s.wear(`${key}`, armed ? f : { ...f, weapon: undefined });
      this.people.push(s);
      return s.root;
    };
    // Behind the counter only the top of somebody shows, so they are cut off at it.
    const back = new Container();
    const cut = new Graphics().rect(0, 0, VIEW_W, 119).fill(0xffffff);
    back.addChild(someone(KEEPER_OF_IT, 300, 132, -1, "innkeeper"), cut);
    back.mask = cut;
    const put = (key: string, make: () => ReturnType<typeof stool>, x: number, y: number) => {
      const s = new Sprite(tex(key, make));
      s.position.set(x, y);
      return s;
    };
    const table = put("inn:table", innTable, 69, 156);
    this.aeris.wear("aeris", unarmed(COMPANY.aeris));
    this.world.addChild(
      new Sprite(tex("inn:room", taproom)), back,
      ...GOSSIPS.map(([who, x, dir], i) => someone(who, x, 182, dir, `gossip${i}`)), table,
      put("inn:stool", stool, 206, 160), someone(you, 236, 184, 1, "inn:you", true), put("inn:stool", stool, 252, 162), this.aeris.root,
    );
    const gloom = new Graphics().rect(-10, -10, VIEW_W + 20, VIEW_H + 20).fill(0xa58c92);
    gloom.blendMode = "multiply";
    this.world.addChild(gloom);
    for (const [x, y] of LAMPS) {
      const g = new Sprite(glow());
      g.anchor.set(0.5);
      g.position.set(x, y);
      g.tint = 0xffa04a;
      g.scale.set(1.6);
      g.blendMode = "add";
      this.world.addChild(g);
      this.lamps.push(g);
    }
    this.world.addChild(this.motes.root);
    this.root.addChild(this.world, this.dark);
    this.aeris.root.alpha = view === "aeris" ? 1 : 0;
    this.aeris.root.x = view === "aeris" ? 284 : 400;
  }
  show(v: InnView) {
    this.view = v;
  }
  update(dt: number) {
    this.clock += dt;
    const near = this.view === "aeris";
    const goal = near ? { x: 246, y: 138, z: 1.7 } : { x: VIEW_W / 2, y: VIEW_H / 2, z: 1 };
    const e = this.quiet ? 1 : Math.min(1, dt / 700);
    for (const k of ["x", "y", "z"] as const) this.cam[k] += (goal[k] - this.cam[k]) * e;
    this.world.scale.set(this.cam.z);
    this.world.position.set(VIEW_W / 2 - this.cam.x * this.cam.z, VIEW_H / 2 - this.cam.y * this.cam.z);
    for (const p of this.people) p.update(dt);
    // She comes in out of the rain and across the room.
    if (near) {
      this.aeris.root.alpha = Math.min(1, this.aeris.root.alpha + dt / 300);
      this.aeris.root.x = this.quiet ? 284 : Math.max(284, this.aeris.root.x - (dt / 1000) * 70);
    }
    this.aeris.update(dt);
    this.lamps.forEach((l, i) => (l.alpha = 0.8 + (this.quiet ? 0 : Math.sin(this.clock / 130 + i * 3) * 0.04)));
    if (!this.quiet && Math.random() < dt / 260) this.motes.add({ x: rand(40, 350), y: rand(60, 150), vy: rand(-6, -1), vx: rand(-3, 3), wave: 6, life: rand(2400, 5000), size: 1, color: 0xe8c890, alpha: 0.3 });
    this.motes.update(dt);
    this.dark.alpha += -this.dark.alpha * Math.min(1, dt / 700);
  }
  destroy() {
    this.root.destroy({ children: true });
  }
}
