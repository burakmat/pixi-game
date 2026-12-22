import { CAST } from "../content/cast";
import type { ClassId, RaceId } from "../rules/types";
import { GARB, HAIR, R, SKIN } from "./palette";
import { ellipse, line, poly, Px, ramp, rect, type Ramp } from "./px";

/**
 * Small full figures, facing right, feet on the bottom row. The weapon is its own picture so the
 * scene can swing it.
 */
export const DOLL_W = 46;
export const DOLL_H = 50;
const CX = 21;
const FOOT = 47;

export interface Look {
  race: RaceId;
  cls: ClassId;
  skin: Ramp;
  hair: Ramp;
  garb: [Ramp, Ramp, Ramp];
  hairStyle: number;
  beard: number;
  brow: number;
  eyes: string;
  mark: number;
  fem: boolean;
  /** Nothing on the head, whatever their trade. */
  bare?: true;
}
const EYES = ["#3a5c8c", "#4c7a4c", "#6b4428", "#3c3430", "#8c6a2c", "#5c4a7c"];

/** The woman with the keys. She is nobody's adventurer, so she is not in the cast. */
/** For the few words that need one. Nobody whose own story leaves it open is given one here. */
export const pronouns = (a?: { cast?: string }) =>
  !a?.cast || ["vaelis", "ithil", "joss"].includes(a.cast) ? { their: "their", them: "them" } : CAST[a.cast].look[0] ? { their: "her", them: "her" } : { their: "his", them: "him" };
export const MARRA = { look: -1000, race: "human" as const, cls: "cleric" as const, name: "Marra" };
const CAST_LOOKS = Object.values(CAST).map((c) => c.look);
/** The cast are drawn as they were written. Strangers come out of their seed. */
export function lookOf(a: { look: number; race: RaceId; cls: ClassId }): Look {
  let s = Math.max(0, a.look);
  const take = (n: number) => {
    const v = s % n;
    s = Math.floor(s / n) + 13;
    return v;
  };
  const [skins, hairs, garbs] = [SKIN[a.race], HAIR[a.race], GARB[a.cls]];
  const known = a.look < 0 ? CAST_LOOKS[-1 - a.look] : undefined;
  const [fem, skin, hair, garb] = known ?? [take(2), take(skins.length), take(hairs.length), take(garbs.length)];
  const [hairStyle, beard, brow, eyes, mark] = known?.slice(4) ?? [take(6), fem ? 0 : a.race === "dwarf" ? 1 + take(3) : a.race === "elf" ? 0 : take(4), take(3), take(EYES.length), take(7)];
  if (a.look === MARRA.look)
    return { race: "human", cls: "cleric", skin: ramp("#c8936c"), hair: ramp("#8c8890", 0.4), garb: [ramp("#4a4656", 0.35), ramp("#8e2f2b", 0.4), ramp("#2e2834", 0.3)], fem: true, hairStyle: 2, beard: 0, brow: 0, eyes: "#5c6c7c", mark: 0, bare: true };
  return {
    race: a.race, cls: a.cls, skin: ramp(skins[skin % skins.length]), hair: ramp(hairs[hair % hairs.length], 0.4), garb: garbs[garb % garbs.length].map((c) => ramp(c, 0.45)) as Look["garb"], fem: !!fem,
    hairStyle, beard, brow, eyes: EYES[eyes % EYES.length], mark,
  };
}

export interface Figure {
  body: Px;
  /** Legs apart, for walking. */
  step: Px;
  weapon?: Px;
  /** Where the hand sits on the body, and inside the weapon picture. */
  hand: [number, number];
  grip: [number, number];
}

interface Body {
  skin: Ramp;
  torso: Ramp;
  trim: Ramp;
  legs: Ramp;
  boots?: Ramp;
  /** Shoulder width and leg length change the silhouette more than anything else. */
  wide?: number;
  tall?: number;
  robe?: boolean;
  float?: boolean;
  cape?: Ramp;
  pauldrons?: Ramp;
  belly?: number;
  head: (p: Px, x: number, y: number) => void;
  extra?: (p: Px, s: { x: number; top: number; hip: number }) => void;
  back?: (p: Px, s: { x: number; top: number; hip: number }) => void;
}

