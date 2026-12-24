import type { RegionId } from "../rules/types";
import { C, R } from "./palette";
import { ellipse, line, noise, poly, type Px, ramp, rect, type Ramp } from "./px";

/**
 * What the notice named, standing on the skyline behind the fight, so that the mill is a mill and not
 * one more field. The keys are those of content/goals.ts. A notice without one names nothing that could be seen.
 */
type P = [number, number];
type Draw = (p: Px, x: number, y: number, wall: Ramp, roof: Ramp) => void;

const LIT = ramp("#ffb858", 0.7);
const BLACK = ramp("#120e18", 0.1);
const bar = (p: Px, c: Ramp, w: number, ...at: P[]) => { const m = p.mask(); for (let i = 1; i < at.length; i++) line(m, ...at[i - 1], ...at[i], w); p.paint(m, c); };
const box = (p: Px, c: Ramp, x: number, y: number, w: number, h: number, grain = 0.12) => p.paint(rect(p.mask(), x, y, w, h), c, { depth: 2, grain, rim: false });
const shape = (p: Px, c: Ramp, ...at: P[]) => p.paint(poly(p.mask(), ...at), c, { depth: 2, grain: 0.14 });
const hole = (p: Px, x: number, y: number, w: number, h: number, c = BLACK) => p.paint(rect(p.mask(), x, y, w, h), c, { depth: 0, rim: false });
/** A lit pane, with its cross. */
const pane = (p: Px, x: number, y: number, w: number, h: number, c = LIT) => { hole(p, x, y, w, h, c); hole(p, x + (w >> 1), y, 1, h); hole(p, x, y + (h >> 1), w, 1); };
/** Snow along an edge. */
const snow = (p: Px, x1: number, y1: number, x2: number, y2: number) => p.paint(line(p.mask(), x1, y1, x2, y2, 2), R.snow, { depth: 0, rim: false });
const smoke = (p: Px, x: number, y: number, h: number) => { for (let i = 0; i < h; i++) { const w = 1 + i / 9; for (let k = -w; k <= w; k++) if (noise(x + k, i >> 1, 4) > 0.42 + i / h / 3) p.dot(x + Math.sin(i / 6) * 3 + k + i / 5, y - i, "#8c8c98"); } };
/** Walls, a roof with its ridge along the picture, and the snow on it. */
function house(p: Px, x: number, y: number, w: number, h: number, up: number, wall: Ramp, roof: Ramp) {
  box(p, wall, x - w / 2, y - h, w, h + 1);
  shape(p, roof, [x - w / 2 - 3, y - h + 2], [x - w / 2 + 4, y - h - up], [x + w / 2 - 4, y - h - up], [x + w / 2 + 3, y - h + 2]);
  snow(p, x - w / 2 + 4, y - h - up, x + w / 2 - 5, y - h - up);
}
/** The same, seen from its end. */
function gable(p: Px, x: number, y: number, w: number, h: number, up: number, wall: Ramp, roof: Ramp) {
  shape(p, wall, [x - w / 2, y], [x - w / 2, y - h], [x, y - h - up], [x + w / 2, y - h], [x + w / 2, y]);
  bar(p, roof, 3, [x - w / 2 - 4, y - h + 3], [x, y - h - up - 2], [x + w / 2 + 4, y - h + 3]);
  snow(p, x - w / 2 - 3, y - h, x, y - h - up - 4); snow(p, x, y - h - up - 4, x + w / 2 + 3, y - h);
}
function wheel(p: Px, x: number, y: number, r: number, c: Ramp, spokes = 6) {
  const m = p.mask();
  for (let i = 0; i < 40; i++) { const [a, b] = [(i * Math.PI) / 20, ((i + 1) * Math.PI) / 20]; line(m, x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(b) * r, y + Math.sin(b) * r, r > 10 ? 3 : 2); }
  for (let i = 0; i < spokes / 2; i++) { const a = (i * Math.PI * 2) / spokes + 0.3; line(m, x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r, 1); }
  p.paint(m, c, { rim: false });
}
/** Two posts and a beam. */
const frame = (p: Px, x: number, y: number, w: number, h: number, c = R.wood) => { bar(p, c, 3, [x - w / 2, y], [x - w / 2, y - h]); bar(p, c, 3, [x + w / 2, y], [x + w / 2, y - h]); bar(p, c, 3, [x - w / 2 - 5, y - h], [x + w / 2 + 5, y - h]); };
const grave = (p: Px, x: number, y: number, h: number, c: Ramp, lean = 0) => shape(p, c, [x - 4, y], [x - 4 + lean, y - h + 2], [x - 2 + lean, y - h], [x + 2 + lean, y - h], [x + 4 + lean, y - h + 2], [x + 4, y]);
const STONE = ramp("#6c7484", 0.4);

