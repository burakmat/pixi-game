import { COMPANY } from "../content/company";
import type { RaceId } from "../rules/types";
import { beast, boar, gazer, spider, wolf, yeti } from "./beasts";
import { COMPANY_DRESS } from "./company";
import { dress, type Figure, type Outfit } from "./dress";
import { packFace } from "./face";
import * as G from "./garb";
import * as H from "./heads";
import { KEEPER_DRESS } from "./keepers";
import { lookOf, type Look } from "./look";
import { C, R } from "./palette";
import { blob, ellipse, fray, noise, Px, ramp, rect, type Ramp } from "./px";
import { DOLL_H, DOLL_W, GROUND, Pen, rigOf, type P, type Rig } from "./rig";
import { gilded } from "./tints";
import { weaponPx, type Arms } from "./weapons";

const flat = { round: undefined, depth: 1 } as const;
const mark = { round: undefined, depth: 0, edge: false, rim: false } as const;
const at = (n: number) => Math.round(n);
const PIT = "#140c18";
const cloth = (c: string) => ramp(c, 0.38);

function look(skin: string, o: { hair?: string; fem?: boolean; race?: RaceId; style?: number; beard?: number } = {}): Look {
  const n = ramp("#443c44");
  return { race: o.race ?? "human", cls: "warrior", skin: ramp(skin), hair: ramp(o.hair ?? "#3a2c28", 0.35), garb: [n, n, n], hairStyle: o.style ?? 0, beard: o.beard ?? 0, brow: 1, eyes: PIT, mark: 0, fem: !!o.fem, cut: 0, hat: 0 };
}

// ---- goblins: crooked, long in the arm, all ear and nose ----
const GOBLIN: Partial<Rig> = { cx: 32, hip: 70, waist: 64, sh: 55, sw: 6, ww: 4.4, hw: 4.6, hx: 40, hy: 53, hr: 5.5, hh: 5, leg: 3.8, arm: 3.4, gait: 13, lean: 0, hand: [19, 0], off: [-9, 11] };
function goblinHead(d: Pen, skin: Ramp, o: { torn?: boolean; size?: number } = {}) {
  const { hx, hy } = d.r;
  const k = o.size ?? 1;
  const q = (x: number, y: number): P => [hx + x * k, hy + y * k];
  d.poly(skin, [q(-2, 0), q(-9, -3), q(-17, -9), ...(o.torn ? [q(-14, -5), q(-13, -4)] : []), q(-11, 1), q(-3, 3)], flat);
  d.poly([skin[0], skin[0], skin[0], skin[1], skin[1]], [q(-3, 0.4), q(-9, -2), q(-13, -6), q(-9, 0)], mark);
  d.blob(skin, [q(-6, -1), q(-3, -5.4), q(3, -5), q(6, -1.6), q(6, 2), q(5, 5.4), q(0, 6), q(-4, 4)]);
  d.poly(skin, [q(4, -2), q(8, 0), q(11, 4), q(9.6, 5), q(5, 2.6)], flat);
  d.poly(skin, [q(5, -3), q(10, -8), q(8, -2)], flat);
  d.seam(skin[0], q(-1, -2), q(2, -1), q(5, -2));
  d.dots(PIT, ...[q(0, -1), q(1, -1), q(1, 0), q(2, 0), q(5, -1), q(5, 0)].map(([x, y]): P => [at(x), at(y)]));
  d.dots("#d8b048", [at(hx + 1 * k), at(hy)], [at(hx + 5 * k), at(hy)]);
  d.seam([skin[0][0], skin[0][1], skin[0][2]], q(-1, 3), q(2, 4), q(6, 3));
  d.dots("#d8cca4", ...[q(0, 4), q(2, 5), q(4, 4), q(3, 3)].map(([x, y]): P => [at(x), at(y)]));
}
const goblin = (skin: Ramp, rig: Partial<Rig>, o: Omit<Outfit, "arms" | "cloth"> & { cloth: Ramp; arms: Partial<Arms> }, head: { torn?: boolean; size?: number } = {}): Figure =>
  dress({ ...look("#6c7c44"), skin }, { rig: { ...GOBLIN, ...rig }, legs: skin, barefoot: true, bare: 1, noFace: true, noHair: true, ...o, back: (d) => { o.back?.(d); const { cx, sh, hx, hy } = d.r; d.blob(skin, [[cx - 8, sh + 7], [cx - 6, sh], [cx + 1, sh - 3], [hx - 3, hy], [hx - 2, hy + 5], [cx + 4, sh + 8]]); }, hat: (d) => { goblinHead(d, skin, head); o.hat?.(d); } });

// ---- bones ----
function skull(d: Pen, c: Ramp = R.bone, o: { eyes?: string; k?: number; jaw?: number } = {}) {
  const { hx, hy } = d.r;
  const k = o.k ?? 1;
  const q = (x: number, y: number): P => [hx + x * k, hy + y * k];
  d.poly(c, [q(-1, 3), q(5, 3), q(5, 6 + (o.jaw ?? 0)), q(2, 7 + (o.jaw ?? 0)), q(-1, 5)], flat);
  d.blob(c, [q(-5.4, -1), q(-3, -6), q(2, -6.4), q(5.4, -3), q(5.6, 1), q(4, 4), q(-1, 4), q(-4, 2)]);
  if (k > 1.1) for (const [x, w] of [[-1.6, 3.4], [3, 2.4]]) d.poly(ramp(PIT), [q(x, -1.4), q(x + w, x < 0 ? -0.4 : -1.2), q(x + w, 1.6), q(x + 0.6, 2)], mark);
  else for (const [x, w] of [[0.6, 1.5], [4.2, 1.1]]) d.oval(ramp(PIT), hx + x * k, hy, w * k, 1.5 * k, mark);
  if (o.eyes) d.dots(o.eyes, [at(hx + 1 * k), at(hy)], [at(hx + 4 * k), at(hy)]);
  d.dots(PIT, [at(hx + 3 * k), at(hy + 2 * k)], ...[0, 2, 4].map((x): P => [at(hx + x * k), at(hy + 4 * k)]));
}
/** Bones with air between them. Nothing here is painted with a rim, so the gaps stay open. */
function bones(d: Pen, c: Ramp = R.bone) {
  const { cx, sh, waist, hip, sw, gait, hand, off, hx, hy, lean } = d.r;
  const thin = { round: undefined, depth: 1, rim: false, edge: false } as const;
  const dark: Ramp = [c[0], c[1], c[1], c[2], c[2]];
  const arm = (x: number, y: number, s: number, r: Ramp) => { const [ex, ey] = [(cx + lean + s * sw + x) / 2 - 2, (sh + y) / 2 + 3]; d.limb(r, [[cx + lean + s * sw, sh + 1, 2.6], [cx + lean + s * sw, sh + 2, 1.8], [ex, ey, 2], [ex, ey, 2.6], [x - 1, y, 1.8]], thin).oval(r, x, y, 1.4, 1.4, thin); };
  arm(off[0], off[1], -1, dark);
  for (const s of [-1, 1]) {
    const [t, f] = [cx + s * 3.4, cx + s * (gait / 2 + d.stride * 3.4)];
    const k = (hip + GROUND) / 2;
    d.limb(s < 0 ? dark : c, [[t, hip, 2.6], [(t + f) / 2 + 1, k, 1.8], [(t + f) / 2 + 1, k + 1, 3], [f, GROUND - 4, 1.8], [f, GROUND - 2, 2.6]], thin);
    d.poly(s < 0 ? dark : c, [[f - 1.4, GROUND - 2], [f + 2, GROUND - 2], [f + 5, GROUND], [f - 2, GROUND]], thin);
  }
  d.limb(dark, [[cx + lean, sh, 2.4], [cx + lean * 0.5 - 0.6, waist, 2], [cx, hip, 2.4]], thin);
  d.poly(c, [[cx - 5, hip - 3], [cx - 1, hip - 1], [cx + 2, hip - 1], [cx + 5.4, hip - 3], [cx + 4, hip + 1], [cx + 1, hip + 3], [cx - 3, hip + 1]], thin);
  const cage = waist - 5 - sh;
  d.blob(ramp(PIT), [[cx + lean - sw + 1.6, sh + 2], [cx + lean + sw - 1.6, sh + 2], [cx + lean + sw - 1.4, sh + cage * 0.6], [cx + lean, sh + cage], [cx + lean - sw + 1.4, sh + cage * 0.6]], mark);
  for (let y = 0; y < cage; y += 3) { const w = sw - 0.6 - (y > cage * 0.6 ? 2 : 0); d.limb(c, [[cx + lean - w, sh + 2 + y, 1.2], [cx + lean + 1, sh + 3 + y, 1.2], [cx + lean + w, sh + 1.4 + y, 1.2]], { ...thin, depth: 0 }); }
  d.limb(c, [[cx + lean - sw, sh + 0.6, 1.8], [cx + lean + sw, sh + 0.6, 1.8]], thin);
  d.limb(dark, [[cx + lean + 0.4, sh, 2], [hx - 1, hy + 4, 2]], thin);
  arm(hand[0], hand[1], 1, c);
}
const DEAD: Partial<Rig> = { hip: 57, waist: 50, sh: 37, sw: 6.4, hx: 38, hy: 28, hr: 5, hh: 6.4, gait: 13, arm: 3 };
/** For anything the dress code cannot stand up: one drawing, with and without a stride. */
function figure(l: Look, rig: Partial<Rig>, draw: (d: Pen) => void, arms?: Partial<Arms>): Figure {
  const one = (s: number) => { const d = new Pen(new Px(DOLL_W, DOLL_H), rigOf(l.race, l.fem, rig), l, s); draw(d); d.p.outline(); return d; };
  const [a, b] = [one(0), one(1)];
  const hand: P = [at(a.r.hand[0]), at(a.r.hand[1])];
  if (!arms) return { body: a.p, step: b.p, hand, grip: [0, 0] };
  const w = weaponPx({ kind: "sword", fist: l.skin, fistSize: 1.5, low: GROUND - hand[1] + 1, ...arms });
  return { body: a.p, step: b.p, weapon: w.px, hand, grip: w.grip };
}
/** Frost: pale specks, thicker towards the top of whatever they lie on. */
function rime(d: Pen, from: number, to: number, seed = 5, thick = 0.5) {
  for (let y = at(from); y <= to; y++) for (let x = 0; x < d.p.w; x++) if (d.alpha(x, y) && (!d.alpha(x, y - 1) || !d.alpha(x - 1, y - 1)) && noise(x, y, seed) < thick) d.dot(x, y, noise(x, y, seed + 1) < 0.5 ? "#cfe4ea" : "#94b8c4");
}
const cold = (d: Pen, x: number, y: number) => d.dots("#a8fff0", [at(x), at(y)]);

