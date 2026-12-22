import { door } from "./furniture";
import { R } from "./palette";
import { ellipse, line, noise, poly, Px, ramp, rect } from "./px";
import { fire, VIEW_H, VIEW_W } from "./scenery";

export const FLOOR = 146;
export const PANE = { x: 232, y: 74, w: 40, h: 34 };
export const FRONT = { x: 306, y: FLOOR - 66 };
export const GRATE = { x: 118, y: 158 };

/** The kitchen of the thirty-ninth, at night, seen from the side. The window is left open for whatever goes past it. */
export function kitchen(): Px {
  const p = new Px(VIEW_W, VIEW_H);
  const m = () => p.mask();
  for (let y = 0; y < VIEW_H; y++)
    for (let x = 0; x < VIEW_W; x++) {
      if (y < FLOOR) {
        // Planks standing up, with the plaster gone between them.
        const post = x % 64 < 7;
        const plank = Math.floor(x / 11);
        const seam = x % 11 === 0;
        p.dot(x, y, post ? (x % 64 === 0 || x % 64 === 6 ? "#1e1418" : noise(x, y >> 3, 4) > 0.7 ? "#4e3630" : "#443029") : seam ? "#21181e" : noise(plank, 1, 7) > 0.5 ? (noise(x, y >> 2, 5) > 0.82 ? "#352a30" : "#3a2f34") : noise(x, y >> 2, 6) > 0.82 ? "#30262d" : "#342a30");
      } else {
        const d = y - FLOOR;
        const row = Math.floor(d / 9);
        const seam = d % 9 === 0 || (x + row * 53) % 86 === 0;
        p.dot(x, y, seam ? "#241a1c" : noise(x >> 3, row, 8) > 0.72 ? "#4a362e" : "#3f2d28");
      }
    }
  // Beams, with things drying on them.
  for (const y of [6, 40]) p.paint(rect(m(), 0, y, VIEW_W, 8), ramp("#4a332c"), { depth: 2, grain: 0.25 });
  for (let i = 0; i < 9; i++) {
    const x = 196 + i * 13 + Math.round(noise(i, 1, 2) * 6);
    p.paint(line(m(), x, 48, x, 54 + (i % 3) * 3), R.wood, { rim: false, depth: 0 }).paint(ellipse(m(), x, 58 + (i % 3) * 3, 3, 5), ramp(["#5c6a48", "#7a5a3c", "#6a4a52"][i % 3]), { depth: 2, grain: 0.3, seed: i });
  }
  // The chimney.
  p.paint(poly(m(), [82, 0], [154, 0], [160, 70], [76, 70]), ramp("#4c4a54"), { depth: 2, grain: 0.18 });
  for (let r = 0; r < 9; r++) for (let c = 0; c < 6; c++) p.paint(line(m(), 82 + c * 14 + (r % 2) * 7, r * 8, 90 + c * 14 + (r % 2) * 7, r * 8, 1), ramp("#33323c"), { depth: 0, rim: false, onto: true });
  p.paint(rect(m(), 70, 70, 97, 8), ramp("#6a5a50"), { depth: 2, grain: 0.15 });
  for (const x of [72, 150]) {
    p.paint(rect(m(), x, 78, 15, 84), ramp("#55525c"), { depth: 2, grain: 0.18 });
    for (let y = 88; y < 160; y += 12) p.paint(line(m(), x, y, x + 14, y), ramp("#33323c"), { depth: 0, rim: false, onto: true });
  }
  p.paint(rect(m(), 87, 78, 63, 84), ramp("#170e14"), { depth: 0 });
  p.paint(rect(m(), 66, 160, 106, 6), ramp("#5c5862"), { depth: 2, grain: 0.15 });
  p.paint(line(m(), 118, 78, 118, 104), R.iron).paint(ellipse(m(), 118, 112, 12, 9), ramp("#3a363e"), { depth: 2 }).paint(rect(m(), 104, 104, 28, 3), ramp("#4a464e"), { depth: 1 });
  // On the mantel: what a house collects.
  p.paint(rect(m(), 80, 62, 6, 8), ramp("#7a6a4c"), { depth: 2 }).paint(rect(m(), 142, 60, 9, 10), ramp("#8a5a38"), { depth: 2 }).paint(ellipse(m(), 128, 66, 4, 4), R.steel, { depth: 2 });
  p.paint(line(line(m(), 98, 69, 104, 66, 2), 104, 66, 107, 68, 2), ramp("#a07a4c"), { depth: 1 });
  // Wood, stacked.
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5 - r; c++) p.paint(ellipse(m(), 14 + c * 11 + r * 5, 160 - r * 9, 5, 4.4), ramp("#7a5436"), { depth: 2 }).paint(ellipse(m(), 14 + c * 11 + r * 5, 160 - r * 9, 2.4, 2), ramp("#a07c50"), { depth: 0, rim: false });
  // The window has no glass drawn: the scene puts the night in it.
  p.paint(rect(m(), PANE.x - 5, PANE.y - 5, PANE.w + 10, PANE.h + 10), ramp("#5a3e32"), { depth: 2, grain: 0.2 });
  for (let y = PANE.y; y < PANE.y + PANE.h; y++) for (let x = PANE.x; x < PANE.x + PANE.w; x++) p.dot(x, y, [0, 0, 0], 0);
  p.paint(rect(m(), PANE.x + PANE.w / 2 - 1, PANE.y, 3, PANE.h), ramp("#5a3e32"), { rim: false }).paint(rect(m(), PANE.x, PANE.y + PANE.h / 2 - 1, PANE.w, 3), ramp("#5a3e32"), { rim: false });
  p.paint(rect(m(), PANE.x - 9, PANE.y + PANE.h + 4, PANE.w + 18, 4), ramp("#6a4a3a"), { depth: 2 });
  return p;
}
/** What is outside it. */
export function windowNight(): Px {
  const p = new Px(PANE.w, PANE.h);
  for (let y = 0; y < PANE.h; y++)
    for (let x = 0; x < PANE.w; x++) {
      const hill = 21 + Math.sin(x / 7) * 2;
      p.dot(x, y, y > hill ? (noise(x, y, 2) > 0.8 ? "#8ea4bc" : "#7088a4") : y > hill - 9 - noise(x >> 1, 0, 3) * 7 ? "#141c30" : y > 12 ? "#24304c" : "#1a233c");
    }
  return p;
}
/** The door, with nobody at it yet, or with somebody. */
export function frontDoor(there: boolean): Px {
  const p = door(0);
  if (!there) for (let y = 66; y < p.h; y++) for (let x = 9; x < 48; x++) p.dot(x, y, y === 66 ? "#1a1214" : "#241a1c");
  return p;
}
export function longTable(): Px {
  const p = new Px(92, 40);
  const m = () => p.mask();
  const w = ramp("#6c4630");
  for (const x of [6, 80]) p.paint(rect(m(), x, 14, 6, 25), w, { depth: 2 });
  p.paint(rect(m(), 1, 9, 90, 7), w, { depth: 2, grain: 0.1 });
  for (const x of [16, 40, 66]) p.paint(ellipse(m(), x, 7, 6, 2.6), ramp("#9a8a6c"), { depth: 2 }).paint(ellipse(m(), x, 6.6, 3.6, 1.2), ramp("#a8643c"), { depth: 0, rim: false });
  p.paint(rect(m(), 28, 3, 4, 6), R.wood).paint(rect(m(), 54, 0, 3, 9), ramp("#e0d4b0"), { depth: 1 });
  return p.outline();
}
export function hearthFire(): Px {
  const p = new Px(52, 48);
  fire(p, 26, 46, 17);
  return p;
}
