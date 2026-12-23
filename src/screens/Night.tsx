import { useMemo } from "react";
import { LOST } from "../content/keeper";
import { hurry, useStore } from "../game/store";
import { list, t } from "../locale";
import { steps } from "../rules/story";
import type { Game } from "../rules/types";
import { first, useKeys } from "./ui";

const pick = <T,>(l: T[]) => l[Math.floor(Math.random() * l.length)];

/** What she says into the dark, picked from what is true tonight. */
export function murmur(g: Game): string | undefined {
  if (g.day < 2 || g.over || g.flags.after) return undefined;
  const lines: { text: string; w: number }[] = [];
  const add = (kind: string, w: number, p = {}) => lines.push({ text: t(`story.murmur.${kind}.${Math.floor(Math.random() * list(`story.murmur.${kind}`).length)}`, p), w });
  add("any", 3);
  // She knows whom you thought of.
  const mine = LOST.find((l) => g.flags[`lost:${l}`]);
  if (mine && g.day > 3) add(mine, 3);
  const lost = g.fallen.filter((f) => f.cause !== "left" && f.day > 0).at(-1);
  if (lost) add("dead", 3, { dead: first(lost.who.name) });
  if (g.unpaid) add("unpaid", 5);
  const taken = g.roster.filter((a) => a.corruption >= 30);
  if (taken.length) add("corrupt", 3, { hero: first(pick(taken).name) });
  const hurt = g.roster.filter((a) => a.wounds > 40);
  if (hurt.length) add("wounded", 2, { hero: first(pick(hurt).name) });
  if (g.active.length) add("away", 2);
  if (g.day > 25) add("late", 4);
  if (steps(g)) add("steps", 3);
  if (g.flags["clue:house"]) add("truth", 4);
  const known = g.roster.filter((a) => a.cast && a.quests > 1);
  if (known.length && g.day > 4) lines.push({ text: t(`cast.${pick(known).cast}.whisper`), w: 4 });
  let roll = Math.random() * lines.reduce((s, l) => s + l.w, 0);
  return lines.find((l) => (roll -= l.w) < 0)?.text;
}

export function Night() {
  const { murmur: text } = useStore();
  const key = useMemo(() => Math.random(), []);
  useKeys({ " ": hurry, Enter: hurry, Escape: hurry });
  return <div className="night-words" key={key} aria-live="polite" onClick={hurry}>{text && <p className="prose">{text}</p>}</div>;
}
