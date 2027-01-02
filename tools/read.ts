import { BEATS, CHAPTER_DAYS, OLD_CAPTAIN_DAY, RAID_DAYS } from "../src/content/story";
import { BOSSES } from "../src/content/world";
import { raw, setLanguage, type Lang } from "../src/locale";

/** The main story as text, in the order of the nights: `npx vite-node tools/read.ts -- [en|tr]`. What one game shows depends on what is answered and won. */
const lang = (process.argv.slice(2).find((a) => a === "tr") ?? "en") as Lang;
setLanguage(lang);
type Scene = { title: string; text: string; c: string[][] };
const say = (...x: string[]) => console.log(x.join("\n"));
const scene = (id: string, note = "") => {
  const e = raw(`events.${id}`) as Scene | undefined;
  if (!e) return say(`(no words for ${id})`);
  say(`### ${e.title}  [${id}${note}]`, "", e.text, "", ...e.c.flatMap(([ask, ...then]) => [`> ${ask}`, ...then.map((x) => `    ${x}`)]), "");
  for (const [k, x] of Object.entries((raw(`story.echo.${id}`) as Record<string, string> | undefined) ?? {})) say(`(at the end of it, if ${k}: ${x})`, "");
};
const show = (path: string) => say(`[${path}]`, JSON.stringify(raw(path), null, 1), "");

const o = raw("opening") as Record<string, string>;
say("## Before", "");
for (const k of ["night", "ask", "mirror", "fight", "held", "broke", "follow", "face", "strike", "blank", "road", "aeris", "dinner"]) say(o[k], "");
scene("firstFire");
scene("theBoard");
const nights = new Map<number, (() => void)[]>();
const on = (day: number, f: () => void) => void nights.set(day, [...(nights.get(day) ?? []), f]);
CHAPTER_DAYS.forEach((d, i) => on(d, () => say(`--- ${(raw(`story.chapter.${i + 2}`) as string[]).slice().reverse().join(" / ")}`, "")));
for (const b of BEATS) on(b.day, () => {
  if (b.event === "whatYouKilled") show("story.table");
  scene(b.event, `${b.until ? `, until ${b.until}` : ""}${b.when ? ", if" : ""}`);
});
for (const [id, b] of Object.entries(BOSSES)) on(b.day, () => {
  say(`(the fight: ${(raw(`story.boss.${id}`) as string[]).join(" / ")} / ${((raw(`story.phase.${id}`) as string[] | undefined) ?? []).join(" / ")})`, "");
  if (id === "her") show("story.two");
  scene(b.after, ", when it is won");
});
on(OLD_CAPTAIN_DAY, () => scene("oldCaptain"));
on(RAID_DAYS.at(-1)!, () => scene("household"));
for (const day of [...nights.keys()].sort((a, b) => a - b)) {
  say(`## ${day}`, "");
  nights.get(day)!.forEach((f) => f());
}
say("## The last night", "");
for (const k of ["boss.fear", "phase.fear", "despair", "awaken", "lost", "boss.you", "phase.you", "given"]) show(`story.${k}`);
scene("reckoning");
show("story.end");
for (const k of ["given", "risen"]) show(`story.echo.${k}`);
say("## When it happens", "");
for (const id of ["gotUp", "gotUpFire", "answerRight", "answerWrong", "carriedHome", "firstGrave", "raid", "raidAgain", "sheGotUp", "outWithThem"]) scene(id);
show("story.fate.you");
