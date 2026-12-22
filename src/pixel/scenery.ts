import type { RegionId } from "../rules/types";
import { R } from "./palette";
import { ellipse, hex, line, noise, poly, Px, ramp, rect, type Ramp, type Rgb } from "./px";

export const VIEW_W = 384;
export const VIEW_H = 216;
/** Where feet stand: units are placed between these rows. */
export const GROUND_TOP = 138;

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);
const dither = (x: number, y: number) => BAYER[(y % 4) * 4 + (x % 4)];

/** Bands of colour that melt into each other through a dither, the way old skies did. */
function gradient(p: Px, y0: number, y1: number, stops: string[]) {
  const c = stops.map(hex);
  for (let y = y0; y < y1; y++)
    for (let x = 0; x < p.w; x++) {
      const f = ((y - y0) / (y1 - y0)) * (c.length - 1) + (dither(x, y) - 0.5) * 0.9;
      p.dot(x, y, c[Math.max(0, Math.min(c.length - 1, Math.round(f)))]);
    }
}
function smooth(x: number, step: number, seed: number) {
  const i = Math.floor(x / step);
  const f = x / step - i;
  const e = f * f * (3 - 2 * f);
  return noise(i, 0, seed) * (1 - e) + noise(i + 1, 0, seed) * e;
}
function ridge(p: Px, base: number, height: number, step: number, seed: number, color: string, lit?: string, jag = 0) {
  const c = hex(color);
  const l = lit ? hex(lit) : c;
  let prev = 0;
  for (let x = 0; x < p.w; x++) {
    const n = smooth(x, step, seed) * 0.7 + smooth(x, step / 3, seed + 1) * 0.3;
    const top = Math.round(base - n * height + noise(x, 1, seed) * jag);
    for (let y = top; y < GROUND_TOP + 6; y++) p.dot(x, y, y < top + 2 || (top < prev && y < top + 5 && dither(x, y) > 0.4) ? l : c);
    prev = top;
  }
}
function ground(p: Px, colors: [string, string, string], tuft: string[], seed: number) {
  const [a, b, d] = colors.map(hex);
  for (let y = GROUND_TOP - 4; y < p.h; y++)
    for (let x = 0; x < p.w; x++) {
      const depth = (y - GROUND_TOP) / (p.h - GROUND_TOP);
      const n = smooth(x + y * 3, 26, seed) * 0.55 + smooth(x * 2 - y * 5, 17, seed + 5) * 0.45;
      const v = n + (dither(x, y) - 0.5) * 0.35 - depth * 0.25;
      p.dot(x, y, v > 0.56 ? a : v > 0.3 ? b : d);
    }
  for (let i = 0; i < 240; i++) {
    const y = GROUND_TOP - 2 + Math.floor(noise(i, 3, seed) ** 0.8 * (p.h - GROUND_TOP));
    const x = Math.floor(noise(i, 4, seed) * p.w);
    const h = 1 + Math.floor(((y - GROUND_TOP) / 26) * (1 + noise(i, 5, seed)));
    for (let k = -1; k <= 1; k++) for (let j = 0; j <= h - Math.abs(k); j++) p.dot(x + k * 2 + (j > 1 ? k : 0), y - j, tuft[(i + j) % tuft.length]);
  }
}
const pine = (p: Px, x: number, y: number, h: number, r: Ramp) => {
  p.paint(rect(p.mask(), x - 1, y - h * 0.2, 3, h * 0.2 + 1), R.wood, { rim: false });
  for (let i = 0; i < 4; i++) {
    const ty = y - h + (i * h) / 5;
    const w = h * (0.1 + i * 0.075);
    p.paint(poly(p.mask(), [x, ty], [x + w, ty + h * 0.32], [x - w, ty + h * 0.32]), r, { depth: 2, grain: 0.2, seed: i });
  }
};
function deadTree(p: Px, x: number, y: number, h: number, r: Ramp, seed: number) {
  const m = line(p.mask(), x, y, x + 2, y - h * 0.6, 4);
  for (let i = 0; i < 6; i++) {
    const s = i % 2 ? 1 : -1;
    const y0 = y - h * (0.35 + i * 0.07);
    const x1 = x + s * h * (0.2 + noise(i, 1, seed) * 0.2);
    line(m, x + 1, y0, x1, y0 - h * 0.18, 2);
    line(m, x1, y0 - h * 0.18, x1 + s * 5, y0 - h * 0.34, 1);
  }
  p.paint(m, r);
}
function tent(p: Px, x: number, y: number, s: number) {
  p.paint(poly(p.mask(), [x - s, y], [x, y - s * 1.1], [x + s, y]), ramp("#7a5a40"), { depth: 2, grain: 0.15 });
  p.paint(poly(p.mask(), [x - s * 0.3, y], [x, y - s * 0.65], [x + s * 0.3, y]), ramp("#2c1f28"), { depth: 0 });
  p.paint(line(line(p.mask(), x - 3, y - s * 1.35, x, y - s * 1.1, 1), x, y - s * 1.1, x + 3, y - s * 1.35, 1), R.bone, { depth: 0 });
}
function stone(p: Px, x: number, y: number, w: number, h: number, r: Ramp, lean = 0) {
  p.paint(poly(p.mask(), [x - w, y], [x - w + lean, y - h + 3], [x - w / 2 + lean, y - h], [x + w / 2 + lean, y - h], [x + w + lean, y - h + 3], [x + w, y]), r, { depth: 2, grain: 0.16 });
}
export function fire(p: Px, x: number, y: number, s: number) {
  p.paint(line(line(p.mask(), x - s, y, x + s, y - 2, 2), x + s, y, x - s, y - 2, 2), R.wood);
  const tongues = (k: number) => {
    const m = p.mask();
    poly(m, [x - s * 0.8 * k, y - 1], [x - s * 0.75 * k, y - s * 0.8 * k], [x - s * 0.35 * k, y - s * 1.35 * k], [x - s * 0.1 * k, y - 1]);
    poly(m, [x - s * 0.5 * k, y - 1], [x - s * 0.3 * k, y - s * 1.1 * k], [x + s * 0.1 * k, y - s * 2.1 * k], [x + s * 0.4 * k, y - s * 0.9 * k], [x + s * 0.4 * k, y - 1]);
    return poly(m, [x + s * 0.1 * k, y - 1], [x + s * 0.5 * k, y - s * 1.45 * k], [x + s * 0.8 * k, y - s * 0.6 * k], [x + s * 0.8 * k, y - 1]);
  };
  p.paint(tongues(1), ramp("#d8481c", 0.4), { rim: false }).paint(tongues(0.72), R.fire, { rim: false, depth: 0 }).paint(tongues(0.42), ramp("#ffe89c", 0.5), { rim: false, depth: 0 });
}

