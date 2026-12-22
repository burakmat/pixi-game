import { Container, Graphics } from "pixi.js";

interface Mark {
  g: Graphics;
  t: number;
  ms: number;
  draw: (g: Graphics, p: number) => void;
}

/** Shapes that live for a moment: the arc of a blade, a ring in the ground, light coming down. */
export class Flourish {
  readonly root = new Container();
  private live: Mark[] = [];
  constructor() {
    this.root.eventMode = "none";
  }
  private add(ms: number, x: number, y: number, draw: Mark["draw"], glow = true) {
    const g = new Graphics();
    g.position.set(x, y);
    if (glow) g.blendMode = "add";
    this.root.addChild(g);
    this.live.push({ g, t: 0, ms, draw });
    draw(g, 0);
  }
  /** A crescent that opens and is gone. */
  slash(x: number, y: number, dir: 1 | -1, color: number, size = 1, tilt = 0) {
    const r = 17 * size;
    this.add(170 + size * 40, x, y, (g, p) => {
      const open = Math.min(1, p * 2.6);
      const thin = 1 - p;
      const [a0, a1] = [-1.25, -1.25 + 2.5 * open];
      g.clear();
      const pts: number[] = [];
      for (let i = 0; i <= 12; i++) { const a = a0 + ((a1 - a0) * i) / 12; pts.push(Math.cos(a) * r * dir, Math.sin(a) * r); }
      for (let i = 12; i >= 0; i--) { const a = a0 + ((a1 - a0) * i) / 12; const w = r - Math.sin((i / 12) * Math.PI) * 7 * size * thin; pts.push(Math.cos(a) * w * dir, Math.sin(a) * w); }
      g.poly(pts).fill({ color, alpha: 0.9 * thin });
      g.rotation = tilt;
    });
  }
  /** Runs out along the ground from someone's feet. */
  ring(x: number, y: number, color: number, r = 60, ms = 520) {
    this.add(ms, x, y, (g, p) => {
      const e = 1 - (1 - p) ** 3;
      g.clear().ellipse(0, 0, r * e, r * 0.36 * e).stroke({ color, width: Math.max(0.5, 5 * (1 - p)), alpha: 1 - p });
    });
  }
  /** Lightning, or whatever else comes straight down. */
  bolt(x: number, y: number, color: number) {
    const kinks = Array.from({ length: 9 }, () => (Math.random() - 0.5) * 16);
    this.add(240, x, y, (g, p) => {
      g.clear();
      const path = (w: number, c: number, a: number) => {
        g.moveTo(kinks[8] * 2, -170);
        kinks.forEach((k, i) => g.lineTo(i === 8 ? 0 : k, -170 + ((i + 1) * 170) / 9));
        g.stroke({ color: c, width: w, alpha: a });
      };
      const a = p < 0.3 ? 1 : p < 0.45 ? 0.3 : 1 - p;
      path(5, color, a * 0.6);
      path(1.5, 0xffffff, a);
    });
  }
  column(x: number, y: number, color: number, w = 16, ms = 520) {
    this.add(ms, x, y, (g, p) => {
      const up = Math.min(1, p * 4);
      g.clear().rect((-w / 2) * (1 - p * 0.7), -190 * up, w * (1 - p * 0.7), 190 * up).fill({ color, alpha: 0.45 * (1 - p) }).rect(-w / 6, -190 * up, w / 3, 190 * up).fill({ color: 0xfff4d8, alpha: 0.6 * (1 - p) });
    });
  }
  /** Things coming up out of the ground: thorns, ice, hands. */
  spikes(x: number, y: number, color: number, n = 5) {
    const s = Array.from({ length: n }, (_, i) => [(i - (n - 1) / 2) * 6 + Math.random() * 3, 12 + Math.random() * 16, (Math.random() - 0.5) * 6]);
    this.add(620, x, y, (g, p) => {
      const up = p < 0.18 ? p / 0.18 : 1 - Math.max(0, p - 0.6) / 0.4;
      g.clear();
      for (const [dx, h, lean] of s) g.poly([dx - 3, 2, dx + 3, 2, dx + lean, -h * up]).fill({ color, alpha: 0.95 }).poly([dx - 1, 2, dx + 1, 2, dx + lean, -h * up]).fill({ color: 0xffffff, alpha: 0.25 });
    }, false);
  }
  update(dt: number) {
    this.live = this.live.filter((m) => {
      m.t += dt / m.ms;
      if (m.t >= 1) {
        m.g.destroy();
        return false;
      }
      m.draw(m.g, m.t);
      return true;
    });
  }
}
