import type { Look } from "./look";
import { fray, noise, poly, type Mask, type Ramp, type Rgb } from "./px";
import type { P, Pen } from "./rig";
import { skull } from "./heads";

const DARK: Rgb = [26, 15, 24];
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t)) as Rgb;

/** What years and hunger did: 0 young, 1 grown, 2 old. Thin faces lose their cheeks. */
const LIVED: Record<string, { age?: number; thin?: boolean }> = {
  halla: { age: 1 }, torga: { age: 2 }, krusk: { age: 1 }, edmund: { age: 0 }, vaelis: { age: 1, thin: true }, hodur: { age: 1 },
  sabine: { age: 1, thin: true }, nimue: { age: 0 }, orsik: { age: 2 }, ulric: { age: 2, thin: true }, shautha: { age: 1 }, ithil: { age: 0, thin: true },
  maud: { age: 2 }, leof: { age: 1 }, kelda: { age: 2 }, holga: { age: 1 }, elowen: { age: 0 }, yorick: { age: 1 },
  corin: { age: 1, thin: true }, joss: { age: 0 }, sylvar: { age: 1, thin: true }, norri: { age: 0 }, vola: { age: 1 }, tamsin: { age: 0 }, marra: { age: 1 },
  kirel: { age: 1, thin: true }, aeris: { age: 1 }, braneth: { age: 2 }, solira: { age: 0 }, mavren: { age: 2 }, oswald: { age: 1 }, lucan: { age: 1 },
};
export function lived(l: Look) {
  const grey = l.hair[2][0] - l.hair[2][2] < 22 && l.hair[2][0] > 120 && l.race !== "elf";
  return LIVED[l.who ?? ""] ?? { age: grey ? 2 : (l.mark + l.brow) % 2, thin: l.cut === 1 || l.origin === "deserter" };
}

/** Where things sit on a face in a close-up, in pixels. */
export function places(d: Pen) {
  const { hx, hy, hr, hh } = d.r;
  const [cx, cy] = d.px(hx - 0.1, hy + 0.5);
  const [w, h] = [hr * d.view!.k, hh * d.view!.k];
  const long = d.l.race === "elf" ? 1 : 0;
  return { cx, cy, w, h, axis: Math.round(cx + w * 0.36), near: Math.round(cx - w * 0.16), far: Math.round(cx + w * 0.72), nose: Math.round(cy + h * 0.34) + long, mouth: Math.round(cy + h * 0.6) + long, chin: Math.round(cy + h * 0.96) };
}