export function enemyFigure(key: string): Figure {
  switch (key) {
    case "goblin": {
      const s = ramp("#6e7a42");
      return goblin(s, {}, { cloth: cloth("#5c4434"), arms: { kind: "shiv", metal: C.rust, size: 1, tilt: 20 },
        mid: (d) => G.skirt(d, cloth("#5c4434"), { hem: 73, flare: 1.4, torn: 4, folds: 2 }),
        body: (d) => { d.limb(C.linen, [[27, 60, 2.4], [38, 57, 2.4]], flat); G.belt(d, C.rope); d.limb(R.bone, [[29, 66, 1.6], [28, 72, 1.6]], flat); },
        over: (d) => { for (const [x, y] of [[-6, -8], [-2, -10], [-9, -5]] as P[]) d.limb(C.soot, [[d.r.hx - 2, d.r.hy - 4, 2], [d.r.hx + x, d.r.hy + y, 1]], flat); } }, { torn: true });
    }
    case "goblinShield": {
      const s = ramp("#647850");
      return goblin(s, { sw: 7.4, ww: 6, hw: 5.6, waist: 65, sh: 54, hy: 51, arm: 4.4, leg: 4.6, off: [-6, 0] }, { cloth: C.hide, legs: s, arms: { kind: "club", size: 0.72 },
        mid: (d) => G.skirt(d, R.iron, { hem: 74, flare: 1.6, torn: 2, folds: 0, grain: 0.35 }),
        hat: (d) => { const { hx, hy } = d.r; d.poly(R.iron, [[hx - 7, hy - 1.6], [hx - 6, hy - 9], [hx + 5, hy - 10], [hx + 7, hy - 3]], { round: 2 }); d.limb(R.iron, [[hx - 6, hy - 6, 1.6], [hx - 10, hy - 8, 1.6], [hx - 10, hy - 4, 1.6], [hx - 6, hy - 3, 1.6]], flat); G.soil(d, C.rust, hy - 9, hy - 1, 3, 0.4); },
        front: (d) => { // A cupboard door, off its hinges, with the latch still on.
          const [x, y] = [18, 64]; d.poly(R.wood, [[x - 9, y - 15], [x + 7, y - 17], [x + 8, y + 15], [x - 8, y + 17]], { round: 1, grain: 0.15 }); for (const i of [-4, 1]) d.seam(R.wood[0], [x + i, y - 15], [x + i, y + 15]); for (const i of [-9, 9]) d.limb(R.iron, [[x - 9, y + i + 1, 2.4], [x + 3, y + i, 2.4]], flat); d.oval(C.brass, x + 5, y + 1, 1.4, 1.4, flat); d.poly(ramp(PIT), [[x - 2, y - 17], [x + 2, y - 17], [x, y - 12]], mark); } });
    }
    case "slinger": {
      const s = ramp("#7e8248"); const rag = cloth("#54483c");
      return goblin(s, { hip: 71, waist: 66, sh: 57, hy: 55, sw: 5.4, off: [-9, 7] }, { cloth: rag, arms: { kind: "sling" },
        back: (d) => { d.fill(fray(blob(d.mask(), [28, 54], [38, 56], [34, 74], [20 - d.stride, 76], [22, 62]), 4, 3), rag); },
        body: (d) => { G.strap(d, C.rope, { w: 2 }); d.blob(C.linen, [[24, 66], [30, 65], [32, 72], [27, 75], [22, 72]]); for (const [x, y] of [[26, 66], [29, 66]] as P[]) d.oval(R.iron, x, y, 1.6, 1.4, flat); },
        hat: (d) => { const { hx, hy } = d.r; d.blob(rag, [[hx - 7, hy + 4], [hx - 7, hy - 5], [hx - 11, hy - 10], [hx - 3, hy - 9], [hx + 5, hy - 6], [hx + 4, hy - 3], [hx - 2, hy - 3], [hx - 4, hy + 4]]); } });
    }
    case "shaman": {
      const s = ramp("#66745a"); const fur = cloth("#4a4038");
      return goblin(s, { sh: 54, hy: 53, hand: [20, -3], off: [-9, 6] }, { cloth: fur, long: true, barefoot: true, arms: { kind: "skullstaff", metal: ramp("#9cd070", 0.7), size: 1.05 }, boots: s,
        back: (d) => { d.fill(fray(blob(d.mask(), [24, 54], [38, 52], [38, 78], [18 - d.stride * 2, 79], [20, 64]), 4, 9), fur, { grain: 0.4 }); for (const [x, y] of [[-14, 2], [-15, 10], [-12, -5]] as P[]) d.poly(C.soot, [[28, 58 + y * 0.5], [27 + x, 57 + y], [28, 62 + y * 0.5]], flat); },
        mid: (d) => G.skirt(d, fur, { hem: 80, flare: 4, torn: 2, folds: 3, grain: 0.2 }),
        body: (d) => { for (let i = 0; i < 5; i++) d.dots(R.bone[3], [27 + i * 3, 62 + (i % 2)], [27 + i * 3, 63 + (i % 2)]); G.belt(d, C.rope); G.pouch(d, 26, 66); },
        hat: (d) => { // The skull of something with antlers, worn as a face.
          const { hx, hy } = d.r; G.antlers(d, hx - 1, hy - 7, 1.15, C.horn); d.poly(R.bone, [[hx - 6, hy - 2], [hx - 4, hy - 8], [hx + 2, hy - 8], [hx + 6, hy - 3], [hx + 11, hy + 4], [hx + 9, hy + 6], [hx + 3, hy + 3], [hx - 2, hy + 2]]); d.poly(ramp(PIT), [[hx - 1, hy - 5], [hx + 3, hy - 3], [hx + 2, hy], [hx - 1, hy - 1]], mark).dots("#a8d868", [at(hx + 1), at(hy - 2)]).dots(PIT, [at(hx + 8), at(hy + 2)], [at(hx + 9), at(hy + 3)], [at(hx + 7), at(hy + 2)]); d.seam(R.bone[1], [hx - 3, hy - 5], [hx + 5, hy - 1]); for (const x of [2, 4, 6]) d.dots(R.bone[0], [at(hx + x), at(hy + 3 + (x > 4 ? 1 : 0))]); } });
    }
    case "grukthak": {
      const s = ramp("#66743c"); const red = cloth("#7c2c28");
      return goblin(s, { cx: 33, hip: 62, waist: 56, sh: 34, sw: 15, ww: 14, hw: 11, hx: 45, hy: 30, hr: 9, hh: 9, leg: 9, arm: 9, gait: 22, hand: [28, 3], off: [-21, 8] }, { cloth: s, belly: 3, headLast: true, arms: { kind: "beam", metal: R.iron, wood: C.hide, fistSize: 3.4, tilt: 6 },
        back: (d) => { d.fill(fray(blob(d.mask(), [16, 36], [34, 28], [46, 40], [42, 74], [14 - d.stride * 2, 78], [6, 58]), 6, 4, 2), red); d.seam(red[1], [18, 44], [13, 76]).seam(red[1], [26, 46], [24, 76]); },
        mid: (d) => { G.skirt(d, C.hide, { hem: 72, flare: 2, torn: 5, folds: 4 }); for (const [x, y] of [[23, 64], [31, 66]] as P[]) { d.oval(R.bone, x, y, 3, 3, flat); d.poly(R.bone, [[x - 1, y + 2], [x + 2.4, y + 2], [x + 2, y + 5], [x, y + 5]], flat); d.dots(PIT, [x, y], [x + 2, y]); } },
        body: (d) => { d.blob([s[0], s[1], s[3], s[3], s[4]], [[26, 45], [38, 42], [48, 48], [46, 58], [34, 61], [24, 56]], { edge: false, rim: false }); d.seam(s[0], [28, 46], [36, 48], [46, 45]); G.belt(d, R.leather, C.brass); d.limb(R.leather, [[20, 37, 3], [46, 56, 3]], flat); for (const [x, y] of [[29, 52], [40, 54], [35, 57]] as P[]) d.dots(red[3], [x, y], [x, y + 1], [x + 1, y + 2]); },
        hat: (d) => { // Somebody else's crown, beaten wider.
          const { hx, hy } = d.r; d.poly(R.gold, [[hx - 8, hy - 6], [hx - 13, hy - 14], [hx - 6, hy - 11], [hx - 5, hy - 18], [hx - 1, hy - 11.4], [hx + 4, hy - 16], [hx + 6, hy - 7]], { round: 2 }); d.dots(R.blood[3], [at(hx - 2), at(hy - 9)], [at(hx - 1), at(hy - 9)]); for (const x of [2, 8]) d.poly(R.bone, [[hx + x - 1.4, hy + 7], [hx + x - 0.4, hy - 1], [hx + x + 1.6, hy + 7]], flat); for (const x of [0, 5]) d.seam(red[3], [hx + x, hy + 2], [hx + x - 1, hy + 6]); },
        over: (d) => { const [x, y] = [18, 38]; H.fur(d, C.hide, 1); for (const [i, j] of [[-10, -9], [-4, -13], [3, -13]] as P[]) d.poly(R.bone, [[x + i * 0.3 - 2, y - 3], [x + i, y + j], [x + i * 0.3 + 3, y - 3]], flat); d.oval(R.iron, x, y, 9, 7, { round: 2 }); d.oval(C.brass, x, y, 2, 2, flat); } }, { size: 1.55 });
    }
    case "wolf": return beast((s) => wolf(s, { fur: ramp("#625a60", 0.35), mane: ramp("#48424c", 0.35), eyes: "#e0a840" }));
    case "iceWolf": return beast((s) => wolf(s, { fur: ramp("#94a8b8", 0.5), mane: ramp("#b8ccd8", 0.5), eyes: "#7ae8ff", ice: true }));
    case "boar": return beast(boar);
    case "spider": return beast(spider);
    case "gazer": return beast(gazer);
    case "yeti": return beast(yeti);
    case "skeleton":
      return figure(look("#d8cca8"), DEAD, (d) => {
        bones(d); const { cx, hip } = d.r;
        d.fill(fray(rect(d.mask(), cx - 5, hip - 2, 6, 7), 7, 3), cloth("#5c3a34"), flat); G.belt(d, R.leather, C.rust, 5);
        skull(d, R.bone, { eyes: "#e07a48" }); H.helm(d, "nasal", C.rust, R.iron); d.oval(C.rust, d.r.off[0], d.r.off[1] - 1, 5, 5.4, { round: 1 }); d.oval(R.iron, d.r.off[0], d.r.off[1] - 1, 1.6, 1.6, flat);
      }, { kind: "sword", metal: C.rust, trim: R.iron, tilt: 14, size: 0.95 });
    case "boneArcher":
      return figure(look("#d8cca8"), { ...DEAD, hip: 55, waist: 47, sh: 33, hy: 24, sw: 5.6, lean: 1, hand: [18, -6], off: [6, -8] }, (d) => {
        const rag = cloth("#4a5450"); const { cx, sh } = d.r;
        for (const [i, k] of [[-9, -13], [-6, -15], [-12, -10]]) { d.limb(C.linen, [[cx - 6, sh + 4, 1], [cx + i, sh + k, 1]], { ...flat, depth: 0 }); d.limb(C.red, [[cx + i + 0.6, sh + k + 2, 2.4], [cx + i, sh + k, 1.4]], flat); }
        d.limb(C.hide, [[cx - 7, sh + 2, 5], [cx - 3, sh + 16, 4]]);
        bones(d); d.fill(fray(blob(d.mask(), [cx - 9, sh + 5], [cx - 4, sh - 2], [cx + 5, sh - 2], [cx + 8, sh + 4], [cx, sh + 9]), 9, 8, 2), rag); skull(d, R.bone, { eyes: "#e07a48" });
        const { hx, hy } = d.r; d.fill(fray(blob(d.mask(), [hx - 7, hy + 6], [hx - 7, hy - 5], [hx - 1, hy - 9], [hx + 5, hy - 6], [hx + 4, hy - 4], [hx - 2, hy - 3], [hx - 3, hy + 6]), 3, 2), rag);
      }, { kind: "bow", size: 1.15 });
    case "ghoul": {
      const s = ramp("#8a948a", 0.4);
      return figure({ ...look("#8a948a"), skin: s }, { cx: 32, hip: 66, waist: 58, sh: 47, sw: 7, ww: 3.6, hw: 4, hx: 45, hy: 49, leg: 4, arm: 3.4, gait: 16, hand: [23, 14], off: [-1, 21] }, (d) => {
        const { cx, hx, hy, hand, off } = d.r; const st = d.stride * 3;
        d.limb([s[0], s[0], s[1], s[1], s[2]], [[cx + 4, 51, 4], [cx - 4, 64, 3], [off[0] - st, off[1], 3]]); for (const i of [-2, 0, 2]) d.limb(R.bone, [[off[0] + i - st, off[1] + 1, 1.4], [off[0] + i + 2 - st, off[1] + 3, 1]], flat);
        for (const [k, c] of [[-1, [s[0], s[0], s[1], s[1], s[2]] as Ramp], [1, s]] as [number, Ramp][]) { d.limb(c, [[cx - 6, 64, 6], [cx + 3 + k * 5 + st * k * 0.4, 67, 4.4], [cx - 5 + k * 5 + st * k, 79, 3]]); d.poly(c, [[cx - 7 + k * 5 + st * k, 79], [cx - 3 + k * 5 + st * k, 79], [cx + 2 + k * 5 + st * k, GROUND], [cx - 8 + k * 5 + st * k, GROUND]], flat); }
        d.blob(s, [[cx - 10, 63], [cx - 9, 54], [cx - 1, 45], [cx + 8, 44], [cx + 12, 50], [cx + 7, 57], [cx + 1, 60], [cx - 2, 67], [cx - 8, 68]]);
        for (const [x, y] of [[-10, 56], [-8, 52], [-5, 48], [-1, 45], [3, 43]] as P[]) d.poly(s, [[cx + x - 1, y + 2], [cx + x - 1.6, y - 2], [cx + x + 2, y + 1]], flat);
        for (let i = 0; i < 4; i++) d.seam(s[0], [cx + 1 + i * 2, 48 + i], [cx + i * 2, 55 - i]);
        d.fill(fray(blob(d.mask(), [cx - 10, 62], [cx - 1, 61], [cx, 68], [cx - 9, 70]), 7, 4), cloth("#4c4440"));
        skull(d, s, { eyes: "#e8d890", jaw: 3, k: 1.02 }); d.seam(R.blood[2], [hx + 1, hy + 8], [hx + 3, hy + 10]); for (const [x, y] of [[-6, 3], [-8, 6], [-4, 5]] as P[]) d.limb(C.soot, [[hx - 4, hy - 4, 1.6], [hx + x, hy + y, 1]], flat);
        d.limb(s, [[cx + 9, 49, 5], [cx + 11, 62, 3.6], [hand[0], hand[1], 3]]);
      }, { kind: "claw" });
    }
    case "wraith": {
      const sh = ramp("#5c7078", 0.45);
      return figure(look("#7fe0cc"), { cx: 35, hip: 50, waist: 42, sh: 27, sw: 8, hx: 38, hy: 19, hr: 5, hh: 6, hand: [20, -4], off: [-17, 4] }, (d) => {
        const { cx, hx, hy, hand, off } = d.r; const s = d.stride * 2;
        const drape = (x: number, y: number, c: Ramp, seed: number) => d.fill(fray(blob(d.mask(), [cx + (x > cx ? 5 : -5), 28], [x, y - 3], [x + 1, y + 3], [x - (x > cx ? 3 : -3), y + 9], [cx + (x > cx ? 4 : -4), 44]), 9, seed, 2), c);
        drape(off[0], off[1], G.flat(sh, 1).map((c, i) => (i ? c : sh[0])) as Ramp, 6);
        // Long strips, and night between them.
        for (const [x, y, w, c] of [[-9, 76, 5, 1], [-3, 81, 5, 2], [4, 72, 5, 1], [8, 66, 4, 2], [-13, 66, 3, 1]] as [number, number, number, number][]) d.limb(c > 1 ? sh : [sh[0], sh[0], sh[1], sh[1], sh[2]], [[cx + x * 0.5, 44, w + 3], [cx + x, 58, w], [cx + x - 2 - s, y, 1.4]]);
        d.blob(sh, [[cx - 9, 34], [cx - 5, 26], [cx + 6, 26], [cx + 9, 33], [cx + 6, 50], [cx + 2, 58], [cx - 5, 54], [cx - 8, 46]]); for (const [x1, x2] of [[-4, -6], [1, 0], [5, 5]]) d.seam(sh[0], [cx + x1, 34], [cx + x2, 56]);
        d.blob(sh, [[hx - 8, hy + 8], [hx - 8, hy - 4], [hx - 3, hy - 11], [hx + 4, hy - 8], [hx + 7, hy], [hx + 5, hy + 9]]); d.blob(ramp(PIT), [[hx - 2, hy - 3], [hx + 2, hy - 5], [hx + 6, hy], [hx + 5, hy + 6], [hx + 1, hy + 11], [hx - 2, hy + 5]], mark);
        cold(d, hx + 1, hy).dots("#a8fff0", [at(hx + 4), at(hy)]).dots("#4c9c94", [at(hx + 2), at(hy + 6)], [at(hx + 3), at(hy + 7)], [at(hx + 2), at(hy + 8)]);
        drape(hand[0] - 1, hand[1], sh, 3); d.limb(R.bone, [[hand[0] - 3, hand[1], 2], [hand[0], hand[1], 2]], flat);
      }, { kind: "claw" });
    }
    case "barrowKing": {
      const [cape, gilt, mail] = [cloth("#46304c"), ramp("#b08c40", 0.6), ramp("#5c6470", 0.45)];
      return figure(look("#d8cca8"), { cx: 32, hip: 52, waist: 44, sh: 24, sw: 13, ww: 8, hw: 9, hx: 37, hy: 15, hr: 7, hh: 8, leg: 6, arm: 6, gait: 18, hand: [25, 3], off: [-19, 8] }, (d) => {
        const { cx, hx, hy, off, hand } = d.r; const s = d.stride * 2;
        d.fill(fray(blob(d.mask(), [cx - 13, 26], [cx, 20], [cx + 13, 26], [cx + 12, 60], [cx + 8, 76], [cx - 20 - s, 78], [cx - 20, 50]), 5, 4, 2), cape); for (const x of [-15, -9, 8]) d.seam(cape[0], [cx + x * 0.7, 34], [cx + x - 2, 78]);
        d.limb(mail, [[cx - 12, 29, 7], [off[0], 42, 5], [off[0], off[1], 4]]); d.oval(R.bone, off[0], off[1] + 1, 2.2, 2.4, flat);
        for (const k of [-1, 1]) { const f = cx + k * (9 + d.stride * 3); d.limb(R.bone, [[cx + k * 4, 52, 4], [f, 68, 2.6]], flat); d.limb(mail, [[f, 64, 6], [f, 79, 5]], { round: 2 }); d.poly(mail, [[f - 3, 78], [f + 3, 78], [f + 7, GROUND], [f - 3, GROUND]], flat); }
        G.skirt(d, mail, { hem: 64, flare: 3, torn: 5, folds: 0, grain: 0.35 }); d.fill(fray(rect(d.mask(), cx - 3, 46, 7, 20), 8, 5), cape);
        d.blob(mail, [[cx - 13, 30], [cx - 8, 23], [cx + 8, 23], [cx + 13, 30], [cx + 8, 45], [cx - 8, 45]]); d.blob(ramp(PIT), [[cx - 6, 32], [cx + 6, 32], [cx + 5, 41], [cx, 44], [cx - 5, 41]], mark); for (const y of [33, 36, 39, 42]) d.limb(R.bone, [[cx - 6 + (y - 33) * 0.2, y, 1.4], [cx, y + 1, 1.4], [cx + 6 - (y - 33) * 0.2, y, 1.4]], { ...flat, edge: false }); d.oval(R.cold, cx, 38, 1.6, 2, mark);
        G.belt(d, gilt, gilt); d.limb(gilt, [[cx - 9, 24, 3], [cx - 5, 29, 3], [cx + 5, 29, 3], [cx + 9, 24, 3]], flat); // A torque
        skull(d, R.bone, { eyes: "#8cf0e0", k: 1.25, jaw: 1 });
        d.fill(fray(blob(d.mask(), [hx - 1, hy + 6], [hx + 6, hy + 6], [hx + 6, hy + 14], [hx + 2, hy + 20], [hx - 2, hy + 13]), 4, 3), ramp("#8c8880", 0.4), { grain: 0.2 });
        for (const [x, y] of [[-8, -12], [-4, -16], [1, -18], [6, -16], [9, -11]] as P[]) d.poly(gilt, [[hx + x * 0.7 - 2, hy - 6], [hx + x, hy + y], [hx + x * 0.7 + 2, hy - 6]], flat); d.box(gilt, hx - 7, hy - 7, 14, 3, { round: 2 }); d.dots(R.cold[3], [hx, hy - 6], [hx + 1, hy - 6]);
        for (const k of [-1, 1]) { const x = cx + k * 13; d.oval(gilt, x, 28, 6.4, 5, { round: 2 }); for (const i of [-3, 0, 3]) d.poly(gilt, [[x + i - 1.4, 25], [x + i + k * 2.4, 18 + Math.abs(i)], [x + i + 1.4, 25]], flat); }
        d.limb(mail, [[cx + 13, 31, 7], [cx + 17, 42, 5.4], [hand[0] - 1, hand[1], 4.4]]); d.box(gilt, cx + 15, 43, 6, 3, flat);
      }, { kind: "greatsword", metal: ramp("#7ca8a4", 0.6), trim: gilt, fist: R.bone, fistSize: 2.4, size: 1.2, tilt: 6 });
    }
    case "bandit": {
      const coat = cloth("#5c4838");
      return dress(look("#b8865c"), { rig: { lean: 2, crouch: 2 }, cloth: coat, legs: cloth("#3c343a"), boots: C.hide, cuff: C.rope, sleeve: C.wool, glove: C.hide, noHair: true, noEars: true, arms: { kind: "sabre", metal: R.iron, trim: R.leather },
        mid: (d) => G.skirt(d, coat, { hem: 69, flare: 3, open: true, torn: 3, folds: 2 }),
        body: (d) => { G.strap(d, R.leather, { w: 3 }); G.belt(d, R.leather, R.iron); G.patches(d, C.wool, [30, 46, 4, 4]); d.limb(R.steel, [[31, 54, 1.8], [29, 62, 1]], flat); G.mantle(d, cloth("#44483c"), { low: 7, wide: 2, torn: 4 }); },
        hat: (d) => { H.hood(d, cloth("#44483c"), { peak: 5, cowl: 0 }); const { hx, hy, hr } = d.r; d.poly(C.red, [[hx - 3, hy + 2], [hx + hr + 1.6, hy + 1.6], [hx + hr, hy + 8], [hx, hy + 9]], flat); } });
    }
    case "crossbow": {
      const coat = cloth("#4c5248");
      return dress(look("#a87450", { hair: "#2a2224", beard: 2 }), { rig: { hand: [13, -5], off: [2, -4] }, cloth: coat, legs: cloth("#3c343a"), boots: C.hide, bootTall: 14, glove: R.leather, arms: { kind: "crossbow" },
        back: (d) => { // A pavise on his back: he turns round to reload.
          d.poly(C.hide, [[12, 38], [20, 34], [27, 36], [27, 72], [19, 75], [12, 72]]); d.poly(cloth("#6c3a30"), [[14, 40], [20, 37], [25, 39], [25, 69], [19, 72], [14, 69]], { edge: false, rim: false }); d.limb(C.linen, [[15, 46, 2], [25, 62, 2]], mark); d.limb(C.linen, [[25, 46, 2], [15, 62, 2]], mark); },
        mid: (d) => G.skirt(d, coat, { hem: 68, flare: 2.4, open: true, folds: 2 }),
        body: (d) => { G.belt(d, R.leather, R.iron); d.limb(R.leather, [[43, 54, 5], [44, 62, 5]]); for (const x of [41, 43, 45]) d.dots(C.linen[4], [x, 51], [x, 52]); G.mantle(d, C.hide, { low: 6, wide: 1 }); },
        hat: (d) => H.brim(d, C.soot, C.hide, { wide: 10, lift: 5, tip: 4, droop: 2 }) });
    }
    case "brute": {
      const s = ramp("#a87c5c", 0.4);
      return dress({ ...look("#a87c5c"), skin: s }, { rig: { cx: 33, hip: 60, waist: 53, sh: 26, sw: 17, ww: 16, hw: 12, hx: 41, hy: 20, hr: 6, hh: 8, leg: 10, arm: 10.5, gait: 22, hand: [28, 4], off: [-24, 12] }, cloth: s, legs: cloth("#443a40"), boots: C.hide, cuff: C.rope, bare: 1, belly: 3, noHair: true, noFace: true, headLast: true, arms: { kind: "maul", metal: ramp("#545c64", 0.4), trim: C.rust, fist: C.linen, fistSize: 3.8, size: 1.3 },
        mid: (d) => { G.skirt(d, C.hide, { hem: 73, flare: 1, torn: 4, folds: 4 }); },
        body: (d) => { d.poly(C.hide, [[24, 38], [44, 38], [50, 53], [46, 72], [22, 72], [18, 53]]); d.limb(R.leather, [[25, 40, 3], [21, 28, 3]], flat).limb(R.leather, [[43, 40, 3], [46, 28, 3]], flat); G.soil(d, [R.blood[0], R.blood[0], R.blood[1], R.blood[1], R.blood[1]], 54, 72, 4, 0.42); G.belt(d, R.leather, R.iron); d.chain(R.iron, [16, 56], [30, 63], [49, 56]); },
        hat: (d) => { // A bucket, with a slot cut in it.
          const { hx, hy } = d.r; d.poly(R.iron, [[hx - 8, hy + 9], [hx - 7, hy - 8], [hx + 7, hy - 9], [hx + 9, hy + 8], [hx + 1, hy + 11]], { round: 2 }); d.box(ramp(PIT), hx - 1, hy - 2, 10, 3, mark).dots("#e8c890", [at(hx + 2), at(hy)], [at(hx + 6), at(hy)]); for (const y of [-6, 6]) d.seam(R.iron[0], [hx - 7, hy + y], [hx + 8, hy + y - 1]); for (const [x, y] of [[2, 3], [5, 3], [2, 5], [5, 5]] as P[]) d.dots(PIT, [at(hx + x), at(hy + y)]); for (let i = 0; i < 9; i++) d.dots(C.rust[i % 2 ? 2 : 1], [at(hx - 6 + (i * 5) % 11), at(hy + 3 + (i * 3) % 6)]); },
        over: (d) => { d.oval(R.iron, 15, 32, 8, 7, { round: 2 }); for (const [x, y] of [[12, 30], [18, 30], [15, 35]] as P[]) d.dots(R.iron[4], [x, y]); d.dots(s[4], [27, 32], [28, 33], [29, 34]); } });
    }
    case "redLedger": {
      const [red, black, gold] = [cloth("#8c2828"), ramp("#2e262e", 0.45), ramp("#c49844", 0.6)];
      return dress(look("#d4a484", { hair: "#241c22", fem: true }), { rig: { hip: 51, waist: 43, sh: 31, sw: 7.4, ww: 4.4, hw: 6.4, hx: 37.5, hy: 21.5, hr: 4.6, hh: 6.4, leg: 5, arm: 4.4, gait: 11, hand: [20, -2], off: [-14, 6] }, cloth: red, legs: black, boots: black, bootTall: 22, sleeve: red, bell: 2.4, glove: black, arms: { kind: "needle", metal: ramp("#b8bcc4", 0.7), trim: gold, size: 1.1 },
        back: (d) => { const s = d.stride * 2; d.blob(red, [[30, 40], [42, 40], [44, 62], [38, 80], [14 - s, 81], [21, 60]]); for (const [x1, x2] of [[30, 19], [35, 29]]) d.seam(red[0], [x1, 48], [x2 - s, 80]); d.seam(gold[2], [21, 62], [15 - s, 80]);
          d.poly(red, [[28, 37], [21, 12], [28, 17], [36, 34]]).seam(gold[3], [28, 35], [22, 13]); },
        mid: (d) => { G.skirt(d, red, { hem: 72, flare: 5, open: true, folds: 4, trim: gold }); },
        body: (d) => { const { cx, sh, waist } = d.r; d.poly(black, [[cx - 3, sh], [cx + 5, sh], [cx + 3, waist], [cx - 1, waist]], flat); for (const y of [3, 6, 9]) d.dots(gold[4], [cx + 1, sh + y]); G.belt(d, black, gold); d.chain(gold, [cx + 5, waist + 1], [cx + 9, waist + 6], [cx + 4, waist + 13]); for (const [x, y] of [[4, 14], [7, 9]] as P[]) d.oval(gold, cx + x, waist + y, 1.4, 1.4, flat); },
        carry: (d, x, y) => { d.poly(black, [[x - 8, y - 6], [x + 5, y - 8], [x + 7, y + 8], [x - 6, y + 10]]); d.poly(C.paper, [[x + 5, y - 7], [x + 6, y - 7], [x + 8, y + 7], [x + 7, y + 8]], mark); d.box(gold, x - 2, y - 1, 4, 4, flat); d.chain(R.iron, [x - 7, y - 4], [x + 6, y + 5]); d.oval(black, x + 1, y - 7, 2, 1.8, flat); },
        hat: (d) => { const { hx, hy } = d.r; d.oval(d.l.hair, hx - 6, hy - 7, 4, 3.6); d.blob(d.l.hair, [[hx - 5.6, hy + 2], [hx - 5.6, hy - 4], [hx - 1, hy - 8.4], [hx + 4.6, hy - 6], [hx + 5, hy - 3.4], [hx, hy - 3.6], [hx - 3, hy + 2]], { grain: 0.1 }); d.limb(gold, [[hx - 12, hy - 5, 1.4], [hx - 2, hy - 10, 1.4]], flat); d.dots("#a02c2c", [at(hx + 2), at(hy + 4)], [at(hx + 3), at(hy + 4)]); },
        over: (d) => { const { cx, sh, hx } = d.r; d.poly(red, [[hx + 1, sh + 3], [hx + 5, sh - 6], [hx + 9, sh - 9], [cx + 8, sh + 4]]).seam(gold[3], [hx + 2, sh + 2], [hx + 8, sh - 8]); } });
    }
    case "raider": {
      const fur = ramp("#7c7068", 0.45); const steel = ramp("#6c7884", 0.5);
      return dress(look("#c89478", { hair: "#a87840", beard: 3 }), { rig: { sw: 10, ww: 7.6, hw: 7, arm: 6, leg: 6.4, gait: 15, sh: 36, hy: 27.5 }, cloth: cloth("#4a4650"), legs: cloth("#4c4440"), boots: R.fur, cuff: C.rope, bootTall: 13, bare: 0.4, sleeve: steel, glove: C.hide, noHair: true, noEars: true, arms: { kind: "axe", size: 1.25 },
        back: (d) => { d.fill(fray(blob(d.mask(), [26, 36], [38, 34], [38, 66], [18 - d.stride * 2, 72], [18, 50]), 5, 4), fur, { grain: 0.35 }); d.limb(fur, [[20, 66, 5], [15 - d.stride * 2, 77, 3]], { grain: 0.3 }); },
        mid: (d) => G.mail(d, steel, 67, 2),
        body: (d) => { G.belt(d, R.leather, C.brass); G.strap(d, R.leather, { back: true, w: 3 }); },
        hat: (d) => { // The wolf's own head, over his.
          const { hx, hy } = d.r; d.blob(fur, [[hx - 8, hy + 10], [hx - 8, hy - 4], [hx - 3, hy - 10], [hx + 4, hy - 9], [hx + 5, hy - 3], [hx - 2, hy - 2], [hx - 3, hy + 9]], { grain: 0.3 }); d.poly(fur, [[hx - 2, hy - 9], [hx + 6, hy - 10], [hx + 13, hy - 6], [hx + 13, hy - 4], [hx + 5, hy - 2], [hx - 2, hy - 3]]); d.poly(fur, [[hx - 5, hy - 8], [hx - 6, hy - 16], [hx, hy - 9]], flat); d.dots("#c0983c", [at(hx + 4), at(hy - 7)]).dots(PIT, [at(hx + 12), at(hy - 6)], [at(hx + 13), at(hy - 6)]).dots(R.bone[4], [at(hx + 11), at(hy - 3)], [at(hx + 8), at(hy - 2)]); },
        over: (d) => H.fur(d, fur, 2), front: (d) => { G.shield(d, "round", cloth("#54606c"), steel, 19, 57, 1.25); d.limb(C.linen, [[14, 48, 2], [24, 66, 2]], mark); } });
    }
    case "frostWitch": {
      const [gown, ice] = [ramp("#5c7c98", 0.5), ramp("#a8cce0", 0.7)];
      return dress(look("#a8bccc", { hair: "#d0dce4", fem: true, race: "elf", style: 1 }), { rig: { hip: 48, waist: 40, sh: 28, sw: 6, hy: 19 }, cloth: gown, long: true, boots: gown, bell: 5, noEars: true, arms: { kind: "icestaff" }, glove: ice,
        back: (d) => { const s = d.stride * 2; d.fill(fray(blob(d.mask(), [30, 30], [40, 30], [44, 70], [30, 80], [8 - s, 81], [20, 60]), 2, 4), ramp("#7c98ac", 0.5)); for (const [x, y] of [[8, 70], [13, 64], [3, 77]] as P[]) d.poly(ice, [[x + 6, 80], [x - s, y], [x + 11, 80]], flat); },
        mid: (d) => { G.skirt(d, gown, { hem: 81, flare: 6, folds: 5 }); for (const x of [-12, -6, 0, 6, 11]) d.poly(ice, [[36 + x - 2, 82], [36 + x + 1, 72 + Math.abs(x) * 0.3], [36 + x + 3, 82]], flat); },
        body: (d) => { d.limb(ice, [[31, 41, 2], [36, 45, 2], [41, 41, 2]], flat); },
        hat: (d) => { const { hx, hy } = d.r; for (const [x, y] of [[-9, -10], [-6, -16], [-1, -19], [4, -16], [7, -10]] as P[]) d.poly(ice, [[hx + x * 0.5 - 1.6, hy - 4], [hx + x, hy + y], [hx + x * 0.5 + 1.6, hy - 4]], flat); d.dots("#7af0ff", [at(hx), at(hy)], [at(hx + 3), at(hy)]); },
        over: (d) => { const { cx, sh } = d.r; for (const [x, y] of [[-12, -8], [-10, -2], [10, -6]] as P[]) d.poly(ice, [[cx + x * 0.5, sh], [cx + x, sh + y], [cx + x * 0.6, sh + 5]], flat); G.mantle(d, ramp("#8cacc0", 0.5), { low: 5, wide: 0, torn: 4 }); } });
    }
    case "cultist": {
      const robe = cloth("#3c3650");
      return dress(look("#8c8890"), { rig: { sh: 37, hy: 29, off: [-10, 2] }, cloth: robe, long: true, bell: 5, noHair: true, noFace: true, noEars: true, arms: { kind: "wand", metal: R.cold },
        mid: (d) => { G.skirt(d, robe, { hem: 80, flare: 5, folds: 5, torn: 2 }); },
        body: (d) => { G.belt(d, C.rope); d.limb(C.rope, [[38, 51, 1.6], [39, 68, 1.6]], flat); d.poly(cloth("#6c6880"), [[33, 39], [38, 39], [37, 47], [35.5, 49], [34, 47]], flat); },
        carry: (d, x, y) => G.lantern(d, x - 1, y + 4, 1.35, ramp("#2c4448", 0.4)), // Unlit, and carried all the same.
        hat: (d) => { const { hx, hy } = d.r; d.blob(robe, [[hx - 9, hy + 12], [hx - 7, hy - 2], [hx - 8, hy - 17], [hx - 4, hy - 13], [hx + 4, hy - 6], [hx + 7, hy + 2], [hx + 6, hy + 12]]); d.blob(ramp(PIT), [[hx - 1, hy - 3], [hx + 3, hy - 4], [hx + 6, hy + 1], [hx + 4, hy + 7], [hx, hy + 6]], mark); cold(d, hx + 2, hy + 1).dots("#a8fff0", [at(hx + 5), at(hy + 1)]); } });
    }
    case "hollow": {
      const [steel, quilt, apron] = [ramp("#5c6874", 0.5), cloth("#6c5458"), cloth("#8c8c84")];
      return dress(look("#a0b0b4", { hair: "#5c5458", beard: 0 }), { rig: { sw: 9.4, ww: 7, hw: 7, arm: 5.6, leg: 6, sh: 36, hy: 27, hip: 56, waist: 50, gait: 15, off: [-15, 4] }, cloth: steel, legs: steel, boots: steel, sleeve: steel, glove: R.iron, arms: { kind: "greatsword", metal: ramp("#7c8c94", 0.5), trim: R.iron, size: 0.95 },
        back: (d) => { d.fill(fray(blob(d.mask(), [26, 36], [40, 34], [44, 64], [38, 76], [16 - d.stride * 2, 78], [18, 56]), 4, 7, 2), quilt); // The blanket off a bed.
          for (let y = 40; y < 78; y += 5) for (let x = 14; x < 46; x += 5) if (d.alpha(x, y)) d.box(quilt, x, y, 2, 2, { ...mark, onto: true }).dots(apron[2], [x, y]); },
        mid: (d) => { G.skirt(d, apron, { hem: 68, flare: 0, torn: 6, folds: 2 }); },
        body: (d) => { G.plate(d, steel, R.iron, { tasset: 4 }); d.poly(apron, [[32, 45], [41, 45], [42, 62], [31, 62]], flat); G.belt(d, C.rope); d.limb(R.wood, [[29, 52, 1.6], [28, 62, 1.6]], flat); d.oval(R.wood, 28, 63, 2, 2.4, flat); },
        hat: (d) => { const { hx, hy } = d.r; d.poly(steel, [[hx - 6, hy + 8], [hx - 8, hy + 2], [hx - 7.4, hy - 5], [hx - 3, hy - 10], [hx + 3, hy - 10], [hx + 7, hy - 5], [hx + 7.4, hy - 2], [hx - 1, hy - 2.4], [hx - 2, hy + 7]], { round: 2 }); d.limb(steel, [[hx - 5, hy - 10, 2], [hx + 5, hy - 7.4, 2]], flat); d.dots(PIT, [at(hx - 1), at(hy)], [at(hx + 1), at(hy)], [at(hx + 3), at(hy)], [at(hx), at(hy - 1)], [at(hx + 4), at(hy - 1)]); cold(d, hx, hy).dots("#a8fff0", [at(hx + 4), at(hy)]).dots("#5cb4a8", [at(hx), at(hy + 1)], [at(hx + 4), at(hy + 1)]); },
        over: (d) => { H.scarf(d, cloth("#7c4840"), { tail: 14 }); G.pauldron(d, steel, -1, 1.6); rime(d, 14, 60, 5, 0.3); }, front: (d) => { G.pauldron(d, steel, 1, 1); rime(d, 30, 46, 6, 0.3); } });
    }
    // What Kirel is afraid of, and it is only himself, with somebody over his shoulder.
    case "digger": {
      const [coat, shroud, blue, clay] = [cloth("#34303c"), ramp("#a89c86", 0.4), ramp("#2f5470", 0.45), cloth("#4c382a")];
      return dress(look("#94867c", { hair: "#1c181e", style: 0 }), { rig: { cx: 33, hip: 53, waist: 45, sh: 28, sw: 11, ww: 7.6, hw: 8, hx: 42, hy: 23, hr: 5.4, hh: 7.4, leg: 6.4, arm: 6, gait: 16, hand: [24, 1], off: [-7, -8] }, cloth: coat, legs: C.soot, boots: C.hide, bootTall: 16, sleeve: coat, offSleeve: coat, glove: clay, offGlove: clay, bare: 0.5, upper: coat, headLast: true, noFace: true, arms: { kind: "spade", metal: ramp("#6c6864", 0.4), wood: C.hide, fist: clay, fistSize: 2.6, size: 1.25, tilt: 4 },
        back: (d) => { const s = d.stride * 2; d.fill(fray(blob(d.mask(), [22, 30], [42, 28], [46, 60], [42, 77], [14 - s, 79], [16, 52]), 5, 6, 2), G.flat(coat, 1).map((c, i) => (i ? c : coat[0])) as Ramp); },
        mid: (d) => { G.skirt(d, coat, { hem: 72, flare: 4, open: true, torn: 4, folds: 3 }); G.soil(d, clay, 62, 81, 4, 0.7); },
        body: (d) => { G.belt(d, C.rope); d.seam(coat[4], [36, 32], [35, 44]); },
        over: (d) => { // She weighs nothing. That is the worst part.
          d.limb(shroud, [[14, 30, 8], [24, 25, 10], [36, 23, 8]]); d.limb(shroud, [[14, 31, 8], [9, 44, 6], [8, 52, 4]]); d.limb(shroud, [[36, 23, 7], [42, 32, 5]]);
          for (const [x, y] of [[17, 25], [23, 22], [30, 20]] as P[]) d.seam(shroud[1], [x, y], [x - 2, y + 9]); d.seam(shroud[0], [6, 40], [12, 42]).seam(shroud[0], [6, 47], [11, 48]);
          d.limb(blue, [[17, 32, 4], [15, 44, 3.4], [16, 51, 3]]); d.limb(ramp("#c8b8a8"), [[16, 52, 2.4], [17, 57, 1.6]], flat); d.fill(fray(blob(d.mask(), [6, 50], [11, 50], [12, 62], [8, 67], [5, 60]), 5, 3), ramp("#6c3420", 0.4), { grain: 0.24 });
        },
        hat: (d) => { const { hx, hy } = d.r; H.hood(d, coat, { peak: 3, cowl: 2 }); d.blob(ramp(PIT), [[hx - 2, hy - 4], [hx + 3, hy - 5], [hx + 6, hy], [hx + 4, hy + 7], [hx, hy + 6]], mark); cold(d, hx + 1, hy).dots("#a8fff0", [at(hx + 5), at(hy)]); },
        front: (d) => { const [x, y] = d.r.hand; for (const [i, j] of [[-3, 5], [0, 8], [-1, 12], [3, 6]] as P[]) d.dots(clay[3], [at(x + i), at(y + j)]); } });
    }
    // A cage of lamps with an abbot under it. Only one of them is ever full.
    case "lampwright": {
      const [robe, gold, white] = [ramp("#b4aa94", 0.4), ramp("#b08c40", 0.6), ramp("#e8f4ff", 0.9)];
      return dress(look("#c8a890", { hair: "#cac4bc", beard: 3 }), { rig: { cx: 34, hip: 57, waist: 50, sh: 36, sw: 7.6, ww: 6, hw: 7, hx: 43, hy: 34, hr: 5, hh: 6.8, arm: 4.8, lean: 3, hand: [18, -2], off: [-2, 4] }, cloth: robe, long: true, bell: 5, noHair: true, arms: { kind: "lamppole", metal: white, trim: gold, size: 1.15 },
        back: (d) => { // The thirteenth, on his back, in the frame he built for it.
          const s = d.stride; for (const x of [6, 28]) d.limb(gold, [[x, 14, 2], [x + 3, 62, 2]], flat); for (const y of [14, 38, 60]) d.limb(gold, [[5, y, 2], [31, y, 2]], flat); d.poly(gold, [[5, 14], [17, 2], [30, 14]], flat); d.oval(gold, 17, 3, 2.4, 2.4, flat);
          d.box(ramp("#5c7c94", 0.5), 9, 17, 17, 20, mark); d.blob(white, [[17, 17], [22, 27], [20, 34], [14, 35], [11, 28]], flat); d.shine(17, 27, 30, "#d8ecff", 0.75);
          for (const [x, y, k] of [[9, 47, 1], [17, 51, 1.1], [25, 46, 1]] as [number, number, number][]) { d.line(R.iron, x, 39, x, y - 5, 1); G.lantern(d, x, y, k, ramp("#2c3440", 0.4)); }
          d.blob(robe, [[26, 40], [40, 38], [44, 70], [36, 81], [16 - s, 81], [22, 60]]); },
        mid: (d) => { G.skirt(d, robe, { hem: 81, flare: 6, folds: 5, trim: gold }); },
        body: (d) => { G.belt(d, C.rope); G.strap(d, R.leather, { w: 3 }); G.strap(d, R.leather, { w: 3, back: true }); const { cx, waist } = d.r; d.poly(ramp("#d8c078", 0.5), [[cx + 1, 38], [cx + 5, 38], [cx + 8, 78], [cx + 1, 78]], flat); for (const y of [54, 62, 70]) d.oval(gold, cx + 4, y, 1.4, 1.4, flat); G.key(d, cx - 5, waist + 3, 10, gold); G.soil(d, C.soot, 66, 81, 6, 0.5); },
        hat: (d) => { const { hx, hy } = d.r; for (const [x, y] of [[-5, 1], [-5.4, 4], [-4, 7]] as P[]) d.oval(d.l.hair, hx + x, hy + y, 2, 2, flat); d.dots("#ffffff", [at(hx), at(hy)], [at(hx + 4), at(hy)]).dots(C.soot[1], [at(hx + 1), at(hy + 2)], [at(hx + 4), at(hy + 2)]); d.oval(gold, hx - 1, hy - 9, 7, 1.6, flat); } });
    }
    // He has built the end of the year, and stands in front of it.
    case "daykeeper": {
      const [robe, gold, dial] = [ramp("#2c3a58", 0.45), ramp("#c49c48", 0.65), ramp("#c8bc9c", 0.45)];
      return dress(look("#c4b4a8", { hair: "#dcd8d4", beard: 0, style: 1, race: "elf" }), { rig: { cx: 34, hip: 51, waist: 42, sh: 30, sw: 6.4, ww: 4.6, hw: 6, hx: 37, hy: 21, hr: 4.8, hh: 7, arm: 4.2, hand: [20, -5], off: [-14, -2] }, cloth: robe, long: true, bell: 5, sleeve: robe, arms: { kind: "needle", metal: gold, trim: gold, size: 1.35 },
        back: (d) => { // Thirteen hours on it, and one hand.
          const [x, y, r] = [29, 25, 23]; const ring = (o: number, i: number) => ellipse(d.mask(), x, y, o, o).cut(ellipse(d.mask(), x, y, i, i)); d.fill(ring(r, r - 5), dial, { round: 2 }); d.fill(ring(r - 5, r - 6.4), gold, flat); d.fill(ring(r + 1, r - 0.6), gold, flat);
          for (let i = 0; i < 13; i++) { const a = (i * Math.PI * 2) / 13 - Math.PI / 2; const [c, s] = [Math.cos(a), Math.sin(a)]; d.limb(i ? C.soot : C.red, [[x + c * (r - 4), y + s * (r - 4), 1.6], [x + c * (r - 1.4), y + s * (r - 1.4), 1.6]], mark); }
          for (const a of [-2.3, -0.4, 2.6]) d.limb(gold, [[x, y, 1.6], [x + Math.cos(a) * (r - 6), y + Math.sin(a) * (r - 6), 1.6]], flat);
          G.cape(d, ramp("#1e2840", 0.4), { hem: 81, wide: 5, blow: 2 }); },
        mid: (d) => { G.skirt(d, robe, { hem: 81, flare: 6, folds: 5, trim: gold }); },
        body: (d) => { const { cx, sh, waist } = d.r; G.mantle(d, ramp("#566a8c", 0.45), { low: 9, wide: 2, trim: gold }); G.belt(d, gold, gold); d.chain(gold, [cx - 5, waist + 2], [cx + 1, waist + 9], [cx + 6, waist + 2]); d.oval(dial, cx + 1, waist + 11, 2.6, 2.6, { round: 1 }); void sh; },
        carry: (d, x, y) => { d.poly(ramp("#9cb8c4", 0.7), [[x - 4, y - 9], [x + 4, y - 9], [x + 0.6, y - 1], [x + 4, y + 7], [x - 4, y + 7], [x - 0.6, y - 1]], flat); d.poly(R.snow, [[x - 3, y + 7], [x, y + 3], [x + 3, y + 7]], mark); d.box(gold, x - 5, y - 11, 11, 2, flat); d.box(gold, x - 5, y + 7, 11, 2, flat); },
        hat: (d) => { const { hx, hy } = d.r; d.dots("#d8f0ff", [at(hx), at(hy)], [at(hx + 4), at(hy)]); d.limb(gold, [[hx - 6, hy - 4, 1.4], [hx + 5, hy - 5, 1.4]], flat); d.oval(gold, hx + 4.6, hy, 2.2, 2.2, flat); d.dots("#e8f8ff", [at(hx + 4), at(hy)], [at(hx + 5), at(hy)]); } });
    }
    // White, and never once worn. It was made for whoever is next.
    case "chosen": {
      const [white, gold, cape] = [ramp("#c8ccd0", 0.6), ramp("#dcae44", 0.7), ramp("#7c2430", 0.45)];
      return dress(look("#d8b090"), { rig: { cx: 32, hip: 52, waist: 43, sh: 26, sw: 12, ww: 7, hw: 8, hx: 36, hy: 17, hr: 6, hh: 7.6, leg: 7, arm: 7, gait: 18, hand: [24, 2], off: [-18, 5] }, cloth: white, legs: white, boots: white, bootTall: 18, sleeve: white, glove: white, noHair: true, noEars: true, noFace: true, arms: { kind: "greatsword", metal: ramp("#e4ecf4", 0.7), trim: gold, fist: white, fistSize: 2.6, size: 1.12, tilt: 5 },
        back: (d) => { G.cape(d, cape, { hem: 81, wide: 10, blow: 4 }); },
        mid: (d) => { G.skirt(d, white, { hem: 66, flare: 3, open: true, folds: 4, trim: gold }); d.poly(cape, [[29, 46], [37, 46], [38, 74], [28, 74]]); d.seam(gold[3], [28, 73], [38, 73]); },
        body: (d) => { G.plate(d, white, gold, { tasset: 5 }); const { cx, sh } = d.r; // The first place on the list, beaten into his chest.
          for (let i = 0; i < 13; i++) { const a = (i * Math.PI * 2) / 13 - Math.PI / 2; d.limb(gold, [[cx + 1 + Math.cos(a) * 3, sh + 9 + Math.sin(a) * 3, 1.4], [cx + 1 + Math.cos(a) * 6.4, sh + 9 + Math.sin(a) * 6.4, 1]], flat); } d.oval(gold, cx + 1, sh + 9, 2.6, 2.6, { round: 1 }); G.belt(d, gold, gold); },
        hat: (d) => { const { hx, hy } = d.r; H.helm(d, "great", white, gold); for (const k of [-1, 1]) for (const [i, l] of [[0, 15], [3, 12], [6, 8]]) d.poly(white, [[hx + k * 6, hy - 3 + i], [hx + k * (10 + i * 0.4), hy - 3 - l], [hx + k * 8.4, hy + i]], flat); d.poly(cape, [[hx - 2, hy - 8], [hx + 1, hy - 17], [hx + 3, hy - 8]], flat); d.dots("#fff0c0", [at(hx + 1), at(hy - 1)], [at(hx + 4), at(hy - 1)]); },
        over: (d) => G.pauldron(d, white, -1, 4, gold), front: (d) => { G.pauldron(d, white, 1, 3.4, gold); } });
    }
    // He held one, and put it down. His hands have not found out.
    case "oldBearer": {
      const [coat, iron] = [cloth("#3e4450"), ramp("#58626c", 0.5)];
      return figure(look("#7c8c90", { hair: "#98a4a8" }), { cx: 32, hip: 52, waist: 43, sh: 23, sw: 13, ww: 9, hw: 10, hx: 38, hy: 18, hr: 6, hh: 7.6, leg: 7, arm: 7, gait: 18, hand: [21, -1], off: [13, 5] }, (d) => {
        const { cx, hx, hy, off, hand } = d.r; const s = d.stride * 2;
        d.fill(fray(blob(d.mask(), [cx - 13, 26], [cx, 20], [cx + 13, 28], [cx + 14, 64], [cx + 10, 78], [cx - 18 - s, 79], [cx - 18, 50]), 4, 4, 2), G.flat(coat, 1).map((c, i) => (i ? c : coat[0])) as Ramp);
        for (const k of [-1, 1]) { const f = cx + k * (8 + d.stride * 3); d.limb(C.soot, [[cx + k * 5, 52, 8], [f, 78, 6]]); d.poly(C.soot, [[f - 4, 77], [f + 3, 77], [f + 7, GROUND], [f - 4, GROUND]], flat); }
        d.limb(coat, [[cx + 4, 30, 8], [cx + 8, 44, 6], [off[0] - 4, off[1], 6]]);
        G.skirt(d, coat, { hem: 76, flare: 5, open: true, torn: 6, folds: 4 }); d.blob(coat, [[cx - 14, 32], [cx - 8, 22], [cx + 6, 21], [cx + 14, 30], [cx + 9, 45], [cx - 9, 45]]);
        // Where it was.
        d.blob(ramp(PIT), [[cx - 6, 29], [cx + 4, 28], [cx + 8, 35], [cx + 4, 44], [cx - 3, 43], [cx - 8, 36]], { ...mark, edge: true }); for (const y of [32, 36, 40]) d.limb(R.bone, [[cx - 7, y, 1.4], [cx, y + 1.4, 1.4], [cx + 7, y - 1, 1.4]], { ...flat, edge: false }); d.oval(ramp("#2c6464"), cx + 1, 37, 2, 2.4, mark);
        G.belt(d, R.leather, iron);
        for (const k of [-1, 1]) for (const [x, y] of [[10, -11], [15, -7], [18, -1]] as P[]) d.limb(iron, [[cx + k * x * 0.6, 27, 3], [cx + k * x, 24 + y, 1.6]], flat); d.limb(iron, [[cx - 14, 27, 4], [cx, 31, 4], [cx + 14, 26, 4]], { round: 2 });
        H.face(d); d.fill(fray(blob(d.mask(), [hx - 8, hy + 12], [hx - 8, hy - 3], [hx - 3, hy - 9], [hx + 3, hy - 9], [hx + 2, hy - 6], [hx - 3, hy - 3], [hx - 4, hy + 12]), 4, 2), d.l.hair, { grain: 0.2 }); for (const [x, w] of [[-2, 4], [3.6, 3]]) d.poly(ramp(PIT), [[hx + x, hy - 2], [hx + x + w, hy - 1.4], [hx + x + w - 0.6, hy + 1.6], [hx + x + 0.6, hy + 1.6]], mark);
        d.fill(fray(blob(d.mask(), [hx - 4, hy + 3], [hx + 1, hy + 4.6], [hx + 7, hy + 4.6], [hx + 7, hy + 12], [hx + 2, hy + 27], [hx - 3, hy + 14]), 6, 3), d.l.hair, { grain: 0.2 });
        d.limb(coat, [[cx + 12, 31, 9], [cx + 17, 42, 7], [hand[0] - 5, hand[1] + 1, 7]]);
        // Held out, the size of a flame apart.
        for (const [x, y, k] of [[off[0], off[1], 1], [hand[0], hand[1], -1]] as [number, number, number][]) { d.oval(d.l.skin, x, y, 3.4, 2.6, flat); for (const i of [0, 2, 4]) d.limb(d.l.skin, [[x + i, y, 1.6], [x + 3 + i, y - 5 - k, 1.2]], flat); }
        d.shine(hand[0] + 4, hand[1] - 6, 9, "#4c9c94", 0.5); rime(d, 20, 80, 5, 0.4);
      });
    }
    // One voice, and too many mouths to have it.
    case "choir": {
      const robes = ["#2c2836", "#38303c", "#303844", "#3c3440"].map((c) => ramp(c, 0.35)); const pale = ramp("#a8b4b4", 0.4);
      return figure(look("#a8b4b4"), { hand: [16, 0] }, (d) => {
        const s = d.stride;
        const one = (x: number, y: number, k: number, i: number) => {
          const c = robes[i % 4]; d.fill(fray(blob(d.mask(), [x - 7 * k, y + 8 * k], [x - 4 * k, y - 4 * k], [x + 4 * k, y - 4 * k], [x + 8 * k, y + 8 * k], [x + 10 * k, 81], [x - 10 * k - s, 81]), 3, i + 3), c); d.seam(c[0], [x, y + 9 * k], [x + 1, 80]);
          d.blob(c, [[x - 5.4 * k, y + 5 * k], [x - 5.6 * k, y - 4 * k], [x - k, y - 8.4 * k], [x + 4.6 * k, y - 5 * k], [x + 5.6 * k, y + 4 * k]]); d.oval(pale, x + 1.4 * k, y, 3.4 * k, 4.4 * k, flat);
          // They have shut their eyes for the high part.
          d.dots(PIT, [at(x), at(y - 1)], [at(x + 3 * k), at(y - 1)]); d.oval(ramp(PIT), x + 1.6 * k, y + 2 * k, 1.3 * k, 1.9 * k, mark); d.dots("#7fe0cc", [at(x + 1.6 * k), at(y + 2 * k)]);
        };
        for (const [x, y, k] of [[25, 20, 0.86], [45, 17, 0.86], [35, 12, 0.9], [13, 32, 0.92], [56, 30, 0.92], [24, 34, 1], [44, 33, 1], [34, 27, 1], [10, 50, 1.04], [60, 49, 1.04], [22, 53, 1.1], [48, 52, 1.1], [35, 46, 1.16]].map((q, i) => [...q, i])) one(x, y, k, Math.round(x + y));
        for (const [x, y, k] of [[18, 66, -1], [52, 65, 1], [36, 62, 1]]) { d.limb(pale, [[x, y, 2.4], [x + 3 * k, y - 4, 1.8]], flat); for (const i of [0, 2]) d.limb(pale, [[x + 3 * k + i, y - 4, 1.2], [x + 4 * k + i, y - 7, 1]], flat); }
        rime(d, 4, 80, 5, 0.25);
      });
    }
    // Your own. She walked for two days.
    case "her": {
      const l = lookOf(COMPANY.aeris);
      const o = COMPANY_DRESS.aeris(l);
      const f = dress({ ...l, eyes: "#e8fff8" }, { ...o, front: undefined, rig: { ...o.rig, hand: [17, -3], off: [13, 2] }, hat: (d) => { o.hat!(d); const { hx, hy } = d.r; d.dots("#f0fffa", [at(hx), at(hy)], [at(hx + 4), at(hy)]).dots("#7fe0cc", [at(hx), at(hy + 1)], [at(hx + 4), at(hy + 1)]); },
        over: (d) => { o.over!(d); const { cx, sh, waist } = d.r; d.limb(R.blood, [[cx - 6, sh + 2, 2.6], [cx + 1, sh + 9, 3], [cx + 6, waist + 4, 1.4]], mark); for (const [x, y] of [[2, 13], [3, 19], [1, 25]] as P[]) d.dots(R.blood[1], [at(cx + x), at(sh + y)], [at(cx + x), at(sh + y + 1)]); rime(d, 10, 80, 5, 0.3); } });
      const drain = (p: Px) => { p.each((_, __, [r, g, b]) => { const v = r * 0.3 + g * 0.55 + b * 0.15; return [r * 0.45 + v * 0.35, g * 0.45 + v * 0.42 + 4, b * 0.45 + v * 0.5 + 12]; }); return p; };
      return { ...f, body: drain(f.body), step: drain(f.step) };
    }
    // As high as the trees, and it has not made up its mind.
    case "fear": {
      const [dark, less, pale] = [ramp("#221c30", 0.4), ramp("#30283e", 0.4), ramp("#8ca0a4", 0.45)];
      return figure(look("#8ca0a4"), { hand: [18, 0] }, (d) => {
        const s = d.stride * 2;
        d.fill(fray(blob(d.mask(), [20, 24], [30, 8], [44, 10], [54, 26], [58, 52], [68, 80], [4 - s, 80], [14, 52]), 5, 4, 2), dark);
        // Arms, or a crown, or a tree.
        for (const [x0, y0, x1, y1, x2, y2] of [[28, 14, 20, 6, 16, 1], [30, 12, 29, 4, 32, 0], [42, 13, 48, 5, 46, 0], [46, 16, 56, 9, 61, 3], [22, 20, 12, 15, 6, 8], [50, 24, 62, 20, 68, 13]]) { d.limb(dark, [[x0, y0, 4], [x1, y1, 2.6], [x2, y2, 1.4]]); d.limb(less, [[x1, y1, 1.8], [x1 + (x1 > 36 ? 4 : -4), y1 - 1, 1]], flat); }
        for (const [x, y, c] of [[24, 40, 1], [42, 46, 0], [30, 60, 1], [50, 66, 0], [16, 68, 1]]) d.fill(fray(blob(d.mask(), [x - 9, y + 4], [x, y - 9], [x + 9, y + 2], [x + 6, y + 14], [x - 6, y + 15]), 6, x), c ? less : dark, { grain: 0.1 });
        const face = (x: number, y: number, k: number) => { d.oval(pale, x, y, 4 * k, 5.4 * k, flat); for (const e of [-1.6, 1.8]) d.oval(ramp(PIT), x + e * k, y - 0.8 * k, 1.1 * k, 1.5 * k, mark); d.oval(ramp(PIT), x + 0.2, y + 2.8 * k, 1.1 * k, 1.8 * k, mark); };
        face(37, 23, 1.5); face(25, 36, 0.9); face(49, 38, 1); face(38, 49, 0.8); face(20, 56, 1); face(55, 58, 0.9);
        // The long head of a wolf, coming out of the side of it.
        d.poly(less, [[50, 44], [60, 42], [70, 47], [69, 49], [60, 51], [51, 52]]); d.poly(less, [[52, 44], [51, 37], [57, 43]], flat); d.dots("#a8fff0", [58, 45]).dots(R.bone[4], [62, 50], [65, 49], [68, 49]);
        for (const [x, y, k] of [[10, 44, -1], [61, 33, 1], [31, 70, -1], [46, 74, 1], [66, 64, 1]]) { d.limb(dark, [[x - k * 9, y + 5, 4], [x, y, 2.6]]); d.oval(pale, x, y, 2, 1.8, flat); for (const i of [-2, 0, 2]) d.limb(pale, [[x, y + i * 0.5, 1.3], [x + k * 5, y + i * 1.3 - 1, 1]], flat); }
        for (const [x, y] of [[31, 32], [43, 30], [33, 44], [46, 50], [27, 48], [44, 61], [14, 62], [36, 66], [58, 70], [24, 26]] as P[]) d.dots("#a8fff0", [x, y], [x + 2, y]);
        d.dots("#f0fffa", [35, 22], [40, 22]); d.shine(37, 22, 20, "#7fe0cc", 0.35);
      });
    }
    // Forty, red in the beard, and nobody left in there.
    case "you": {
      const l = lookOf({ look: packFace("sellsword", [0, 0, 4, 0, 0, 2, 1, 1, 0]), race: "human", cls: "warrior" });
      const f = dress(l, KEEPER_DRESS.sellsword(l));
      return { ...f, body: gilded(f.body), step: gilded(f.step), weapon: f.weapon && gilded(f.weapon) };
    }
    // Himself, without the shield. The gloves are not gloves.
    case "lucan": {
      const l = lookOf(COMPANY.lucan); const black = ramp("#221e2a", 0.5);
      const o = COMPANY_DRESS.lucan(l);
      return dress(l, { ...o, glove: black, offGlove: black, cuff: undefined, sleeve: black, offSleeve: black, hat: (d) => { o.hat!(d); const { hx, hy, sh } = d.r; d.dots("#7fe0cc", [at(hx), at(hy)], [at(hx + 4), at(hy)]); for (const [x1, y1, x2, y2] of [[-3, 6, -1, 3], [1, 8, 2, 5], [4, 7, 5, 4]]) d.seam(black[1], [hx + x1, sh - 4 + y1 * 0.3], [hx + x2, hy + y2]); }, arms: { ...o.arms, metal: ramp("#5c6470", 0.6), size: 1.1 } });
    }
    case "door": return still(door());
  }
  return enemyFigure("goblin");
}
const still = (p: Px): Figure => ({ body: p, step: p, hand: [36, 48], grip: [0, 0] });

