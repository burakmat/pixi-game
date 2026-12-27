import type { Status } from "./moves";
import type { PathId } from "./paths";

/**
 * What one of yours begins, another can end. Four of the eight ways a calling can go know how to finish what somebody else has put on one of them:
 * their blow takes it off, and something comes of it. Once on each enemy for each of the four. So who they became matters most by who goes with them.
 */
export type EndId = "fell" | "fan" | "burst" | "spare";
export const ENDS: Partial<Record<PathId, { k: EndId; of: readonly Status[] }>> = {
  /** Cannot get out of the way: down it goes, hard, and it does nothing this round. */
  berserker: { k: "fell", of: ["root", "slow"] },
  /** The fire is on it, and on everybody beside it. */
  trickster: { k: "fan", of: ["burn"] },
  /** What is in its blood goes up all at once. */
  stormcaller: { k: "burst", of: ["poison"] },
  /** They can see where it is open, and whoever is worst off gets their breath back. */
  preacher: { k: "spare", of: ["mark", "weak"] },
};
/** How hard, next to what rock and thorns do, and as a share of health for the last. */
export const END = { fell: 1, fan: 1.2, burst: 2.4, spare: 0.25 };
