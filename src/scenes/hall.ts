import { Container, Graphics, Sprite, type FederatedPointerEvent } from "pixi.js";
import { play } from "../audio/audio";
import { withSword } from "../pixel/doll";
import { keeperOf } from "../rules/keeper";
import type { Game } from "../rules/types";
import { glow } from "./pix";
import { calm, rand } from "./stage";
import { DOOR, FIRE, SHELF, Tavern, WAYS } from "./tavern";
import type { P } from "./ways";

/** Where you have been sitting, with your back to all of it. */
const SEAT: P = [468, 318];
/** Under the sword, and in front of the door. */
const UNDER: P = [530, 186];
const OUT: P = [DOOR[0], DOOR[1] + 12];
const NEAR = 26;
/** How long nothing is touched before the light on the sword begins to move, in milliseconds. */
const PATIENCE = 7000;

/** The hall on the last night, with everybody outside. Nothing in it can be spoken to, and there is nothing to press. */
export class Hall extends Tavern {
  private glints = new Container();
  private nextBlow = 900;
  private onSword: Sprite;
  private onDoor: Sprite;
  /** By now there is light enough coming off you to read by. */
  private own: Sprite;
  private glint = new Graphics().rect(-2, -7, 4, 14).fill(0xffffff).rect(-5, -1, 10, 2).fill(0xffffff);
  private idle = 0;
  private taken = false;
  private gone = 0;
  /** Nobody can walk while the hand closes. */
  private still = 0;

  constructor(private tell: { taken(): void; out(): void }) {
    const no = () => undefined;
    super({ light: no, pick: no, stranger: no, bubble: no, open: no, name: no });
    const light = (x: number, y: number, w: number, h: number, tint: number, alpha: number) => {
      const s = new Sprite(glow());
      s.anchor.set(0.5);
      s.position.set(x, y);
      s.scale.set(w, h);
      Object.assign(s, { tint, alpha, blendMode: "add" });
      this.glints.addChild(s);
      return s;
    };
    this.onSword = light(FIRE[0], 72, 0.8, 0.34, 0xffe2b0, 0.4);
    this.onDoor = light(DOOR[0], DOOR[1] - 6, 0.5, 0.12, 0xa8c8ff, 0);
    light(SHELF.x + SHELF.w / 2, SHELF.y - 8, 0.72, 0.26, 0xffe2b0, 0.34);
    this.own = light(SEAT[0], SEAT[1] - 30, 1.5, 1.3, 0xffc888, 0.17);
    this.glint.alpha = 0;
    this.glint.blendMode = "add";
    this.glints.addChild(this.glint);
    this.glints.eventMode = "none";
    // Over everything: a tap is somewhere to go, whatever is standing there.
    const all = new Container();
    all.eventMode = "static";
    all.hitArea = { contains: () => true };
    all.on("pointertap", (e: FederatedPointerEvent) => this.go(this.root.toLocal(e.global)));
    this.root.addChildAt(this.glints, this.root.getChildIndex(this.dark));
    this.root.addChild(all);
  }
  /** The house as it is tonight, and nobody in it. */
  empty(g: Game, embers: number) {
    const you = keeperOf(g);
    this.sync({ ...g, embers, roster: [{ ...you, questId: undefined }], candidates: [], flags: { ...g.flags, lit: 1, cat: 0 } });
    for (const w of this.friends.values()) w.root.visible = false;
    // Out of the dark it has hung in, so that it can be seen from the other end of the room.
    if (this.sword) this.glints.addChildAt(this.sword, 0);
    this.rime.alpha *= 0.45;
    this.you?.root.position.set(...SEAT);
    // And you with it: whoever is being walked has to be seen.
    if (this.you) { this.glints.addChildAt(this.you.root, 1); this.you.root.tint = 0xb4a294; this.you.pace = 150; }
    this.awake = true;
  }
  private get next() { return this.taken ? OUT : UNDER; }
  private walk(to: P) {
    if (!this.you || this.still > 0 || this.gone) return;
    this.idle = 0;
    this.you.walk(WAYS.path([this.you.root.x, this.you.root.y], to));
  }
  /** Whoever has no mouse and no arrows gets there as well. */
  onward() {
    this.walk(this.next);
  }
  private go({ x, y }: { x: number; y: number }) {
    // On the wall there is nowhere to stand, but it is clear enough what is meant.
    if (y > 176) this.walk([x, y]);
    else if (Math.abs(x - this.next[0]) < 90) this.onward();
    else this.walk([x, 186]);
  }
  protected watch(dt: number) {
    const you = this.you;
    if (!you || this.gone) return;
    this.still = Math.max(0, this.still - dt);
    const dx = +this.held.has("right") - +this.held.has("left");
    const dy = +this.held.has("down") - +this.held.has("up");
    if ((dx || dy) && !this.still) you.drive(dx, dy, dt);
    this.idle = dx || dy || you.busy ? 0 : this.idle + dt;
    you.update(dt);
    if (this.still || Math.hypot(this.next[0] - you.root.x, this.next[1] - you.root.y) > NEAR) return;
    you.stop();
    if (this.taken) {
      this.gone = 1;
      play("door");
      return;
    }
    this.taken = true;
    this.still = 1500;
    this.idle = 0;
    setTimeout(() => {
      if (this.ended) return;
      play("steel");
      if (this.sword) this.sword.visible = false;
      you.face(1);
      you.hold(withSword(keeperOf(this.game!)), `sword:${keeperOf(this.game!).look}:${keeperOf(this.game!).race}`);
      for (let i = 0; i < (calm() ? 0 : 26); i++) this.motes.add({ x: you.root.x + rand(-14, 14), y: you.root.y - rand(20, 60), vy: rand(-40, -8), wave: 9, life: rand(700, 1600), size: 2, color: 0xffd890, add: true });
      this.tell.taken();
    }, 420);
  }
  update(dt: number) {
    super.update(dt);
    if (this.ended) return;
    // The lamps have burned down, and there is nobody to fill them.
    this.shade.tint = 0x77708c;
    this.gloom.alpha = 0.34;
    this.lights.alpha = 0.34;
    this.fireGlow.alpha *= 0.55;
    if (this.you) this.own.position.set(this.you.root.x, this.you.root.y - 34);
    const waiting = this.idle > PATIENCE && !this.still;
    const beat = Math.sin(this.clock / 420) * 0.06;
    this.onSword.alpha += ((this.taken ? 0 : 0.36 + beat) - this.onSword.alpha) * Math.min(1, dt / 400);
    this.onDoor.alpha += ((this.taken ? 0.55 + beat * 2 + (waiting ? Math.sin(this.clock / 260) * 0.3 : 0) : 0) - this.onDoor.alpha) * Math.min(1, dt / 500);
    // They are still at it out there.
    if ((this.nextBlow -= dt) < 0) { this.nextBlow = rand(1900, 3600); play("beyond"); }
    // From the hilt to the point of it, and again.
    const p = ((this.idle - PATIENCE) % 2200) / 1300;
    this.glint.alpha = waiting && !this.taken && p < 1 ? Math.sin(p * Math.PI) : 0;
    this.glint.position.set(FIRE[0] - 44 + p * 104, 71);
    if (!this.gone) return;
    this.gone += dt;
    this.dark.alpha = Math.min(1, this.gone / 700);
    if (this.gone > 900 && Number.isFinite(this.gone)) { this.gone = Infinity; this.tell.out(); }
  }
}