function buildBody(b: Body, stride: number): { px: Px; hand: [number, number] } {
  const p = new Px(DOLL_W, DOLL_H);
  const wide = b.wide ?? 0;
  const legs = 9 + (b.tall ?? 0);
  const hip = FOOT - legs;
  const top = hip - 12;
  const w = 5 + wide;
  const s = { x: CX, top, hip };

  if (b.cape) p.paint(poly(p.mask(), [CX - w, top], [CX + 2, top], [CX - 1, hip + 7], [CX - w - 5 - stride, hip + 6]), b.cape);
  b.back?.(p, s);
  // Back arm
  p.paint(line(p.mask(), CX - w + 1, top + 3, CX - w - 1, hip - 1, 4), b.robe ? b.torso : b.pauldrons ?? b.torso);
  p.paint(ellipse(p.mask(), CX - w - 1, hip, 1.4, 1.4), b.skin);

  if (b.float) {
    p.paint(poly(p.mask(), [CX - w, hip - 2], [CX + w, hip - 2], [CX + w - 2 + stride, hip + 6], [CX + 1, hip + 4], [CX - 2 - stride, FOOT], [CX - w + 1, hip + 5]), b.torso, { depth: 2 });
  } else if (b.robe) {
    p.paint(rect(p.mask(), CX - 4 - stride, FOOT - 2, 4, 3), b.boots ?? R.leather);
    p.paint(rect(p.mask(), CX + 2 + stride, FOOT - 2, 4, 3), b.boots ?? R.leather);
    p.paint(poly(p.mask(), [CX - w + 1, hip - 4], [CX + w - 1, hip - 4], [CX + w + 2, FOOT - 2], [CX - w - 2, FOOT - 2]), b.torso, { depth: 2 });
    p.paint(rect(p.mask(), CX + 1, hip - 2, 2, legs - 1), b.trim, { rim: false, onto: true });
    p.paint(rect(p.mask(), CX - w - 1, FOOT - 4, w * 2 + 3, 1), b.trim, { rim: false, onto: true, depth: 0 });
  } else {
    p.paint(line(p.mask(), CX - 3, hip, CX - 3 - stride * 1.5, FOOT - 2, 4), b.legs);
    p.paint(line(p.mask(), CX + 2, hip, CX + 3 + stride * 1.5, FOOT - 2, 4), b.legs);
    const boots = b.boots ?? R.leather;
    p.paint(rect(p.mask(), CX - 5 - stride * 1.5, FOOT - 3, 6, 4), boots);
    p.paint(rect(p.mask(), CX + 1 + stride * 1.5, FOOT - 3, 6, 4), boots);
  }
  // Torso
  p.paint(poly(p.mask(), [CX - w, top + 1], [CX - w + 2, top], [CX + w - 2, top], [CX + w, top + 1], [CX + w - 1 + (b.belly ?? 0), hip - 3], [CX + w - 2, hip + 1], [CX - w + 2, hip + 1]), b.torso, { depth: 2 });
  p.paint(rect(p.mask(), CX - w + 2, hip - 2, w * 2 - 2, 2), b.trim, { rim: false, onto: true });
  if (b.pauldrons) {
    p.paint(ellipse(p.mask(), CX - w + 1, top + 2, 3, 2.5), b.pauldrons);
    p.paint(ellipse(p.mask(), CX + w - 1, top + 2, 3, 2.5), b.pauldrons);
  }
  b.extra?.(p, s);
  b.head(p, CX + 1, top - 6);
  // Front arm, reaching far enough that whatever it holds clears the face.
  const hand: [number, number] = [CX + w + 5, hip - 4];
  p.paint(line(p.mask(), CX + w - 2, top + 4, hand[0] - 2, hand[1], 3), b.robe || b.float ? b.torso : b.pauldrons ?? b.torso);
  p.paint(ellipse(p.mask(), hand[0], hand[1], 1.4, 1.4), b.skin);
  return { px: p, hand };
}

function finish(b: Body, weapon?: { px: Px; grip: [number, number] }): Figure {
  const a = buildBody(b, 0);
  const s = buildBody(b, 1);
  a.px.outline();
  s.px.outline();
  weapon?.px.outline();
  return { body: a.px, step: s.px, weapon: weapon?.px, hand: a.hand, grip: weapon?.grip ?? [0, 0] };
}

// ---- heads ----
function face(p: Px, x: number, y: number, l: Look) {
  const r = l.race;
  const m = ellipse(p.mask(), x, y, 6, 6);
  rect(m, x - 4, y + 2, 10, 4);
  if (r === "elf") p.paint(poly(p.mask(), [x - 4, y + 1], [x - 11, y - 4], [x - 4, y - 2]), l.skin);
  p.paint(m, l.skin, { depth: 2 });
  if (r !== "elf") p.paint(ellipse(p.mask(), x - 3, y + 1, 1.3, 1.6), l.skin);
  const eye = "#1c1420";
  p.dots("#f4ece0", [x + 1, y], [x + 5, y]).dots(eye, [x + 2, y], [x + 6, y], [x + 2, y + 1], [x + 6, y + 1]);
  p.dots(l.hair[1], [x + 1, y - 2], [x + 2, y - 2], [x + 5, y - 2], [x + 6, y - 2]);
  p.dots(l.skin[1], [x + 4, y + 2], [x + 3, y + 4], [x + 4, y + 4]);
  if (r === "halforc") p.dots("#f0e8d0", [x + 2, y + 3], [x + 5, y + 3]);
}
function hairOn(p: Px, x: number, y: number, l: Look) {
  const h = l.hair;
  const s = l.hairStyle;
  const cap = p.mask();
  poly(cap, [x - 7, y + 1], [x - 7, y - 4], [x - 3, y - 8], [x + 4, y - 8], [x + 7, y - 4], [x + 6, y - 3], [x - 1, y - 3], [x - 3, y + 1]);
  if (s === 1) rect(cap, x - 8, y - 2, 4, 9);
  if (s === 2) ellipse(cap, x - 8, y - 5, 3, 3);
  if (s === 3) line(cap, x - 6, y, x - 9, y + 11, 3);
  if (s === 4) return void p.paint(poly(p.mask(), [x - 4, y - 5], [x - 5, y - 11], [x + 1, y - 10], [x + 6, y - 6], [x + 2, y - 5]), h);
  if (s === 5 && !l.fem) return void p.dots(l.skin[4], [x - 1, y - 5], [x, y - 5]);
  if (l.fem) line(cap, x - 6, y - 2, x - 7, y + 8, 4);
  p.paint(cap, h, { grain: 0.15, seed: 4 });
}
function beardOn(p: Px, x: number, y: number, l: Look) {
  if (!l.beard) return;
  const m = p.mask();
  const long = l.race === "dwarf" ? 6 + l.beard * 2 : l.beard;
  poly(m, [x - 3, y + 2], [x + 6, y + 3], [x + 6, y + 5], [x + 3, y + 5 + long], [x - 1, y + 4 + long * 0.7]);
  p.paint(m, l.hair, { grain: 0.2, seed: 8 });
  p.dots(l.skin[0], [x + 3, y + 4], [x + 4, y + 4]);
}

