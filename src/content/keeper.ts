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
  sellsword: { mods: { hpPct: 12, stunResist: 60 }, gear: "sword" },
};

/** The farm in the Vale where the Flamebearers slept the night before. You see them then, and once more. */
export const HOUSEHOLD: { id: string; name: string; race: RaceId; cls: ClassId; look: number }[] = [
  { id: "house:1", name: "Bertram", race: "human", cls: "warrior", look: 593947170 },
  { id: "house:2", name: "Birgit", race: "dwarf", cls: "cleric", look: 63365393 },
  { id: "house:3", name: "Tobias", race: "human", cls: "rogue", look: 102961048 },
];

/** What the keeper still has from before the song. Three times, one of two: something for whoever goes without them, or something for the board. */
export const KEEP_LEVELS = [4, 8, 12];
export const KEEPS = [["way", "tell"], ["seen", "listen"], ["now", "hand"]] as const;
export type KeepId = (typeof KEEPS)[number][number];
/** So much less is asked of whoever goes first, when you have told them how. */
export const LISTEN = 3;
