import { LONG_NIGHT } from "../content/world";
import { emberMax } from "./guild";
import { eveningLeft, others, spendEvening } from "./keeper";
import { bondOf, paired } from "./people";
import { isOpen } from "./story";
import type { Adventurer, Game } from "./types";

// ---- your own hand ----
/** On the last evening but one there is no evening after it to pay with. */
export const mayHandIn = (g: Game) => isOpen(g, "hand") && g.day < LONG_NIGHT - 1 && g.embers < emberMax(g) && eveningLeft(g) && g.flags.abed !== g.day + 1;
/** You put it in, and take one out. It does not burn. Tomorrow you do not get up. */
export function handIn(g: Game): boolean {
  if (!mayHandIn(g)) return false;
  spendEvening(g);
  takeEmber(g, g.day + 1);
  return true;
}
/** `abed` is the night on which you do not get up. */
export function takeEmber(g: Game, abed: number) {
  g.embers = Math.min(emberMax(g), g.embers + 1);
  g.flags.byHand = (g.flags.byHand ?? 0) + 1;
  g.flags.abed = abed;
}

// ---- what you answer for ----
/** The two ways of asking it: about somebody in the ground, and about somebody who is not. */
export const ASKED = ["didYouKnow", "didYouKnowUp"];
/** After so many nights it does not wait for a quiet one. */
const LONG_ENOUGH = 4;
/** Whoever walked beside them, and then whoever knew them best. */
const closest = (g: Game, id: string, from: Adventurer[]) => [...from].sort((x, y) => +(y.beside === id) - +(x.beside === id) || bondOf(g, id, y.id) - bondOf(g, id, x.id))[0];
/** It had to be done, and not all of them came home from it. You are asked once for each time, about the one who is missed most. */
export function owe(g: Game, dead: Adventurer[]) {
  const missed = (a: Adventurer) => Math.max(0, ...others(g).filter((b) => !dead.includes(b)).map((b) => (b.beside === a.id || paired(a, b) ? 200 : bondOf(g, a.id, b.id))));
  const a = [...dead].sort((x, y) => missed(y) - missed(x))[0];
  if (a) (g.unasked ??= []).push({ who: a.id, day: g.day });
}
/** Only somebody who was in the house then has anything to ask. */
const wasHere = (g: Game, x: { day: number }) => others(g).filter((a) => a.joined < x.day);
/** It waits for a morning with room in it, where `n` other things are still to be told, and for somebody who is at home to ask it. */
export function theyAsk(g: Game, n: number): boolean {
  if (!g.unasked?.length) return false;
  // Whoever has been given back is at the table, and nobody asks about them. Nor if everybody who was here then is gone.
  g.unasked = g.unasked.filter((x) => g.fallen.some((f) => f.who.id === x.who && f.cause !== "left") && wasHere(g, x).length);
  const [x] = g.unasked;
  const busy = g.pending.length + n;
  if (!x || busy > (g.day - x.day >= LONG_ENOUGH ? 2 : 1) || g.pending.some((p) => p.t === "event" && ["emptyPlace", "firstGrave", ...ASKED].includes(p.event))) return false;
  const by = closest(g, x.who, wasHere(g, x).filter((a) => !a.questId && a.corruption < 100));
  if (!by) return false;
  g.pending.push({ t: "event", event: ASKED[g.hollows.some((h) => h.id === x.who) ? 1 : 0], hero: by.id, other: x.who });
  return true;
}
/** You have said something, and it is not asked again. */
export const answered = (g: Game) => void g.unasked?.shift();
