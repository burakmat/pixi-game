import type { Mods } from "../rules/types";
import type { EventDef } from "./events";

/** What your people ask of you: from which night to which, how many nights apart, and what they have to have been through with you first. */
export const PLEA = { from: 13, to: 66, every: 6, quests: 3, loyalty: 35 };
/** What came out of this winter first, and what comes out of a calling after that. */
export const PLEA_IDS = ["home", "blade", "beside", "cold", "song", "scar", "road", "dead", "hearth", "stone"] as const;
export type PleaId = (typeof PLEA_IDS)[number];
export const OWN_FIRST = 6;
/** For good: if you gave it, and if you did not. */
export const PLEAS: Record<PleaId, [Mods, Mods]> = {
  scar: [{ armor: 8, dmgPct: -6 }, { dmgPct: 8, armor: -6 }],
  song: [{ dodge: 5 }, { opening: 20 }],
  cold: [{ dmgPct: 12 }, { corruptPct: -30, dmgPct: -4 }],
  beside: [{ guards: 20, hpPct: -8 }, { hpPct: 8 }],
  stone: [{ hpPct: 8 }, { dmgPct: 5 }],
  hearth: [{ healPct: 15, corruptPct: 20 }, { corruptPct: -30, healPct: -6 }],
  dead: [{ dodge: 6 }, { dmgPct: 6 }],
  road: [{ armor: 5 }, { dmgPct: 7 }],
  blade: [{ dmgPct: 6 }, { armor: 4 }],
  home: [{}, { dmgPct: 8, loyaltyDay: -1 }],
};
const less = (n: number) => ({ k: "loyalty", who: "hero", n: -n }) as const;
/** What each answer costs, or brings, on the night itself. */
const NOW: Record<PleaId, [EventDef["choices"][number], EventDef["choices"][number]]> = {
  scar: [{ win: [less(8)] }, { win: [less(-6)] }],
  song: [{ gold: 60, win: [{ k: "rep", n: -8 }] }, { win: [{ k: "rep", n: 12 }, less(10)] }],
  cold: [{ win: [{ k: "corruption", who: "hero", n: 5 }] }, { embers: 1, win: [{ k: "corruption", who: "hero", n: -30 }, less(15)] }],
  beside: [{ win: [] }, { win: [less(12)] }],
  stone: [{ gold: 90, win: [] }, { win: [less(12)] }],
  hearth: [{ win: [{ k: "favor", who: "temple", n: -8 }] }, { win: [less(10)] }],
  dead: [{ win: [{ k: "rep", n: -8 }] }, { win: [{ k: "wound", who: "hero", n: 25 }, { k: "rep", n: 6 }] }],
  road: [{ gold: 40, win: [] }, { win: [less(12)] }],
  blade: [{ win: [] }, { win: [less(14)] }],
  home: [{ win: [{ k: "leave" }, { k: "embers", n: 2 }, { k: "loyalty", who: "all", n: 8 }] }, { win: [less(25)] }],
};
export const pleaEvent = (k: PleaId) => `plea${k[0].toUpperCase()}${k.slice(1)}`;
export const pleaOf = (event: string): PleaId | undefined => PLEA_IDS.find((k) => pleaEvent(k) === event);
export const PLEA_EVENTS: Record<string, EventDef> = Object.fromEntries(PLEA_IDS.map((k) => [pleaEvent(k), { at: "story", hero: "any", two: k === "beside" || undefined, choices: NOW[k] }]));
