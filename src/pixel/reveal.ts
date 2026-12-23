import { hex, line, noise, poly, Px, ramp, rect, ellipse } from "./px";
import { R } from "./palette";
import { VIEW_H, VIEW_W } from "./scenery";

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);
const dither = (x: number, y: number) => BAYER[(y % 4) * 4 + (x % 4)];

/** Where the stone stands, at its foot. */
export const STONE = { x: 192, y: 172 };
/** One big pine, snow swept with a branch, and a stone cut with a knife. */
export function grave(): Px {
  const p = new Px(VIEW_W, VIEW_H);
  const sky = ["#05060e", "#0a0c1a", "#111628", "#1a2138"].map(hex);
  for (let y = 0; y < VIEW_H; y++) for (let x = 0; x < VIEW_W; x++) p.dot(x, y, sky[Math.max(0, Math.min(3, Math.round((y / 150) * 3 + (dither(x, y) - 0.5) * 0.9)))]);
  // The wood, three trees deep, and no way through it that you can see.
  for (const [deep, tint, w] of [[3, "#0d1120", 5], [2, "#0a0d19", 8], [1, "#070912", 12]] as const)
    for (let i = 0; i < 12; i++) {
      const x = i * 36 + noise(i, deep, 5) * 30 - 14;
      if (Math.abs(x - 192) < 34 - deep * 8) continue;
      const m = poly(p.mask(), [x, 0], [x + w, 0], [x + w + 2, 138 + deep * -3], [x - 2, 138 + deep * -3]);
      for (let k = 0; k < 4; k++) line(m, x + w / 2, 18 + k * 24 + noise(i, k, 9) * 12, x + (k % 2 ? 22 : -18), 30 + k * 24 + noise(i, k, 9) * 12, 2);
      p.paint(m, ramp(tint, 0.12), { depth: 1, rim: false });
    }
  const snow = ["#2a3450", "#445474", "#667a98", "#90a6be", "#c0d0dc"].map(hex);
  for (let y = 128; y < VIEW_H; y++)
    for (let x = 0; x < VIEW_W; x++) {
      const top = 134 + Math.sin(x / 37) * 3 + Math.sin(x / 13) * 1.4;
      if (y < top) continue;
      // Light only where the snow has been swept: somebody comes here.
      const swept = Math.max(0, 1 - Math.hypot((x - STONE.x) / 118, (y - STONE.y - 6) / 34));
      const v = 0.5 + swept * 3.1 + noise(x >> 2, y >> 1, 4) * 0.7 + (dither(x, y) - 0.5) * 0.9;
      p.dot(x, y, snow[Math.max(0, Math.min(4, Math.floor(v)))]);
    }
  // The strokes of the branch.
  for (let i = 0; i < 26; i++) {
    const a = -0.5 + (i / 26) * Math.PI * 1.35, r = 62 + noise(i, 2, 3) * 30;
    p.paint(line(p.mask(), STONE.x + Math.cos(a) * r, STONE.y + 6 + Math.sin(a) * r * 0.28, STONE.x + Math.cos(a) * (r + 16), STONE.y + 6 + Math.sin(a) * (r + 16) * 0.28, 1), ramp("#54688a", 0.2), { depth: 0, rim: false });
  }
  // The pine it stands under.
  p.paint(poly(p.mask(), [268, 0], [304, 0], [308, 120], [326, 152], [300, 146], [284, 154], [262, 146], [246, 152], [266, 118]), ramp("#2a2030", 0.3), { depth: 2, grain: 0.3, strand: true });
  for (let i = 0; i < 5; i++) p.paint(poly(p.mask(), [286, 6 + i * 6], [170 + i * 26, 20 + i * 9], [196 + i * 26, 30 + i * 8], [286, 22 + i * 6]), ramp("#101a24", 0.3), { depth: 2, grain: 0.3, seed: i, rim: false });
  for (let i = 0; i < 44; i++) p.dot(172 + noise(i, 1, 8) * 110, 15 + noise(i, 1, 8) * -4 + noise(i, 2, 8) * 40, snow[2]);
  return p;
}
const CUT: Record<string, string[]> = {
  A: ["0110", "1001", "1001", "1111", "1001", "1001", "1001"], E: ["1111", "1000", "1000", "1110", "1000", "1000", "1111"], R: ["1110", "1001", "1001", "1110", "1010", "1001", "1001"], I: ["1", "1", "1", "1", "1", "1", "1"], S: ["0111", "1000", "1000", "0110", "0001", "0001", "1110"],
};
/** Snowed over, and then with the one word on it. */
export function headstone(cut: boolean): Px {
  const p = new Px(74, 66);
  p.paint(poly(p.mask(), [5, 65], [4, 20], [9, 8], [22, 2], [45, 3], [62, 9], [68, 22], [69, 65]), ramp("#6e7488", 0.4), { depth: 2, grain: 0.2, round: 1 });
  p.paint(line(line(p.mask(), 52, 8, 47, 20, 1), 47, 20, 51, 27, 1), ramp("#3c4054"), { depth: 0, rim: false, onto: true });
  // A knife does not make a straight line of it.
  let x = 14;
  if (cut) [..."AERIS"].forEach((c, n) => {
    const dy = [1, 0, 2, 0, 1][n];
    CUT[c].forEach((row, j) => [...row].forEach((on, i) => {
      if (on !== "1") return;
      for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) p.dot(x + i * 2 + a, 28 + dy + j * 2 + b, "#171421");
      p.dot(x + i * 2 + 2, 28 + dy + j * 2 + 2, "#a4acc0");
    }));
    x += CUT[c][0].length * 2 + 2;
  });
  // Snow on its shoulders.
  p.paint(poly(p.mask(), [8, 9], [22, 1], [45, 2], [63, 9], [54, 10], [44, 6], [24, 6], [14, 11]), ramp("#b8c8d6", 0.5), { depth: 1, rim: false });
  return p;
}