export function hoodOn(p: Px, x: number, y: number, r: Ramp, deep = false) {
  const m = ellipse(p.mask(), x - 1, y - 1, 8, 8);
  rect(m, x - 8, y, 6, 8);
  poly(m, [x - 8, y - 4], [x - 12, y - 7], [x - 5, y - 8]);
  const hole = ellipse(p.mask(), x + 3, y + 1, 5, 5.4);
  for (let i = 0; i < m.d.length; i++) if (hole.d[i]) m.d[i] = 0;
  p.paint(m, r, { depth: 2 });
  if (deep) p.paint(hole, ramp("#120c1a"), { depth: 0, rim: false });
}

// ---- weapons: drawn upright, gripped low ----
export type WeaponKind = "sword" | "axe" | "hammer" | "dagger" | "staff" | "tome" | "censer" | "bow" | "sling" | "club" | "greatsword" | "crossbow" | "claw" | "wand" | "spear";
export function weaponPx(kind: WeaponKind, metal: Ramp = R.steel, accent: Ramp = R.gold): { px: Px; grip: [number, number] } {
  const p = new Px(21, 42);
  const x = 10;
  const blade = (len: number, w: number, guard = 3) => {
    p.paint(line(p.mask(), x, 32, x, 37, 2), R.leather);
    p.paint(poly(p.mask(), [x - w, 31], [x - w, 31 - len + 3], [x, 31 - len], [x + w, 31 - len + 3], [x + w, 31]), metal);
    p.paint(rect(p.mask(), x - guard, 31, guard * 2 + 1, 2), accent);
  };
  switch (kind) {
    case "sword": blade(21, 1); break;
    case "greatsword": blade(29, 2, 5); break;
    case "dagger": blade(11, 1, 2); break;
    case "axe":
      p.paint(line(p.mask(), x, 12, x, 39, 2), R.wood);
      p.paint(poly(p.mask(), [x + 1, 11], [x + 7, 8], [x + 9, 14], [x + 7, 20], [x + 1, 17]), metal);
      break;
    case "hammer":
      p.paint(line(p.mask(), x, 14, x, 39, 2), R.wood);
      p.paint(rect(p.mask(), x - 5, 9, 12, 7), metal);
      break;
    case "club":
      p.paint(poly(p.mask(), [x - 1, 39], [x - 4, 8], [x, 4], [x + 5, 8], [x + 1, 39]), R.wood, { depth: 2 });
      p.dots(R.bone[3], [x - 4, 10], [x + 4, 13], [x - 3, 17], [x + 3, 8], [x, 6]);
      break;
    case "staff":
    case "wand":
      p.paint(line(p.mask(), x, 10, x, 40, 2), R.wood);
      p.paint(ellipse(p.mask(), x, 8, 3, 3), accent);
      p.paint(ellipse(p.mask(), x, 6, 1.6, 2.4), metal, { rim: false });
      break;
    case "tome":
      p.paint(rect(p.mask(), x - 5, 26, 11, 13), metal, { depth: 2 });
      p.paint(rect(p.mask(), x - 4, 37, 10, 1), R.white, { depth: 0, rim: false });
      p.paint(ellipse(p.mask(), x, 32, 1.6, 1.6), accent, { rim: false });
      break;
    case "censer":
      p.paint(line(p.mask(), x, 18, x, 38, 2), R.wood);
      p.paint(ellipse(p.mask(), x, 14, 4, 4), accent, { depth: 2 });
      p.dots(R.fire[3], [x - 1, 14], [x + 1, 14], [x, 12]);
      break;
    case "bow":
      for (let i = -13; i <= 13; i++) p.dot(x + 6 - Math.round((i * i) / 26), 30 + i, R.wood[i < 0 ? 3 : 2]).dot(x + 5 - Math.round((i * i) / 26), 30 + i, R.wood[1]);
      p.paint(line(p.mask(), x - 1, 18, x - 1, 42, 1), R.white, { depth: 0, rim: false });
      break;
    case "crossbow":
      p.paint(line(p.mask(), x - 2, 33, x + 9, 31, 3), R.wood);
      p.paint(line(p.mask(), x + 7, 24, x + 8, 39, 2), metal);
      break;
    case "sling":
      p.paint(line(p.mask(), x, 34, x + 3, 22, 1), R.leather, { depth: 0 });
      p.paint(ellipse(p.mask(), x + 3, 20, 2.4, 2), R.iron);
      break;
    case "claw":
      for (const d of [-2, 0, 2]) p.paint(line(p.mask(), x + d, 34, x + d + 2, 27, 1), R.bone, { depth: 0 });
      break;
    case "spear":
      p.paint(line(p.mask(), x, 8, x, 41, 1), R.wood, { depth: 0 });
      p.paint(poly(p.mask(), [x - 2, 9], [x, 1], [x + 2, 9]), metal);
      break;
  }
  return { px: p, grip: [x, 35] };
}

