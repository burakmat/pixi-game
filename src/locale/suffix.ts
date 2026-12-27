/**
 * Turkish hangs its little words on the end of a name, and they change with its last vowel. The text writes one form,
 * `{name'in}`, and this finds the right one: Aeris'in, Joss'un, 3'ün.
 * An extra n, as in `{region'nde}`, is for names that already end in a possessive: Diken Ormanı'nda.
 */
const BACK = "aıou", ROUND = "oöuü", VOWELS = "aeıioöuüâîû", HARD = "fstkçşhpx";
/** Names that are not said the way they are written. */
const SAID: Record<string, string> = { vane: "veyn", vale: "veyl", roe: "ro", maud: "mod", sabine: "sabin", nimue: "nimue", bruce: "brus", ulric: "ulrik", osric: "osrik" };
const DIGIT = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];
const TEN = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];

function spoken(word: string): string {
  const w = word.toLocaleLowerCase("tr").split(/\s+/).at(-1)!.replace(/[^\p{L}\d]/gu, "");
  if (/\d$/.test(w)) {
    const n = Number(w.match(/\d+$/)![0]);
    if (!n) return "sıfır";
    return DIGIT[n % 10] || TEN[Math.floor(n / 10) % 10] || (n % 1000 ? "yüz" : "bin");
  }
  return SAID[w] ?? w.replace(/([^aeıioöuü])y$/, "$1i").replace(/w$/, "v");
}
/** `form` is any one spelling of the ending: i, e, de, den, in, le, or with the n in front. */
export function withSuffix(word: string, form: string): string {
  const s = spoken(word);
  const vowel = [...s].reverse().find((c) => VOWELS.includes(c)) ?? "e";
  const v = ({ â: "a", î: "i", û: "u" } as Record<string, string>)[vowel] ?? vowel;
  const open = VOWELS.includes(s.at(-1) ?? "");
  const own = /^n./.test(form);
  const f = own ? form.slice(1) : form;
  const a = BACK.includes(v) ? "a" : "e";
  const i = ROUND.includes(v) ? (BACK.includes(v) ? "u" : "ü") : BACK.includes(v) ? "ı" : "i";
  const d = own || !HARD.includes(s.at(-1) ?? "") ? "d" : "t";
  const y = !open ? "" : own ? "n" : "y";
  const end = f === "i" ? y + i : f === "e" ? y + a : f === "in" ? `${open ? "n" : ""}${i}n` : f === "le" ? `${open ? "y" : ""}l${a}` : f === "de" ? `${own ? "n" : ""}${d}${a}` : f === "den" ? `${own ? "n" : ""}${d}${a}n` : f;
  return `${word}'${end}`;
}