/** A face by firelight. The hearth is low and to the right, so what is usually dark is lit: the jaw, the nostrils, the lids. */
export function visage(d: Pen) {
  const { l, p } = d;
  const s = l.skin;
  const { cx, cy, w, h, axis, near, far, nose, mouth, chin } = places(d);
  const { age = 1, thin = false } = lived(l);
  const [dwarf, orc, elf] = [l.race === "dwarf", l.race === "halforc", l.race === "elf"];
  const soft = l.fem && !orc;
  const m = skull(d);
  d.fill(m, s, { round: undefined, depth: 1, strand: false });
  const plane = (tone: number | Rgb, ...pts: P[]) => {
    const q = poly(p.mask(), ...pts);
    const c = typeof tone === "number" ? s[tone] : tone;
    for (let y = q.y0; y <= q.y1; y++) for (let x = q.x0; x <= q.x1; x++) if (q.get(x, y) && m.get(x, y)) p.dot(x, y, c);
  };
  const on = (c: Rgb | number, ...pts: P[]) => {
    for (const [x, y] of pts) if (m.get(Math.round(x), Math.round(y))) p.dot(x, y, typeof c === "number" ? s[c] : c);
  };
  const half = mix(s[1], s[2], 0.5);
  const deep = mix(s[0], s[1], 0.55);
  // The forehead and the side of the head turn away from the fire.
  plane(half, [cx - w - 2, cy - h], [cx + w + 2, cy - h], [cx + w + 2, cy - h * 0.38], [axis, cy - h * 0.3], [near - 4, cy - h * 0.24], [near - 5, cy + h * 0.4], [cx - w * 0.35, chin], [cx - w - 2, chin]);
  plane(1, [cx - w - 2, cy - h], [cx + w + 2, cy - h], [cx + w, cy - h * 0.62], [cx, cy - h * 0.5], [near - 6, cy - h * 0.2], [near - 7, cy + h * 0.36], [cx - w * 0.5, chin - 2], [cx - w - 2, chin]);
  // Cheek towards the light, jaw and chin under it.
  plane(3, [near, cy + 5], [axis - 3, cy + 4], [axis - 4, nose + 1], [near - 1, nose + 2]);
  plane(3, [far - 1, cy + 4], [cx + w + 3, cy + 3], [cx + w + 2, nose + 2], [far, nose + 1]);
  plane(3, [axis - 4, chin - 3], [axis + 3, chin - 3], [axis + 3, chin + 2], [axis - 4, chin + 2]);
  plane(4, [axis - 2, chin - 1], [axis + 2, chin - 1], [axis + 2, chin + 2], [axis - 2, chin + 2]);
  if (thin || elf || age === 2) {
    plane(half, [near - 4, nose], [near + 1, nose + 3], [axis - 5, mouth + 3], [near - 1, mouth + 3]);
    plane(1, [near - 4, nose + 1], [near, nose + 4], [near, mouth + 2], [near - 3, mouth]);
  }
  // Sockets
  const slant = elf ? 1 : 0;
  plane(1, [near - 4, cy - 1 - slant], [near - 2, cy - 4], [near + 3, cy - 3], [near + 4, cy + 1], [near + 2, cy + 3], [near - 3, cy + 2]);
  plane(1, [far - 3, cy], [far - 2, cy - 3], [far + 2, cy - 3 - slant], [far + 3, cy], [far + 1, cy + 3], [far - 2, cy + 3]);
  on(deep, [near + 3, cy - 1], [near + 4, cy], [near + 4, cy - 2], [far - 3, cy], [far - 3, cy - 1]);
  // Eyes: narrow, the white kept down to bone, a spark of the fire low in each.
  const iris = d.l.eyes;
  const white: Rgb = [186, 170, 148];
  for (const [x, out] of [[near, -1], [far, 1]] as const) {
    const wide = x === near ? 2 : 1;
    for (let i = -wide; i <= wide; i++) on(DARK, [x + i, cy - 1]);
    on(DARK, [x + out * (wide + 1), cy - (soft || elf ? 1 : 0) - slant]);
    for (let i = -wide; i <= wide; i++) on(white, [x + i, cy]);
    on([...hexish(iris)] as Rgb, [x, cy], [x + 1, cy]);
    on(DARK, [x + 1, cy]);
    if (!orc && age < 2) { on([...hexish(iris)] as Rgb, [x, cy + 1]); on(DARK, [x + 1, cy + 1]); on(mix(white, s[1], 0.4), [x - 1, cy + 1]); }
    const low = !orc && age < 2 ? cy + 2 : cy + 1;
    for (let i = -wide; i <= wide; i++) on(i === 1 ? 4 : 3, [x + i, low]);
    if (age > 0) for (let i = -wide; i < wide; i++) on(1, [x + i, low + 2 - (i === -wide ? 1 : 0)]);
  }
  if (age === 2) on(1, [near - 4, cy + 1], [near - 5, cy], [near - 5, cy + 2], [near - 6, cy - 1], [near - 6, cy + 3]);
  // Brows
  const heavy = !soft || dwarf;
  const by = cy - (orc ? 3 : 4);
  const b = l.brow;
  for (let i = -3; i <= 3; i++) {
    const t = i / 3;
    const y1 = by + Math.round(b === 1 ? t * 1.2 : b === 2 ? -t * 1.1 : Math.abs(t) * 0.7) - slant * (i < 0 ? 1 : 0);
    on(l.hair[i < -1 ? 1 : 2], [near + i, y1]);
    if (heavy) on(l.hair[0], [near + i, y1 + 1]);
    if (i > 2) continue;
    const y2 = by + Math.round(b === 1 ? -t * 1.2 : b === 2 ? t * 1.1 : Math.abs(t) * 0.7);
    on(l.hair[1], [far + i, y2]);
    if (heavy) on(l.hair[0], [far + i, y2 + 1]);
  }
  if (b === 1) on(0, [axis + 1, cy - 4], [axis + 1, cy - 3]);
  if (age > 0) on(1, [axis - 5, cy - h * 0.55], [axis - 4, cy - h * 0.56], [axis - 3, cy - h * 0.55], [axis - 1, cy - h * 0.54], [axis, cy - h * 0.55], [axis + 1, cy - h * 0.55]);
  // Nose: the shadow climbs from it, the underside burns.
  const broad = dwarf ? 3 : orc ? 3 : soft ? 1 : 2;
  const ridge = axis + 2;
  for (let y = cy - 2; y < nose; y++) {
    const x = ridge + Math.round(((y - cy + 2) / (nose - cy + 2)) * (elf ? 2 : 1.4));
    on(1, [x - 2, y]);
    on(2, [x - 1, y]);
    on(3, [x, y]);
    if (dwarf || (l.mark % 2 && !soft)) on(3, [x - 1, y]);
  }
  const tip = ridge + (orc ? 0 : 1);
  if (dwarf) plane(3, [tip - 4, nose - 2], [tip - 2, nose - 4], [tip + 1, nose - 4], [tip + 3, nose - 2], [tip + 2, nose + 1], [tip - 3, nose + 1]);
  if (orc) plane(2, [tip - 4, nose - 1], [tip - 2, nose - 3], [tip + 1, nose - 3], [tip + 3, nose - 1], [tip + 3, nose + 1], [tip - 4, nose + 1]);
  for (let i = -broad; i <= broad - 1; i++) on(i === -broad ? 2 : 4, [tip + i, nose]);
  on(0, [tip - broad, nose + 1], [tip - broad + 1, nose + 1], [tip + 1, nose + 1]);
  on(1, [tip - 1, nose + 1], [tip, nose + 1], [tip - broad - 1, nose], [tip - broad - 1, nose - 1]);
  // Mouth
  const mw = orc ? 5 : dwarf ? 4 : soft ? 3 : 4;
  const mx = axis + 1;
  const set = l.mark % 3 === 1 ? 1 : 0;
  for (let i = -mw; i <= mw - 1; i++) on(i === -mw || i === mw - 1 ? 0 : deep, [mx + i, mouth + (Math.abs(i) >= mw - 1 ? set : 0)]);
  const lip = soft ? mix(s[2], [150, 52, 48], 0.5) : mix(s[1], [120, 48, 44], 0.25);
  for (let i = -mw + 2; i <= mw - 3; i++) on(mix(lip, s[0], 0.3), [mx + i, mouth - 1]);
  for (let i = -mw + 2; i <= mw - 3; i++) on(soft ? mix(lip, s[4], 0.25) : 3, [mx + i, mouth + 1]);
  for (let i = -mw + 2; i <= mw - 3; i++) on(1, [mx + i, mouth + 2 + (soft ? 0 : 0)]);
  // Folds from nose to mouth
  if (age > 0 || orc) on(1, [tip - broad - 2, nose + 1], [tip - broad - 3, nose + 2], [tip - broad - 3, nose + 3], [mx - mw - 1, mouth - 1]);
  if (age === 2) on(deep, [tip - broad - 3, nose + 2], [mx - mw - 1, mouth], [mx - mw - 1, mouth + 1], [mx - mw, mouth + 3]);
  if (orc) {
    const tusk: Rgb = [214, 200, 164];
    for (const x of [mx - mw + 1, mx + mw - 2]) p.dots(tusk, [x, mouth], [x, mouth - 1], [x, mouth - 2], [x + 1, mouth], [x + 1, mouth - 1]).dot(x + 1, mouth, [150, 128, 100]);
    // A shelf of bone over the eyes.
    for (let x = near - 4; x <= far + 3; x++) on(x % 2 ? 2 : half, [x, cy - 5]);
  }
  marks(d, on);
}
const hexish = (h: string): Rgb => {
  const n = parseInt(h.slice(1), 16);
  return mix([n >> 16, (n >> 8) & 255, n & 255], [220, 190, 140], 0.18);
};