const TIER_METAL = ["#8c7464", "#8c7464", "#9aa4ae", "#c2ccd4", "#e6d9a4"];
export function adventurerFigure(a: { look: number; race: RaceId; cls: ClassId; gear?: { weapon?: { base: string; tier: number; rarity: string } } }, turned = false): Figure {
  const l = lookOf(a);
  const [main, trim, legs] = l.garb;
  const w = a.gear?.weapon;
  const kinds: Record<string, WeaponKind> = { gravetooth: "greatsword", lastcandle: "staff" };
  const kind = (w ? (kinds[w.base] ?? w.base) : { warrior: "axe", mage: "staff", cleric: "censer", rogue: "dagger" }[a.cls]) as WeaponKind;
  const metal = w?.rarity === "legendary" ? R.cold : ramp(TIER_METAL[w?.tier ?? 1], 0.7);
  const weapon = weaponPx(kind, kind === "staff" ? R.fire : kind === "tome" ? main : metal, trim);
  const caster = a.cls === "mage" || a.cls === "cleric";
  const f = finish(
    {
      skin: l.skin, torso: main, trim, legs, robe: caster, wide: a.race === "halforc" ? 2 : a.race === "dwarf" ? 2 : l.fem ? 0 : 1, tall: a.race === "dwarf" ? -4 : a.race === "elf" ? 2 : a.race === "halforc" ? 1 : 0,
      pauldrons: a.cls === "warrior" ? main : undefined,
      cape: a.cls === "warrior" || a.cls === "rogue" ? trim : undefined,
      head: (p, x, y) => {
        face(p, x, y, l);
        beardOn(p, x, y, l);
        if (a.cls === "rogue" && l.hairStyle % 2 === 0) hoodOn(p, x, y, main);
        else if (a.cls === "warrior" && l.hairStyle === 5) {
          p.paint(poly(p.mask(), [x - 7, y], [x - 7, y - 5], [x - 2, y - 9], [x + 4, y - 9], [x + 7, y - 4], [x + 7, y - 2]), main, { depth: 2 });
          p.paint(rect(p.mask(), x + 3, y - 2, 2, 5), main, { rim: false });
        } else hairOn(p, x, y, l);
        if (a.cls === "cleric" && !l.bare) p.paint(rect(p.mask(), x - 6, y - 5, 13, 2), trim, { rim: false, onto: true });
        if (a.cls === "mage" && l.hairStyle % 3 === 0) {
          p.paint(poly(p.mask(), [x - 6, y - 4], [x - 6, y - 13], [x + 1, y - 9], [x + 6, y - 4]), main, { depth: 2 });
          p.paint(rect(p.mask(), x - 10, y - 5, 20, 2), main);
          p.paint(rect(p.mask(), x - 6, y - 7, 12, 1), trim, { rim: false, onto: true, depth: 0 });
        }
      },
      extra: (p, s) => {
        if (a.cls === "warrior") p.paint(line(p.mask(), s.x, s.top + 2, s.x, s.hip - 4, 1), main, { depth: 0, rim: false });
        if (a.cls === "rogue") p.paint(line(p.mask(), s.x - 5, s.top + 2, s.x + 5, s.hip - 2, 2), R.leather, { rim: false, onto: true });
        if (a.cls === "cleric") p.dots(trim[2], [s.x + 1, s.top + 3], [s.x + 1, s.top + 4], [s.x + 1, s.top + 5], [s.x + 1, s.top + 6], [s.x, s.top + 4], [s.x + 2, s.top + 4]);
      },
    },
    weapon,
  );
  return turned ? { ...f, body: hollowed(f.body), step: hollowed(f.step), weapon: f.weapon && hollowed(f.weapon) } : f;
}

