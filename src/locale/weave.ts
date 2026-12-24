import type { CastText } from "./cast/types";

type Told = Record<string, { title: string; text: string; c: [string, string, string?][] }>;
/** Every scene in one place: the road's, the story's, the cast's own, and the choices only a past like yours would think of. */
export function weave(cast: Record<string, CastText>, scenes: Told, own: Record<string, [string, string][]>): Told {
  const theirs = Object.fromEntries(Object.entries(cast).flatMap(([id, c]) => [[`${id}Confide`, c.confide], [`${id}Ask`, c.ask], [`${id}End`, c.end]]));
  const said: Told = { ...scenes, ...theirs };
  for (const [id, lines] of Object.entries(own)) if (said[id]) said[id] = { ...said[id], c: [...said[id].c, ...lines] };
  return said;
}