const SNOW = ["#3c4a66", "#5c708e", "#8298b2", "#a8bccc", "#cad8e0", "#e6eef0"].map(hex);
/** It is the thirty-sixth winter night of a bad year everywhere. Whatever was green or bare earth lies under snow. */
function snowed(p: Px, from: number, dim: number): Px {
  for (let y = from; y < p.h; y++)
    for (let x = 0; x < p.w; x++) {
      const i = (y * p.w + x) * 4;
      const [r, g, b] = [p.data[i], p.data[i + 1], p.data[i + 2]];
      const bare = g > b + 10 && g >= r * 0.86;
      if (!bare) continue;
      // Drifts: wide and soft, with grass still coming through where they are thin.
      const drift = Math.sin(x / 31 + y / 9) + Math.sin(x / 13 - y / 6) * 0.6 + noise(x, y, 3) * 1.1;
      if (drift < -0.75 && y > from + 6) continue;
      const light = (r * 0.3 + g * 0.55 + b * 0.15) / 255;
      const at = Math.max(0, Math.min(5, (light * 1.15 + 0.3) * 5 * dim + (noise(x, y, 8) - 0.5) * 0.9));
      const c = SNOW[Math.round(at)];
      [p.data[i], p.data[i + 1], p.data[i + 2]] = c;
    }
  return p;
}
export function backdrop(region: RegionId | "siege"): Px {
  const p = land(region);
  if (region === "marsh") return snowed(p, 118, 0.92);
  if (region === "wood") return snowed(p, 30, 0.8);
  if (region === "road") return snowed(p, 128, 1);
  if (region === "barrows") return snowed(p, 100, 0.78);
  return p;
}
function land(region: RegionId | "siege"): Px {
  const p = new Px(VIEW_W, VIEW_H);
  const m = () => p.mask();
  switch (region) {
    case "marsh": {
      gradient(p, 0, GROUND_TOP, ["#2c2f48", "#46485c", "#6f6660", "#a88c62", "#cfae6c"]);
      p.paint(ellipse(m(), 292, 78, 15, 15), ramp("#f0d890"), { depth: 0, rim: false });
      ridge(p, 122, 34, 60, 3, "#5c5c58", "#71695c");
      ridge(p, 132, 22, 40, 9, "#3f4a44", "#54604c", 2);
      ground(p, ["#6c7446", "#4f5c3e", "#38463a"], ["#8a9450", "#5c6c40", "#a09a58"], 5);
      for (const [x, y, w] of [[60, 160, 34], [214, 150, 26], [330, 178, 44], [140, 202, 50]]) p.paint(ellipse(m(), x, y, w, w / 7), ramp("#5a7480", 0.5), { rim: false });
      tent(p, 52, 142, 24); tent(p, 334, 140, 28); tent(p, 96, 138, 15);
      deadTree(p, 18, 150, 76, ramp("#3a3038"), 2); deadTree(p, 368, 158, 92, ramp("#3a3038"), 7);
      for (let i = 0; i < 34; i++) { const x = noise(i, 1, 2) * 384; const y = 150 + noise(i, 2, 2) * 60; if (x > 90 && x < 300 && y > 158) continue; p.paint(line(m(), x, y, x + 1, y - 13, 1), ramp("#7c8848"), { depth: 0, rim: false }); p.paint(rect(m(), x, y - 16, 2, 5), R.leather, { rim: false }); }
      break;
    }
    case "wood":
      gradient(p, 0, GROUND_TOP, ["#16283a", "#234450", "#3c6a66", "#7ca07c"]);
      for (let i = 0; i < 26; i++) pine(p, i * 16 + noise(i, 1, 4) * 9, 128 + noise(i, 2, 4) * 6, 60 + noise(i, 3, 4) * 34, ramp("#2c5458"));
      ground(p, ["#5c7a44", "#42603c", "#2e4836"], ["#7c9c50", "#4c7040", "#c8b464"], 11);
      for (const [x, h] of [[-4, 170], [36, 120], [74, 92], [312, 96], [350, 130], [386, 176]]) pine(p, x, 146 + h / 14, h, ramp("#2c5c40"));
      for (const [x, y] of [[104, 146], [286, 150], [58, 196], [330, 192]]) { p.paint(ellipse(m(), x, y, 8, 3), R.leather, { depth: 2 }); p.paint(ellipse(m(), x + 9, y - 1, 3, 2), ramp("#c04a3c")); }
      break;
    case "road":
      gradient(p, 0, GROUND_TOP, ["#4a3c5c", "#8c5a68", "#d08a64", "#f0be78"]);
      p.paint(ellipse(m(), 88, 104, 20, 20), ramp("#ffe0a0"), { depth: 0, rim: false });
      ridge(p, 124, 30, 90, 14, "#8a6068", "#a87468");
      ridge(p, 134, 18, 50, 21, "#6c5648", "#8a6c50");
      p.paint(poly(m(), [278, 132], [278, 92], [284, 88], [290, 92], [298, 92], [298, 84], [312, 84], [312, 132]), ramp("#5c4a58"), { depth: 2 });
      ground(p, ["#a08850", "#7c7044", "#5c5838"], ["#c0a45c", "#8a8048", "#e0c47c"], 8);
      p.paint(poly(m(), [160, 134], [206, 134], [330, 216], [40, 216]), ramp("#b0946c"), { rim: false, grain: 0.35, depth: 0 });
      p.paint(line(m(), 40, 170, 40, 126, 3), R.wood).paint(poly(m(), [26, 128], [54, 128], [60, 133], [54, 138], [26, 138]), R.wood, { depth: 2 });
      p.paint(ellipse(m(), 336, 160, 13, 13), R.wood, { depth: 2 }).paint(ellipse(m(), 336, 160, 8, 8), ramp("#6c5a44"), { depth: 0 }).paint(line(line(m(), 324, 160, 348, 160, 2), 336, 148, 336, 172, 2), R.wood).paint(poly(m(), [346, 158], [384, 146], [384, 164], [350, 172]), R.wood, { depth: 2 });
      break;
    case "barrows":
      gradient(p, 0, GROUND_TOP, ["#171a30", "#262c4a", "#3c4a66", "#66788a"]);
      p.paint(ellipse(m(), 300, 42, 17, 17), ramp("#dce8e4"), { depth: 0, rim: false }).paint(ellipse(m(), 295, 38, 4, 3), ramp("#b4c4c8"), { depth: 0, rim: false }).paint(ellipse(m(), 305, 48, 3, 2), ramp("#b4c4c8"), { depth: 0, rim: false });
      for (const [x, w, h] of [[60, 80, 40], [200, 100, 52], [340, 90, 44]]) p.paint(ellipse(m(), x, 140, w, h), ramp("#33425a"), { depth: 2, rim: false, grain: 0.12 });
      p.paint(rect(m(), 184, 104, 34, 36), ramp("#6c7484"), { depth: 2 }).paint(rect(m(), 191, 112, 20, 28), ramp("#0e0c18"), { depth: 0 }).paint(rect(m(), 178, 98, 46, 8), ramp("#7c8494"), { depth: 2 });
      ground(p, ["#4a6458", "#364c4c", "#26363e"], ["#64806c", "#3c5450", "#8a9c84"], 17);
      [[26, 156, 9, 34, 3], [74, 146, 7, 26, -3], [122, 142, 6, 20, 1], [268, 144, 7, 24, 3], [318, 150, 9, 32, -2], [364, 164, 10, 40, 4]].forEach(([x, y, w, h, l]) => stone(p, x, y, w, h, ramp("#707c8c"), l));
      deadTree(p, 246, 142, 58, ramp("#262438"), 5);
      break;
    case "pass":
      gradient(p, 0, GROUND_TOP, ["#3c5c84", "#6c90b0", "#a8c4d4", "#e4ecec"]);
      for (const [x, h, w] of [[40, 104, 90], [150, 78, 70], [250, 116, 100], [360, 92, 90]]) {
        p.paint(poly(m(), [x - w, 140], [x - w * 0.3, 140 - h * 0.7], [x, 140 - h], [x + w * 0.35, 140 - h * 0.62], [x + w, 140]), ramp("#5c7494"), { depth: 2, rim: false, grain: 0.12 });
        p.paint(poly(m(), [x - w * 0.24, 140 - h * 0.76], [x, 140 - h], [x + w * 0.28, 140 - h * 0.7], [x + w * 0.1, 140 - h * 0.62], [x, 140 - h * 0.72], [x - w * 0.12, 140 - h * 0.6]), R.white, { rim: false });
      }
      ground(p, ["#f0f4f4", "#cfdfe8", "#a4bed0"], ["#ffffff", "#b4cad8", "#8cacc4"], 23);
      for (const [x, h] of [[20, 84], [58, 60], [330, 66], [372, 96]]) { pine(p, x, 146 + h / 14, h, ramp("#4c7480")); }
      stone(p, 102, 148, 15, 18, ramp("#7c90a4")); stone(p, 296, 152, 18, 22, ramp("#7c90a4"));
      break;
    case "deep":
      gradient(p, 0, GROUND_TOP, ["#0e0c1c", "#1b1834", "#2c2c50", "#34545c"]);
      for (let i = 0; i < 60; i++) p.dot(noise(i, 1, 6) * 384, noise(i, 2, 6) * 80, i % 3 ? "#54607c" : "#9cffe8");
      ridge(p, 116, 60, 30, 31, "#1c1a34", "#2c2c50", 5);
      ground(p, ["#343c58", "#262a44", "#1a1a30"], ["#4c6c78", "#2c3450", "#7fe0cc"], 29);
      for (const [x, h] of [[30, 90], [90, 60], [300, 66], [352, 100]]) p.paint(poly(m(), [x - 9, 146], [x - 5, 146 - h], [x + 1, 140 - h], [x + 5, 150 - h], [x + 10, 146]), ramp("#3c3a60"), { depth: 2, grain: 0.1 });
      p.paint(ellipse(m(), 192, 128, 30, 9), ramp("#0a0812"), { depth: 0 });
      for (const x of [30, 352]) p.paint(line(line(m(), x - 2, 120, x + 2, 104, 1), x + 2, 104, x - 1, 88, 1), R.cold, { depth: 0, rim: false });
      break;
    case "siege": {
      gradient(p, 0, GROUND_TOP, ["#080812", "#121228", "#20203e", "#343050"]);
      for (let i = 0; i < 80; i++) p.dot(noise(i, 1, 9) * 384, noise(i, 2, 9) * 90, i % 4 ? "#484c6c" : "#d0dce0");
      ridge(p, 128, 26, 70, 41, "#141428", "#20203c");
      const wall = ramp("#5c5a68");
      p.paint(rect(m(), -4, 40, 132, 104), wall, { depth: 2 });
      for (let y = 46; y < 142; y += 8) for (let x = -4 + ((y / 8) % 2 ? 6 : 0); x < 126; x += 14) p.paint(rect(m(), x, y, 13, 7), noise(x, y, 3) > 0.7 ? ramp("#6c6874") : wall, { rim: false });
      p.paint(poly(m(), [-10, 42], [40, 0], [144, 42]), ramp("#5c3430"), { depth: 2, grain: 0.18 });
      p.paint(rect(m(), 78, 86, 32, 58), ramp("#8a5a34"), { depth: 2 }).paint(rect(rect(m(), 78, 98, 32, 2), 78, 126, 32, 2), R.iron, { rim: false });
      for (const x of [16, 46]) p.paint(rect(m(), x, 84, 18, 24), ramp("#ffc060", 0.8), { depth: 0 }).paint(rect(rect(m(), x + 8, 84, 2, 24), x, 95, 18, 2), R.wood, { rim: false });
      ground(p, ["#4c4a5c", "#383850", "#26263c"], ["#5c5c70", "#34344c", "#7c7888"], 37);
      fire(p, 132, 150, 9); fire(p, 30, 200, 11);
      break;
    }
  }
  return p;
}

