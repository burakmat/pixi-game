import { Px } from "./px";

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
