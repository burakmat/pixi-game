import type { ClassId, RaceId } from "../rules/types";
import { hollowed, lookOf, type Look } from "./doll";
import { R } from "./palette";
import { ellipse, line, noise, poly, Px, ramp, rect, type Ramp, type Rgb } from "./px";

export const FACE = 56;
const X = 28;
const Y = 25;

/** Head and shoulders, turned slightly right. Same seed, same person as the little figure. */
export function portrait(a: { look: number; race: RaceId; cls: ClassId; corruption?: number; wounds?: number }, turned = false): Px {
  const l = lookOf(a);
  const p = new Px(FACE, FACE);
  const jaw = l.race === "dwarf" ? 12 : l.race === "halforc" ? 12 : l.fem || l.race === "elf" ? 9 : 10.5;
  const wide = l.race === "dwarf" ? 27 : l.race === "halforc" ? 28 : l.fem ? 20 : 24;
  backHair(p, l);
  shoulders(p, l, wide);
  // Neck
  p.paint(rect(p.mask(), X - 5, Y + 9, l.race === "halforc" ? 12 : 9, 10), l.skin, { depth: 0 });
  p.paint(rect(p.mask(), X - 5, Y + 10, 10, 3), [l.skin[0], l.skin[1], l.skin[1], l.skin[1], l.skin[1]], { rim: false, depth: 0 });
  collar(p, l);
  ears(p, l);
  // Head
  const head = ellipse(p.mask(), X, Y - 3, 12, 12);
  poly(head, [X - 11, Y - 3], [X + 12, Y - 3], [X + jaw + 1, Y + 7], [X + 6, Y + 13], [X - 2, Y + 13], [X - jaw, Y + 7]);
  p.paint(head, l.skin, { depth: 2 });
  // Cheek shadow gives the turn.
  p.paint(poly(p.mask(), [X - 11, Y + 1], [X - 7, Y + 4], [X - 5, Y + 12], [X - 10, Y + 8]), tint(l.skin, 1), { depth: 0, rim: false, onto: true });
  features(p, l);
  marks(p, l, a);
  beard(p, l);
  frontHair(p, l);
  headgear(p, l);
  p.outline();
  if (turned) return hollowed(p);
  if ((a.corruption ?? 0) >= 30) veins(p, l, a.corruption!);
  return p;
}
const tint = (r: Ramp, i: number): Ramp => [r[i], r[i], r[i], r[i], r[i]];

function features(p: Px, l: Look) {
  const [lx, rx, ey] = [X - 3, X + 7, Y];
  const white: Rgb = [240, 230, 216];
  const dark: Rgb = [34, 20, 32];
  for (const [x, w] of [[lx, 5], [rx, 4]] as const) {
    for (let i = 0; i < w; i++) p.dot(x - 1 + i, ey - 1, dark).dot(x - 1 + i, ey, white).dot(x - 1 + i, ey + 1, white);
    p.dot(x - 2, ey, l.skin[0]);
    p.dots(l.eyes, [x + 1, ey], [x + 2, ey], [x + 1, ey + 1], [x + 2, ey + 1]).dots(dark, [x + 2, ey], [x + 2, ey + 1]);
    p.dot(x + 1, ey, [250, 246, 236]);
    for (let i = 0; i < w - 1; i++) p.dot(x + i, ey + 2, l.skin[1]);
    if (l.fem) p.dot(x - 2, ey - 1, dark).dot(x + w - 1, ey - 1, dark);
    const b = l.brow;
    const thick = !l.fem || l.race === "halforc" || l.race === "dwarf";
    for (let i = -1; i < w; i++) {
      const slope = b === 0 ? 0 : b === 1 ? (x === lx ? (i > 1 ? 1 : 0) : i < 1 ? 1 : 0) : x === lx ? (i < 1 ? 1 : 0) : i > 1 ? 1 : 0;
      p.dot(x + i, ey - 4 + slope, l.hair[1]);
      if (thick) p.dot(x + i, ey - 3 + slope, l.hair[0]);
    }
  }
  // Nose
  const big = l.race === "dwarf" ? 2 : l.race === "halforc" ? 1 : 0;
  for (let i = 0; i < 5; i++) p.dot(X + 5, Y + i, l.skin[i < 2 ? 3 : 3]).dot(X + 6, Y + i + 1, l.skin[1]);
  p.dots(l.skin[1], [X + 3 - big, Y + 6], [X + 4, Y + 6], [X + 5, Y + 6], [X + 6, Y + 6], [X + 6 + big, Y + 5]);
  p.dots(l.skin[4], [X + 4, Y + 4], [X + 4, Y + 5]);
  if (big) p.dots(l.skin[3], [X + 3, Y + 4], [X + 3, Y + 5]);
  // Mouth
  const lip: Rgb = l.fem ? [168, 74, 68] : l.skin[0];
  const m = l.mark % 3;
  for (let i = 0; i < 7; i++) p.dot(X + 1 + i, Y + 9 + (m === 0 && (i === 0 || i === 6) ? -1 : m === 1 && (i === 0 || i === 6) ? 1 : 0), i > 0 && i < 6 ? lip : l.skin[0]);
  for (let i = 1; i < 5; i++) p.dot(X + 2 + i, Y + 10, l.fem ? [196, 98, 88] : l.skin[1]);
  if (l.race === "halforc") p.dots([240, 228, 200], [X + 1, Y + 8], [X + 1, Y + 7], [X + 7, Y + 8], [X + 7, Y + 7]);
}

