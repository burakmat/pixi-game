/**
 * The keeper's face is packed into the one `look` number everybody has, so nothing that draws or saves
 * a person has to know that this one was chosen and not written.
 */
export const ORIGINS = ["deserter", "sexton", "poacher", "witch", "lamplighter", "fiddler", "sellsword"] as const;
/** The order they are offered in. The one above is the order they are packed in, and must not change. */
export const ORIGINS_SHOWN: readonly (typeof ORIGINS)[number][] = ["sellsword", ...ORIGINS.slice(0, 6)];
export type OriginId = (typeof ORIGINS)[number];
/** [fem, skin, hair, garb, hairStyle, beard, brow, eyes, mark], the same order as a cast look. */
export type FaceBits = [number, number, number, number, number, number, number, number, number];
export const FACE_SIZES: FaceBits = [2, 5, 7, 3, 6, 4, 3, 6, 7];
export const KEEPER_LOOK = 2000;

export function packFace(origin: OriginId, bits: FaceBits): number {
  let n = ORIGINS.indexOf(origin);
  FACE_SIZES.forEach((size, i) => (n = n * size + (bits[i] % size)));
  return -(KEEPER_LOOK + n);
}
export const isKeeperLook = (look: number) => look <= -KEEPER_LOOK;
export function unpackFace(look: number): { origin: OriginId; bits: FaceBits } {
  let n = -look - KEEPER_LOOK;
  const bits = [...FACE_SIZES] as FaceBits;
  for (let i = FACE_SIZES.length - 1; i >= 0; i--) {
    bits[i] = n % FACE_SIZES[i];
    n = Math.floor(n / FACE_SIZES[i]);
  }
  return { origin: ORIGINS[n], bits };
}