const DRAW = {
  camp: (p, x, y) => {
    for (const [k, w, h] of [[-46, 34, 30], [6, 44, 40], [52, 30, 24]]) { shape(p, C.soot, [x + k - w / 2, y], [x + k - w / 4, y - h * 0.75], [x + k, y - h], [x + k + w / 4, y - h * 0.75], [x + k + w / 2, y]); snow(p, x + k - w / 5, y - h * 0.8, x + k + 1, y - h + 1); }
    smoke(p, x + 6, y - 40, 24); hole(p, x + 2, y - 8, 7, 8, R.fire);
  },
  barn: (p, x, y, wall, roof) => {
    gable(p, x, y, 66, 26, 22, wall, roof);
    hole(p, x - 13, y - 23, 26, 23); box(p, R.wood, x - 26, y - 23, 12, 23, 0.25); bar(p, C.hide, 1, [x - 26, y - 22], [x - 15, y - 2]);
    hole(p, x - 4, y - 38, 8, 8);
    for (let i = 0; i < 6; i++) bar(p, ramp("#3c3428"), 1, [x + 42 + i * 5, y + 1], [x + 43 + i * 5 + (i % 2), y - 12 - (i % 3) * 3]);
  },
  ferry: (p, x, y) => {
    bar(p, C.rope, 1, [x - 120, y - 20], [x - 60, y - 26], [x, y - 34], [x + 70, y - 25], [x + 150, y - 19]);
    bar(p, R.wood, 4, [x, y + 2], [x, y - 44]); bar(p, R.wood, 3, [x - 2, y - 42], [x + 18, y - 42]); bar(p, R.wood, 1, [x + 2, y - 32], [x + 12, y - 41]);
    shape(p, C.brass, [x + 9, y - 27], [x + 12, y - 38], [x + 18, y - 38], [x + 21, y - 27]); hole(p, x + 14, y - 27, 2, 4, C.brass);
    shape(p, C.hide, [x - 66, y - 9], [x - 22, y - 9], [x - 28, y + 2], [x - 60, y + 2]); bar(p, R.wood, 2, [x - 60, y - 9], [x - 60, y - 24]);
  },
  mill: (p, x, y, wall, roof) => {
    gable(p, x - 8, y, 50, 34, 20, wall, roof);
    pane(p, x - 13, y - 38, 9, 9); hole(p, x - 26, y - 17, 11, 17);
    wheel(p, x + 27, y - 14, 21, R.wood, 10); hole(p, x + 24, y - 17, 6, 6, R.iron);
    for (let i = 0; i < 7; i++) bar(p, R.snow, 1, [x + 11 + i * 5, y - 3 + (i % 2)], [x + 11 + i * 5, y + 3 + (i % 3) * 2]);
  },
  street: (p, x, y, wall, roof) => {
    for (const [k, w, h, up] of [[-78, 34, 20, 15], [-38, 30, 25, 14], [4, 38, 19, 17], [46, 30, 23, 15], [84, 32, 18, 14]]) {
      house(p, x + k, y, w, h, up, wall, roof);
      hole(p, x + k - 10, y - 13, 7, 13);
      if (k !== 4) pane(p, x + k + 2, y - 13, 7, 6); else hole(p, x + k + 2, y - 13, 7, 6);
    }
  },
  blind: (p, x, y, wall, roof) => {
    for (const [k, w, h, up] of [[-74, 34, 20, 15], [-32, 32, 25, 14], [32, 32, 23, 17], [74, 34, 19, 15]]) { house(p, x + k, y, w, h, up, wall, roof); hole(p, x + k - 3, y - 14, 8, 14); }
    // One of them is at the door, and would like you to come in.
    hole(p, x + 31, y - 10, 3, 10, R.bone);
  },
  cottage: (p, x, y, wall, roof) => {
    house(p, x, y, 54, 20, 20, wall, roof); box(p, STONE, x + 13, y - 47, 8, 14); smoke(p, x + 17, y - 48, 20);
    pane(p, x + 7, y - 14, 10, 8); hole(p, x - 16, y - 16, 10, 16);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 7 - r; i++) p.paint(ellipse(p.mask(), x + 38 + i * 5 + r * 2.5, y - 2 - r * 5, 2.6, 2.6), C.hide, { rim: false });
  },
  web: (p, x, y) => {
    bar(p, C.soot, 6, [x - 40, y + 3], [x - 36, y - 64]); bar(p, C.soot, 6, [x + 42, y + 3], [x + 36, y - 64]);
    const m = p.mask();
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 8; line(m, x - Math.cos(a) * 37, y - 34 - Math.sin(a) * 34, x + Math.cos(a) * 37, y - 34 + Math.sin(a) * 34, 1); }
    for (const r of [9, 17, 25, 33]) for (let i = 0; i < 16; i++) { const [a, b] = [(i * Math.PI) / 8, ((i + 1) * Math.PI) / 8]; line(m, x + Math.cos(a) * r, y - 34 + Math.sin(a) * r, x + Math.cos(b) * r, y - 34 + Math.sin(b) * r, 1); }
    p.paint(m, R.snow, { depth: 0, rim: false });
    p.paint(ellipse(p.mask(), x + 4, y - 26, 9, 17), R.white, { round: 1, grain: 0.2 });
  },
  toll: (p, x, y, wall, roof) => {
    gable(p, x + 20, y, 34, 38, 15, wall, roof); pane(p, x + 15, y - 36, 10, 9); hole(p, x + 14, y - 17, 12, 17);
    bar(p, R.wood, 4, [x - 48, y + 1], [x - 48, y - 17]);
    for (let i = 0; i < 8; i++) hole(p, x - 50 + i * 7, y - 16, 7, 4, i % 2 ? R.white : C.red);
  },
  bridge: (p, x, y) => {
    const m = p.mask(); poly(m, [x - 84, y], [x - 60, y - 16], [x, y - 28], [x + 60, y - 16], [x + 84, y]);
    for (const k of [-34, 0, 34]) m.cut(ellipse(p.mask(), x + k, y, 13, k ? 11 : 18));
    p.paint(m, STONE, { depth: 2, grain: 0.2 });
    for (const [k, h] of [[-60, 16], [-30, 22], [30, 22], [60, 16]]) box(p, STONE, x + k - 3, y - h - 8, 6, 9);
    bar(p, R.iron, 2, [x, y - 27], [x, y - 56]); shape(p, C.slate, [x + 1, y - 56], [x + 20, y - 53], [x + 14, y - 48], [x + 20, y - 43], [x + 1, y - 42]);
  },
  wagons: (p, x, y) => {
    for (const k of [-62, -6, 50]) {
      wheel(p, x + k - 13, y - 6, 8, R.iron); wheel(p, x + k + 13, y - 6, 8, R.iron); bar(p, C.soot, 4, [x + k - 22, y - 11], [x + k + 22, y - 12]);
      for (const i of [-17, -6, 6, 17]) { const m = p.mask(); for (let a = 0; a < (i === 6 ? 5 : 10); a++) { const f = (v: number): P => [x + k + i + Math.cos((v * Math.PI) / 10) * 3, y - 12 - Math.sin((v * Math.PI) / 10) * 22]; line(m, ...f(a), ...f(a + 1), 1); } p.paint(m, R.iron, { rim: false }); }
    }
    smoke(p, x - 4, y - 32, 18);
  },
  chapel: (p, x, y, wall, roof) => {
    house(p, x + 18, y, 58, 24, 17, wall, roof); for (const k of [6, 20, 34]) { hole(p, x + k, y - 18, 6, 12, LIT); hole(p, x + k + 3, y - 18, 1, 12); }
    gable(p, x - 22, y, 24, 38, 20, wall, roof); hole(p, x - 27, y - 16, 10, 16); p.paint(ellipse(p.mask(), x - 22, y - 34, 4, 4), LIT, { depth: 0, rim: false });
    bar(p, R.iron, 1, [x - 22, y - 59], [x - 22, y - 70]); bar(p, R.iron, 1, [x - 25, y - 66], [x - 19, y - 66]);
  },
  carts: (p, x, y) => {
    for (const k of [-74, -26, 22, 70]) {
      p.paint(poly(p.mask(), [x + k - 18, y - 13], [x + k - 16, y - 28], [x + k - 8, y - 34], [x + k + 8, y - 34], [x + k + 16, y - 28], [x + k + 18, y - 13]), C.linen, { depth: 2, grain: 0.1 });
      box(p, R.wood, x + k - 19, y - 14, 38, 7); for (const w of [-12, 12]) wheel(p, x + k + w, y - 4, 6, C.hide);
    }
  },
  gallows: (p, x, y) => {
    frame(p, x, y, 128, 56, C.hide); bar(p, C.hide, 2, [x - 64, y - 42], [x - 50, y - 56]); bar(p, C.hide, 2, [x + 64, y - 42], [x + 50, y - 56]);
    for (let i = 0; i < 10; i++) { const k = x - 54 + i * 12; const c = i === 9 ? R.bone : C.rope; bar(p, c, 1, [k, y - 55], [k, y - 34]); p.paint(ellipse(p.mask(), k, y - 30, 3, 4).cut(ellipse(p.mask(), k, y - 30, 1.6, 2.6)), c, { rim: false }); }
  },
  school: (p, x, y, wall) => {
    const c = C.soot;
    shape(p, wall, [x - 62, y], [x - 62, y - 30], [x - 48, y - 38], [x - 40, y - 29], [x - 22, y - 36], [x - 8, y - 26], [x + 10, y - 40], [x + 30, y - 30], [x + 44, y - 37], [x + 62, y - 24], [x + 62, y]);
    for (const k of [-52, -20, 12, 44]) hole(p, x + k, y - 24, 8, 11);
    for (const k of [-38, 28]) { hole(p, x + k, y - 20, 12, 20); box(p, R.wood, x + k + 12, y - 19, 6, 19, 0.3); }
    bar(p, c, 2, [x - 46, y - 36], [x - 30, y - 52]); bar(p, c, 2, [x + 10, y - 38], [x + 4, y - 56], [x + 26, y - 47]);
  },
  graves: (p, x, y) => {
    box(p, STONE, x - 80, y - 13, 160, 9, 0.25); snow(p, x - 80, y - 13, x + 79, y - 13);
    for (let i = 0; i < 9; i++) grave(p, x - 68 + i * 17, y + (i % 2) * 4, 21 + ((i * 5) % 8), STONE, (i % 3) - 1);
    bar(p, R.wood, 2, [x + 30, y + 6], [x + 36, y - 22]); p.paint(poly(p.mask(), [x + 26, y + 4], [x + 33, y + 5], [x + 32, y + 13], [x + 25, y + 11]), R.iron);
  },
  bones: (p, x, y) => {
    for (let i = 0; i < 15; i++) { const k = x - 84 + i * 12; bar(p, R.bone, 2, [k, y - 2 + (i % 2)], [k + 9, y - 3 + ((i + 1) % 2)]); for (const e of [0, 9]) p.paint(ellipse(p.mask(), k + e, y - 2, 1.8, 2.4), R.bone, { rim: false }); }
    p.paint(ellipse(p.mask(), x + 98, y - 7, 7, 7), R.bone, { round: 1 }); p.dots("#120e18", [x + 95, y - 7], [x + 96, y - 7], [x + 101, y - 7], [x + 102, y - 7], [x + 95, y - 6], [x + 101, y - 6]);
  },
  slab: (p, x, y) => {
    for (const k of [-32, 26]) shape(p, STONE, [x + k - 7, y + 2], [x + k - 5, y - 24], [x + k + 7, y - 25], [x + k + 9, y + 2]);
    hole(p, x - 24, y - 22, 46, 23); shape(p, STONE, [x - 52, y - 24], [x - 46, y - 38], [x + 42, y - 43], [x + 54, y - 29]); snow(p, x - 45, y - 38, x + 41, y - 43);
  },
  gate: (p, x, y) => {
    for (const k of [-34, 34]) { box(p, STONE, x + k - 11, y - 52, 22, 53, 0.2); for (const i of [-11, -2, 7]) box(p, STONE, x + k + i, y - 58, 5, 7); snow(p, x + k - 10, y - 58, x + k + 10, y - 58); }
    box(p, STONE, x - 23, y - 46, 46, 9, 0.2); hole(p, x - 23, y - 37, 46, 38);
    box(p, C.hide, x - 23, y - 36, 17, 37, 0.25); shape(p, C.hide, [x + 23, y - 36], [x + 14, y - 32], [x + 14, y + 4], [x + 23, y + 1]);
    for (const k of [-30, -12]) bar(p, R.iron, 2, [x - 23, y + k], [x - 8, y + k]);
  },
  bell: (p, x, y) => {
    frame(p, x, y, 44, 50); bar(p, C.rope, 1, [x + 4, y - 20], [x + 14, y - 2]);
    shape(p, C.brass, [x - 15, y - 20], [x - 11, y - 28], [x - 8, y - 42], [x, y - 46], [x + 8, y - 42], [x + 11, y - 28], [x + 15, y - 20]); bar(p, BLACK, 1, [x + 5, y - 20], [x + 2, y - 30], [x + 5, y - 34]);
  },
  mine: (p, x, y) => {
    p.paint(ellipse(p.mask(), x, y + 2, 66, 48).cut(rect(p.mask(), x - 70, y + 3, 140, 60)), ramp("#3a4660"), { depth: 2, grain: 0.2, rim: false }); snow(p, x - 34, y - 38, x - 8, y - 45); hole(p, x - 17, y - 32, 34, 34);
    frame(p, x, y + 1, 34, 34); for (const k of [-40, 38]) p.paint(ellipse(p.mask(), x + k, y, 14, 7), STONE, { depth: 2, grain: 0.3 }); hole(p, x - 2, y - 26, 5, 6, LIT);
  },
  sled: (p, x, y) => {
    bar(p, R.wood, 3, [x - 48, y - 3], [x + 40, y - 3], [x + 54, y - 10], [x + 56, y - 18]); for (const k of [-38, -8, 22]) bar(p, R.wood, 2, [x + k, y - 3], [x + k, y - 13]); bar(p, R.wood, 3, [x - 46, y - 13], [x + 36, y - 13]);
    bar(p, R.wood, 2, [x - 44, y - 13], [x - 56, y - 38], [x - 48, y - 40]);
    p.paint(ellipse(p.mask(), x - 6, y - 19, 36, 9), R.fur, { round: 1, grain: 0.3 }); p.paint(ellipse(p.mask(), x + 8, y - 26, 20, 7), C.hide, { round: 1, grain: 0.3 });
    bar(p, C.rope, 1, [x + 56, y - 16], [x + 78, y - 6], [x + 104, y - 1]);
  },
  shelter: (p, x, y, wall, roof) => {
    gable(p, x, y, 46, 14, 26, wall, roof); hole(p, x - 6, y - 18, 12, 18); smoke(p, x + 6, y - 42, 24);
    for (const k of [-62, -44, 44, 60, 74]) grave(p, x + k, y + 1, 11, STONE);
  },
  doors: (p, x, y) => {
    const bank = p.mask(); poly(bank, [x - 118, y + 4], [x - 96, y - 26], [x - 62, y - 42], [x - 20, y - 38], [x + 24, y - 47], [x + 74, y - 37], [x + 104, y - 22], [x + 124, y + 4]); p.paint(bank, ramp("#a4b8cc", 0.4), { depth: 2, rim: false, grain: 0.1 });
    for (let i = 0; i < 5; i++) { const k = x - 84 + i * 38; box(p, STONE, k - 3, y - 34, 24, 35); box(p, [R.wood, C.red, C.slate, C.moss, R.wood][i], k, y - 31, 18, 32, 0.25); hole(p, k + 14, y - 16, 2, 3, C.brass); snow(p, k - 4, y - 35, k + 21, y - 35); p.paint(poly(p.mask(), [k + 10, y + 5], [k + 20, y - 6 - (i % 3) * 5], [k + 34, y - 9], [k + 38, y + 5]), ramp("#b4c8d8", 0.4), { depth: 1, rim: false }); }
  },
  inn: (p, x, y, wall, roof) => {
    house(p, x, y, 92, 42, 16, wall, roof); hole(p, x - 6, y - 17, 13, 17);
    for (const h of [36, 21]) for (const k of [-38, -23, 16, 31]) { if (h === 21 && k === -23) continue; pane(p, x + k, y - h, 8, 9, LIT); hole(p, x + k, y - h + 3, 8, 6, C.tin); }
    bar(p, R.iron, 2, [x + 46, y - 32], [x + 60, y - 32]); box(p, C.red, x + 50, y - 30, 10, 11);
  },
  well: (p, x, y) => {
    box(p, STONE, x - 17, y - 14, 34, 15, 0.3); bar(p, R.wood, 2, [x - 14, y - 14], [x - 14, y - 36]); bar(p, R.wood, 2, [x + 14, y - 14], [x + 14, y - 36]);
    shape(p, C.hide, [x - 23, y - 34], [x, y - 49], [x + 23, y - 34]); snow(p, x - 20, y - 37, x, y - 50); bar(p, C.rope, 1, [x, y - 36], [x, y - 14]); hole(p, x - 13, y - 14, 26, 2, R.cold);
    // On their knees, all of them facing it.
    for (const k of [-66, -50, -36, 38, 53, 70]) { const s = k < 0 ? 1 : -1; shape(p, C.soot, [x + k - 6, y + 2], [x + k - 4, y - 9], [x + k + s * 3, y - 13], [x + k + 6, y + 2]); p.paint(ellipse(p.mask(), x + k + s * 4, y - 14, 3, 3.4), C.soot); }
  },
  lamp: (p, x, y) => {
    bar(p, R.iron, 3, [x, y + 2], [x, y - 46]); bar(p, R.iron, 2, [x - 9, y - 46], [x + 9, y - 46]); shape(p, R.iron, [x - 7, y - 58], [x, y - 65], [x + 7, y - 58]); box(p, BLACK, x - 5, y - 58, 10, 11);
    for (const k of [13, 21]) bar(p, R.wood, 1, [x + k + 6, y + 2], [x + k - 8, y - 46]); for (let i = 1; i < 7; i++) bar(p, R.wood, 1, [x + 19 - i * 2, y + 2 - i * 7], [x + 27 - i * 2, y + 2 - i * 7]);
  },
  beacon: (p, x, y) => {
    for (const [w, h] of [[46, 0], [38, 8], [28, 16], [18, 24]]) for (let i = 0; i < 4; i++) bar(p, i % 2 ? R.wood : C.hide, 3, [x - w / 2 + i * 2, y - h - i * 2], [x + w / 2 - i * 2, y - h - i * 2]);
    for (const k of [-22, -8, 8, 22]) bar(p, R.wood, 3, [x + k, y + 1], [x + k * 0.25, y - 46]);
    snow(p, x - 18, y - 9, x + 14, y - 9);
  },
  fires: (p, x, y) => {
    for (const k of [-60, -20, 24, 62]) { bar(p, R.wood, 1, [x + k - 8, y], [x + k, y - 20], [x + k + 8, y]); hole(p, x + k - 3, y - 4, 6, 4, R.fire); p.dots("#ffe89c", [x + k, y - 6], [x + k - 1, y - 5], [x + k + 1, y - 7]); smoke(p, x + k, y - 20, 14); }
    // Five pairs, toes to the trees.
    for (let i = 0; i < 5; i++) for (const e of [0, 5]) box(p, C.hide, x - 46 + i * 20 + e, y + 4, 4, 6);
  },
} satisfies Record<string, Draw>;