function ears(p: Px, l: Look) {
  if (l.race === "elf") p.paint(poly(p.mask(), [X - 10, Y + 3], [X - 22, Y - 9], [X - 10, Y - 4]), l.skin, { depth: 2 });
  else if (l.race === "halforc") p.paint(poly(p.mask(), [X - 10, Y + 4], [X - 17, Y - 4], [X - 10, Y - 3]), l.skin);
  else p.paint(ellipse(p.mask(), X - 11, Y + 1, 2, 3.4), l.skin);
}

function marks(p: Px, l: Look, a: { wounds?: number }) {
  if (l.mark === 3) p.dots(l.skin[4], [X - 5, Y - 5], [X - 4, Y - 4], [X - 4, Y - 3], [X - 5, Y + 3], [X - 5, Y + 4], [X - 6, Y + 5]);
  if (l.mark === 4) p.dots(l.skin[1], [X - 5, Y + 4], [X - 3, Y + 5], [X + 9, Y + 4], [X - 6, Y + 6], [X + 8, Y + 6], [X - 2, Y + 4]);
  if (l.mark === 5) {
    const c = l.garb[1][2];
    p.dots(c, [X - 6, Y + 4], [X - 5, Y + 4], [X - 4, Y + 4], [X - 6, Y + 6], [X - 5, Y + 6], [X - 4, Y + 6]);
  }
  if (l.mark === 6 && !l.fem) {
    // Eye patch
    p.paint(ellipse(p.mask(), X - 2, Y, 4, 3), ramp("#2c2028"), { rim: false });
    p.paint(line(line(p.mask(), X - 11, Y - 5, X - 3, Y - 2, 1), X + 1, Y - 2, X + 11, Y - 7, 1), ramp("#2c2028"), { depth: 0, rim: false, onto: true });
  }
  if ((a.wounds ?? 0) > 0) p.dots("#b03a30", [X + 9, Y - 6], [X + 9, Y - 5], [X + 10, Y - 4], [X - 7, Y + 7], [X - 6, Y + 8]).dots("#e8dcc4", [X - 9, Y - 8], [X - 8, Y - 8], [X - 7, Y - 8], [X - 8, Y - 9], [X - 8, Y - 7]);
}

function beard(p: Px, l: Look) {
  if (!l.beard) {
    return;
  }
  const o = { grain: 0.22, seed: 6, depth: 2 };
  const m = p.mask();
  if (l.race === "dwarf") {
    poly(m, [X - 11, Y + 1], [X - 6, Y + 6], [X, Y + 6], [X + 9, Y + 6], [X + 12, Y + 1], [X + 12, Y + 13], [X + 8, Y + 21 + l.beard], [X + 3, Y + 24 + l.beard], [X - 4, Y + 21 + l.beard], [X - 10, Y + 12]);
    p.paint(m, l.hair, o);
    p.dots(l.skin[0], ...[2, 3, 4, 5, 6].map((i) => [X + i, Y + 10] as [number, number]));
    if (l.beard > 1) p.paint(rect(p.mask(), X + 1, Y + 18, 5, 3), R.gold);
    if (l.beard > 2) p.paint(rect(p.mask(), X - 8, Y + 14, 3, 3), R.gold).paint(rect(p.mask(), X + 8, Y + 14, 3, 3), R.gold);
  } else if (l.beard === 1) {
    // Stubble
    for (let y = Y + 5; y < Y + 13; y++) for (let x = X - 9; x < X + 11; x++) if (noise(x, y, 3) < 0.4 && p.alpha(x, y) && !(y < Y + 11 && x > X && x < X + 8)) p.dot(x, y, l.skin[1]);
  } else {
    poly(m, [X - 10, Y + 3], [X - 6, Y + 8], [X + 1, Y + 7], [X + 8, Y + 7], [X + 11, Y + 3], [X + 10, Y + 10], [X + 6, Y + 15 + (l.beard - 2) * 4], [X, Y + 15 + (l.beard - 2) * 4], [X - 8, Y + 11]);
    p.paint(m, l.hair, o);
    p.dots(l.skin[0], ...[2, 3, 4, 5, 6].map((i) => [X + i, Y + 10] as [number, number])).dots(l.skin[1], [X + 3, Y + 11], [X + 4, Y + 11], [X + 5, Y + 11]);
  }
}