function marks(d: Pen, on: (c: Rgb | number, ...pts: P[]) => void) {
  const { l } = d;
  const { cx, cy, w, near, far, nose, mouth } = places(d);
  const scar: Rgb = mix(l.skin[4], [220, 150, 130], 0.5);
  if (l.mark === 3) {
    // An old cut, brow to cheek.
    const pts: P[] = [[near - 3, cy - 7], [near - 3, cy - 6], [near - 2, cy - 5], [near - 2, cy - 4], [near - 1, cy + 3], [near - 1, cy + 4], [near, cy + 5], [near, cy + 6], [near + 1, cy + 7]];
    on(1, ...pts.map(([x, y]): P => [x + 1, y]));
    on(scar, ...pts);
  }
  if (l.mark === 4) on(1, [near - 3, cy + 5], [near, cy + 6], [near - 2, cy + 7], [far + 1, cy + 5], [far + 2, cy + 7], [near + 2, cy + 4], [near - 5, cy + 6]);
  if (l.who === "shautha") {
    for (const x of [near, far]) for (let i = 0; i < 7; i++) on([128, 40, 36], [x - 1, cy + 3 + i], ...(i < 5 ? [[x + 1, cy + 3 + i] as P] : []));
  } else if (l.mark === 5) {
    const ink = mix(l.garb[1][1], l.skin[1], 0.35);
    if (l.race === "elf") on(ink, [near - 1, cy + 4], [near - 1, cy + 5], [near - 1, cy + 6], [near - 1, cy + 8], [far, cy + 4], [far, cy + 5], [far, cy + 7]);
    else for (let i = 0; i < 3; i++) on(ink, [near - 4 + i * 2, nose], [near - 4 + i * 2, nose + 1], [near - 4 + i * 2, nose + 2]);
  }
  if (l.mark === 6 && !l.fem && l.who !== "krusk") {
    const patch: Rgb = [34, 24, 32];
    for (let y = -3; y <= 3; y++) for (let x = -4 + Math.abs(y) / 2; x <= 4 - Math.abs(y) / 2; x++) on(y === 3 ? [70, 50, 52] : patch, [near + x, cy + y]);
    for (let x = -Math.round(w); x <= w; x++) on(patch, [cx + x, cy - 4 - Math.round((x - (near - cx)) * 0.22)]);
  }
  if (l.race === "human" && l.mark === 2 && !l.fem) on(l.skin[1], [mouth % 2 ? near - 4 : near - 3, mouth - 2]);
}

