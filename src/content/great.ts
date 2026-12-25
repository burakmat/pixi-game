/**
 * What a great enemy does with a whole field of people at once. It is said two rounds before it lands, and it lands everywhere,
 * except in a few places that are marked from the start, and there is never one for everybody.
 * Two ways out, and both cost something: hurt it badly enough in time, and it never comes; or say who is to stand outside the rings.
 */
export type Room =
  /** Where they came in. */
  | "back"
  /** As near to it as they dare. */
  | "beside"
  /** Round their own lantern, and nowhere at all if that is out. */
  | "lantern"
  /** Halfway across, along the two edges. */
  | "edges";
export const GREAT: Record<string, { move: string; room: Room }> = {
  barrowKing: { move: "lieDown", room: "back" },
  digger: { move: "oneEach", room: "edges" },
  lampwright: { move: "littleMore", room: "lantern" },
  daykeeper: { move: "endOfDay", room: "back" },
  chosen: { move: "lastQuestion", room: "beside" },
  oldBearer: { move: "putDown", room: "lantern" },
  lucan: { move: "first", room: "edges" },
  choir: { move: "wholeVerse", room: "beside" },
  her: { move: "lookAtMe", room: "lantern" },
};
/** The round it first begins, the rounds between the end of one and the next, how many go without a place, and the share of its health that stops it. */
export const GREATLY = { from: 2, again: 2, short: 2, stops: 0.2 };
