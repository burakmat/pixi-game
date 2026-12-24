import { TRAITS } from "../content/people";
import { isKeeper } from "./people";
import { isRaised } from "./story";
import type { Adventurer, Game } from "./types";

/** What is said about somebody afterwards: a key under `became` in the locale, and whoever or whatever is in it. */
export interface Became { k: string; other?: string; boss?: string; who?: string }
/** What an answer comes to over a grave. Only where there is something to say. */
export const GRAVE = ["scar1", "stone0", "stone1", "road0", "road1", "blade0", "blade1", "beside0", "beside1", "home1"];
/** And if there is no grave. */
export const WALKS = ["cold0", "road1"];
/** The dead get one line at most. The living get two: what is between them and somebody else, and what is on them. */
export function became(g: Game, a: Adventurer, alive: boolean): Became[] {
  const word = a.word && `${a.word.k}${a.word.yes ? 0 : 1}`;
  const home = g.roster.find((x) => x.id === a.beside);
  const other = (home ?? g.fallen.find((f) => f.who.id === a.beside)?.who)?.name;
  const here = !!home && !(g.over && !g.over.win);
  if (!alive) {
    const walks = g.hollows.some((h) => h.id === a.id);
    if (!word || !(walks ? WALKS : GRAVE).includes(word) || (word === "beside0" && !here)) return [];
    return [{ k: `${walks ? "walks" : "grave"}.${word}`, other }];
  }
  const between = (): Became | undefined => {
    if (a.word && a.word.k !== "beside") return { k: `word.${a.word.k}.${a.word.yes ? 0 : 1}` };
    if (!other) return undefined;
    if (a.word) return { k: here ? `word.beside.${a.word.yes ? 0 : 1}` : `alone.${a.word.yes ? 0 : 1}`, other };
    if (!here) return { k: "left" };
    // Said once for the two of them, and not in the same words for the next two.
    const first = g.roster.filter((x) => x.beside && x.id < x.beside);
    return a.id < home!.id && home!.word?.k !== "beside" ? { k: `both.${first.indexOf(a) % 3}`, other } : undefined;
  };
  const on = (): Became | undefined => {
    if (isRaised(a)) return { k: "raised" };
    if (a.cast && !a.ended && g.seen.includes(`${a.cast}Confide`)) return { k: "unsettled" };
    if (a.learned) return { k: "handed" };
    const named = a.gear.weapon?.named;
    if (named && a.word?.k !== "blade") return { k: `blade.${named.who === a.name ? 0 : 1}`, boss: named.boss, who: named.who };
    const mark = a.traits.filter((t) => TRAITS[t]?.earned === "deed" || (TRAITS[t]?.earned === "scar" && a.word?.k !== "scar")).at(-1);
    return mark ? { k: `mark.${mark}` } : undefined;
  };
  return [between(), on()].filter((x): x is Became => !!x);
}
/** How often you were asked for something, and how often you gave it. */
export function askedOf(g: Pick<Game, "roster" | "fallen">) {
  const all = [...g.roster, ...g.fallen.filter((f) => !g.roster.some((a) => a.id === f.who.id)).map((f) => f.who)].filter((a) => !isKeeper(a) && a.word);
  return { n: all.length, yes: all.filter((a) => a.word!.yes).length };
}