/** Beards at the size where each lock can be seen. */
export function whiskers(d: Pen) {
  const { l, p } = d;
  if (!l.beard) return;
  const { cx, cy, w, axis, near, nose, mouth, chin } = places(d);
  const face = skull(d);
  const m = p.mask();
  const mx = axis + 1;
  if (l.race !== "dwarf" && l.beard === 1) {
    for (let y = nose + 2; y <= chin + 1; y++) for (let x = Math.round(cx - w); x <= cx + w + 3; x++) if (face.get(x, y) && noise(x, y, 3) < 0.5 && !(Math.abs(y - mouth) < 2 && Math.abs(x - mx) < 4) && (y > mouth - 2 || x < near)) p.dot(x, y, noise(x, y, 5) < 0.4 && l.race !== "halforc" ? mix(l.hair[1], l.skin[1], 0.4) : l.skin[1]);
    return;
  }
  const long = l.race === "dwarf" ? 5 + l.beard * 5 : (l.beard - 2) * 8;
  const edge = cx - w;
  const right = cx + w + (l.race === "dwarf" ? 2 : 1);
  poly(m, [edge, cy + 2], [edge + 3, cy + 5], [near - 2, nose + 3], [mx - 5, nose + 2], [mx, nose + 2], [mx + 5, nose + 2], [right, cy + 5], [right + 1, chin - 3], [right - 3, chin + long * 0.5 + 1], [mx + 1, chin + long + 2], [mx - 6, chin + long * 0.8 + 1], [edge + 2, chin - 2]);
  d.fill(fray(m, 2, 3 + l.beard), l.hair, { grain: 0.24, seed: 6 });
  // Moustache, mouth, and the light catching the underlip.
  const lip = poly(p.mask(), [mx - 6, mouth + 1], [mx - 4, nose + 2], [mx, nose + 1], [mx + 4, nose + 2], [mx + 6, mouth + 1], [mx + 2, mouth - 1], [mx - 3, mouth - 1]);
  d.fill(lip, l.hair, { round: undefined, depth: 1, edge: true, rim: false });
  for (let i = -3; i <= 2; i++) p.dot(mx + i, mouth, l.skin[0]).dot(mx + i, mouth + 1, l.skin[i === 2 || i === -3 ? 1 : 2]);
  if (l.race === "dwarf") braid(d, m, l.beard, mx, chin + long);
}
const RING: Ramp = [[54, 34, 34], [112, 78, 48], [170, 128, 64], [206, 168, 98], [236, 206, 142]];
function braid(d: Pen, m: Mask, kind: number, x: number, y: number) {
  const bands: [number, number, number][] = kind === 2 ? [[x - 3, y - 7, 7]] : kind === 3 ? [[x - 9, y - 12, 4], [x + 6, y - 12, 4]] : [];
  for (const [bx, by, bw] of bands) for (let j = 0; j < 3; j++) for (let i = 0; i < bw; i++) if (m.get(bx + i, by + j)) d.p.dot(bx + i, by + j, RING[j === 2 ? 3 : i === 0 ? 1 : 2]);
}
