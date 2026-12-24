import { Container, Graphics } from "pixi.js";

/** Nothing here is drawn finer than the people are, or moves more smoothly than they do. */
const CELL = 2;
const BEAT = 60;

interface Mark {
  g: Graphics;
  t: number;
  ms: number;
  /** The last picture that was drawn. */
  at: number;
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
    g.position.set(Math.round(x / CELL) * CELL, Math.round(y / CELL) * CELL);
    if (glow) g.blendMode = "add";
    this.root.addChild(g);
    this.live.push({ g, t: 0, ms, at: 0, draw });
    draw(g, 0);
  }
  /** A crescent that opens and is gone. */
  slash(x: number, y: number, dir: 1 | -1, color: number, size = 1, tilt = 0) {
    const r = 17 * size;
    const n = Math.ceil(r / CELL) + 1;
    this.add(170 + size * 40, x, y, (g, p) => {
      const thin = 1 - p;
      const end = -1.25 + 2.5 * Math.min(1, (p + 0.2) * 2.6);
      g.clear();
      for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
        const far = Math.hypot(i, j) * CELL;
        if (far > r) continue;
        const a = Math.atan2(j, i * dir) - tilt;
        if (a < -1.25 || a > end) continue;
        if (far > r - Math.sin(((a + 1.25) / 2.5) * Math.PI) * 7 * size * thin - 0.8) g.rect(i * CELL, j * CELL, CELL, CELL);
      }
      g.fill({ color, alpha: 0.95 * thin });
    });
  }
  /** Runs out along the ground from someone's feet. */
  ring(x: number, y: number, color: number, r = 60, ms = 520) {
    this.add(ms, x, y, (g, p) => {
      const e = 1 - (1 - p) ** 3;
      const seen = new Set<string>();
      g.clear();
      for (let w = 0; w < Math.max(1, 3 * (1 - p)); w++) {
        const at = Math.max(0, r * e - w * CELL);
        const n = Math.max(8, Math.ceil((at * 6) / CELL));
        for (let k = 0; k < n; k++) {
          const a = (k / n) * Math.PI * 2;
          const [i, j] = [Math.round((Math.cos(a) * at) / CELL), Math.round((Math.sin(a) * at * 0.36) / CELL)];
          if (seen.has(`${i},${j}`)) continue;
          seen.add(`${i},${j}`);
          g.rect(i * CELL, j * CELL, CELL, CELL);
        }
      }
      g.fill({ color, alpha: 1 - p });
    });
  }
  /** Fire that stands up out of a tile in tongues, and is gone almost before it has been seen. */
  blaze(x: number, y: number, size = 1) {
    const n = 5 + Math.floor(Math.random() * 3);
    const tongues = Array.from({ length: n }, (_, i) => ({ x: ((i + 0.5) / n - 0.5) * 40 + (Math.random() - 0.5) * 5, y: (Math.random() - 0.5) * 14, h: (14 + Math.random() * 20) * size, late: Math.random() * 0.12 }));
    this.add(420, x, y, (g, p) => {
      g.clear();
      const step = Math.round(p * 7);
      for (const [color, wide, tall] of [[0xc83c18, 4, 1], [0xffa030, 3, 0.68], [0xfff0b0, 1, 0.38]] as const)
        for (const [k, f] of tongues.entries()) {
          const q = p - f.late;
          if (q < 0) continue;
          const up = q < 0.19 ? (q + 0.08) / 0.27 : 1 - (q - 0.19) / 0.81;
          const rows = Math.round((f.h * up * tall) / CELL);
          for (let j = 0; j < rows; j++) {
            const w = Math.max(1, Math.round(wide * (1 - j / rows)));
            const sway = j > rows * 0.45 ? ((step + k + (j >> 2)) % 3) - 1 : 0;
            g.rect(Math.round(f.x / CELL - w / 2 + sway) * CELL, (Math.round(f.y / CELL) - j) * CELL, w * CELL, CELL);
          }
          if (rows) g.fill(color);
        }
    }, false);
  }
  /** Lightning, or whatever else comes straight down. */
  bolt(x: number, y: number, color: number) {
    const kinks = Array.from({ length: 9 }, () => (Math.random() - 0.5) * 16);
    this.add(240, x, y, (g, p) => {
      g.clear();
      const a = p < 0.3 ? 1 : p < 0.45 ? 0.3 : 1 - p;
      for (const [w, c, k] of [[3, color, 0.6], [1, 0xffffff, 1]] as const) {
        for (let j = 0; j < 85; j++) {
          const s = (j / 85) * 9;
          const [from, to] = [s < 1 ? kinks[8] * 2 : kinks[Math.floor(s) - 1], s >= 8 ? 0 : kinks[Math.floor(s)]];
          g.rect(Math.round((from + (to - from) * (s % 1)) / CELL - w / 2) * CELL, -170 + j * CELL, w * CELL, CELL);
        }
        g.fill({ color: c, alpha: a * k });
      }
    });
  }
  column(x: number, y: number, color: number, w = 16, ms = 520) {
    this.add(ms, x, y, (g, p) => {
      const up = Math.min(1, p * 4);
      const half = Math.max(1, Math.round((w / 2 / CELL) * (1 - p * 0.7))) * CELL;
      const core = Math.max(1, Math.round(w / 6 / CELL)) * CELL;
      g.clear().rect(-half, -190 * up, half * 2, 190 * up).fill({ color, alpha: 0.45 * (1 - p) }).rect(-core, -190 * up, core * 2, 190 * up).fill({ color: 0xfff4d8, alpha: 0.6 * (1 - p) });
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
      const now = Math.floor((m.t * m.ms) / BEAT);
      if (now !== m.at) m.draw(m.g, Math.min(1, ((m.at = now) * BEAT) / m.ms));
      return true;
    });
  }
}
