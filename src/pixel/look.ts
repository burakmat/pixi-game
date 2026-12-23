import { CAST } from "../content/cast";
import { COMPANY, companyOf } from "../content/company";
import type { ClassId, RaceId } from "../rules/types";
import { isKeeperLook, unpackFace, type OriginId } from "./face";
import { GARB, HAIR, SKIN } from "./palette";
import { ramp, type Ramp } from "./px";

export interface Look {
  race: RaceId;
  cls: ClassId;
  skin: Ramp;
  hair: Ramp;
  /** Main cloth, trim, legs. */
  garb: [Ramp, Ramp, Ramp];
  hairStyle: number;
  beard: number;
  brow: number;
  eyes: string;
  mark: number;
  fem: boolean;
  /** Set for the twenty-four, for Marra, and for the keeper. Anyone else is a stranger with a `cut`. */
  who?: string;
  origin?: OriginId;
  /** Which of their trade's outfits a stranger wears, and which hat with it. */
  cut: number;
  hat: number;
}
const EYES = ["#3a5c8c", "#4c7a4c", "#6b4428", "#3c3430", "#8c6a2c", "#5c4a7c"];

/** For the few words that need one. Nobody whose own story leaves it open is given one here. */
export const pronouns = (a?: { cast?: string }) =>
  !a?.cast || ["vaelis", "ithil", "joss"].includes(a.cast) ? { their: "their", them: "them" } : CAST[a.cast].look[0] ? { their: "her", them: "her" } : { their: "his", them: "him" };
/** The woman with the keys. She is nobody's adventurer, so she is not in the cast. */
export const MARRA = { look: -1000, race: "human" as const, cls: "cleric" as const, name: "Marra" };
const CAST_IDS = Object.keys(CAST);

/** The cast are drawn as they were written, the keeper as they were chosen. Strangers come out of their seed. */
export function lookOf(a: { look: number; race: RaceId; cls: ClassId }): Look {
  if (a.look === MARRA.look)
    return { race: "human", cls: "cleric", skin: ramp("#c08c68"), hair: ramp("#8c8890", 0.4), garb: [ramp("#5a4a52", 0.35), ramp("#8e2f2b", 0.4), ramp("#2e2834", 0.3)], fem: true, hairStyle: 3, beard: 0, brow: 0, eyes: "#5c6c7c", mark: 0, who: "marra", cut: 0, hat: 0 };
  const friend = companyOf(a.look);
  if (friend) {
    const { skin, hair, ...f } = COMPANY[friend].face;
    return { ...f, race: a.race, cls: a.cls, skin: ramp(skin), hair: ramp(hair, 0.4), garb: GARB[a.cls][0].map((c) => ramp(c, 0.45)) as Look["garb"], who: friend, cut: 0, hat: 0 };
  }
  let s = Math.max(0, a.look);
  const take = (n: number) => {
    const v = s % n;
    s = Math.floor(s / n) + 13;
    return v;
  };
  const keeper = isKeeperLook(a.look) ? unpackFace(a.look) : undefined;
  // The old tunic is green, and always was.
  const [skins, hairs, garbs] = [SKIN[a.race], HAIR[a.race], GARB[keeper?.origin === "sellsword" ? "rogue" : a.cls]];
  const who = keeper ? undefined : CAST_IDS[-1 - a.look];
  const known = keeper?.bits ?? (who ? CAST[who].look : undefined);
  const [fem, skin, hair, garb] = known ?? [take(2), take(skins.length), take(hairs.length), take(garbs.length)];
  const [hairStyle, beard, brow, eyes, mark] = known?.slice(4) ?? [take(6), fem ? 0 : a.race === "dwarf" ? 1 + take(3) : a.race === "elf" ? 0 : take(4), take(3), take(EYES.length), take(7)];
  return {
    race: a.race, cls: a.cls, skin: ramp(skins[skin % skins.length]), hair: ramp(hairs[hair % hairs.length], 0.4), garb: garbs[garb % garbs.length].map((c) => ramp(c, 0.45)) as Look["garb"], fem: !!fem,
    hairStyle, beard, brow, eyes: EYES[eyes % EYES.length], mark, who, origin: keeper?.origin, cut: take(4), hat: take(3),
  };
}
