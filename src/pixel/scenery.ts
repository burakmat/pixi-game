import type { RegionId } from "../rules/types";
import { landmark, landmarkAt } from "./landmarks";
import { R } from "./palette";
import { ellipse, hex, line, noise, poly, Px, ramp, rect, type Ramp, type Rgb } from "./px";

export const VIEW_W = 384;
export const VIEW_H = 216;
/** Where feet stand: units are placed between these rows. */
export const GROUND_TOP = 138;
/** Where the ground begins in whatever is being drawn now. */
let horizon = GROUND_TOP;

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
    for (let y = top; y < horizon + 6; y++) p.dot(x, y, y < top + 2 || (top < prev && y < top + 5 && dither(x, y) > 0.4) ? l : c);
    prev = top;
  }
}
function ground(p: Px, colors: [string, string, string], tuft: string[], seed: number) {
  const [a, b, d] = colors.map(hex);
  for (let y = horizon - 4; y < p.h; y++)
    for (let x = 0; x < p.w; x++) {
      const depth = (y - horizon) / (p.h - horizon);
      const n = smooth(x + y * 3, 26, seed) * 0.55 + smooth(x * 2 - y * 5, 17, seed + 5) * 0.45;
      const v = n + (dither(x, y) - 0.5) * 0.35 - depth * 0.25;
      p.dot(x, y, v > 0.56 ? a : v > 0.3 ? b : d);
    }
  for (let i = 0; i < 240; i++) {
    const y = horizon - 2 + Math.floor(noise(i, 3, seed) ** 0.8 * (p.h - horizon));
    const x = Math.floor(noise(i, 4, seed) * p.w);
    const h = 1 + Math.floor(((y - horizon) / ((p.h - horizon) / 3)) * (1 + noise(i, 5, seed)));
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

// ---- where fights happen ----
export const ARENA_W = 512;
export const ARENA_H = 288;
const FAR = 66;
/** The same places seen from higher up: a strip of the world behind, and ground wide enough to fight on. */
/** `about` is what the notice was about (see landmarks.ts). */
export function arena(region: RegionId | "siege", about?: string): Px {
  horizon = FAR;
  const p = new Px(ARENA_W, ARENA_H);
  const m = () => p.mask();
  const named = landmarkAt(about);
  const earth = (...c: [colors: [string, string, string], tuft: string[], seed: number]) => { ground(p, ...c); if (named && region !== "siege") landmark(p, named, region); };
  const sides = (f: (x: number, y: number, i: number) => void) => ([[14, 96], [500, 104], [24, 176], [492, 190], [6, 244], [508, 256]] as const).forEach(([x, y], i) => f(x, y, i));
  switch (region) {
    case "marsh":
      gradient(p, 0, FAR, ["#2c2f48", "#46485c", "#7c6f60", "#cfae6c"]);
      p.paint(ellipse(m(), 396, 40, 13, 13), ramp("#f0d890"), { depth: 0, rim: false });
      ridge(p, 62, 22, 60, 3, "#5c5c58", "#71695c");
      ridge(p, 68, 14, 40, 9, "#3f4a44", "#54604c", 2);
      earth(["#6c7446", "#4f5c3e", "#38463a"], ["#8a9450", "#5c6c40", "#a09a58"], 5);
      tent(p, 74, 72, 20); tent(p, 112, 70, 13); tent(p, 440, 72, 23); tent(p, 316, 69, 12);
      deadTree(p, 22, 88, 74, ramp("#3a3038"), 2); deadTree(p, 494, 96, 84, ramp("#3a3038"), 7);
      sides((x, y) => { for (let k = -2; k < 3; k++) { p.paint(line(m(), x + k * 5, y, x + k * 5 + 1, y - 13, 1), ramp("#7c8848"), { depth: 0, rim: false }); p.paint(rect(m(), x + k * 5, y - 16, 2, 5), R.leather, { rim: false }); } });
      snowed(p, 58, 0.86);
      break;
    case "wood":
      gradient(p, 0, FAR, ["#16283a", "#234450", "#3c6a66"]);
      for (let i = 0; i < 40; i++) pine(p, i * 14 + noise(i, 1, 4) * 9, 66 + noise(i, 2, 4) * 5, 44 + noise(i, 3, 4) * 26, ramp("#2c5458"));
      earth(["#5c7a44", "#42603c", "#2e4836"], ["#7c9c50", "#4c7040", "#c8b464"], 11);
      sides((x, y, i) => pine(p, x, y, 88 + i * 9, ramp("#2c5c40")));
      snowed(p, 20, 0.76);
      break;
    case "road":
      gradient(p, 0, FAR, ["#4a3c5c", "#8c5a68", "#d08a64", "#f0be78"]);
      p.paint(ellipse(m(), 118, 48, 16, 16), ramp("#ffe0a0"), { depth: 0, rim: false });
      ridge(p, 62, 18, 90, 14, "#8a6068", "#a87468");
      ridge(p, 68, 10, 50, 21, "#6c5648", "#8a6c50");
      p.paint(poly(m(), [368, 66], [368, 30], [374, 26], [380, 30], [390, 30], [390, 22], [406, 22], [406, 66]), ramp("#5c4a58"), { depth: 2 });
      earth(["#a08850", "#7c7044", "#5c5838"], ["#c0a45c", "#8a8048", "#e0c47c"], 8);
      p.paint(poly(m(), [0, 118], [512, 104], [512, 176], [0, 194]), ramp("#a88c68"), { rim: false, grain: 0.3, depth: 0 });
      p.paint(line(m(), 18, 92, 18, 48, 3), R.wood).paint(poly(m(), [4, 50], [32, 50], [38, 55], [32, 60], [4, 60]), R.wood, { depth: 2 });
      p.paint(ellipse(m(), 490, 92, 13, 13), R.wood, { depth: 2 }).paint(ellipse(m(), 490, 92, 8, 8), ramp("#6c5a44"), { depth: 0 }).paint(line(line(m(), 478, 92, 502, 92, 2), 490, 80, 490, 104, 2), R.wood);
      snowed(p, 62, 0.94);
      break;
    case "barrows":
      gradient(p, 0, FAR, ["#171a30", "#262c4a", "#3c4a66", "#66788a"]);
      p.paint(ellipse(m(), 404, 26, 14, 14), ramp("#dce8e4"), { depth: 0, rim: false }).paint(ellipse(m(), 400, 23, 4, 3), ramp("#b4c4c8"), { depth: 0, rim: false });
      for (const [x, w, h] of [[80, 90, 26], [256, 110, 34], [440, 96, 28]]) p.paint(ellipse(m(), x, 70, w, h), ramp("#33425a"), { depth: 2, rim: false, grain: 0.12 });
      p.paint(rect(m(), 240, 40, 32, 30), ramp("#6c7484"), { depth: 2 }).paint(rect(m(), 247, 47, 18, 23), ramp("#0e0c18"), { depth: 0 }).paint(rect(m(), 234, 35, 44, 7), ramp("#7c8494"), { depth: 2 });
      earth(["#4a6458", "#364c4c", "#26363e"], ["#64806c", "#3c5450", "#8a9c84"], 17);
      sides((x, y, i) => stone(p, x, y, 9, 26 + (i % 3) * 5, ramp("#707c8c"), (i % 3) * 2 - 2));
      for (const [x, h] of [[60, 14], [150, 12], [340, 15], [470, 13]]) if (!named || x > 260) stone(p, x, 74, 5, h, ramp("#707c8c"), 1);
      snowed(p, 48, 0.74);
      break;
    case "pass":
      gradient(p, 0, FAR, ["#3c5c84", "#6c90b0", "#a8c4d4", "#e4ecec"]);
      for (const [x, h, w] of [[40, 62, 90], [170, 46, 80], [310, 66, 110], [460, 56, 90]]) {
        p.paint(poly(m(), [x - w, 72], [x - w * 0.3, 72 - h * 0.7], [x, 72 - h], [x + w * 0.35, 72 - h * 0.62], [x + w, 72]), ramp("#5c7494"), { depth: 2, rim: false, grain: 0.12 });
        p.paint(poly(m(), [x - w * 0.24, 72 - h * 0.76], [x, 72 - h], [x + w * 0.28, 72 - h * 0.7], [x + w * 0.1, 72 - h * 0.62], [x, 72 - h * 0.72], [x - w * 0.12, 72 - h * 0.6]), R.white, { rim: false });
      }
      earth(["#d4e0e8", "#b8ccd8", "#94b0c4"], ["#e8f0f4", "#a4bccc", "#84a4bc"], 23);
      sides((x, y, i) => (i % 2 ? pine(p, x, y, 70 + i * 8, ramp("#4c7480")) : stone(p, x, y, 13, 20, ramp("#7c90a4"))));
      break;
    case "deep":
      gradient(p, 0, FAR, ["#0e0c1c", "#1b1834", "#2c2c50", "#34545c"]);
      for (let i = 0; i < 60; i++) p.dot(noise(i, 1, 6) * ARENA_W, noise(i, 2, 6) * 44, i % 3 ? "#54607c" : "#9cffe8");
      ridge(p, 60, 40, 30, 31, "#1c1a34", "#2c2c50", 5);
      earth(["#343c58", "#2a2e4a", "#1e1e36"], ["#4c6c78", "#2c3450", "#7fe0cc"], 29);
      sides((x, y, i) => p.paint(poly(m(), [x - 9, y], [x - 5, y - 40 - i * 6], [x + 1, y - 48 - i * 6], [x + 5, y - 36 - i * 6], [x + 10, y]), ramp("#3c3a60"), { depth: 2, grain: 0.1 }));
      break;
    case "siege": {
      gradient(p, 0, FAR, ["#080812", "#121228", "#20203e", "#343050"]);
      for (let i = 0; i < 80; i++) p.dot(noise(i, 1, 9) * ARENA_W, noise(i, 2, 9) * 50, i % 4 ? "#484c6c" : "#d0dce0");
      ridge(p, 64, 18, 70, 41, "#141428", "#20203c");
      earth(["#8c98ac", "#6c7890", "#4c5870"], ["#a4b0c0", "#5c687e", "#3c465c"], 37);
      // The front of the hall, seen from the yard, with its door on the board.
      const wall = ramp("#5c5a68");
      p.paint(rect(m(), -4, 0, 40, 288), wall, { depth: 2 });
      for (let y = 2; y < 288; y += 9) for (let x = -4 + (Math.floor(y / 9) % 2 ? 7 : 0); x < 34; x += 14) p.paint(rect(m(), x, y, Math.min(13, 35 - x), 8), noise(x, y, 3) > 0.7 ? ramp("#6c6874") : wall, { rim: false });
      p.paint(rect(m(), 36, 0, 5, 288), ramp("#3c3a4a"), { depth: 0, rim: false });
      for (const y of [84, 196]) p.paint(rect(m(), 10, y, 16, 20), ramp("#ffc060", 0.8), { depth: 0 }).paint(rect(rect(m(), 17, y, 2, 20), 10, y + 9, 16, 2), R.wood, { rim: false });
      for (const x of [90, 170, 250, 330, 410, 490]) p.paint(line(m(), x, 74, x, 56, 3), R.wood).paint(line(m(), x, 62, x + 80, 62, 2), R.wood, { rim: false });
      break;
    }
  }
  horizon = GROUND_TOP;
  return p;
}
/** What stands or lies on one tile, on a 48 by 60 slip whose bottom 28 rows are the tile. */
export const SLIP_W = 48;
export const SLIP_H = 60;
export function groundPiece(kind: string, region: RegionId | "siege", v: number): Px {
  const p = new Px(SLIP_W, SLIP_H);
  const m = () => p.mask();
  const top = SLIP_H - 28;
  const mid = top + 14;
  const cold = region === "deep" || region === "siege";
  switch (kind) {
    case "rock": {
      const r = ramp({ marsh: "#6c6c64", wood: "#66706c", road: "#8a7868", barrows: "#707c8c", pass: "#7c94ac", deep: "#4c4a74", siege: "#6c6874" }[region]);
      if (region === "wood" && v % 2) {
        p.paint(rect(m(), 15, mid - 10, 18, 18), R.leather, { depth: 2, grain: 0.25 }).paint(ellipse(m(), 24, mid - 10, 9, 4), ramp("#c8a070"), { depth: 2 }).paint(ellipse(m(), 24, mid - 10, 4, 1.6), ramp("#8c6844"), { depth: 0, rim: false });
        break;
      }
      const h = 24 + v * 3;
      p.paint(poly(m(), [6, mid + 9], [8, mid - h * 0.45], [18, mid - h * 0.86], [30, mid - h * 0.95], [40, mid - h * 0.4], [43, mid + 9]), r, { depth: 2, grain: 0.14, seed: v + 2 });
      p.paint(poly(m(), [17, mid - h * 0.5], [28, mid - h * 0.62], [33, mid + 2], [22, mid + 5]), r, { depth: 2, rim: false });
      if (!cold) p.paint(poly(m(), [9, mid - h * 0.42], [18, mid - h * 0.86], [30, mid - h * 0.95], [38, mid - h * 0.48], [28, mid - h * 0.66], [18, mid - h * 0.52]), R.snow, { rim: false });
      break;
    }
    case "bog":
      p.paint(ellipse(m(), 24, mid, 23, 12), ramp("#3c5058", 0.5), { rim: false, depth: 0 }).paint(ellipse(m(), 23 + v, mid - 1, 17, 8), ramp("#4c6870", 0.5), { rim: false, depth: 1 });
      for (let i = 0; i < 4; i++) p.paint(line(m(), 8 + i * 10 + v, mid + 8 - (i % 2) * 14, 9 + i * 10 + v, mid - 2 - (i % 2) * 14, 1), ramp("#7c8848"), { depth: 0, rim: false });
      break;
    case "thorn":
      for (let i = 0; i < 9; i++) {
        const x = 4 + noise(i, v, 4) * 38;
        const y = top + 8 + noise(i, v, 5) * 18;
        p.paint(line(line(m(), x, y, x + 6 * (i % 2 ? 1 : -1), y - 9, 1), x + 6 * (i % 2 ? 1 : -1), y - 9, x + 11 * (i % 2 ? 1 : -1), y - 4, 1), ramp("#5c3c3c"), { depth: 0 });
        p.dots("#c8a090", [x + 3, y - 6], [x - 2, y - 3]);
      }
      break;
    case "pit":
      p.paint(ellipse(m(), 24, mid, 21, 11), ramp({ pass: "#5c7894", deep: "#2c2c4c" }[region as string] ?? "#4c4038"), { depth: 2 }).paint(ellipse(m(), 24, mid + 1, 18, 9), ramp("#0c0812"), { depth: 0, rim: false }).paint(ellipse(m(), 24, mid + 3, 13, 5), ramp("#040208"), { depth: 0, rim: false });
      break;
    case "ice":
      p.paint(poly(m(), [2, top + 4 + v], [20, top + 1], [44, top + 3], [47, mid + 6], [32, top + 26], [6, top + 25]), ramp("#9cd0ec", 0.8), { rim: false, depth: 1 });
      p.paint(line(line(m(), 12, mid + 5, 21, mid - 5, 1), 26, mid + 6, 34, mid - 3, 1), ramp("#f0fcff"), { depth: 0, rim: false });
      break;
    case "stone":
      stone(p, 24, mid + 8, 11, 32, ramp("#808a9c"), 1);
      p.paint(rect(rect(m(), 23, mid - 17, 3, 13), 19, mid - 13, 11, 3), ramp("#4c5464"), { rim: false, depth: 0 });
      break;
    case "wall":
      for (let i = 0; i < 4; i++) p.paint(poly(m(), [4 + i * 11, mid + 9], [4 + i * 11, mid - 16 - (i % 2) * 3], [9 + i * 11, mid - 21 - (i % 2) * 3], [13 + i * 11, mid - 16 - (i % 2) * 3], [13 + i * 11, mid + 9]), R.wood, { depth: 2, grain: 0.15 });
      p.paint(rect(rect(m(), 1, mid - 10, 46, 4), 1, mid + 1, 46, 4), R.iron, { depth: 1 });
      break;
    case "lamp":
      p.paint(rect(m(), 22, mid - 26, 3, 34), R.wood).paint(ellipse(m(), 24, mid + 9, 7, 3), R.wood).paint(rect(m(), 18, mid - 40, 12, 14), R.iron).paint(rect(m(), 20, mid - 38, 8, 10), R.fire, { depth: 0, rim: false }).paint(poly(m(), [16, mid - 40], [24, mid - 46], [31, mid - 40]), R.iron);
      break;
    case "brazier":
      p.paint(line(line(m(), 14, mid + 9, 22, mid - 8, 2), 34, mid + 9, 26, mid - 8, 2), R.iron).paint(poly(m(), [10, mid - 14], [38, mid - 14], [32, mid - 4], [16, mid - 4]), R.iron, { depth: 2 }).paint(rect(m(), 12, mid - 16, 25, 3), ramp("#ff8a34"), { rim: false });
      break;
    case "trap":
      p.paint(ellipse(m(), 24, mid + 1, 13, 6), R.iron, { depth: 1 }).paint(ellipse(m(), 24, mid + 1, 9, 4), R.dark, { depth: 0, rim: false });
      for (let i = 0; i < 5; i++) p.paint(poly(m(), [13 + i * 5, mid], [15 + i * 5, mid - 6], [17 + i * 5, mid]), R.steel, { depth: 1 });
      break;
    case "bones":
      p.paint(line(m(), 14, mid + 6, 30, mid + 2, 2), R.bone).paint(line(m(), 18, mid - 1, 34, mid + 7, 2), R.bone).paint(ellipse(m(), 24, mid - 2, 6, 5), R.bone, { depth: 2 });
      p.dots("#1c1420", [22, mid - 2], [26, mid - 2], [24, mid + 1]);
      break;
    case "door":
      p.paint(rect(m(), 4, 2, 40, SLIP_H - 6), ramp("#6c6874"), { depth: 2 }).paint(poly(m(), [9, 54], [9, 14], [15, 7], [33, 7], [39, 14], [39, 54]), ramp("#8a5a34"), { depth: 2 });
      for (const x of [16, 24, 32]) p.paint(line(m(), x, 9, x, 53, 1), R.wood, { depth: 0, rim: false });
      p.paint(rect(rect(m(), 9, 18, 31, 3), 9, 42, 31, 3), R.iron, { rim: false }).paint(ellipse(m(), 34, 32, 2, 2), R.gold);
      break;
  }
  return p;
}

// ---- the map ----
/** Twelve and one: where each of them hangs over the Vale, and what colour it burns. */
export const FLAMES: { x: number; y: number; color: number }[] = [
  0xffb45c, 0xa8dcff, 0xb8e07c, 0x6cb8f0, 0xd8c8b0, 0xffd060, 0xfff0b0, 0xd0dce8, 0xff9cb0, 0xb0a0c8, 0xc0e8f0, 0x98d8a8, 0xff5a3c,
].map((color, i) => ({ x: 48 + i * 24, y: Math.round(66 - 40 * Math.sin((Math.PI * i) / 12)), color }));
/** The inn, seen from the other side of the valley. Its windows are put in by the scene. */
export const INN = { x: 192, y: 124, s: 0.62 };
/** Farms. There is nobody in them. */
export const FARMS: { x: number; y: number; s: number }[] = [[34, 122, 0.3], [74, 117, 0.22], [104, 126, 0.36], [136, 115, 0.2], [248, 115, 0.2], [276, 125, 0.34], [312, 117, 0.22], [350, 123, 0.32]].map(([x, y, s]) => ({ x, y, s }));
/** Twelve hills, for when somebody lights them. */
export const HILLS: { x: number; y: number }[] = Array.from({ length: 12 }, (_, i) => ({ x: 17 + i * 32, y: 96 - Math.round(noise(i, 4, 63) * 9) }));
/** One flame, with nothing under it. */
export function skyFlame(): Px {
  const p = new Px(9, 15);
  const c = ["#ffffff", "#ffffff", "#e8e8e8", "#b8b8b8"].map(hex);
  const rows = [1, 1, 1, 2, 2, 3, 3, 4, 4, 4, 4, 3, 2, 1];
  rows.forEach((w, y) => { for (let x = -w + 1; x < w; x++) p.dot(4 + x + (y < 4 && y % 2 ? 1 : 0), y, c[Math.min(3, Math.abs(x) + (y < 5 ? 1 : 0))]); });
  return p;
}
/** The small ones, that nobody ever gave a name to. They are apart, because they can go out as well. */
export function specks(): Px {
  const p = new Px(VIEW_W, VIEW_H);
  // Nothing low enough to stand in front of the hills.
  for (let i = 0; i < 130; i++) p.dot(noise(i, 1, 77) * VIEW_W, noise(i, 2, 77) ** 1.4 * 70, noise(i, 3, 77) > 0.9 ? "#7c88a4" : "#343a54");
  return p;
}
/** The Vale by night: most of it is sky. The ground is dark, because that is where the words go. */
export function vale(): Px {
  const p = new Px(VIEW_W, VIEW_H);
  gradient(p, 0, 112, ["#06050f", "#090814", "#0e0c1e", "#15152a", "#1e2440", "#2c3858"]);
  horizon = 108;
  ridge(p, 104, 40, 74, 31, "#12162a", "#343e5c", 3);
  ridge(p, 110, 20, 46, 12, "#171d32", "#46526e", 2);
  horizon = GROUND_TOP;
  const snow = ["#5c6a86", "#44516c", "#303a54", "#20273c", "#12152a", "#0a0a16"].map(hex);
  for (let y = 100; y < VIEW_H; y++)
    for (let x = 0; x < VIEW_W; x++) {
      const d = (y - 104) / (VIEW_H - 104);
      if (y < 109 + smooth(x, 60, 5) * 7 - 3) continue;
      const n = smooth(x * 0.8 + y * 2.2, 28 + d * 60, 9) * 0.6 + smooth(x - y * 3, 34, 14) * 0.4;
      p.dot(x, y, snow[Math.max(0, Math.min(5, Math.floor((1 - n) * 1.9 + d * 5.2 + (dither(x, y) - 0.5) * 1.1)))]);
    }
  // The road, coming down past the door and out of the bottom of the picture.
  const road = ["#1c2236", "#262e46"].map(hex);
  for (let t = 0; t < 1; t += 0.004) {
    const [x, y, w] = [INN.x + 14 + Math.sin(t * 5) * 34 * t, INN.y + 2 + t * 90, 3 + t * 26];
    for (let k = -w; k <= w; k++) if (dither(Math.round(x + k) & 63, Math.round(y)) < 1.1 - Math.abs(k) / w - t * 0.4) p.dot(x + k, y, road[noise(Math.round(x + k), Math.round(y), 3) > 0.6 ? 1 : 0]);
  }
  for (let i = 0; i < 44; i++) {
    const [x, y] = [noise(i, 9, 41) * VIEW_W, 111 + noise(i, 8, 41) ** 2 * 26];
    if ([INN, ...FARMS].some((h) => Math.abs(h.x - x) < 26 * h.s + 5 && y > h.y - 16 * h.s && y < h.y + 14)) continue;
    pine(p, Math.round(x), Math.round(y), 7 + (y - 108) * 0.55, ramp("#1c2a3a", 0.22));
  }
  for (const h of [...FARMS, INN]) house(p, h);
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
/** Where it lived: a hole in a hill in the Vale, and the snow coming in at the mouth of it. */
export function den(): Px {
  const p = new Px(VIEW_W, VIEW_H);
  const wall = ["#04040a", "#080812", "#0d0d1a", "#141424", "#1c1e32"].map(hex);
  for (let y = 0; y < VIEW_H; y++)
    for (let x = 0; x < VIEW_W; x++) {
      const near = Math.max(0, 1 - Math.hypot(x - 46, (y - 118) * 1.2) / 230);
      const n = smooth(x + y * 1.7, 21, 6) * 0.5 + smooth(x * 1.4 - y * 2, 33, 11) * 0.5;
      p.dot(x, y, wall[Math.max(0, Math.min(4, Math.floor(near * 3.6 + n * 1.5 - 0.5 + (dither(x, y) - 0.5) * 0.9)))]);
    }
  // The mouth, and the night behind it, which looks bright from here.
  const mouth = poly(p.mask(), [0, 40], [22, 30], [52, 36], [78, 62], [86, 104], [80, 150], [70, 176], [0, 184]);
  for (let y = 0; y < VIEW_H; y++) for (let x = 0; x < 96; x++) if (mouth.get(x, y)) p.dot(x, y, hex(["#24304e", "#34456a", "#4a5f86", "#6c82a4"][Math.max(0, Math.min(3, Math.floor((y - 30) / 42 + (dither(x, y) - 0.5) * 0.9)))]));
  for (let i = 0; i < 5; i++) pine(p, 6 + i * 15, 150 - (i % 2) * 6, 40 + (i % 3) * 9, ramp("#141a2c", 0.2));
  const floor = ["#5c6e90", "#3a4866", "#232c44", "#141828", "#0b0c16"].map(hex);
  for (let y = 158; y < VIEW_H; y++)
    for (let x = 0; x < VIEW_W; x++) {
      const top = 172 + smooth(x, 50, 8) * 7 - (x < 90 ? 6 : 0);
      if (y >= top) p.dot(x, y, floor[Math.max(0, Math.min(4, Math.floor((x / VIEW_W) * 5.4 + smooth(x + y * 4, 30, 9) * 1.2 - 0.5 + (dither(x, y) - 0.5) * 0.9)))]);
    }
  for (let i = 0; i < 9; i++) {
    const x = 96 + i * 34 + noise(i, 1, 5) * 14, h = 16 + noise(i, 2, 5) * 34;
    p.paint(poly(p.mask(), [x, 0], [x + 9, 0], [x + 5, h]), ramp("#10101e", 0.2), { depth: 1 });
  }
  return p;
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
