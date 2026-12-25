import { en } from "./en";
import { withSuffix } from "./suffix";
import { tr } from "./tr";

/** Two tables of the same shape. tests/locale.test.ts keeps them that way. */
const TABLES = { en, tr } as const;
export type Lang = keyof typeof TABLES;
export const LANGS: Record<Lang, string> = { en: "English", tr: "Türkçe" };
const KEY = "thirteenth-flame.lang";

function guess(): Lang {
  try {
    const kept = localStorage.getItem(KEY);
    if (kept && kept in TABLES) return kept as Lang;
    return navigator.languages.find((l) => /^(tr|en)/i.test(l))?.slice(0, 2).toLowerCase() as Lang | undefined ?? "en";
  } catch {
    return "en";
  }
}
let lang: Lang = typeof window === "undefined" ? "en" : guess();
export const language = () => lang;
export function setLanguage(l: Lang) {
  lang = l;
  if (typeof document === "undefined") return;
  try { localStorage.setItem(KEY, l); } catch { /* a private window forgets */ }
  dress();
}
/** The browser hyphenates, reads aloud and changes case by the page's language. */
export function dress() {
  document.documentElement.lang = lang;
  document.title = t("title");
}

type Params = Record<string, string | number>;
const dig = (table: unknown, path: string) => path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], table);
export const raw = (path: string): unknown => dig(TABLES[lang], path) ?? dig(en, path);

/** Turkish has two letters i, so case has to be changed by somebody who knows which. */
export const low = (s: string) => s.toLocaleLowerCase(lang);
/** A name that begins with a small word, in the middle of a sentence. */
export const amid = (s: string) => (lang === "en" ? s.replace(/^(The|What) /, low) : s);
export const cap = (s: string) => s.charAt(0).toLocaleUpperCase(lang) + s.slice(1);

/** `{name}` is replaced, `{Name}` the same with a capital, `{name'in}` with a Turkish ending; `{n|night|nights}` picks a word by number. */
export function fill(text: string, p: Params = {}): string {
  const value = (k: string) => {
    if (k in p) return String(p[k]);
    const small = k[0].toLowerCase() + k.slice(1);
    return small in p ? cap(String(p[small])) : undefined;
  };
  return text
    .replace(/\{(\w+)\|([^|}]*)\|([^}]*)\}/g, (_, k, one, many) => (Number(p[k]) === 1 ? one : many))
    .replace(/\{(\w+)(?:'(\p{L}+))?\}/gu, (m, k: string, end?: string) => {
      const v = value(k);
      return v === undefined ? m : end && v ? withSuffix(v, end) : v;
    })
    // Turkish puts the percent sign first, and the plus before that.
    .replace(/%([+−])/g, "$1%");
}
export function t(path: string, p?: Params): string {
  const v = raw(path);
  return typeof v === "string" ? fill(v, p) : path;
}
export const list = (path: string): string[] => (raw(path) as string[] | undefined) ?? [];
