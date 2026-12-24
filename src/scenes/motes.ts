import { Container, Sprite, Texture } from "pixi.js";

interface Mote {
  s: Sprite;
  vx: number;
  vy: number;
  g: number;
  life: number;
  max: number;
  wave: number;
  fade: boolean;
}
export interface MoteSpec {
  x: number;
  y: number;
  vx?: number;
  vy?: number;
  gravity?: number;
  life?: number;
  size?: number;
  color?: number;
  /** Sideways drift, in pixels a second. */
  wave?: number;
  add?: boolean;
  alpha?: number;
}
/** Square particles, reused. */
export class Motes {
  readonly root = new Container();
  private live: Mote[] = [];
  private spare: Sprite[] = [];
  constructor(private limit = 260) {
    this.root.eventMode = "none";
  }
  add(o: MoteSpec) {
    if (this.live.length >= this.limit) return;
    const s = this.spare.pop() ?? new Sprite(Texture.WHITE);
    s.position.set(o.x, o.y);
    s.width = s.height = o.size ?? 2;
    s.tint = o.color ?? 0xffffff;
    s.alpha = o.alpha ?? 1;
    s.blendMode = o.add ? "add" : "normal";
    this.root.addChild(s);
    const life = o.life ?? 800;
    this.live.push({ s, vx: o.vx ?? 0, vy: o.vy ?? 0, g: o.gravity ?? 0, life, max: life, wave: o.wave ?? 0, fade: true });
  }
  burst(n: number, make: (i: number) => MoteSpec) {
    for (let i = 0; i < n; i++) this.add(make(i));
  }
  update(dt: number) {
    const t = dt / 1000;
    this.live = this.live.filter((m) => {
      m.life -= dt;
      if (m.life <= 0) {
        this.root.removeChild(m.s);
        this.spare.push(m.s);
        return false;
      }
      m.vy += m.g * t;
      m.s.x += (m.vx + Math.sin(m.life / 300 + m.max) * m.wave) * t;
      m.s.y += m.vy * t;
      if (m.life < 300) m.s.alpha = Math.min(m.s.alpha, m.life / 300);
      return true;
    });
  }
}