/** Drained of warmth, with the cold showing through the eyes. */
export function hollowed(src: Px): Px {
  const p = new Px(src.w, src.h);
  p.draw(src, 0, 0);
  p.each((_, __, [r, g, b]) => {
    const l = r * 0.3 + g * 0.55 + b * 0.15;
    const eye = r > 235 && g > 225 && b > 215;
    return eye ? [150, 255, 232] : [l * 0.5 + r * 0.08, l * 0.62 + 6, l * 0.72 + 18];
  });
  return p;
}

// ---- monsters ----
const GOB = [ramp("#7c9a48"), ramp("#6a8c50"), ramp("#90a04c")];
function goblinHead(skin: Ramp, hat?: "helm" | "skull" | "hood" | "crown") {
  return (p: Px, x: number, y: number) => {
    y += 1;
    p.paint(poly(p.mask(), [x - 4, y + 1], [x - 14, y - 4], [x - 4, y - 3]), skin);
    p.paint(poly(p.mask(), [x + 6, y - 1], [x + 12, y - 5], [x + 6, y - 4]), skin);
    p.paint(ellipse(p.mask(), x, y, 7, 6), skin, { depth: 2 });
    p.paint(poly(p.mask(), [x + 4, y], [x + 10, y + 3], [x + 4, y + 3]), skin);
    p.dots("#ffe08a", [x + 1, y - 1], [x + 2, y - 1], [x + 5, y - 1]).dots("#301818", [x + 2, y], [x + 6, y - 1], [x + 1, y - 3], [x + 2, y - 2], [x + 6, y - 3], [x + 5, y - 2]);
    p.dots("#2a1a20", [x, y + 4], [x + 1, y + 4], [x + 2, y + 5], [x + 3, y + 5], [x + 4, y + 4]).dots("#f0e8c8", [x + 1, y + 3], [x + 4, y + 3]);
    if (hat === "helm") p.paint(poly(p.mask(), [x - 7, y - 2], [x - 6, y - 7], [x, y - 10], [x + 6, y - 7], [x + 7, y - 2]), R.iron, { depth: 2 });
    if (hat === "hood") p.paint(poly(p.mask(), [x - 9, y + 3], [x - 8, y - 6], [x - 1, y - 11], [x + 6, y - 6], [x + 1, y - 4], [x - 5, y + 2]), ramp("#7a5a3c"));
    if (hat === "skull") {
      p.paint(ellipse(p.mask(), x, y - 7, 6, 4), R.bone);
      p.dots("#2a1a20", [x + 1, y - 7], [x + 4, y - 7]);
      p.paint(poly(p.mask(), [x - 5, y - 9], [x - 9, y - 15], [x - 3, y - 11]), R.bone).paint(poly(p.mask(), [x + 4, y - 10], [x + 8, y - 16], [x + 6, y - 9]), R.bone);
    }
    if (hat === "crown") p.paint(poly(p.mask(), [x - 5, y - 5], [x - 5, y - 10], [x - 2, y - 7], [x, y - 11], [x + 2, y - 7], [x + 5, y - 10], [x + 5, y - 5]), R.gold);
  };
}
function skullHead(skin: Ramp = R.bone, crown = false) {
  return (p: Px, x: number, y: number) => {
    p.paint(rect(ellipse(p.mask(), x, y - 1, 6, 6), x - 2, y + 3, 7, 4), skin, { depth: 2 });
    p.paint(ellipse(p.mask(), x + 1, y, 1.6, 2), ramp("#1c1420"), { rim: false, depth: 0 }).paint(ellipse(p.mask(), x + 5, y, 1.2, 2), ramp("#1c1420"), { rim: false, depth: 0 });
    p.dots("#ff7a4a", [x + 1, y], [x + 5, y]).dots(skin[0], [x + 3, y + 3], [x, y + 5], [x + 2, y + 5], [x + 4, y + 5]);
    if (crown) p.paint(poly(p.mask(), [x - 6, y - 4], [x - 7, y - 12], [x - 3, y - 7], [x, y - 13], [x + 3, y - 7], [x + 7, y - 12], [x + 6, y - 4]), R.gold);
  };
}
const human = (skin: string, o: { hood?: Ramp; mask?: Ramp; helm?: Ramp; hair?: string; beard?: number; fem?: boolean; race?: RaceId; deep?: boolean; horns?: boolean; eyes?: string }) => (p: Px, x: number, y: number) => {
  const l: Look = { race: o.race ?? "human", cls: "rogue", skin: ramp(skin), hair: ramp(o.hair ?? "#3a2620"), garb: [R.dark, R.dark, R.dark], hairStyle: o.fem ? 3 : 0, beard: o.beard ?? 0, brow: 1, eyes: "#000000", mark: 0, fem: !!o.fem };
  if (!o.deep) {
    face(p, x, y, l);
    beardOn(p, x, y, l);
  }
  if (o.mask) p.paint(rect(p.mask(), x - 3, y + 2, 10, 4), o.mask, { rim: false, onto: true });
  if (o.hood) hoodOn(p, x, y, o.hood, o.deep);
  else if (o.helm) {
    const h = rect(ellipse(p.mask(), x, y, 7, 8), x - 5, y + 2, 12, 6);
    p.paint(h, o.helm, { depth: 2 });
    p.paint(rect(p.mask(), x, y - 1, 8, 2), ramp("#120c1a"), { depth: 0, rim: false });
    if (o.horns) p.paint(poly(p.mask(), [x - 5, y - 4], [x - 11, y - 11], [x - 2, y - 7]), R.bone).paint(poly(p.mask(), [x + 4, y - 6], [x + 10, y - 13], [x + 7, y - 4]), R.bone);
  } else hairOn(p, x, y, l);
  if (o.eyes) p.dots(o.eyes, [x + 2, y], [x + 6, y], [x + 1, y], [x + 5, y]);
};
const shieldExtra = (r: Ramp, trim: Ramp) => (p: Px, s: { x: number; hip: number }) => {
  p.paint(ellipse(p.mask(), s.x - 6, s.hip - 3, 6, 7), r, { depth: 2 });
  p.paint(ellipse(p.mask(), s.x - 6, s.hip - 3, 1.8, 1.8), trim);
};
const furCollar = (r: Ramp) => (p: Px, s: { x: number; top: number }) => void p.paint(ellipse(p.mask(), s.x, s.top + 1, 9, 3), r, { grain: 0.35 });
const ribs = (p: Px, s: { x: number; top: number; hip: number }) => {
  for (let i = 0; i < 4; i++) p.dots("#3c3240", ...[-3, -2, -1, 1, 2, 3].map((d) => [s.x + d, s.top + 3 + i * 2] as [number, number]));
};