function backHair(p: Px, l: Look) {
  const m = p.mask();
  const g = { grain: 0.16, seed: 9, depth: 2 };
  if (l.hairStyle === 1 || (l.fem && l.hairStyle !== 4 && l.hairStyle !== 2)) p.paint(poly(m, [X - 14, Y - 8], [X + 12, Y - 8], [X + 14, Y + 14], [X + 9, Y + 22], [X - 14, Y + 24], [X - 17, Y + 8]), l.hair, g);
  if (l.hairStyle === 2) p.paint(ellipse(m, X - 11, Y - 13, 6, 6), l.hair, g);
  if (l.hairStyle === 3) p.paint(line(p.mask(), X - 12, Y, X - 17, Y + 22, 6), l.hair, g);
}
function frontHair(p: Px, l: Look) {
  const m = p.mask();
  const s = l.hairStyle;
  const g = { grain: 0.16, seed: 5, depth: 2 };
  if (s === 5 && !l.fem) return void p.dots(l.skin[4], [X - 2, Y - 13], [X - 1, Y - 13], [X, Y - 13], [X - 3, Y - 12], [X - 2, Y - 12]);
  if (s === 4) return void p.paint(poly(m, [X - 5, Y - 10], [X - 7, Y - 22], [X, Y - 25], [X + 6, Y - 22], [X + 11, Y - 12], [X + 5, Y - 9]), l.hair, g);
  poly(m, [X - 13, Y + 3], [X - 14, Y - 8], [X - 9, Y - 17], [X + 2, Y - 19], [X + 11, Y - 15], [X + 14, Y - 5], [X + 11, Y - 6], [X + 8, Y - 10], [X - 1, Y - 8], [X - 8, Y - 9], [X - 10, Y - 2]);
  if (s === 0) poly(m, [X - 8, Y - 10], [X + 4, Y - 11], [X - 1, Y - 5], [X - 9, Y - 4]);
  if (s === 3) poly(m, [X + 2, Y - 11], [X + 12, Y - 11], [X + 13, Y - 3], [X + 9, Y - 6]);
  if (l.fem) poly(m, [X - 14, Y - 8], [X - 9, Y - 6], [X - 11, Y + 12], [X - 15, Y + 12]);
  p.paint(m, l.hair, g);
}