/** Our own front door, seen from the side they come from. On the last night it opens: then the wall with the hall behind it is one picture, and what hangs in it another, on its hinge at the left. */
export function door(part?: "wall" | "leaf"): Px {
  const p = new Px(DOLL_W, DOLL_H);
  const d = new Pen(p, rigOf("human", false), look("#808080"));
  const [stone, plank, iron] = [ramp("#5c5860", 0.35), ramp("#5c3e2c", 0.35), ramp("#5c646c", 0.45)];
  if (part !== "leaf") {
    d.box(ramp("#3c2a22"), 6, 12, 60, 70);
    for (const x of [6, 60]) for (let i = 0; i < 7; i++) d.box(stone, x - (i % 2), 13 + i * 10, 7 + (i % 2), 9, { round: undefined, depth: 2, grain: 0.15, seed: i + x });
    d.poly(stone, [[3, 18], [5, 9], [67, 9], [69, 18]], { round: undefined, depth: 2, grain: 0.12 }); for (const x of [18, 31, 41, 54]) d.seam(stone[0], [x, 10], [x, 17]);
    d.box(R.fire, 13, 19, 46, 63, mark); // The hall behind it, through every crack.
  }
  if (part === "wall") {
    // Nothing of the room can be seen. It is only light in there, whiter towards the middle of it.
    for (const [x, y, w, h, c] of [[16, 22, 40, 60, "#ffb850"], [20, 27, 32, 55, "#ffd890"], [26, 35, 20, 47, "#fff2d0"]] as [number, number, number, number, string][]) d.box(ramp(c, 0.02), x, y, w, h, flat);
    return p.outline();
  }
  for (let i = 0; i < 6; i++) { const m = rect(d.mask(), 13 + i * 8 - (i > 2 ? 1 : 0), 20, i % 2 ? 7 : 6.6, 60); for (let y = 20; y < 80; y++) if (noise(i, y >> 1, 3) > 0.86) m.set(13 + i * 8 - (i > 2 ? 1 : 0), y, 0); d.fill(m, plank, { round: undefined, depth: 1, grain: 0.22, seed: i, rim: false, edge: false }); }
  for (const y of [26, 70]) { d.box(iron, 13, y, 45, 5, flat); for (const x of [17, 27, 37, 47, 55]) d.dots(iron[4], [x, y + 2]).dots(iron[0], [x + 1, y + 3]); }
  // Somebody has taken the bar off.
  if (!part) { d.poly(ramp("#7c5a3c", 0.4), [[8, 45], [64, 43], [64, 52], [8, 54]], { round: 1, grain: 0.15 }); for (const x of [14, 53]) d.poly(iron, [[x, 40], [x + 5, 40], [x + 5, 57], [x, 57]], { round: 2 }); }
  d.poly(R.fire, [[33, 32], [39, 32], [39, 37], [33, 37]], flat); d.line(iron, 36, 32, 36, 37, 1); // The grating
  for (const [x, y] of [[21, 60], [22, 61], [23, 63], [24, 64], [44, 34], [43, 35], [42, 37]] as P[]) d.dots(plank[0], [x, y]).dots(R.fire[2], [x, y + 1]);
  if (!part) p.shine(36, 82, 26, R.fire[2], 0.5);
  return p.outline();
}
