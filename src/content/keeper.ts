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

/**
 * What he says at the gate. `steady` and `full`: how much it has to have come true, before they believe it, and before they do not ask. `untrue`: what it costs when it has not.
 * `worse`: how much more of the country goes, if they turn back from "Come home". `shut`: for how many nights nobody tries that again. `held`: after so many rounds it was no flight.
 * `rep`: what a job that has to be done is worth. `unsaid`: what "Nobody could have known" takes off it.
 */
export const WORD = { steady: 8, full: 20, untrue: 3, worse: 3, shut: 3, held: 3, rep: 1.5, unsaid: 3 };
/** Of those who go down and would be lost, how many are, where the job was done all the same. Told to come home, nobody is left lying there. Told that it has to be done, nobody stops for them, and it is as in a job that is lost. */
export const LYING = { home: 0, nothing: 0.3, done: 1 };
/** Gone through the evening before: what every other way in asks less. */
export const THROUGH = { less: 3 };

/** The farm in the Vale where the Flamebearers slept the night before. You see them then, and once more. */
export const HOUSEHOLD: { id: string; name: string; race: RaceId; cls: ClassId; look: number }[] = [
  { id: "house:1", name: "Bertram", race: "human", cls: "warrior", look: 593947170 },
  { id: "house:2", name: "Birgit", race: "dwarf", cls: "cleric", look: 63365393 },
  { id: "house:3", name: "Tobias", race: "human", cls: "rogue", look: 102961048 },
];
