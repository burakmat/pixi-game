import { useMemo } from "react";
import { GRAND_MONTHS } from "../content/story";
import { LONG_NIGHT } from "../content/world";
import { hurry, useStore } from "../game/store";
import { list, raw, t } from "../locale";
import { flame } from "../rules/story";
import type { Game } from "../rules/types";
import { first, useKeys } from "./ui";

const pick = <T,>(l: T[]) => l[Math.floor(Math.random() * l.length)];

/** You lie awake, and hear what the house is afraid of. Picked from what is true tonight. */
export function murmur(g: Game): string | undefined {
  if (g.day < 2 || g.over) return undefined;
  const lines: { text: string; w: number }[] = [];
  const add = (kind: string, w: number, p = {}) => lines.push({ text: t(`story.murmur.${kind}.${Math.floor(Math.random() * list(`story.murmur.${kind}`).length)}`, p), w });
  add("any", 3);
  const lost = g.fallen.filter((f) => f.cause !== "left" && f.day > 0).at(-1);
  if (lost) add("dead", 3, { dead: first(lost.who.name) });
  if (g.unpaid) add("unpaid", 5);
  const taken = g.roster.filter((a) => a.corruption >= 30);
  if (taken.length) add("corrupt", 3, { hero: first(pick(taken).name) });
  const hurt = g.roster.filter((a) => a.wounds > 40);
  if (hurt.length) add("wounded", 2, { hero: first(pick(hurt).name) });
  if (g.active.length) add("away", 2);
  if (LONG_NIGHT - g.day < 18) add("late", 4);
  if (g.seen.includes("whatYouKilled")) add("known", 4);
  else if (flame(g)) add("flame", 3);
  const mine = g.roster.filter((a) => a.cast && !a.ended && !a.questId);
  if (mine.length) lines.push({ text: t(`cast.${pick(mine).cast}.fear`), w: 6 });
  let roll = Math.random() * lines.reduce((s, l) => s + l.w, 0);
  return lines.find((l) => (roll -= l.w) < 0)?.text;
}

export function Night() {
  const { murmur: text, dawn } = useStore();
  const month = dawn?.month && !GRAND_MONTHS.includes(dawn.month) ? (raw("story.chapter") as string[][])[dawn.month] : undefined;
  const key = useMemo(() => Math.random(), []);
  useKeys({ " ": hurry, Enter: hurry, Escape: hurry });
  return <div className="night-words" key={key} aria-live="polite" onClick={hurry}>{month ? <div className="month"><h2>{month[0]}</h2><p className="prose">{month[1]}</p></div> : text && <p className="prose">{text}</p>}</div>;
}