// ---- the map ----
/** Where house `i` stands on the long road, 0 being yours and 39 the first, under the mountains. */
export function roadHouse(i: number): { x: number; y: number; s: number } {
  const f = i / 39;
  const near = (1 - f) ** 2.1;
  return { x: 196 - f * 22 + Math.sin(f * 13.5 - 0.95) * (150 * near ** 0.72 + 7), y: 95 + near * 101, s: 0.07 + near * 0.62 };
}
/** The whole road at once, by night, with every window dark. The scene puts the lights in. */
export function longRoad(): Px {
  const p = new Px(VIEW_W, VIEW_H);
  gradient(p, 0, 104, ["#0a0814", "#0e0c1c", "#141428", "#1c2036", "#283048"]);
  for (let i = 0; i < 90; i++) {
    const y = noise(i, 2, 77) ** 1.6 * 70;
    p.dot(noise(i, 1, 77) * VIEW_W, y, noise(i, 3, 77) > 0.85 ? "#c8d4e8" : "#5c6480");
  }
  ridge(p, 92, 62, 74, 31, "#161a2c", "#39425c", 3);
  ridge(p, 98, 34, 46, 12, "#1a2134", "#46526c", 2);
  // Snow, rolling down towards you.
  const snow = ["#6e7d98", "#54627e", "#3f4c66", "#2f3a52", "#232c42"].map(hex);
  for (let y = 88; y < VIEW_H; y++)
    for (let x = 0; x < VIEW_W; x++) {
      const d = (y - 88) / (VIEW_H - 88);
      const hill = smooth(x + d * 40, 60 + d * 90, 5) * 9 * (1 - d) + 90;
      if (y < hill) continue;
      const n = smooth(x * 0.8 + y * 2.2, 20 + d * 60, 9) * 0.6 + smooth(x - y * 3, 34, 14) * 0.4;
      p.dot(x, y, snow[Math.max(0, Math.min(4, Math.floor((1 - n) * 3.4 + d * 1.2 + (dither(x, y) - 0.5) * 0.8)))]);
    }
  const road = ["#2a3044", "#343c52"].map(hex);
  for (let i = 0; i < 39; i += 0.02) {
    const a = roadHouse(i);
    const w = Math.max(1, a.s * 15);
    const y = a.y + a.s * 5;
    for (let k = -w; k <= w; k++) if (dither(Math.round(a.x + k), Math.round(y)) < 1.25 - Math.abs(k) / w) p.dot(a.x + k, y, road[noise(Math.round(a.x + k), Math.round(y), 3) > 0.6 ? 1 : 0]);
  }
  for (let i = 0; i < 46; i++) {
    const f = noise(i, 8, 41);
    const y = 104 + f ** 1.7 * 96;
    const x = noise(i, 9, 41) * VIEW_W;
    if (Array.from({ length: 40 }, (_, k) => roadHouse(k)).some((h) => Math.abs(h.x - x) < 26 * h.s + 4 && Math.abs(h.y - y) < 20 * h.s + 3)) continue;
    pine(p, Math.round(x), Math.round(y), 5 + ((y - 100) / 100) * 34, ramp("#2a3a44", 0.25));
  }
  for (let i = 39; i >= 0; i--) house(p, roadHouse(i));
  return p;
}
function house(p: Px, { x, y, s }: { x: number; y: number; s: number }) {
  const w = Math.max(1, Math.round(17 * s));
  const h = Math.max(1, Math.round(13 * s));
  const roof = Math.max(1, Math.round(13 * s));
  const wall = ramp("#2c2632", 0.3);
  if (w < 4) {
    p.dot(x - 1, y, "#1a1826").dot(x, y, "#1a1826").dot(x + 1, y, "#1a1826").dot(x, y - 1, "#7c8aa4");
    return;
  }
  p.paint(rect(p.mask(), Math.round(x - w), Math.round(y - h), w * 2, h + 1), wall, { depth: 1, grain: 0.1 });
  p.paint(poly(p.mask(), [x - w - 2, y - h + 1], [x - w * 0.6, y - h - roof], [x + w * 0.6, y - h - roof], [x + w + 2, y - h + 1]), ramp("#7c8aa4", 0.4), { depth: 1, grain: 0.12 });
  if (s > 0.35) p.paint(rect(p.mask(), Math.round(x + w * 0.3), Math.round(y - h - roof - 5 * s), Math.round(5 * s), Math.round(9 * s)), R.iron, { rim: false });
}
/** Ice growing in from the edges of the picture. */
export function frost(): Px {
  const p = new Px(512, 288);
  for (let y = 0; y < p.h; y++)
    for (let x = 0; x < p.w; x++) {
      const edge = Math.min(x, p.w - 1 - x, (y * 1.25), (p.h - 1 - y) * 1.1);
      const fern = smooth(x + y, 23, 3) * 0.5 + smooth(x - y + 900, 17, 8) * 0.5;
      const v = 1 - edge / (26 + fern * 74);
      if (v <= 0 || dither(x, y) > v * 1.5) continue;
      p.dot(x, y, dither(x + 1, y + 2) < fern ? "#dcecf8" : "#8cb0cc", Math.round(70 + v * 130));
    }
  return p;
}
export const MAP_W = 480;
export const MAP_H = 270;
export function worldMap(): Px {
  const p = new Px(MAP_W, MAP_H);
  const m = () => p.mask();
  const [a, b, c]: Rgb[] = ["#d4b884", "#c8a872", "#b8955f"].map(hex);
  for (let y = 0; y < MAP_H; y++)
    for (let x = 0; x < MAP_W; x++) {
      const n = smooth(x + y, 40, 2) * 0.5 + smooth(x - y * 2, 60, 3) * 0.5 + (dither(x, y) - 0.5) * 0.25;
      const edge = Math.min(x, y, MAP_W - x, MAP_H - y) < 9 + noise(x >> 2, y >> 2, 4) * 9;
      p.dot(x, y, edge ? c : n > 0.52 ? a : b);
    }
  const ink = ramp("#6c4a34");
  // River, from the pass to the marsh
  const river: [number, number][] = [[236, 58], [222, 88], [188, 110], [178, 142], [150, 168], [130, 200], [96, 226], [60, 262]];
  for (let i = 0; i + 1 < river.length; i++) p.paint(line(m(), ...river[i], ...river[i + 1], 5), ramp("#7c9ca4"), { rim: false });
  // Roads from the hearth
  const hearth: [number, number] = [240, 148];
  for (const [x, y] of [[120, 192], [96, 89], [346, 200], [379, 113], [230, 40], [422, 38]]) {
    const mx = (x + hearth[0]) / 2 + (y - hearth[1]) * 0.18;
    const my = (y + hearth[1]) / 2 - (x - hearth[0]) * 0.1;
    for (let t = 0; t < 1; t += 0.035) {
      const u = 1 - t;
      p.paint(rect(m(), u * u * hearth[0] + 2 * u * t * mx + t * t * x, u * u * hearth[1] + 2 * u * t * my + t * t * y, 3, 2), ink, { depth: 0, rim: false });
    }
  }
  // Thornwood
  for (let i = 0; i < 34; i++) pine(p, 58 + ((i * 37) % 86), 62 + Math.floor(i / 5) * 9 + (i % 3) * 2, 19 + (i % 4) * 2, ramp(i % 3 ? "#5c7c4c" : "#4c6c48"));
  // Grubfang Marsh
  for (let i = 0; i < 9; i++) p.paint(ellipse(m(), 84 + ((i * 41) % 90), 176 + ((i * 17) % 50), 13, 4), ramp("#7c9484"), { rim: false });
  for (let i = 0; i < 40; i++) p.paint(line(m(), 74 + ((i * 29) % 106), 172 + ((i * 13) % 62), 75 + ((i * 29) % 106), 164 + ((i * 13) % 62), 1), ramp("#6c7c44"), { depth: 0, rim: false });
  tent(p, 104, 196, 9); tent(p, 140, 190, 11); tent(p, 122, 214, 8);
  // Frostfell
  for (const [x, y, s] of [[184, 58, 26], [276, 56, 28], [206, 44, 30], [254, 40, 32], [230, 62, 24]]) {
    p.paint(poly(m(), [x - s * 0.8, y], [x, y - s], [x + s * 0.8, y]), ramp("#8c94a4"), { depth: 2, grain: 0.1 });
    p.paint(poly(m(), [x - s * 0.3, y - s * 0.62], [x, y - s], [x + s * 0.3, y - s * 0.62], [x + 2, y - s * 0.5]), R.white, { rim: false });
  }
  // Barrows
  for (const [x, y, w] of [[352, 118, 22], [402, 112, 26], [380, 132, 20], [420, 134, 17]]) p.paint(poly(m(), [x - w, y], [x - w * 0.6, y - w * 0.5], [x, y - w * 0.7], [x + w * 0.6, y - w * 0.5], [x + w, y]), ramp("#8c9468"), { depth: 2 });
  for (const [x, y] of [[366, 104], [390, 96], [412, 100], [436, 122], [340, 128]]) stone(p, x, y, 3, 11, ramp("#9c98a0"));
  // The King's Road
  p.paint(line(line(m(), 300, 240, 346, 204, 5), 346, 204, 440, 186, 5), ramp("#e0cc9c"));
  for (const [x, y, s] of [[322, 196, 11], [372, 182, 13], [388, 208, 10], [340, 224, 10]]) p.paint(rect(m(), x - s / 2, y - s / 2, s, s * 0.7), ramp("#d8c8a8"), { depth: 2 }).paint(poly(m(), [x - s * 0.8, y - s / 2], [x, y - s * 1.2], [x + s * 0.8, y - s / 2]), ramp("#a8543c"), { depth: 2 });
  // Whisperdeep
  for (let y = 0; y < 84; y++) for (let x = 360; x < MAP_W; x++) {
    const d = Math.hypot((x - 428) / 62, (y - 34) / 44);
    if (d < 1.1 - dither(x, y) * 0.7 + smooth(x + y, 9, 8) * 0.2) p.dot(x, y, d < 0.45 ? "#1c1830" : d < 0.75 ? "#332c4c" : "#54486a");
  }
  for (const [x, h] of [[404, 20], [420, 30], [440, 26], [454, 16]]) p.paint(poly(m(), [x - 4, 52], [x, 52 - h], [x + 4, 52]), ramp("#5c5480"), { depth: 2 });
  p.dots("#9cffe8", [418, 34], [424, 34], [441, 38], [445, 38]);
  // The hall
  p.paint(rect(m(), 226, 134, 28, 15), ramp("#a89878"), { depth: 2 }).paint(poly(m(), [220, 136], [240, 118], [260, 136]), ramp("#8c3c30"), { depth: 2 }).paint(rect(m(), 248, 116, 4, 10), ramp("#8c8890"));
  p.paint(rect(m(), 237, 140, 6, 9), ramp("#ffb040"), { depth: 0 });
  // Compass
  p.paint(poly(m(), [34, 18], [38, 32], [34, 46], [30, 32]), ink, { depth: 2 }).paint(poly(m(), [20, 32], [34, 28], [48, 32], [34, 36]), ink, { depth: 2 });
  return p;
}
