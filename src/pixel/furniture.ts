import { R } from "./palette";
import { ellipse, hex, line, noise, poly, Px, ramp, rect } from "./px";

/** Things that stand about in the tavern, on its own 1024 by 576 scale. */
export function roundTable(): Px {
  const p = new Px(48, 44);
  const m = () => p.mask();
  p.paint(rect(m(), 20, 20, 8, 18), R.wood, { depth: 2 }).paint(ellipse(m(), 24, 38, 11, 4), R.wood, { depth: 2 });
  p.paint(ellipse(m(), 24, 15, 22, 12), ramp("#6c4426"), { depth: 2 }).paint(ellipse(m(), 24, 13, 21, 10.5), ramp("#a06c34"), { depth: 2, grain: 0.08 });
  for (const y of [8, 12, 16, 20]) p.paint(line(m(), 6 + Math.abs(13 - y), y, 42 - Math.abs(13 - y), y, 1), ramp("#7c5028"), { depth: 0, rim: false, onto: true });
  p.paint(rect(m(), 27, 6, 6, 7), R.steel).paint(rect(m(), 33, 8, 2, 3), R.steel);
  return p.outline();
}
export function cat(asleep: boolean): Px {
  const p = new Px(26, 20);
  const m = () => p.mask();
  const f = ramp("#3c3444", 0.4);
  if (asleep) {
    p.paint(ellipse(m(), 13, 14, 10, 5), f, { depth: 2 }).paint(ellipse(m(), 6, 12, 4, 3.6), f).paint(poly(m(), [3, 10], [4, 6], [6, 9]), f).paint(poly(m(), [6, 9], [9, 6], [9, 10]), f);
    p.paint(line(m(), 20, 17, 8, 18, 2), f);
  } else {
    p.paint(ellipse(m(), 13, 14, 6, 5.5), f, { depth: 2 }).paint(ellipse(m(), 10, 7, 4.4, 4), f).paint(poly(m(), [6, 6], [7, 1], [10, 4]), f).paint(poly(m(), [10, 4], [13, 1], [14, 6]), f);
    p.paint(line(line(m(), 18, 17, 23, 13, 2), 23, 13, 22, 8, 2), f);
    p.dots("#e8c860", [8, 7], [12, 7]);
  }
  return p.outline();
}

/** Stands in for the tavern layers when `art/` is missing: a plainer room in the same places. */
export function plainTavern(): Px {
  const p = new Px(512, 288);
  const m = () => p.mask();
  for (let y = 0; y < 288; y++)
    for (let x = 0; x < 512; x++) {
      const inside = x > 17 && x < 495 && y > 15 && y < 230;
      const hall = y >= 230 && x > 180 && x < 229;
      if (!inside && !hall) p.dot(x, y, noise(x >> 3, y >> 2, 3) > 0.72 && (x < 24 || x > 488 || y < 20 || (y > 222 && y < 246)) ? "#2c3034" : "#1e1c1e");
      else if (y < 79) {
        const row = Math.floor(y / 8);
        const bx = Math.floor((x + (row % 2) * 7) / 14);
        const seam = y % 8 === 0 || (x + (row % 2) * 7) % 14 === 0;
        p.dot(x, y, seam ? "#38433f" : noise(bx, row, 5) > 0.6 ? "#566661" : noise(x, y, 6) > 0.9 ? "#46524d" : "#4d5b56");
      } else {
        const row = Math.floor(y / 7);
        const seam = y % 7 === 0 || (x + row * 37) % 58 === 0;
        p.dot(x, y, seam ? "#2f211c" : noise(x >> 3, row, 8) > 0.75 ? "#4a352b" : "#432f27");
      }
    }
  p.paint(rect(m(), 28, 26, 85, 44), ramp("#7c4630"), { depth: 2 }).paint(rect(m(), 31, 29, 79, 38), ramp("#23262a"), { depth: 0 });
  p.paint(rect(m(), 256, 0, 20, 38), ramp("#2a2a30"), { depth: 2 }).paint(poly(m(), [244, 80], [244, 44], [254, 34], [278, 34], [288, 44], [288, 80]), ramp("#34343c"), { depth: 2 }).paint(rect(ellipse(m(), 266, 56, 13, 13), 253, 56, 27, 20), ramp("#140c12"), { depth: 0 });
  p.paint(rect(ellipse(m(), 370, 48, 19, 17), 351, 48, 39, 31), ramp("#6c7884"), { depth: 2 }).paint(rect(ellipse(m(), 370, 48, 14, 13), 356, 48, 29, 31), ramp("#7c4a30"), { depth: 2 });
  for (const x of [415, 444]) {
    p.paint(rect(m(), x, 52, 18, 31), ramp("#7c4630"), { depth: 2 }).paint(rect(m(), x + 3, 57, 12, 9), ramp("#2a1c18"), { depth: 0 });
    for (let i = 0; i < 5; i++) p.paint(rect(m(), x + 3 + i * 2, 58 + (i % 2), 2, 8 - (i % 2)), ramp(["#8e2f2b", "#c99a4b", "#3f6c8c", "#5c7a58", "#dcc594"][i]), { depth: 0, rim: false });
  }
  p.paint(poly(m(), [18, 176], [82, 176], [84, 160], [101, 160], [101, 174], [90, 196], [18, 196]), ramp("#8a4a30"), { depth: 2 });
  for (const x of [28, 46, 64, 82]) p.paint(ellipse(m(), x, 205, 5, 3), ramp("#a8342c"), { depth: 2 }).paint(rect(m(), x - 1, 208, 2, 5), R.iron);
  return p;
}
export function plainTable(): Px {
  const p = new Px(98, 65);
  const m = () => p.mask();
  const w = ramp("#7c5030");
  for (const x of [10, 82]) p.paint(rect(m(), x, 44, 7, 16), w, { depth: 2 });
  p.paint(rect(m(), 2, 8, 94, 42), ramp("#5c3a26"), { depth: 2 }).paint(rect(m(), 2, 5, 94, 40), w, { depth: 2, grain: 0.06 });
  for (const y of [14, 24, 34]) p.paint(rect(m(), 3, y, 92, 1), ramp("#4c3020"), { depth: 0, rim: false });
  return p.outline();
}

