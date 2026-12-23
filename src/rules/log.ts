import type { Game } from "./types";

export function log(g: Game, k: string, p?: Record<string, string | number>) {
  g.chronicle.push({ day: g.day, k, p });
}