function shoulders(p: Px, l: Look, w: number) {
  const [main, trim] = l.garb;
  const top = Y + 17;
  if (l.cls === "warrior" || l.cls === "rogue") p.paint(poly(p.mask(), [X - w - 2, 55], [X - w + 3, top - 1], [X + w - 3, top - 1], [X + w + 2, 55]), trim);
  p.paint(poly(p.mask(), [X - w, 55], [X - w + 1, top + 5], [X - 9, top - 2], [X + 9, top - 2], [X + w - 1, top + 5], [X + w, 55]), main, { depth: 2, grain: l.cls === "warrior" ? 0 : 0.06, seed: 2 });
  if (l.cls === "warrior") {
    for (const s of [-1, 1]) {
      const cx = X + s * (w - 5);
      p.paint(ellipse(p.mask(), cx, top + 7, 8, 7), main, { depth: 2 });
      p.paint(ellipse(p.mask(), cx, top + 7, 5, 3), main, { rim: false });
      p.dots(trim[3], [cx - 4, top + 10], [cx, top + 11], [cx + 4, top + 10]);
    }
    for (let y = top + 3; y < 55; y++) for (let x = X - 9; x < X + 10; x++) if ((x + y) % 2 === 0) p.dot(x, y, main[1]);
  }
  if (l.cls === "rogue") p.paint(line(p.mask(), X - w + 4, top + 2, X + 8, 55, 4), R.leather, { onto: true });
  if (l.cls === "mage") {
    p.paint(poly(p.mask(), [X - 4, top], [X + 6, top], [X + 3, 55], [X - 1, 55]), trim, { onto: true });
    for (let i = 0; i < 9; i++) p.dot(X - w + 4 + ((i * 11) % (w * 2 - 8)), top + 5 + ((i * 7) % 7), trim[3]);
  }
  if (l.cls === "cleric") {
    p.paint(poly(p.mask(), [X - 12, top - 1], [X - 7, top - 1], [X - 5, 55], [X - 11, 55]), trim, { onto: true });
    p.paint(poly(p.mask(), [X + 7, top - 1], [X + 12, top - 1], [X + 13, 55], [X + 7, 55]), trim, { onto: true });
    p.paint(ellipse(p.mask(), X + 1, top + 9, 2.6, 2.6), R.gold);
  }
}
function collar(p: Px, l: Look) {
  const top = Y + 15;
  const m = p.mask();
  if (l.cls === "warrior") p.paint(poly(m, [X - 10, top + 5], [X - 8, top], [X + 8, top], [X + 10, top + 5]), l.garb[0]);
  else if (l.cls === "mage") p.paint(poly(m, [X - 13, top - 3], [X - 6, top + 2], [X + 1, top + 5], [X + 7, top + 2], [X + 13, top - 3], [X + 10, top + 6], [X - 10, top + 6]), l.garb[1]);
  else if (l.cls === "rogue") p.paint(poly(m, [X - 11, top + 1], [X + 11, top + 1], [X + 9, top + 7], [X - 9, top + 7]), l.garb[1], { depth: 2 });
  else p.paint(poly(m, [X - 8, top + 1], [X + 8, top + 1], [X + 6, top + 4], [X - 6, top + 4]), R.white);
}
function headgear(p: Px, l: Look) {
  const [main, trim] = l.garb;
  if (l.bare) return;
  if (l.cls === "rogue" && l.hairStyle % 2 === 0) {
    const m = ellipse(p.mask(), X - 2, Y - 3, 18, 18);
    rect(m, X - 19, Y - 2, 12, 20);
    rect(m, X + 9, Y, 7, 16);
    poly(m, [X - 14, Y - 15], [X - 24, Y - 21], [X - 6, Y - 20]);
    const hole = ellipse(p.mask(), X + 2, Y + 1, 12, 14);
    for (let i = 0; i < m.d.length; i++) if (hole.d[i]) m.d[i] = 0;
    p.paint(m, main, { depth: 2 });
    // The hood throws a shadow over the brow.
    for (let x = X - 9; x < X + 13; x++) for (let y = Y - 13; y < Y - 7; y++) if (hole.get(x, y) && p.alpha(x, y)) p.dot(x, y, l.skin[0]);
  } else if (l.cls === "warrior" && l.hairStyle === 5) {
    p.paint(poly(p.mask(), [X - 14, Y + 2], [X - 14, Y - 10], [X - 6, Y - 20], [X + 5, Y - 20], [X + 13, Y - 11], [X + 14, Y - 4], [X - 9, Y - 5], [X - 10, Y + 2]), main, { depth: 2 });
    p.paint(rect(p.mask(), X + 4, Y - 8, 3, 11), main);
    p.paint(line(p.mask(), X - 2, Y - 20, X + 6, Y - 8, 2), trim, { rim: false, onto: true });
  } else if (l.cls === "mage" && l.hairStyle % 3 === 0) {
    p.paint(poly(p.mask(), [X - 12, Y - 9], [X - 14, Y - 24], [X - 4, Y - 23], [X + 6, Y - 17], [X + 11, Y - 9]), main, { depth: 2 });
    p.paint(poly(p.mask(), [X - 22, Y - 6], [X - 12, Y - 11], [X + 13, Y - 11], [X + 22, Y - 6], [X + 10, Y - 8], [X - 12, Y - 8]), main, { depth: 2 });
    p.paint(rect(p.mask(), X - 12, Y - 13, 24, 2), trim, { rim: false, onto: true });
  } else if (l.cls === "cleric") {
    p.paint(poly(p.mask(), [X - 13, Y - 9], [X + 13, Y - 10], [X + 13, Y - 7], [X - 13, Y - 6]), trim, { onto: true });
    p.paint(ellipse(p.mask(), X + 4, Y - 8, 2, 2), R.gold);
  }
}
function veins(p: Px, l: Look, corruption: number) {
  const n = Math.min(26, Math.round((corruption - 20) / 3));
  let x = X - 11;
  let y = Y + 12;
  for (let i = 0; i < n; i++) {
    if (p.alpha(x, y)) p.dot(x, y, i % 4 ? [70, 112, 116] : [142, 236, 214]);
    x += noise(i, 1, l.mark + 2) < 0.55 ? 1 : 0;
    y -= noise(i, 2, l.mark + 3) < 0.75 ? 1 : 0;
  }
  if (corruption >= 60) p.dots([142, 236, 214], [X - 1, Y], [X, Y], [X - 1, Y + 1], [X, Y + 1]);
}