/** What the wind has put against the foot of it. */
export function drift(): Px {
  const p = new Px(116, 16);
  const c = ["#667a98", "#90a6be", "#c0d0dc"].map(hex);
  for (let x = 0; x < p.w; x++) {
    const side = Math.sin((x / p.w) * Math.PI);
    const top = 13 - side * 9 + Math.sin(x / 7) * 1.1;
    for (let y = 0; y < p.h; y++) {
      const deep = y - top, out = (p.h - y) / 7;
      if (deep < 0 || Math.min(side * 2.4, out) < dither(x, y)) continue;
      p.dot(x, y, c[Math.max(0, Math.min(2, Math.floor(2.6 - deep / 4 + (dither(x, y) - 0.5) * 0.9)))]);
    }
  }
  return p;
}

/** The long room with the door shut. Everything in it is what the lamps will let you see. */
export function longRoom(): Px {
  const p = new Px(VIEW_W, VIEW_H);
  const wall = ["#120c14", "#1e141c", "#2c1d22", "#3a2828"].map(hex);
  for (let y = 0; y < VIEW_H; y++)
    for (let x = 0; x < VIEW_W; x++) {
      const board = y % 19 === 0 || (x + Math.floor(y / 19) * 71) % 118 === 0;
      const near = Math.max(0, 1 - Math.hypot((x - 192) / 230, (y - 118) / 110));
      p.dot(x, y, wall[Math.max(0, Math.min(3, Math.floor(near * 3.4 + noise(x >> 3, y >> 1, 6) * 0.7 + (dither(x, y) - 0.5) * 0.9 - (board ? 1.4 : 0))))]);
    }
  // The door to the kitchen, in the corner, and what light there is under it.
  p.paint(rect(p.mask(), 322, 58, 42, 92), ramp("#2c1c1a"), { depth: 2, grain: 0.2, strand: true });
  p.paint(rect(p.mask(), 326, 62, 34, 88), ramp("#4a3024"), { depth: 2, grain: 0.25, strand: true });
  for (const y of [76, 128]) p.paint(rect(p.mask(), 326, y, 22, 3), ramp("#24202c"), { depth: 1 });
  p.paint(ellipse(p.mask(), 354, 108, 2, 2), ramp("#8c7448"));
  for (let y = 150; y < VIEW_H; y++) for (let x = 0; x < VIEW_W; x++) p.dot(x, y, wall[Math.max(0, Math.min(2, Math.floor(1.2 + (dither(x, y) - 0.5) * 0.9 - ((y - 150) % 11 === 0 ? 1 : 0))))]);
  for (let x = 328; x < 358; x++) p.dot(x, 150, "#ffb868");
  return p;
}
/** Long enough for everybody who is left. */
export function bigTable(): Px {
  const p = new Px(300, 62);
  const w = ramp("#6a4530", 0.4);
  for (const x of [16, 270]) p.paint(rect(p.mask(), x, 26, 13, 36), w, { depth: 2 });
  p.paint(poly(p.mask(), [14, 4], [286, 4], [299, 24], [0, 24]), w, { depth: 1, grain: 0.18 });
  for (const k of [0.3, 0.62]) p.paint(line(p.mask(), 14 - 14 * k, 4 + 20 * k, 286 + 13 * k, 4 + 20 * k, 1), ramp("#432a22"), { depth: 0, rim: false });
  p.paint(rect(p.mask(), 0, 24, 300, 7), ramp("#4a2f26", 0.3), { depth: 2, grain: 0.1 });
  return p.outline();
}
export function plate(full: boolean): Px {
  const p = new Px(34, 16);
  p.paint(ellipse(p.mask(), 17, 10, 14, 4.6), ramp("#c8bca4", 0.4), { depth: 2 }).paint(ellipse(p.mask(), 17, 9.4, 9.5, 2.6), ramp("#8c8070", 0.3), { depth: 0, rim: false });
  if (full) {
    p.paint(ellipse(p.mask(), 17, 7.6, 7.6, 3.2), ramp("#a8642c", 0.4), { depth: 2, grain: 0.2 });
    for (const [x, y] of [[12, 6], [19, 5], [16, 8], [22, 8]]) p.paint(rect(p.mask(), x, y, 2, 2), ramp("#e08a30"), { depth: 0, rim: false });
  }
  return p.outline();
}
/** What you found, one thing for each of the people who did not want to tell you. */
export type Proof = "lamp" | "sheet" | "skin" | "word";
export function proof(k: Proof): Px {
  const p = new Px(40, 26);
  const m = () => p.mask();
  if (k === "lamp") {
    // The thirteenth: black where the others are clean, and a jar, because it has to be fed.
    p.paint(ellipse(m(), 13, 18, 11, 5), ramp("#3a3440", 0.5), { depth: 2 }).paint(ellipse(m(), 13, 16, 7, 2.4), ramp("#0e0a12"), { depth: 0 });
    p.paint(poly(m(), [28, 6], [34, 6], [38, 14], [36, 23], [26, 23], [24, 14]), ramp("#7c5a3c", 0.5), { depth: 2 }).paint(rect(m(), 28, 3, 7, 4), R.bone, { depth: 1 });
  }
  if (k === "sheet") {
    p.paint(poly(m(), [4, 7], [33, 4], [37, 20], [7, 24]), ramp("#cfc3a0", 0.5), { depth: 1 });
    for (let i = 0; i < 5; i++) for (let j = 0; j < 9 - (i === 4 ? 6 : 0); j++) p.paint(line(m(), 9 + j * 2.8, 9 + i * 2.8, 9 + j * 2.8, 10 + i * 2.8, 1), ramp("#3c2c34"), { depth: 0, rim: false });
  }
  if (k === "skin") {
    p.paint(poly(m(), [3, 8], [10, 5], [30, 6], [38, 4], [35, 14], [38, 23], [22, 21], [6, 24], [8, 15]), ramp("#a8784c", 0.4), { depth: 2, grain: 0.15 });
    for (let i = 0; i < 5; i++) p.paint(rect(m(), 12, 8 + i * 3, 18 - i * 3, 1), ramp("#4a2820"), { depth: 0, rim: false });
  }
  if (k === "word") {
    p.paint(poly(m(), [2, 9], [37, 6], [38, 17], [3, 21]), ramp("#8a5e3c", 0.4), { depth: 2, grain: 0.2 });
    p.paint(line(line(line(m(), 12, 11, 17, 17, 2), 17, 17, 23, 10, 2), 25, 15, 30, 10, 2), ramp("#f0d8a0", 0.5), { depth: 0, rim: false });
  }
  return p.outline();
}
