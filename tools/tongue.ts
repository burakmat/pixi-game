/** Says where a Turkish file is not the same shape as its English one. `npx vite-node tools/tongue.ts src/locale/en.events.ts src/locale/tr.events.ts` */
import { resolve } from "node:path";

const names = (s: string) => new Set([...s.matchAll(/\{(\w+)(?:'\p{L}+)?\}/gu)].map((m) => m[1][0].toLowerCase() + m[1].slice(1)).filter((k) => k !== "their" && k !== "them"));
const ENDINGS = new Set(["i", "e", "de", "den", "in", "le", "ni", "ne", "nde", "nden", "nin"]);
export function differ(en: unknown, tr: unknown, at = ""): string[] {
  if (typeof en === "string") {
    if (typeof tr !== "string") return [`${at}: missing`];
    const [a, b] = [names(en), names(tr)];
    return [
      ...(tr === "" && en !== "" ? [`${at}: empty`] : []),
      ...[...a].filter((k) => !b.has(k)).map((k) => `${at}: lost {${k}}`),
      ...[...b].filter((k) => !a.has(k)).map((k) => `${at}: new {${k}}`),
      ...[...tr.matchAll(/\{\w+'(\p{L}+)\}/gu)].filter((m) => !ENDINGS.has(m[1])).map((m) => `${at}: ending ${m[0]}`),
      ...(/\}['’]\p{L}/u.test(tr) ? [`${at}: ending outside the braces`] : []),
      ...(/[—–“”]/.test(tr) ? [`${at}: dash or curly quote`] : []),
      ...(en.split("\n\n").length !== tr.split("\n\n").length ? [`${at}: paragraphs ${en.split("\n\n").length} and ${tr.split("\n\n").length}`] : []),
    ];
  }
  if (Array.isArray(en)) return Array.isArray(tr) && tr.length === en.length ? en.flatMap((x, i) => differ(x, tr[i], `${at}.${i}`)) : [`${at}: ${en.length} in English, ${Array.isArray(tr) ? tr.length : "none"} in Turkish`];
  if (en && typeof en === "object") {
    const [e, t] = [en as Record<string, unknown>, (tr ?? {}) as Record<string, unknown>];
    return [...Object.keys(e).flatMap((k) => differ(e[k], t[k], at ? `${at}.${k}` : k)), ...Object.keys(t).filter((k) => !(k in e)).map((k) => `${at}.${k}: not in English`)];
  }
  return [];
}
const [a, b] = process.argv.slice(2).filter((x) => x.endsWith(".ts") && !x.includes("tongue"));
if (a && b) {
  const out = differ({ ...(await import(/* @vite-ignore */ resolve(a))) }, { ...(await import(/* @vite-ignore */ resolve(b))) });
  console.log(out.length ? out.join("\n") : "same shape");
}
