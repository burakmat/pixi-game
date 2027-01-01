import type { OriginId } from "../pixel/face";
import type { ClassId, RaceId } from "../rules/types";

/** What the keeper was is worth something to the house, and to nobody on the road. How they fought is ORIGIN_KIT in moves.ts. */
export const PAST = {
  // Knows what a day is worth, and says so.
  sellsword: { wages: 10 },
  // A night less for whoever is in the yard.
  deserter: { nights: 1 },
  // Nobody they bury gets up again (see mourn).
  sexton: {},
  // Knows who pays, and what for.
  poacher: { gold: 10 },
  // An ember in their hand takes more of the cold out (see cleanse).
  witch: { cleanse: 12 },
  // The hearth holds one more ember (see emberMax).
  lamplighter: { embers: 1 },
  // People stay for the music (see overnight).
  fiddler: { loyalty: 0.7 },
} satisfies Record<OriginId, Record<string, number>>;

/** The farm in the Vale where the Flamebearers slept the night before. You see them then, and once more. */
export const HOUSEHOLD: { id: string; name: string; race: RaceId; cls: ClassId; look: number }[] = [
  { id: "house:1", name: "Bertram", race: "human", cls: "warrior", look: 593947170 },
  { id: "house:2", name: "Birgit", race: "dwarf", cls: "cleric", look: 63365393 },
  { id: "house:3", name: "Tobias", race: "human", cls: "rogue", look: 102961048 },
];