const dark = hex("#1a1018");
/** Panel frames, drawn once and stretched by CSS border-image. */
/** The front door from inside, barred, with what is behind it showing underneath. */
export function door(steps: number): Px {
  const p = new Px(56, 72);
  p.paint(rect(p.mask(), 4, 2, 48, 70), ramp("#3c3a40"), { depth: 3, grain: 0.25 });
  for (let i = 0; i < 5; i++) p.paint(rect(p.mask(), 9 + i * 8, 8, 7, 58), ramp(i % 2 ? "#4a3428" : "#543c2c"), { depth: 1, grain: 0.3, seed: i });
  for (const y of [16, 56]) p.paint(rect(p.mask(), 9, y, 39, 4), R.iron, { depth: 1 });
  for (const y of [18, 58]) for (const x of [12, 28, 44]) p.dot(x, y, "#a8b0b8");
  // The bar on its hooks.
  p.paint(rect(p.mask(), 2, 34, 52, 7), ramp("#7c5a38"), { depth: 1, grain: 0.35 });
  for (const x of [7, 45]) p.paint(rect(p.mask(), x, 31, 4, 12), R.iron, { depth: 1 });
  for (let x = 9; x < 48; x++) {
    p.dot(x, 66, "#d8fff4").dot(x, 67, "#7fe0cc").dot(x, 68, "#4c9c94", 200);
    for (let y = 69; y < 72; y++) if ((x + y) % 2 && Math.abs(x - 28) < 22 - (y - 68) * 3) p.dot(x, y, "#4c9c94", 150);
  }
  // Two feet, in the light.
  for (const x of [23, 31]) for (let k = 0; k < 4; k++) p.dot(x + k, 66, "#0c1418").dot(x + k, 67, "#0c1418");
  for (let i = 0; i < steps; i++) p.dot(20 + i * 5, 70, "#d8fff4").dot(21 + i * 5, 70, "#d8fff4");
  return p;
}

export function frame(kind: "wood" | "vellum" | "ember" | "timber" | "iron" | "slot" | "night"): Px {
  const S = 48;
  const p = new Px(S, S);
  const m = () => p.mask();
  switch (kind) {
    case "wood": {
      const w = ramp("#7c4a30", 0.3);
      p.paint(rect(m(), 1, 1, 46, 46), w, { depth: 2 });
      for (let y = 1; y < 47; y++) for (let x = 1; x < 47; x++) {
        const edge = Math.min(x, y, 47 - x, 47 - y);
        const along = x < 12 || x > 35 ? noise(x, y >> 3, 2) : noise(x >> 3, y, 3);
        if (edge < 11 && edge > 1 && along > 0.72) p.dot(x, y, w[1]);
      }
      p.paint(rect(m(), 11, 11, 26, 26), ramp("#2a1c1c"), { depth: 0 });
      for (const [x, y] of [[1, 1], [37, 1], [1, 37], [37, 37]]) p.paint(rect(m(), x, y, 10, 10), R.iron, { depth: 2, rim: false }).paint(ellipse(m(), x + 5, y + 5, 2, 2), R.gold, { depth: 1 });
      break;
    }
    case "vellum": {
      const v = ramp("#dcc594", 0.4);
      const s = m();
      for (let y = 1; y < 47; y++) for (let x = 1; x < 47; x++) {
        const e = Math.min(x, y, 47 - x, 47 - y);
        if (e > 1 || noise(x >> 1, y >> 1, 9) > 0.42) s.set(x, y);
      }
      p.paint(s, v, { depth: 1 });
      p.each((x, y, c) => {
        const e = Math.min(x, y, 47 - x, 47 - y);
        const n = noise(x, y, 4);
        return e < 7 && n > 0.45 + e * 0.07 ? (c.map((k) => Math.round(k * 0.9)) as [number, number, number]) : c;
      });
      break;
    }
    case "ember":
      p.paint(rect(m(), 1, 1, 46, 46), ramp("#5a2018"), { depth: 2 }).paint(rect(m(), 5, 5, 38, 35), ramp("#e07a28", 0.7), { depth: 2 });
      break;
    case "timber":
      p.paint(rect(m(), 1, 1, 46, 46), ramp("#4a2f26"), { depth: 2 }).paint(rect(m(), 5, 5, 38, 35), ramp("#7a4e36", 0.35), { depth: 2 });
      break;
    case "iron": p.paint(rect(m(), 1, 1, 46, 46), ramp("#4a4552", 0.4), { depth: 2 }).paint(rect(m(), 5, 5, 38, 38), ramp("#2c2632"), { depth: 0 }); break;
    case "slot": p.paint(rect(m(), 1, 1, 46, 46), ramp("#6c5030"), { depth: 1 }).paint(rect(m(), 4, 4, 40, 40), ramp("#241820"), { depth: 0 }); break;
    case "night": p.paint(rect(m(), 1, 1, 46, 46), ramp("#3a4a5c", 0.4), { depth: 2 }).paint(rect(m(), 5, 5, 38, 38), ramp("#17122a"), { depth: 0 }); break;
  }
  for (const [x, y] of [[0, 0], [47, 0], [0, 47], [47, 47]]) p.dot(x, y, dark, 0);
  return p;
}
