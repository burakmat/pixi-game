import { noise, Px, type Rgb } from "./px";

/** The same drawing, after something has happened to whoever is in it. */
const again = (src: Px, f: Parameters<Px["each"]>[0]) => {
  const p = new Px(src.w, src.h);
  p.draw(src, 0, 0);
  p.each(f);
  return p;
};
const light = ([r, g, b]: [number, number, number]) => r * 0.3 + g * 0.55 + b * 0.15;

/** Only the shape of somebody, and what is wrong with it. */
export const shaded = (src: Px) =>
  again(src, (x, y, c) => {
    const l = light(c) / 255;
    return (x + y * 2) % 11 === 0 && l > 0.45 ? [58, 104, 104] : [9 + l * 22, 8 + l * 24, 18 + l * 34];
  });
/** Drained of warmth, with the cold showing through the eyes. */
export const hollowed = (src: Px) =>
  again(src, (_, __, c) => {
    const l = light(c);
    return [l * 0.5 + c[0] * 0.08, l * 0.62 + 6, l * 0.72 + 18];
  });
/** What a flame does to somebody when nobody is left in there to hold it: soot, and gold wherever the light used to fall. */
export const gilded = (src: Px) =>
  again(src, (x, y, c) => {
    const l = light(c) / 255;
    // It has cracked him from the inside, top to bottom.
    const vein = l > 0.16 && (x + Math.round(Math.sin(y / 5) * 2 + Math.sin(y / 2.3))) % 12 === 0;
    return vein ? [255, 216, 128] : l > 0.6 ? [150 + l * 90, 104 + l * 90, 44 + l * 70] : [24 + l * 120, 17 + l * 78, 26 + l * 56];
  });
/** How many pictures it takes for somebody to be gone. */
export const BURNS = 5;
/** What is left of a drawing when `step` of its five parts have burned away, from the head down, with the edge still alight. */
export function burnt(src: Px, step: number, edge: Rgb): Px {
  const p = new Px(src.w, src.h);
  p.data.set(src.data);
  let top = src.h;
  for (let i = 3; i < p.data.length; i += 4) if (p.data[i]) { top = Math.floor(i / 4 / p.w); break; }
  const tall = Math.max(1, src.h - top);
  const line = (step + 0.6) / (BURNS + 0.4) * 1.5;
  for (let y = top; y < p.h; y++) for (let x = 0; x < p.w; x++) {
    const i = (y * p.w + x) * 4;
    if (!p.data[i + 3]) continue;
    const at = noise(x >> 1, y >> 1, 5) * 0.5 + (y - top) / tall;
    if (at < line) p.data[i + 3] = 0;
    else if (at < line + 0.16) p.data.set([...edge, 255], i);
    else for (let c = 0; c < 3; c++) p.data[i + c] *= 0.72 - step * 0.08;
  }
  return p;
}