function quadruped(o: { fur: Ramp; mane?: Ramp; tusks?: boolean; big?: number; eyes: string; snout?: number }, stride: number): Px {
  const p = new Px(DOLL_W, DOLL_H);
  const g = FOOT - 1;
  const b = o.big ?? 0;
  const y = g - 17 - b;
  const leg = (x: number, d: number, back: boolean) => p.paint(line(p.mask(), x, y + 8, x + d, g, back ? 3 : 4), back ? ([o.fur[0], o.fur[0], o.fur[1], o.fur[1], o.fur[2]] as Ramp) : o.fur);
  leg(12, -stride * 3, true);
  leg(29, stride * 3, true);
  p.paint(poly(p.mask(), [9, y + 2], [1, y - 3 - stride * 2], [3, y + 4 - stride], [9, y + 7]), o.fur, { grain: 0.3 });
  p.paint(ellipse(ellipse(p.mask(), 15, y + 5, 9, 6 + b * 0.7), 26, y + 4, 8, 7 + b), o.fur, { depth: 2, grain: 0.22 });
  leg(15, stride * 3, false);
  leg(26, -stride * 3, false);
  if (o.mane) p.paint(poly(p.mask(), [16, y - 3 - b], [22, y - 7 - b], [31, y - 5 - b], [31, y + 6], [24, y + 1]), o.mane, { grain: 0.35 });
  const hx = 33;
  const hy = y - 1;
  p.paint(poly(p.mask(), [hx - 4, hy - 4], [hx - 4, hy - 11], [hx, hy - 5]), o.fur);
  p.paint(ellipse(p.mask(), hx - 1, hy, 6, 5.5), o.fur, { depth: 2 });
  p.paint(poly(p.mask(), [hx + 2, hy - 2], [hx + 8 + (o.snout ?? 0), hy + 1], [hx + 8 + (o.snout ?? 0), hy + 4], [hx + 1, hy + 5]), o.fur);
  p.dots("#1c1420", [hx + 9, hy + 1], [hx + 8, hy + 1], [hx + 4, hy + 4], [hx + 5, hy + 4], [hx + 6, hy + 4]).dots("#f4ece0", [hx + 4, hy + 5], [hx + 6, hy + 5]);
  p.dots(o.eyes, [hx + 1, hy - 1], [hx + 2, hy - 1]);
  if (o.tusks) p.paint(line(p.mask(), hx + 5, hy + 5, hx + 8, hy - 1, 2), R.bone);
  return p.outline();
}
function spider(stride: number): Px {
  const p = new Px(DOLL_W, DOLL_H);
  const r = ramp("#4c3a54");
  const leg = (x: number, knee: number, foot: number, ky: number, back: boolean) =>
    p.paint(line(line(p.mask(), x, 36, knee, ky, 2), knee, ky, foot, FOOT - 1, 2), back ? ([r[0], r[0], r[1], r[1], r[2]] as Ramp) : r);
  leg(24, 33, 37 + stride * 2, 25, true);
  leg(18, 6, 2 - stride * 2, 26, true);
  leg(25, 38, 43 - stride * 2, 28, false);
  leg(20, 9, 9 + stride * 2, 34, false);
  leg(23, 30, 31 + stride * 2, 33, false);
  p.paint(ellipse(p.mask(), 14, 31, 9, 8), r, { depth: 2, grain: 0.25 });
  p.paint(poly(p.mask(), [11, 27], [14, 30], [17, 27], [14, 34]), R.blood, { rim: false });
  p.paint(ellipse(p.mask(), 26, 35, 6, 5), r, { depth: 2 });
  p.dots("#ff6a4a", [28, 33], [30, 34], [27, 35], [30, 36], [29, 32]).dots(R.bone[3], [31, 39], [31, 40], [28, 40], [28, 41]);
  return p.outline();
}
function gazer(blink: number): Px {
  const p = new Px(DOLL_W, DOLL_H);
  const r = ramp("#54406c");
  for (let i = 0; i < 6; i++) p.paint(line(p.mask(), 11 + i * 4, 30, 9 + i * 5 + (i % 2 ? blink * 2 : -blink * 2), 45 - (i % 3) * 3, 2), r);
  for (const [x, y] of [[8, 10], [16, 4], [27, 4], [35, 11]]) {
    p.paint(line(p.mask(), 21, 20, x, y, 2), r);
    p.paint(ellipse(p.mask(), x, y, 2.4, 2.4), R.white);
    p.dot(x + 1, y, "#1c1420");
  }
  p.paint(ellipse(p.mask(), 21, 23, 14, 12), r, { depth: 2, grain: 0.15 });
  p.paint(ellipse(p.mask(), 24, 22, 8, blink ? 5 : 7), R.white, { depth: 2 });
  p.paint(ellipse(p.mask(), 26, 22, 4, blink ? 4 : 4.4), R.cold, { rim: false });
  p.paint(ellipse(p.mask(), 27, 22, 1.2, 3), ramp("#120c1a"), { rim: false, depth: 0 });
  return p.outline();
}
const beast = (f: (stride: number) => Px): Figure => ({ body: f(0), step: f(1), hand: [0, 0], grip: [0, 0] });

