import { AlphaFilter, Container, Graphics, Rectangle, Sprite } from "pixi.js";
import type { Battle } from "../rules/battle";
import { ARENA_H, ARENA_W } from "../pixel/scenery";
import { glow } from "./pix";
import { clamp01 } from "./stage";

/** How bright it is where nobody has brought a light. */
const AMBIENT: Record<Battle["region"], number> = { marsh: 0x847e92, wood: 0x7084a0, road: 0x8e7a8c, barrows: 0x6c7aa4, pass: 0x7c8cac, deep: 0x8480bc, siege: 0x465084 };
/** By the last night the year has used up this much of the day. */
const YEAR = 90;
const mix = (a: number, b: number, t: number) => {
  const c = (at: number) => Math.round(((a >> at) & 255) + (((b >> at) & 255) - ((a >> at) & 255)) * t);
  return (c(16) << 16) | (c(8) << 8) | c(0);
};

/** The board is as bright as whoever is standing on it. Everything under this layer is multiplied by it. */
export class Shine {
  readonly root = new Container();
  private dark = new Graphics().rect(-20, -20, ARENA_W + 40, ARENA_H + 40).fill(0xffffff);
  private lamps = new Map<string, { s: Sprite; age: number; kept: boolean }>();
  private sparks: { s: Sprite; left: number; ms: number; alpha: number }[] = [];
  private ambient: number;
  private white = 0;
  private out = 0;
  private leaving = false;
  private after = 0;

  constructor(region: Battle["region"], day: number, unlit: boolean) {
    this.ambient = mix(AMBIENT[region], 0x2c2e58, 0.35 * clamp01(day / YEAR));
    // Where there are no stars the ground is black already, and only the tiles near a lamp can be seen.
    if (unlit) this.ambient = mix(this.ambient, 0xb0acc8, 0.6);
    this.dark.tint = this.ambient;
    this.root.eventMode = "none";
    this.root.addChild(this.dark);
    const f = new AlphaFilter({ alpha: 1 });
    f.blendMode = "multiply";
    f.resolution = 1;
    this.root.filters = [f];
    this.root.filterArea = new Rectangle(-20, -20, ARENA_W + 40, ARENA_H + 40);
  }
  private spot(color: number, scale: number) {
    const s = new Sprite(glow());
    s.anchor.set(0.5);
    s.tint = color;
    s.scale.set(scale, scale * 0.8);
    s.blendMode = "add";
    this.root.addChild(s);
    return s;
  }
  /** Something that is alight this frame. Whatever is not named again goes out. Most of them are always the same size. */
  lamp(key: string, x: number, y: number, color: number, scale: number, alpha: number, wait = 0, grows = false) {
    let l = this.lamps.get(key);
    if (!l) this.lamps.set(key, (l = { s: this.spot(color, scale), age: -wait, kept: true }));
    l.kept = true;
    if (grows) l.s.scale.set(scale, scale * 0.8);
    l.s.position.set(x, y);
    l.s.alpha = alpha * clamp01(l.age / 200);
  }
  /** A light that comes and goes with a blow or a spell. */
  spark(x: number, y: number, color: number, scale: number, ms = 240, alpha = 0.9) {
    const s = this.spot(color, scale);
    s.position.set(x, y);
    s.alpha = alpha;
    this.sparks.push({ s, left: ms, ms, alpha });
  }
  /** Somebody has put out the only light there was. Where nobody stands it is as good as black. */
  unlit() {
    this.ambient = mix(this.ambient, 0x181a34, 0.55);
  }
  /** For an instant there are no shadows at all. */
  flare(ms: number) {
    this.white = ms;
  }
  /** It is over, and all that is left is what people are carrying, unless something large has caught. */
  leave(to = 0x080610) {
    this.leaving = true;
    this.after = to;
  }
  get left() {
    return 1 - this.out;
  }
  update(dt: number) {
    this.white = Math.max(0, this.white - dt);
    if (this.leaving) this.out = Math.min(1, this.out + dt / 500);
    this.dark.tint = this.white ? 0xffffff : mix(this.ambient, this.after, this.out);
    for (const [k, l] of this.lamps) {
      l.age += dt;
      if (!l.kept) { l.s.destroy(); this.lamps.delete(k); }
      l.kept = false;
    }
    this.sparks = this.sparks.filter((p) => {
      p.left -= dt;
      p.s.alpha = p.alpha * clamp01(p.left / p.ms);
      if (p.left > 0) return true;
      p.s.destroy();
      return false;
    });
  }
}
