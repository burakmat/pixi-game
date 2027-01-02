/**
 * What comes back to him on the last night, one thing a round. None of this is shown anywhere before that night is over,
 * and everything it counts has to be worth doing for what it does in the week it is done.
 */
export type GiftId = "hills" | "told" | "word" | "leg";
/** Faint, steady, full. Never nothing. */
export type Strength = 0 | 1 | 2;
export interface Gift {
  k: GiftId;
  s: Strength;
  /** What was counted. */
  n: number;
  /** There was none of it at all. A word that was not true is a word. */
  none?: true;
  /** Who sits on the hills, or the one he sat with who is nearest to him. */
  names?: string[];
}
/** In the order in which they come. What each brings with it, and from how many on it is steady, and full. */
export const GIFTS: Record<GiftId, { move: string; steady: number; full: number }> = {
  hills: { move: "letThereBe", steady: 3, full: 6 },
  told: { move: "giveMeYourFear", steady: 20, full: 56 },
  word: { move: "getUp", steady: 8, full: 20 },
  leg: { move: "flameStrike", steady: 5, full: 9 },
};
export const GIFT_ORDER = Object.keys(GIFTS) as GiftId[];
export const giftMove = ({ k, s }: Pick<Gift, "k" | "s">) => `${GIFTS[k].move}${["~faint", "~steady", ""][s]}`;
/** How much of its share of his growing a gift brings, by how strong it is. */
export const SHARE = [0.35, 0.7, 1];
/** Every number of the end of the last night: see tools/last.ts. */
export const COMES_OUT = {
  /** He comes out as a man, about as strong as the best of them with nothing on, and this is what all four in full make of him. */
  hp: [1, 2.2],
  atk: [1, 4],
  /** How much of a blow meant for one of his lands on him instead, and how much of that he feels, by how well he knows what they are afraid of. */
  carries: 0.75,
  feels: [1, 0.85, 0.75],
  /** When he is about to fall, one of the dead takes everything from him that he has carried, and leaves him standing with so much of his health. */
  stands: 0.5,
  /** What he comes out to: its health and its strength, and how much of that strength it gains every round. */
  it: { hp: 1.15, atk: 1, gains: 0.25 },
  /** What each thing that was still loose adds to its health, if he has to come out early. */
  each: 0.04,
};
/** What the leg does to what is standing at the other end of the yard, for everything that was used of it. */
export const fed = (power: number) => 1 + Math.min(6, power) * 0.04;
