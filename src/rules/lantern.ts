import { LEADS, WAYS, type Way } from "../content/lantern";
import type { Adventurer, Game, Quest } from "./types";

/** You are never there, so somebody goes in front. */
export const wayOf = (a: Pick<Adventurer, "cast" | "look">): Way => WAYS.find((w) => a.cast && LEADS[w].includes(a.cast)) ?? WAYS[Math.abs(a.look) % 3];
/** You know how they lead once you have seen it, or once they have told you who they are. */
export const seenLead = (g: Pick<Game, "flags" | "seen">, a: Adventurer) => !!g.flags[`led:${a.id}`] || g.seen.includes(`${a.cast}Confide`);
/** Nobody carries it at your own door, or in the ring, or with nobody behind them. */
export function carrier(q: Pick<Quest, "kind" | "lead">, party: Adventurer[]): Adventurer | undefined {
  if (party.length < 2 || ["siege", "raid", "tourney"].includes(q.kind)) return undefined;
  return party.find((a) => a.id === q.lead) ?? party.reduce((x, y) => (y.xp > x.xp ? y : x));
}