export function enemyFigure(key: string): Figure {
  const cloth = (c: string) => ramp(c, 0.4);
  switch (key) {
    case "goblin": return finish({ skin: GOB[0], torso: cloth("#8a5a34"), trim: R.leather, legs: GOB[0], boots: GOB[0], tall: -4, wide: -1, head: goblinHead(GOB[0]) }, weaponPx("dagger", R.iron, R.wood));
    case "goblinShield": return finish({ skin: GOB[1], torso: R.iron, trim: R.leather, legs: cloth("#4c3c38"), tall: -4, head: goblinHead(GOB[1], "helm"), back: undefined, extra: shieldExtra(R.wood, R.iron) }, weaponPx("club"));
    case "slinger": return finish({ skin: GOB[2], torso: cloth("#6c5a3c"), trim: R.leather, legs: GOB[2], boots: GOB[2], tall: -4, wide: -1, head: goblinHead(GOB[2], "hood") }, weaponPx("sling"));
    case "shaman": return finish({ skin: GOB[1], torso: cloth("#5c4a6c"), trim: R.bone, legs: GOB[1], robe: true, tall: -4, head: goblinHead(GOB[1], "skull") }, weaponPx("staff", ramp("#9cf06c", 0.7), R.bone));
    case "grukthak": return finish({ skin: GOB[0], torso: cloth("#7a4a30"), trim: R.gold, legs: cloth("#4c3428"), wide: 4, tall: -1, belly: 2, pauldrons: R.bone, cape: cloth("#8a3428"), head: goblinHead(GOB[0], "crown") }, weaponPx("club"));
    case "wolf": return beast((s) => quadruped({ fur: ramp("#6c6470"), mane: ramp("#544c5c"), eyes: "#ffd24a" }, s));
    case "iceWolf": return beast((s) => quadruped({ fur: R.snow, mane: ramp("#8fb0cc"), eyes: "#4ae0ff" }, s));
    case "boar": return beast((s) => quadruped({ fur: ramp("#7a5038"), mane: ramp("#4c3028"), tusks: true, big: 3, eyes: "#ff5a3a", snout: -1 }, s));
    case "spider": return beast(spider);
    case "skeleton": return finish({ skin: R.bone, torso: R.bone, trim: R.leather, legs: R.bone, boots: R.bone, wide: -1, head: skullHead(), extra: ribs }, weaponPx("sword", ramp("#8c7464"), R.iron));
    case "boneArcher": return finish({ skin: R.bone, torso: R.bone, trim: R.leather, legs: R.bone, boots: R.bone, wide: -1, cape: cloth("#4c5c54"), head: skullHead(), extra: ribs }, weaponPx("bow"));
    case "ghoul": { const s = ramp("#8c9c8c"); return finish({ skin: s, torso: s, trim: cloth("#54403c"), legs: s, boots: s, wide: 1, tall: -2, head: (p, x, y) => { skullHead(s)(p, x, y + 2); p.dots(R.blood[2], [x + 1, y + 8], [x + 3, y + 9]); } }, weaponPx("claw")); }
    case "wraith": return finish({ skin: R.cold, torso: ramp("#5c7484"), trim: R.cold, legs: R.cold, float: true, head: human("#7fe0cc", { hood: ramp("#5c7484"), deep: true, eyes: "#b8ffee" }) }, weaponPx("claw"));
    case "barrowKing": return finish({ skin: R.bone, torso: ramp("#5c6474", 0.6), trim: R.gold, legs: R.iron, boots: R.iron, wide: 4, tall: 3, pauldrons: R.gold, cape: cloth("#5c2c54"), head: skullHead(R.bone, true), extra: ribs }, weaponPx("greatsword", R.cold, R.gold));
    case "bandit": return finish({ skin: ramp("#d49a70"), torso: cloth("#6c4a34"), trim: R.leather, legs: cloth("#40343c"), head: human("#d49a70", { hood: cloth("#5c4a34"), mask: cloth("#8a3428") }) }, weaponPx("sword"));
    case "crossbow": return finish({ skin: ramp("#b87a50"), torso: cloth("#4c5a44"), trim: R.leather, legs: cloth("#40343c"), head: human("#b87a50", { hair: "#241a22", beard: 2 }) }, weaponPx("crossbow"));
    case "brute": return finish({ skin: ramp("#c08860"), torso: ramp("#c08860"), trim: R.leather, legs: cloth("#4a3a40"), wide: 5, tall: 1, belly: 2, head: human("#c08860", { helm: R.iron }), extra: (p, s) => void p.paint(line(p.mask(), s.x - 9, s.top + 1, s.x + 8, s.hip - 2, 3), R.leather, { rim: false, onto: true }) }, weaponPx("hammer", R.iron));
    case "redLedger": return finish({ skin: ramp("#e8b48c"), torso: cloth("#a82c2c"), trim: R.gold, legs: cloth("#2c2430"), wide: 1, tall: 3, cape: cloth("#7c1c28"), head: human("#e8b48c", { hair: "#1e1820", fem: true }), extra: (p, s) => void p.paint(rect(p.mask(), s.x - 10, s.hip - 2, 6, 7), R.blood) }, weaponPx("sword", R.steel, R.gold));
    case "raider": return finish({ skin: ramp("#e0a888"), torso: cloth("#5c5468"), trim: R.leather, legs: cloth("#4c4044"), wide: 2, tall: 1, head: human("#e0a888", { helm: R.iron, horns: true }), extra: furCollar(R.fur) }, weaponPx("axe"));
    case "yeti": return finish({ skin: R.snow, torso: R.snow, trim: R.snow, legs: R.snow, boots: ramp("#8fa4b8"), wide: 7, tall: 0, belly: 1, head: (p, x, y) => {
      p.paint(ellipse(p.mask(), x, y + 1, 8, 7), R.snow, { depth: 2, grain: 0.3 });
      p.paint(ellipse(p.mask(), x + 3, y + 2, 4.4, 4), ramp("#6c84a0"), { rim: false });
      p.dots("#4ae0ff", [x + 1, y], [x + 5, y]).dots("#1c1420", [x + 1, y + 4], [x + 2, y + 5], [x + 3, y + 5], [x + 4, y + 5], [x + 5, y + 4]).dots("#ffffff", [x + 1, y + 5], [x + 5, y + 5]);
      p.paint(poly(p.mask(), [x - 6, y - 4], [x - 11, y - 9], [x - 3, y - 6]), R.bone).paint(poly(p.mask(), [x + 5, y - 4], [x + 10, y - 10], [x + 7, y - 2]), R.bone);
    } }, weaponPx("claw"));
    case "frostWitch": return finish({ skin: ramp("#b4c8dc"), torso: cloth("#4c74a0"), trim: R.snow, legs: R.snow, robe: true, tall: 2, cape: R.snow, head: human("#b4c8dc", { hair: "#dce8f4", fem: true, eyes: "#4ae0ff", race: "elf" }) }, weaponPx("staff", ramp("#7ad4ff", 0.7), R.snow));
    case "cultist": return finish({ skin: ramp("#a89c94"), torso: cloth("#3c3454"), trim: R.cold, legs: R.dark, robe: true, head: human("#a89c94", { hood: cloth("#3c3454"), deep: true, eyes: "#9cffe8" }) }, weaponPx("wand", R.cold, R.iron));
    case "hollow": return finish({ skin: R.iron, torso: ramp("#4c5668", 0.6), trim: R.cold, legs: R.dark, boots: R.iron, wide: 2, tall: 2, pauldrons: ramp("#5c6678", 0.6), cape: cloth("#28304c"), head: human("#a89c94", { helm: ramp("#4c5668", 0.6), eyes: "#9cffe8" }) }, weaponPx("greatsword", ramp("#7c8c98", 0.7), R.cold));
    case "gazer": return beast(gazer);
    // It wears your own robe.
    case "whisper": return finish({ skin: ramp("#c8d4d0"), torso: cloth("#2c2040"), trim: R.cold, legs: R.dark, robe: true, wide: 3, tall: 5, cape: cloth("#1c1430"), head: human("#c8d4d0", { hood: cloth("#2c2040"), deep: true, eyes: "#d8fff4" }), extra: (p, s) => void p.paint(line(p.mask(), s.x - 5, s.top + 1, s.x + 6, s.top + 3, 2), R.cold, { rim: false, onto: true }) }, weaponPx("staff", R.cold, R.night));
  }
  return enemyFigure("goblin");
}
