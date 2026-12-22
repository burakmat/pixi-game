import { C, R } from "./palette";
import { blob, ellipse, limb, Mask, poly, Px, ramp, rect, type Paint, type Ramp } from "./px";

type P = [number, number];
const flatten = (c: Ramp, i: number): Ramp => [c[i], c[i], c[i], c[i], c[i]];
/** Weapons are drawn upright and held near the middle, on a canvas of their own that the scene can swing. */
const W = 64;
const H = 116;
const GRIP: P = [26, 74];

export interface Arms {
  kind: string;
  metal?: Ramp;
  /** Bindings, ribbons, glass. */
  trim?: Ramp;
  wood?: Ramp;
  /** The hand that holds it, so it never floats. */
  fist?: Ramp;
  fistSize?: number;
  /** From the hand down to the ground, and how big the bearer is next to a human. */
  low?: number;
  size?: number;
  /** Degrees forward of upright. */
  tilt?: number;
}
export interface Held {
  px: Px;
  grip: P;
}

export function weaponPx(o: Arms): Held {
  const p = new Px(W, H);
  const [gx, gy] = GRIP;
  const metal = o.metal ?? R.steel;
  const trim = o.trim ?? C.brass;
  const wood = o.wood ?? R.wood;
  const k = o.size ?? 1;
  const low = o.low ?? 30;
  let turn = ((o.tilt ?? 0) * Math.PI) / 180;
  /** Local space: the hand is 0,0, up is minus. */
  const at = (x: number, y: number): P => [gx + x * Math.cos(turn) - y * Math.sin(turn), gy + x * Math.sin(turn) + y * Math.cos(turn)];
  const put = (m: Mask, c: Ramp, q: Paint = {}) => void p.paint(m, c, { depth: 1, edge: true, ...q });
  const shape = (c: Ramp, pts: P[], q?: Paint) => put(poly(p.mask(), ...pts.map(([x, y]) => at(x, y))), c, q);
  const soft = (c: Ramp, pts: P[], q?: Paint) => put(blob(p.mask(), ...pts.map(([x, y]) => at(x, y))), c, q);
  const rod = (c: Ramp, pts: [number, number, number][], q?: Paint) => put(limb(p.mask(), ...pts.map(([x, y, w]) => [...at(x, y), w] as [number, number, number])), c, q);
  const ball = (c: Ramp, x: number, y: number, rx: number, ry = rx, q?: Paint) => put(ellipse(p.mask(), ...at(x, y), rx, ry), c, q);
  const spot = (c: Ramp[number] | string, ...pts: P[]) => void p.dots(c, ...pts.map(([x, y]) => at(x, y)));
  const flame = (x: number, y: number, s = 1, c: Ramp = R.fire) => {
    soft(c, [[x - 2.4 * s, y], [x - 2 * s, y - 3 * s], [x + 0.6 * s, y - 8 * s], [x + 1.4 * s, y - 4 * s], [x + 2.4 * s, y - 1 * s], [x, y + 1.6 * s]], { depth: 0, rim: false });
    soft(c.map(() => c[4]) as Ramp, [[x - 1 * s, y], [x, y - 4 * s], [x + 1 * s, y]], { depth: 0, rim: false, edge: false });
  };
  const lantern = (x: number, y: number, s = 1, glass: Ramp = R.fire) => {
    ball(R.iron, x, y - 4 * s, 1.4 * s, 1.4 * s);
    shape(R.iron, [[x - 3 * s, y - 2 * s], [x, y - 5 * s], [x + 3 * s, y - 2 * s]]);
    put(rect(p.mask(), at(x, y)[0] - 3 * s, at(x, y)[1] - 2 * s, Math.round(6 * s), Math.round(7 * s)), glass, { depth: 0 });
    put(rect(p.mask(), at(x, y)[0] - 1, at(x, y)[1], 2, Math.round(3 * s)), [glass[4], glass[4], glass[4], glass[4], glass[4]], { depth: 0, rim: false, edge: false });
    put(rect(p.mask(), at(x, y)[0] - 3.4 * s, at(x, y)[1] + 5 * s, Math.round(7 * s), 1), R.iron, { depth: 0, edge: false });
    for (const i of [-3 * s, 2.6 * s]) put(rect(p.mask(), at(x, y)[0] + i, at(x, y)[1] - 2 * s, 1, Math.round(7 * s)), R.iron, { depth: 0, edge: false });
  };
  const pole = (up: number, w = 2, c = wood) => rod(c, [[0, low - 1, w], [0, -up, w]]);
  /** A blade with a lit edge and a dark one. */
  const blade = (len: number, w: number, guard: number, q: { from?: number; point?: number } = {}) => {
    const f = q.from ?? -3;
    rod(R.leather, [[0, 4 * k, 2], [0, f, 2]]);
    ball(trim, 0, 5 * k, 1.4, 1.4);
    shape(metal, [[-w, f], [-w * 0.9, f - len + (q.point ?? 4)], [0, f - len], [w * 0.9, f - len + (q.point ?? 4)], [w, f]], { depth: 0 });
    shape([metal[1], metal[1], metal[1], metal[1], metal[1]], [[0.4, f], [0.4, f - len + 3], [w, f - len + (q.point ?? 4)], [w, f]], { depth: 0, rim: false, edge: false });
    rod([metal[4], metal[4], metal[4], metal[4], metal[4]], [[-w * 0.8, f - 1, 1], [-w * 0.75, f - len + (q.point ?? 4), 1]], { depth: 0, rim: false, edge: false });
    if (guard) rod(trim, [[-guard, f, 2], [guard, f, 2]]);
  };
  const axeHead = (y: number, s: number, c = metal) => {
    shape(c, [[1, y - 3 * s], [4 * s, y - 4 * s], [7 * s, y - 9 * s], [9.4 * s, y - 5 * s], [10 * s, y], [9 * s, y + 5 * s], [6 * s, y + 9 * s], [5 * s, y + 4 * s], [1, y + 2.4 * s]], { round: 1 });
    rod([c[4], c[4], c[4], c[4], c[4]], [[7.4 * s, y - 8 * s, 1], [9.6 * s, y - 3 * s, 1], [9.6 * s, y + 2 * s, 1], [6.6 * s, y + 8 * s, 1]], { depth: 0, rim: false, edge: false });
  };

  switch (o.kind) {
    // ---- what the shops sell ----
    case "sword": blade(27 * k, 1.5 * k, 4 * k); break;
    case "greatsword": blade(42 * k, 2.7 * k, 6.6 * k, { from: -5 }); break;
    case "dagger": blade(13 * k, 1.5, 2.6); break;
    case "axe": rod(wood, [[0, 12 * k, 2], [0, -24 * k, 2]]); axeHead(-19 * k, k); break;
    case "hammer":
      rod(wood, [[0, 12 * k, 2], [0, -22 * k, 2]]);
      shape(metal, [[-6 * k, -25 * k], [6 * k, -26 * k], [7 * k, -24 * k], [7 * k, -18 * k], [6 * k, -16 * k], [-6 * k, -17 * k]], { round: 2 });
      shape(trim, [[-1.6, -27 * k], [1.6, -27 * k], [1.6, -15 * k], [-1.6, -15 * k]]);
      break;
    case "staff":
      pole(28 * k);
      rod(wood, [[0, -26 * k, 2], [-4, -31 * k, 2], [-3, -37 * k, 1.4]]);
      rod(wood, [[0, -26 * k, 2], [4, -31 * k, 2], [3, -36 * k, 1.4]]);
      ball(o.metal ?? R.fire, 0, -33 * k, 2.6, 3, { depth: 1 });
      break;
    case "lastcandle":
      pole(24 * k); shape(C.brass, [[-5, -26 * k], [5, -26 * k], [3, -23 * k], [-3, -23 * k]]);
      put(rect(p.mask(), at(0, -36 * k)[0] - 2, at(0, -36 * k)[1], 4, 10 * k), C.linen); flame(0, -38 * k, 1.1, R.cold);
      break;
    case "tome":
      shape(metal, [[-6, -9], [6, -10], [7, 5], [-5, 6]], { round: 1 });
      shape(C.paper, [[6, -9], [7.4, -9], [8, 4.4], [7, 5]], { depth: 0 });
      rod(trim, [[-4, -8, 1], [-3.4, 4.4, 1]], { depth: 0, edge: false }); ball(trim, 1.4, -3, 2, 2);
      break;
    case "censer":
      rod(wood, [[0, 8, 2], [0, -20 * k, 2]]); rod(trim, [[0, -20 * k, 2], [7, -22 * k, 2]]);
      for (const i of [0, 1, 2, 3, 4]) spot(trim[i % 2 ? 1 : 4], [7, -20 * k + i]);
      ball(trim, 7, -11 * k, 3.6, 3.6, { round: 2 }); spot(R.fire[3], [5.6, -11 * k], [7.6, -11 * k], [9, -11 * k]); spot(R.fire[4], [6.6, -12.4 * k]);
      break;
    // ---- somebody's own ----
    case "mattock":
      rod(wood, [[0, 14 * k, 2.4], [0, -24 * k, 2.4]]);
      soft(metal, [[-9, -18 * k], [-4, -24 * k], [0, -25.4 * k], [4, -25 * k], [10, -20 * k], [11, -18 * k], [4, -21.4 * k], [-4, -20.6 * k]], { depth: 1 });
      break;
    case "cleaver":
      rod(R.leather, [[0, 7 * k, 2.6], [0, -5, 2.6]]);
      shape(metal, [[-2 * k, -5], [-3 * k, -9 * k], [-3 * k, -33 * k], [7 * k, -36 * k], [8 * k, -30 * k], [7.4 * k, -24 * k], [6.4 * k, -22 * k], [7.8 * k, -19 * k], [7.4 * k, -10 * k], [3 * k, -5]], { round: 1 });
      rod([metal[4], metal[4], metal[4], metal[4], metal[4]], [[6.6 * k, -35 * k, 1.6], [7.4 * k, -29 * k, 1.6], [6.8 * k, -24 * k, 1.4]], { depth: 0, rim: false, edge: false });
      rod([metal[4], metal[4], metal[4], metal[4], metal[4]], [[7.2 * k, -18 * k, 1.6], [6.6 * k, -10 * k, 1.6]], { depth: 0, rim: false, edge: false });
      rod(flatten(metal, 1), [[1.6 * k, -34 * k, 1], [1.6 * k, -9 * k, 1]], { depth: 0, rim: false, edge: false });
      ball(ramp("#1a1018"), -0.6 * k, -31 * k, 1, 1, { depth: 0, edge: false });
      break;
    case "maul":
      rod(wood, [[0, 12, 2.6], [0, -20, 2.6]]);
      shape(metal, [[-8, -29], [8, -29], [9, -27], [9, -18], [8, -16], [-8, -16], [-9, -18], [-9, -27]], { round: 1 });
      for (const x of [-6, 6]) shape(trim, [[x - 1, -29], [x + 1, -29], [x + 1, -16], [x - 1, -16]], { depth: 1 });
      break;
    case "wardenblade":
      blade(48, 2.2, 0, { from: -9, point: 9 });
      rod(trim, [[-5, -12, 1.6], [-2, -9, 2], [2, -9, 2], [5, -12, 1.6]]); rod(R.leather, [[0, 9, 2], [0, -8, 2]]); ball(trim, 0, 10, 1.4, 1.8);
      break;
    case "charred":
      pole(26, 2, C.soot); rod(C.soot, [[0, -24, 2], [-4, -30, 1.6], [-2, -35, 1]]); rod(C.soot, [[0, -24, 2], [5, -29, 1.6], [3, -35, 1]]);
      spot(R.fire[2], [0, -14], [0, -19], [-1, -22], [0, -9]); flame(0.6, -29, 1.35);
      break;
    case "distaff": {
      pole(30, 1.6, C.horn);
      const ring = ellipse(p.mask(), ...at(0, -37), 6, 7).cut(ellipse(p.mask(), ...at(0, -37), 4, 5));
      put(ring, trim, { depth: 1 });
      rod(C.frost, [[0, -43, 1], [0, -38, 1]], { depth: 0, edge: false }); ball(o.metal ?? R.cold, 0, -36, 1.4, 1.8);
      for (const [x, y] of [[-5, -31], [5, -31]] as P[]) rod(C.linen, [[x, y, 1], [x + (x > 0 ? 1 : -1), y + 9, 1]], { depth: 0 });
      break;
    }
    case "book":
      shape(C.hide, [[-9, -8], [0, -5], [9, -9], [10, 3], [0, 6.4], [-8, 4]], { round: 1 });
      shape(C.paper, [[-8, -10], [0, -7], [0, 4], [-7, 2]], { depth: 1 }); shape(C.paper, [[0, -7], [8, -11], [9, 1], [0, 4]], { depth: 1 });
      for (const y of [-6, -4, -2]) { rod(C.wool, [[-6, y, 1], [-2, y + 1.4, 1]], { depth: 0, rim: false, edge: false }); rod(C.wool, [[2, y + 0.6, 1], [7, y - 1.6, 1]], { depth: 0, rim: false, edge: false }); }
      break;
    case "poker":
      pole(24, 1.8, R.iron); rod(R.iron, [[0, -24, 1.8], [0, -30, 1.4]]); rod(R.iron, [[0, -23, 1.8], [5, -25, 1.8], [6, -29, 1.4]]);
      spot(R.fire[2], [0, -26], [0, -27]); spot(R.fire[4], [0, -29], [0, -30], [6, -28], [6, -29]); rod(C.brass, [[-2.4, low - 6, 1.6], [2.4, low - 6, 1.6]]);
      break;
    case "root":
      rod(C.hide, [[-1, low - 1, 2], [1, 6, 2.6], [-1.4, -8, 2.6], [1, -20, 3], [-1, -28, 3]]);
      for (const [x, y, w] of [[-7, -36, 1.2], [-3, -40, 1.2], [3, -38, 1.4], [8, -33, 1.2]]) rod(C.hide, [[-0.6, -26, 2.4], [x * 0.7, -30, 1.8], [x, y, w]]);
      ball(R.bone, 7, -20, 3, 2.6); shape(R.bone, [[5.4, -18], [8.6, -18], [8, -15], [6, -15]]); spot("#1a1018", [6, -20], [8, -20]); rod(C.rope, [[6.6, -31, 1], [7, -23, 1]], { depth: 0 });
      spot(ramp("#8cc06c")[3], [-1, -22], [0, -12], [1, -4]);
      break;
    case "fork":
      pole(20, 1.8, C.slate); rod(metal, [[0, -19, 2], [-4, -24, 2], [-4, -46, 1.6]], { depth: 1 }); rod(metal, [[0, -19, 2], [4, -24, 2], [4, -46, 1.6]], { depth: 1 }); ball(trim, 0, -18, 2, 2);
      break;
    case "clapper":
      rod(R.iron, [[0, 6, 2], [0, -20, 2.4]]); ball(R.iron, 0, -23, 4, 4.6, { round: 2 }); rod(R.iron, [[0, -27, 2], [0, -30, 1.6]]);
      { const eye = ellipse(p.mask(), ...at(0, 8), 2.6, 2.6).cut(ellipse(p.mask(), ...at(0, 8), 1, 1)); put(eye, R.iron); }
      break;
    case "bottles":
      pole(22); rod(wood, [[-6, -22, 2], [8, -24, 2]]);
      for (const [x, y, c] of [[-5, -15, C.moss], [3, -16, R.blood], [8, -17, ramp("#3c6cb0", 0.8)]] as [number, number, Ramp][]) { rod(C.rope, [[x, y - 7, 1], [x, y - 3, 1]], { depth: 0 }); shape(c, [[x - 1, y - 4], [x + 1, y - 4], [x + 1, y - 2], [x + 2.4, y], [x + 2.4, y + 5], [x - 2.4, y + 5], [x - 2.4, y], [x - 1, y - 2]], { round: 2 }); }
      break;
    case "stick":
      rod(wood, [[0, low - 1, 2.4], [0.6, 0, 2.6], [-0.4, -8, 3]]); soft(wood, [[-3, -8], [-2, -12], [2, -13], [4, -10], [2, -7]]);
      for (const y of [3, 6, 9]) shape(C.red, [[-1.6, y], [2, y], [2, y + 1], [-1.6, y + 1]], { depth: 0 });
      break;
    case "paddle":
      pole(6, 2.4); shape(wood, [[-1.4, -5], [-5, -10], [-5, -32], [-3.4, -34], [3.4, -34], [5, -32], [5, -10], [1.4, -5]], { round: 1 });
      for (const y of [-14, -19, -24, -29]) rod([wood[1], wood[1], wood[1], wood[1], wood[1]], [[-3.4, y, 1], [3.6, y, 1]], { depth: 0, rim: false, edge: false });
      break;
    case "cane": pole(18, 1.4, C.linen); ball(trim, 0, -19, 1.6, 1.6); break;
    case "flail":
      rod(wood, [[0, 10, 2.6], [0, -20, 2.4]]); ball(R.iron, 0, -20, 1.8, 1.8);
      for (let i = 0; i < 9; i++) spot(R.iron[i % 2 ? 1 : 4], [i * 0.9, -21 + i * 0.6 + (i > 6 ? 1 : 0)]);
      ball(R.iron, 10, -11, 5, 5, { round: 2 }); spot(R.fire[3], [8, -11], [10, -12], [12, -11]); spot(R.fire[4], [10, -11]); shape(R.iron, [[9, -20], [11, -20], [11.6, -16], [8.4, -16]]);
      break;
    case "billhook":
      rod(R.leather, [[0, 5, 2.4], [0, -5, 2.4]]); soft(metal, [[-1.6, -5], [-2, -16], [-1, -22], [4, -25], [9, -21], [5, -20], [3, -16], [3.4, -8], [2, -4]], { depth: 1 });
      break;
    case "needle":
      rod(C.soot, [[0, 5, 2], [0, -2, 2]]); { const cup = ellipse(p.mask(), ...at(0, -2), 3.4, 2); put(cup, metal); } rod(metal, [[0, -4, 1.8], [0, -30, 1.4], [0, -40, 1]], { depth: 1 });
      break;
    case "pick":
      rod(wood, [[0, 9, 2.4], [0, -15, 2.4]]); soft(metal, [[-11, -10], [-6, -16], [0, -18.6], [6, -17], [12, -11], [6, -14], [0, -15], [-6, -13.4]], { depth: 1 });
      break;
    case "lock":
      for (let i = 0; i < 12; i++) spot(R.iron[i % 2 ? 1 : 4], [Math.sin(i / 4) * 2.4, -2 - i], [Math.sin(i / 4) * 2.4 + 1, -2 - i]);
      { const bow = ellipse(p.mask(), ...at(1, -17), 4, 5).cut(ellipse(p.mask(), ...at(1, -17), 2, 3)); put(bow, metal); }
      shape(R.iron, [[-5, -30], [7, -30], [7.6, -19], [-5.6, -19]], { round: 2 }); ball(ramp("#120c1a"), 1, -26, 1.2, 1.2, { depth: 0, edge: false }); spot("#120c1a", [1, -24], [1, -23], [1, -22]);
      break;
    case "knife": blade(15, 1.5, 0, { point: 7 }); break;
    // ---- the keeper's old trades ----
    case "halberd":
      pole(44, 2); axeHead(-38, 0.95); shape(metal, [[-1.6, -44], [0, -58], [1.6, -44]], { depth: 1 }); shape(metal, [[-1, -40], [-7, -37], [-1, -36]], { depth: 1 });
      shape(trim, [[-1.4, -31], [1.6, -31], [3, -24], [0.6, -26], [-2, -22]], { depth: 1 });
      break;
    case "spade":
      rod(wood, [[0, low - 6, 2.4], [0, -20, 2.4]]); rod(wood, [[-4, low - 5, 2], [4, low - 5, 2]]);
      shape(metal, [[-6, -22], [6, -22], [6, -33], [3, -38], [0, -40], [-3, -38], [-6, -33]], { round: 2 }); rod(metal, [[0, -17, 3], [0, -26, 2]], { depth: 1 });
      break;
    case "longbow": {
      const up = Math.min(38, 38 * k + 4);
      const down = Math.min(low - 1, 30);
      rod(wood, [[-7, -up, 1.4], [0, -up * 0.6, 2], [3, -up * 0.2, 2.4], [2.6, 3, 2.6], [1, down * 0.6, 2], [-6, down, 1.4]]);
      rod(C.wool, [[-7, -up, 1], [-7, down, 1]], { depth: 0, rim: false });
      shape(R.leather, [[1.4, -3], [4.4, -3], [4.4, 4], [1.4, 4]]);
      break;
    }
    case "crook":
      rod(C.hide, [[1, low - 1, 2], [-1, 4, 2.4], [1, -10, 2.4], [-1, -24, 2.6], [2, -32, 2.6], [7, -36, 2.4], [11, -33, 2], [10, -28, 1.6]]);
      rod(C.rope, [[9, -28, 1], [9, -23, 1]], { depth: 0 }); soft(C.moss, [[7, -23], [11, -23], [12, -16], [9, -13], [6, -16]], { grain: 0.3 }); rod(R.bone, [[3, -24, 1.6], [5, -17, 1.6]]);
      shape(trim, [[-1, -27], [-7, -21], [-6, -17], [-1, -23]], { depth: 1 });
      break;
    case "lamppole":
      pole(38, 1.8, C.soot); rod(R.iron, [[0, -38, 1.8], [3, -43, 1.6], [8, -43, 1.6], [9, -40, 1.4]]); rod(R.iron, [[0, -34, 1.4], [-4, -37, 1.4]]); lantern(9, -34, 1.25);
      break;
    case "fiddle":
      rod(C.linen, [[8, 6, 1], [10, -31, 1]], { depth: 0 }); rod(wood, [[9.6, 7, 1.4], [12, -12, 1.4], [11, -32, 1.4]]);
      rod(C.soot, [[0, 6, 2.4], [0, -9, 2.4]]); ball(C.soot, 0, 7, 2, 2);
      soft(ramp("#a0542c", 0.6), [[0, -8], [4.6, -9], [5.6, -13], [3.4, -17], [6, -21], [6, -26], [0, -29], [-6, -26], [-6, -21], [-3.4, -17], [-5.6, -13], [-4.6, -9]], { round: 1 });
      rod(C.soot, [[0, -10, 1.4], [0, -17, 1.4]]); rod(C.linen, [[-1, -9, 1], [-1, -25, 1]], { depth: 0, rim: false, edge: false }); spot("#2a1418", [-3, -19], [-3, -18], [3, -19], [3, -18]);
      break;
    // ---- only things out there carry these ----
    case "club": soft(wood, [[-1.4, 8], [-1.6, -4], [-5 * k, -20 * k], [-3 * k, -28 * k], [3 * k, -29 * k], [6 * k, -20 * k], [1.6, -4], [1.4, 8]]); for (const [x, y] of [[-4, -20], [4, -23], [-2, -25], [3, -16], [-1, -14]]) shape(R.bone, [[x * k - 1, y * k], [x * k + (x > 0 ? 3 : -3), y * k - 1], [x * k, y * k + 1.4]]); break;
    case "shiv": rod(C.rope, [[0, 3, 2], [0, -3, 2]]); shape(metal, [[-1.4, -3], [-1, -9], [2.4, -15], [2, -8], [1.4, -3]]); break;
    case "bow": rod(wood, [[-5, -22 * k, 1.4], [1, -13 * k, 2], [3, 0, 2.4], [1, 13 * k, 2], [-5, 20 * k, 1.4]]); rod(C.wool, [[-5, -22 * k, 1], [-5, 20 * k, 1]], { depth: 0, rim: false }); break;
    case "crossbow":
      turn = 0; rod(wood, [[-8, 1, 4], [2, -1, 3], [14, -2, 2.6]]); rod(metal, [[8, -13, 1.6], [13, -8, 2], [14, -2, 2.4], [13, 5, 2], [8, 9, 1.6]]); rod(C.linen, [[8, -13, 1], [5, -2, 1], [8, 9, 1]], { depth: 0 }); rod(R.steel, [[4, -4, 1.2], [18, -5, 1.2]]);
      break;
    case "sling": rod(C.rope, [[0, 0, 1], [2, -8, 1], [6, -13, 1]], { depth: 0 }); rod(C.rope, [[0, 0, 1], [6, -6, 1], [9, -11, 1]], { depth: 0 }); ball(R.iron, 8, -14, 3, 2.6); break;
    case "claw": for (const i of [-2, 0, 2]) rod(R.bone, [[i, 0, 1.8], [i + 3, -4, 1.4], [i + 4, -9, 1]]); break;
    case "wand": rod(C.hide, [[0, 6, 2], [0, -10, 1.8], [1, -16, 1.4]]); ball(metal, 1, -18, 2, 2.4); break;
    case "skullstaff": pole(20 * k); ball(R.bone, 0, -24 * k, 4, 3.6); shape(R.bone, [[-2, -22 * k], [2.6, -22 * k], [2, -18 * k], [-1, -18 * k]]); spot(metal[3], [-1, -24 * k], [2, -24 * k]); for (const x of [-1, 1]) rod(R.bone, [[x * 3, -26 * k, 2], [x * 6, -30 * k, 1.6], [x * 5, -34 * k, 1]]); rod(R.blood, [[-2, -18 * k, 1.4], [-4, -11 * k, 1.4]]); break;
    case "icestaff": pole(26, 1.8, C.frost); for (const [x, y] of [[-6, -36], [0, -44], [6, -37], [-3, -32], [4, -31]] as P[]) shape(R.snow, [[-1.4, -25], [x, y], [1.4, -25]]); break;
    case "sabre": rod(R.leather, [[0, 4, 2], [0, -3, 2]]); soft(metal, [[-1.4, -3], [-0.6, -16], [3, -28], [9, -37], [5, -24], [2.6, -12], [1.6, -3]], { depth: 1 }); rod(trim, [[-3, -3, 2], [3, -3, 2], [4, 1, 1.4], [1, 5, 1.4]]); break;
    case "beam":
      // The bar off a door, with its iron still on it.
      shape(wood, [[-4, low - 6], [-4.6, -38], [4.6, -40], [4, low - 7]], { round: 1, grain: 0.12 }); for (const y of [-35, -20, 8]) shape(metal, [[-6, y], [6, y - 1], [6, y + 3], [-6, y + 4]], { round: 2 });
      rod(metal, [[5, -34, 2.4], [10, -36, 2.4], [11, -41, 2]]); rod(metal, [[5, -19, 2.4], [10, -21, 2.4], [11, -26, 2]]);
      break;
  }
  if (o.fist && o.kind === "beam") {
    // Too thick to close a hand on: four fingers across the front of it.
    for (const i of [-4, -1.4, 1.2, 3.8]) p.paint(limb(p.mask(), [gx - 5, gy + i, 3], [gx + 4, gy + i - 0.6, 2.8]), o.fist, { edge: true });
  } else if (o.fist && o.kind !== "claw") {
    const s = o.fistSize ?? 1.7;
    p.paint(ellipse(p.mask(), gx - 0.5, gy, s, s), o.fist, { edge: true });
    p.dot(gx + 1, gy, o.fist[1]);
  }
  p.outline();
  return { px: p, grip: GRIP };
}
