import type { OriginId } from "../pixel/face";
import type { ClassId, Mods, RaceId } from "../rules/types";

/** What the keeper was before they were a keeper. How they fight is ORIGIN_KIT in moves.ts. */
export const ORIGIN: Record<OriginId, { mods: Mods; gear: string }> = {
  // Whoever goes out with them fights in step.
  deserter: { mods: { partyDmg: 6 }, gear: "sword" },
  // Nobody they bury gets up again (see mourn).
  sexton: { mods: { vsUndead: 25 }, gear: "sword" },
  poacher: { mods: { goldPct: 20, vsBeast: 15 }, gear: "dagger" },
  // An ember in their hand takes more of the cold out (see cleanse).
  witch: { mods: { corruptPct: -40 }, gear: "staff" },
  // The hearth holds one more ember (see emberMax).
  lamplighter: { mods: { healPct: 15 }, gear: "censer" },
  // People stay for the music (see overnight).
  fiddler: { mods: { partyDodge: 5 }, gear: "dagger" },
  // Big, and still hard to move.
  sellsword: { mods: { hpPct: 12, stunResist: 40 }, gear: "sword" },
};

/** Everybody who ever kept a house had lost somebody. */
export const LOST = ["child", "brother", "pupil", "mother"] as const;
export type LostId = (typeof LOST)[number];

/** The household of the thirty-ninth, who paid the Flamebearers for one night. You see them then, and once more. */
export const HOUSEHOLD: { id: string; name: string; race: RaceId; cls: ClassId; look: number }[] = [
  { id: "house:1", name: "Bertram", race: "human", cls: "warrior", look: 593947170 },
  { id: "house:2", name: "Birgit", race: "dwarf", cls: "cleric", look: 63365393 },
  { id: "house:3", name: "Tobias", race: "human", cls: "rogue", look: 102961048 },
];
