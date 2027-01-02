import { useSyncExternalStore } from "react";
import { fire, heat, music, play, setDread } from "../audio/audio";
import { CHAPTER_DAYS, GRAND_MONTHS } from "../content/story";
import { LONG_NIGHT } from "../content/world";
import { finish, type Battle } from "../rules/battle";
import { endDay, finishBattle, newGame } from "../rules/days";
import type { EventResult } from "../rules/events";
import { isOpen, light } from "../rules/story";
import { decode, encode, forgetDusk, forgetFight, keepDusk, lastKeeper, load, loadDusk, remember, SAVE, save, wipe } from "../rules/save";
import type { Difficulty, DayReport, Game } from "../rules/types";

export type Panel = "board" | "bar" | "book" | "hall" | "world" | "talk" | "settings";
export interface State {
  view: "title" | "game";
  game?: Game;
  panel?: Panel;
  /** Whom or what the open panel is about. */
  focus?: string;
  /** What an event came to. It has already left game.pending, so the screen keeps it here. */
  result?: EventResult;
  /** Whatever is waiting to be told waits a little longer: somebody is still speaking. */
  hush?: boolean;
  night: boolean;
  dawn?: DayReport;
  /** What is said into the dark tonight, if anything is. */
  murmur?: string;
  /** Somebody has gone on with it in another window, and this one is behind. */
  elsewhere?: boolean;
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

/** Everything as it was a moment ago. Only for something that was sold by a slip of the hand. */
export function takeBack(before: Game) {
  save(before);
  set({ game: before });
}

export function begin(guild: string, difficulty: Difficulty) {
  wipe();
  const g = newGame(Math.floor(Math.random() * 2 ** 30), guild, difficulty, lastKeeper());
  forgetDusk();
  save(g);
  set({ game: g, view: "game", panel: undefined, result: undefined, dawn: undefined });
}
/** What came home this morning is said again, in case you left before it was. */
export const resume = () => set({ view: "game", panel: undefined, dawn: state.game?.report?.back && state.game.report });
export const toTitle = () => set({ view: "title", panel: undefined, result: undefined, dawn: undefined, game: state.game?.over ? leave() : state.game });
function leave() {
  wipe();
  return undefined;
}
export function abandon() {
  wipe();
  set({ view: "title", game: undefined, panel: undefined, result: undefined, dawn: undefined });
}

/** Your guild as a file, to be opened somewhere else. */
export function takeBook() {
  const g = state.game!;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([encode(g)], { type: "application/json" }));
  a.download = `${g.guild.replace(/[^\p{L}\p{N}]+/gu, "-")}-${g.day}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
/** The guild that will not open leaves as a file, and the title comes back without it. */
export function asideBook() {
  if (state.game) takeBook();
  wipe();
  setTimeout(() => location.reload(), 600);
}
export function openBook(text: string): boolean {
  const g = decode(text);
  if (!g) return false;
  forgetFight();
  forgetDusk();
  save(g);
  set({ game: g, view: "game", panel: undefined, result: undefined, dawn: undefined, night: false });
  return true;
}
if (typeof addEventListener !== "undefined")
  addEventListener("storage", (e) => {
    if (e.key !== SAVE) return;
    if (state.view === "title") set({ game: load() });
    else set({ elsewhere: true });
  });

/** The last night over again, from how things stood when the sun did not come up. */
export const mayAgain = (g: Game) => g.over?.reason === "siege" && !!loadDusk();
export function lastNightAgain() {
  const g = loadDusk();
  if (!g) return;
  forgetFight();
  save(g);
  set({ game: g, view: "game", panel: undefined, result: undefined, dawn: undefined });
}

/** The first thing the player ever does. */
export function kindle() {
  if (state.game!.flags.lit) return;
  play("ignite");
  const g = structuredClone(state.game!);
  light(g);
  // The room comes up out of the dark before anyone speaks.
  const said = g.pending.splice(0);
  save({ ...g, pending: said });
  set({ game: g });
  // Leaving for the title in the meantime must not lose the scene.
  setTimeout(() => state.game?.flags.lit && !isOpen(state.game, "bar") && !state.game.pending.length && set({ game: { ...state.game, pending: said } }), 2600);
}

const NIGHT_MS = 1500;
const MURMUR_MS = 4600;
const MONTH_MS = 4200;
/** The rules run at the darkest moment, so the room is different when the light comes back. */
let wakeUp: (() => void) | undefined;
let slept = false;
/** A click cuts the night short, but not before the day has turned. */
export const hurry = () => void (slept && wakeUp?.());
export function sleep(murmur?: string) {
  if (state.night) return;
  play("night");
  slept = false;
  // The first night of a month belongs to the month.
  if (CHAPTER_DAYS.includes(state.game!.day + 1)) murmur = undefined;
  if (murmur) setTimeout(() => play("whisper"), 700);
  set({ night: true, panel: undefined, dawn: undefined, murmur });
  let rest: ReturnType<typeof setTimeout>;
  wakeUp = () => {
    wakeUp = undefined;
    clearTimeout(rest);
    set({ night: false, murmur: undefined });
    if (!state.game?.pending.length && !state.game?.over) play("dawn");
  };
  setTimeout(() => {
    act((g) => endDay(g));
    if (state.game!.day === LONG_NIGHT && !state.game!.over) keepDusk(state.game!);
    slept = true;
    const { report } = state.game!;
    set({ dawn: report });
    if (report?.month && !GRAND_MONTHS.includes(report.month)) {
      clearTimeout(rest);
      rest = setTimeout(() => wakeUp?.(), MONTH_MS);
    }
  }, NIGHT_MS * 0.5);
  rest = setTimeout(() => wakeUp?.(), murmur ? MURMUR_MS : NIGHT_MS);
}

export function concludeBattle(questId: string, b: Battle) {
  finish(b);
  forgetFight();
  act((g) => finishBattle(g, questId, b));
}

/** Scenes in which nobody would want a tune. */
const HUSHED = new Set(["towerLog", "aerisSong", "whoFollows", "supperForTwo", "twelfth", "oneTable", "wishQuiet", "wishRaise", "wishLighten", "whatYouKilled", "lastVerse", "aerisAsks", "aerisFinds", "bringHerHome", "sheWalksHome", "lastEvening"]);

/** Where she has the end of it. */
const WHOLE = new Set(["lastVerse", "bringHerHome"]);
/** And in these not even that. The hearth burns by itself. */
const SILENT = new Set(["theGrave", "atTheDoor", "starsOut", "emptyPlace", "reckoning"]);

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
  // The first night looks after its own music.
  if (p?.t === "opening") return;
  const fighting = p?.t === "battle" && !s.night;
  fire(!fighting && !!g.flags.lit && p?.t !== "chapter");
  // Every voice of it: whoever opens the page here has not heard them come in one by one.
  if (g.over?.ending === "risen") heat(4);
  if (g.over) return music(!g.over.win ? "dark" : g.over.ending === "risen" ? "flame" : "dawn");
  if (p?.t === "chapter") return music(p.n && p.n < 10 ? "verse" : "dark");
  if (!g.flags.lit) return music(undefined);
  if (fighting) return music(q?.kind === "siege" ? "siege" : q && ["boss", "hollow", "tourney"].includes(q.kind) ? "boss" : "battle");
  if (s.night) return s.murmur ? music(undefined) : undefined;
  const scene = s.result?.event ?? (p?.t === "event" ? p.event : undefined);
  if (scene && SILENT.has(scene)) return music(undefined);
  if (scene && HUSHED.has(scene)) return music(WHOLE.has(scene) ? "whole" : "verse");
  if (p?.t === "delve" || p?.t === "omen") return music("dark");
  music(g.seen.includes("theGrave") ? "tavernLate" : "tavern");
}
subscribe(() => score(state));
