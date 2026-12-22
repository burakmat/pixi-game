import type { RaceId } from "../rules/types";
import { feet } from "./garb";
import { beard, ears, face, hair, hairBack } from "./heads";
import type { Look } from "./look";
import { R } from "./palette";
import { Px, type Ramp } from "./px";
import { arm, DOLL_H, DOLL_W, GROUND, legs, neck, Pen, rigOf, torso, type P, type Rig } from "./rig";
import { visage, whiskers } from "./visage";
import { weaponPx, type Arms } from "./weapons";

export interface Figure {
  body: Px;
  /** Legs apart, for walking. */
  step: Px;
  weapon?: Px;
  /** Where the hand sits on the body, and inside the weapon picture. */
  hand: P;
  grip: P;
}
type Draw = (d: Pen) => void;
/** One person's clothes, from the back layer to the front one. */
export interface Outfit {
  /** Posture. `hand` and `off` are measured from the middle of the waist. */
  rig?: Partial<Rig>;
  cloth: Ramp;
  legs?: Ramp;
  boots?: Ramp;
  cuff?: Ramp;
  bootTall?: number;
  barefoot?: boolean;
  /** Skirts hide the legs, so only feet are drawn. */
  long?: boolean;
  sleeve?: Ramp;
  offSleeve?: Ramp;
  glove?: Ramp;
  offGlove?: Ramp;
  bell?: number;
  /** 1 is a bare arm, less is a short sleeve. */
  bare?: number;
  upper?: Ramp;
  belly?: number;
  back?: Draw;
  mid?: Draw;
  body?: Draw;
  /** Carried in the free hand. */
  carry?: (d: Pen, x: number, y: number) => void;
  hat?: Draw;
  over?: Draw;
  front?: Draw;
  /** The hat holds all of it, or there is none. */
  noHair?: boolean;
  noFace?: boolean;
  noEars?: boolean;
  noHead?: boolean;
  noOff?: boolean;
  /** Somebody so thick in the shoulder that the head hangs in front of the arm. */
  headLast?: boolean;
  /** For the portrait, when the hat is the person: how much more room over the head. */
  above?: number;
  /** Drawn on the portrait only, in front of everything. */
  near?: Draw;
  arms: Partial<Arms>;
}
export const SIZE: Record<RaceId, number> = { human: 1, elf: 1.08, dwarf: 0.86, halforc: 1.22 };

/** Without `close` this is the whole figure. With it, the same clothes from near by, and a face with a life behind it. */
export function draw(l: Look, o: Outfit, stride: number, close?: { px: Px; view: (r: Rig) => NonNullable<Pen["view"]> }): Pen {
  const rig = rigOf(l.race, l.fem, o.rig);
  // Figures have small shoulders for their heads. Near by, that would look like a child.
  if (close) [rig.sw, rig.arm] = [rig.sw * (l.race === "dwarf" ? 1.12 : 1.28), rig.arm * 1.2];
  const d = new Pen(close?.px ?? new Px(DOLL_W, DOLL_H), rig, l, stride, close?.view(rig));
  o.back?.(d);
  if (!o.noHair) hairBack(d);
  const sleeve = o.sleeve ?? o.cloth;
  if (!o.noOff) arm(d, "off", o.offSleeve ?? sleeve, { glove: o.offGlove ?? o.glove, bell: o.bell, bare: o.bare, upper: o.upper });
  if (!close && o.long) feet(d, o.boots ?? R.leather);
  else if (!close) legs(d, o.legs ?? l.garb[2], o.boots ?? R.leather, { cuff: o.cuff, tall: o.bootTall, bare: o.barefoot });
  o.mid?.(d);
  torso(d, o.cloth, { belly: o.belly });
  neck(d);
  o.body?.(d);
  o.carry?.(d, ...d.r.off);
  const head = () => {
    if (!o.noHead) {
      if (!o.noFace) {
        if (close) {
          visage(d);
          whiskers(d);
        } else {
          face(d);
          beard(d);
        }
      }
      if (!o.noHair) {
        hair(d);
        if (!o.noEars) ears(d);
      } else if (l.race === "elf" && !o.noEars) ears(d);
      o.hat?.(d);
    }
  };
  if (!o.headLast) head();
  o.over?.(d);
  arm(d, "hand", sleeve, { glove: o.glove, bell: o.bell, bare: o.bare, upper: o.upper });
  if (o.headLast) head();
  if (!close) o.front?.(d);
  else o.near?.(d);
  return d;
}
export function dress(l: Look, o: Outfit): Figure {
  const a = draw(l, o, 0);
  const b = draw(l, o, 1);
  a.p.outline();
  b.p.outline();
  const hand: P = [Math.round(a.r.hand[0]), Math.round(a.r.hand[1])];
  if (!o.arms.kind) return { body: a.p, step: b.p, hand, grip: [0, 0] };
  const w = weaponPx({ kind: o.arms.kind, fist: o.glove ?? l.skin, fistSize: Math.max(1.4, a.r.arm * 0.34), low: GROUND - hand[1] + 1, size: SIZE[l.race], tilt: LEAN[o.arms.kind] ?? 0, ...o.arms });
  return { body: a.p, step: b.p, weapon: w.px, hand, grip: w.grip };
}
/** Short things are held a little forward. Poles stand straight, because their foot is on the ground. */
const LEAN: Record<string, number> = { sword: 14, greatsword: 10, dagger: 26, axe: 8, hammer: 8, mattock: 6, cleaver: 10, maul: 6, wardenblade: 7, clapper: 16, billhook: 14, needle: 24, pick: 8, knife: 28, shiv: 20, sabre: 14, club: 8, lock: 8, paddle: 8, fiddle: 6 };
