import { en } from "./en";

/** Swap this for another table with the same shape to translate the game. */
const table: unknown = en;
type Params = Record<string, string | number>;

export function raw(path: string): unknown {
  return path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], table);
}
/** `{name}` is replaced; `{n|night|nights}` picks a word by number. */
export function fill(text: string, p: Params = {}): string {
  return text
    .replace(/\{(\w+)\|([^|}]*)\|([^}]*)\}/g, (_, k, one, many) => (Number(p[k]) === 1 ? one : many))
    .replace(/\{(\w+)\}/g, (m, k) => (k in p ? String(p[k]) : m));
}
export function t(path: string, p?: Params): string {
  const v = raw(path);
  return typeof v === "string" ? fill(v, p) : path;
}
export const list = (path: string): string[] => (raw(path) as string[] | undefined) ?? [];