const AT: Record<string, keyof typeof DRAW> = {
  "marsh:0": "camp", "marsh:1": "barn", "marsh:3": "ferry", "marsh:4": "mill",
  "wood:0": "street", "wood:1": "cottage", "wood:2": "fires", "wood:4": "web", "wood:5": "cottage",
  "road:0": "toll", "road:1": "wagons", "road:2": "chapel", "road:4": "carts", "road:5": "gallows",
  "barrows:1": "graves", "barrows:2": "bones", "barrows:3": "cottage", "barrows:4": "slab",
  "pass:0": "sled", "pass:1": "shelter", "pass:2": "doors", "pass:3": "street", "pass:4": "shelter", "pass:5": "inn",
  "deep:1": "blind", "deep:3": "well", "deep:4": "lamp",
  reclaim: "beacon", hill: "beacon",
  "tale:halla": "bridge", "tale:torga": "graves", "tale:krusk": "mill", "tale:vaelis": "gate", "tale:hodur": "cottage", "tale:sabine": "school", "tale:nimue": "web", "tale:ulric": "inn",
  "tale:maud": "bell", "tale:leof": "toll", "tale:yorick": "toll", "tale:vola": "toll", "tale:norri": "mine",
};
/** Walls and roofs, in the light of each place, and a stretch of skyline with nothing else on it. */
const PLACE: Record<RegionId, [wall: string, roof: string, x: number]> = {
  marsh: ["#6a564a", "#4a4040", 222], wood: ["#5a5348", "#3a403e", 262], road: ["#7c5c56", "#5a4048", 262],
  barrows: ["#545c70", "#363e54", 150], pass: ["#66606c", "#46505e", 240], deep: ["#3c3a5c", "#26263e", 256],
};
/** Where the wood is stacked, if there is any. */
export const pyreAt = (about: string | undefined, region: RegionId): [number, number] | undefined => (about && AT[about] === "beacon" ? [PLACE[region][2], 74] : undefined);
export const landmarkAt = (key?: string) => (key ? AT[key] : undefined);
export function landmark(p: Px, name: keyof typeof DRAW, region: RegionId) {
  const [wall, roof, x] = PLACE[region];
  DRAW[name](p, x, 74, ramp(wall), ramp(roof));
}
