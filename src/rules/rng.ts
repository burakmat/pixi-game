/** Seeded randomness. The state is one number kept in the save, so a reload replays the same dice. */
export interface HasRng {
  rng: number;
}

export function next(s: HasRng): number {
  s.rng = (s.rng + 0x6d2b79f5) | 0;
  let t = s.rng;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** Whole number from min to max, both included. */
export const int = (s: HasRng, min: number, max: number) => min + Math.floor(next(s) * (max - min + 1));
export const chance = (s: HasRng, percent: number) => next(s) * 100 < percent;
export const pick = <T>(s: HasRng, list: readonly T[]): T => list[Math.floor(next(s) * list.length)];

export function weighted<T>(s: HasRng, list: readonly T[], weight: (item: T) => number): T {
  const total = list.reduce((sum, item) => sum + weight(item), 0);
  let roll = next(s) * total;
  for (const item of list) {
    roll -= weight(item);
    if (roll < 0) return item;
  }
  return list[list.length - 1];
}

export function shuffle<T>(s: HasRng, list: readonly T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next(s) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
/** The same number between 0 and 1 for the same words, for things that have to look the same every time they are looked at. */
export const seeded = (words: string) => next({ rng: [...words].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7) });
