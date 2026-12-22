import { useSyncExternalStore } from "react";
import { fire, music, play, setDread } from "../audio/audio";
import { LONG_NIGHT } from "../content/world";
import { finish, type Battle } from "../rules/battle";
import { endDay, finishBattle, newGame } from "../rules/days";
import type { EventResult } from "../rules/events";
import { lastKeeper, load, remember, save, wipe } from "../rules/save";
import type { Difficulty, DayReport, Game } from "../rules/types";

export type Panel = "board" | "bar" | "book" | "hall" | "settings";
export interface State {
  view: "title" | "game";
  game?: Game;
  panel?: Panel;
  /** Whom or what the open panel is about. */
  focus?: string;
  /** What an event came to. It has already left game.pending, so the screen keeps it here. */
  result?: EventResult;
  night: boolean;
  dawn?: DayReport;
}
let state: State = { view: "title", game: load(), night: false };
const listeners = new Set<() => void>();
export const getState = () => state;
export function subscribe(f: () => void) {
  listeners.add(f);
  return () => void listeners.delete(f);
}
export function set(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((f) => f());
}
export const useStore = () => useSyncExternalStore(subscribe, getState);
export const useGame = () => useStore().game!;

/** Rules mutate, React compares: every change happens on a copy, and a refused one leaves no trace. */
export function act<T>(rule: (g: Game) => T): T {
  const g = structuredClone(state.game!);
  const out = rule(g);
  if (out) {
    save(g);
    if (g.over && !state.game!.over) remember(g);
    set({ game: g });
  } else play("no");
  return out;
}

export function begin(guild: string, difficulty: Difficulty) {
  const g = newGame(Math.floor(Math.random() * 2 ** 30), guild, difficulty, lastKeeper());
  save(g);
  set({ game: g, view: "game", panel: undefined, result: undefined, dawn: undefined });
}
export const resume = () => set({ view: "game", panel: undefined });
export const toTitle = () => set({ view: "title", panel: undefined, result: undefined, dawn: undefined, game: state.game?.over ? leave() : state.game });
function leave() {
  wipe();
  return undefined;
}
export function abandon() {
  wipe();
  set({ view: "title", game: undefined, panel: undefined, result: undefined, dawn: undefined });
}

const NIGHT_MS = 1500;
/** The rules run at the darkest moment, so the room is different when the light comes back. */
export function sleep() {
  if (state.night) return;
  play("night");
  set({ night: true, panel: undefined, dawn: undefined });
  setTimeout(() => {
    act((g) => endDay(g));
    set({ dawn: state.game!.report });
  }, NIGHT_MS * 0.5);
  setTimeout(() => {
    set({ night: false });
    if (!state.game?.pending.length && !state.game?.over) play("dawn");
  }, NIGHT_MS);
}

export function concludeBattle(questId: string, b: Battle) {
  finish(b);
  act((g) => finishBattle(g, questId, b));
}

/** What should be playing follows from the state, so no screen has to remember to change it. */
export function score(s: State) {
  const g = s.game;
  if (s.view === "title" || !g) {
    setDread(0);
    fire(true);
    return music("title");
  }
  const p = g.pending[0];
  const q = p && "questId" in p ? g.active.find((x) => x.id === p.questId) : undefined;
  setDread(Math.min(1, g.day / LONG_NIGHT));
  const fighting = p?.t === "battle" && !s.night;
  fire(!fighting);
  if (g.over) return music(g.over.win && !p ? "title" : "dark");
  if (fighting) return music(q && q.kind !== "hunt" && q.kind !== "reclaim" ? "boss" : "battle");
  if (p?.t === "delve" || p?.t === "omen") return music("dark");
  music("tavern");
}
subscribe(() => score(state));
