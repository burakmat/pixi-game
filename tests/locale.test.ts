import { describe, expect, it } from "vitest";
import { POWER_IDS, RING, RIVAL_IDS } from "../src/content/powers";
import { RANKS, STAFF_IDS } from "../src/content/staff";
import { PATH } from "../src/content/paths";
import { MOOD_IDS, PROMISE_IDS } from "../src/content/promises";
import { BRANCH_IDS, TREE, TROPHY } from "../src/content/guild";
import { MOVES } from "../src/content/moves";
import { ORIGINS } from "../src/pixel/face";
import { HEARD_BY } from "../src/content/heard";
import { PLEA_IDS, PLEAS } from "../src/content/pleas";
import { GRAVE, WALKS } from "../src/rules/became";
import { ENTRY } from "../src/content/entries";
import { KNACKS } from "../src/content/knacks";
import { modLines, moveDoes } from "../src/screens/say";
import { EVENTS } from "../src/content/events";
import { AFFIXES, BANNERS, ITEMS, NAMED } from "../src/content/items";
import { CAST } from "../src/content/cast";
import { ANSWERS, CLUES, DOORS, TRAIL } from "../src/content/story";
import { SKILLS, TRAITS } from "../src/content/people";
import { GOAL_KEYS, goalOf } from "../src/content/goals";
import { MONTHS } from "../src/content/guild";
import { BOSSES, ENEMIES, PHASES, REGIONS, ROOMS } from "../src/content/world";
import { SLOTS } from "../src/rules/types";
import type { CastText } from "../src/locale/cast/types";
import { cap, fill, list, low, raw, setLanguage, t } from "../src/locale";
import { en } from "../src/locale/en";
import { tr } from "../src/locale/tr";
import { withSuffix } from "../src/locale/suffix";
import { differ } from "../tools/tongue";

const has = (path: string) => expect(raw(path), path).toBeTruthy();

describe("text", () => {
  it("exists for everything in content", () => {
    Object.keys(ITEMS).forEach((k) => has(`item.${k}`));
    Object.keys(ITEMS).filter((k) => ITEMS[k].legendary).forEach((k) => has(`itemText.${k}`));
    Object.keys(AFFIXES).forEach((k) => has(`affix.${k}`));
    Object.keys(BANNERS).forEach((k) => has(`banner.${k}`));
    Object.keys(TRAITS).forEach((k) => has(`trait.${k}`));
    Object.keys(SKILLS).forEach((k) => has(`skill.${k}`));
    Object.keys(ENEMIES).forEach((k) => has(`enemy.${k}`));
    Object.keys(ROOMS).forEach((k) => has(`room.${k}`));
    Object.keys(BOSSES).forEach((k) => (has(`omen.${k}`), has(`quest.boss.${k}`), has(`story.boss.${k}`)));
    Object.keys(PHASES).forEach((k) => expect(list(`story.phase.${k}`).length, k).toBe(PHASES[k].length));
    expect([list("story.despair").length, list("story.awaken").length, list("story.chapter").length]).toEqual([3, 2, MONTHS + 1]);
    for (const k of ["given", "risen", "shared", "loosed"]) (has(`story.end.${k}`), has(`story.unseen.${k}`), has(`story.fate.you.${k}`));
    for (const r of Object.keys(REGIONS)) expect(list(`quest.${r}`).length).toBe(REGIONS[r as keyof typeof REGIONS].titles);
    DOORS.forEach((k) => has(`door.${k}`));
    [...CLUES, ...TRAIL].forEach((k) => has(`story.question.clue.${k}`));
    ANSWERS.forEach((k) => has(`story.question.options.${k}`));
  });
  it("says what a fight is about, and what the thing in the middle of it is called", () => {
    for (const k of GOAL_KEYS) {
      const [a, b] = k.split(":");
      const goal = goalOf(a === "tale" ? { kind: "tale", tale: b, region: "wood", title: 0 } : b ? { kind: "hunt", region: a as "wood", title: +b } : { kind: "reclaim", region: "wood", title: 0 })!;
      has(`aim.${k}.0`);
      if (goal.k !== "hold") has(`aim.${k}.1`);
      if (goal.k === "keep") has(`aim.${k}.2`);
    }
  });
  it("says what every thing does, and what it is called when it has a name", () => {
    for (const k in ITEMS) expect(modLines({ ...ITEMS[k].mods, ...ITEMS[k].flat }).length, k).toBe(new Set(Object.keys({ ...ITEMS[k].mods, ...ITEMS[k].flat })).size);
    for (const k in BOSSES) { has(`named.${k}`); expect(AFFIXES[NAMED[k]], k).toBeDefined(); }
  });
  it("says how they can go in", () => {
    for (const k of ["walk", ...Object.keys(ENTRY)]) [0, 1].forEach((i) => has(`entry.${k}.${i}`));
  });
  it("says what is in somebody that nobody taught them", () => {
    for (const [s, both] of Object.entries(KNACKS)) both.forEach((m, i) => { [0, 1].forEach((j) => has(`knack.${s}.${i}.${j}`)); expect(modLines(m).length, s).toBe(Object.keys(m).length); });
  });
  it("exists for every move, and everything a move can do", () => {
    Object.keys(MOVES).forEach((k) => {
      const [base, turn] = k.split("~");
      has(`move.${base}`);
      if (turn) [0, 1].forEach((i) => has(`turn.${turn}.${i}`));
      expect(moveDoes(k, 10), k).not.toMatch(/undefined|does\.|area\./);
    });
    ORIGINS.forEach((k) => has(`origin.${k}`));
    Object.keys(CAST).forEach((k) => has(`talk.${k}`));
  });
  it("exists for the old party, the powers and the other guilds", () => {
    STAFF_IDS.forEach((k) => {
      ["job", "who"].forEach((x) => has(`staff.${x}.${k}`));
      expect(list(`staff.does.${k}`).length, k).toBe(RANKS.length + 1);
      has(`companyTalk.${k}`);
      has(`companyFate.${k}`);
    });
    POWER_IDS.forEach((k) => expect(list(`outside.power.${k}`).length).toBe(5));
    RIVAL_IDS.forEach((k) => has(`outside.rival.${k}`));
    expect(list("ring.quest").length).toBe(RING.length);
    for (const b of BRANCH_IDS) {
      has(`tree.branch.${b}`);
      TREE[b].forEach((k) => expect(list(`tree.${k}`).length, k).toBe(2));
    }
    Object.keys(TROPHY).forEach((k) => has(`trophy.${k}`));
    SLOTS.forEach((k) => has(`slot.${k}`));
    ["str", "dex", "con", "int", "fai", "cha"].forEach((k) => has(`ui.short.${k}`));
    ["standing", "standingTip"].forEach((k) => expect(list(`ui.${k}`).length).toBe(4));
    [...HEARD_BY, "hollow", "ring"].forEach((k) => has(`heard.line.${k}`));
    ["heard.board.after", "heard.board.round", "heard.board.hollow", "heard.smart.after", "heard.smart.round", "passed.board", "passed.line", "passed.asks", "passed.back"].forEach(has);
    PLEA_IDS.forEach((k) => [0, 1].forEach((i) => has(`became.word.${k}.${i}`)));
    Object.keys(TRAITS).filter((k) => ["deed", "scar"].includes(TRAITS[k].earned ?? "")).forEach((k) => has(`became.mark.${k}`));
    [...GRAVE.map((k) => `grave.${k}`), ...WALKS.map((k) => `walks.${k}`), ...ORIGINS.map((k) => `house.${k}`), "alone.0", "alone.1", "both.0", "both.1", "both.2", "fire.0", "fire.1", "fire.2", "left", "raised", "unsettled", "handed", "blade.0", "blade.1"].forEach((k) => has(`became.${k}`));
    PLEA_IDS.forEach((k) => PLEAS[k].forEach((m, i) => { has(`plea.mark.${k}.${i}`); expect(modLines(m).length, k).toBe(Object.keys(m).length); }));
    PROMISE_IDS.forEach((k) => has(`vow.${k}`));
    ["more", "owed", "way"].forEach((k) => has(`ui.suits.${k}`));
    ["wound", "corruption", "loyalty", "days", "rep"].forEach((k) => has(`ui.cost.${k}`));
    ["ui.canDo", "ui.lastForm.0", "ui.lastForm.1", "ui.lastForm.2", "fightUi.with", "ui.sideBySide", "ui.beside"].forEach(has);
    MOOD_IDS.forEach((k) => has(`mood.${k}`));
    Object.keys(PATH).forEach((k) => has(`path.${k}`));
    Object.values(BANNERS).forEach((b) => has(`bannerWhen.${b.cond}`));
  });
  it("says what his word does, and his evening, and his hand", () => {
    ["title", "sure", "refuses", "noHome", "firedUp", "shut", "shutTag"].forEach((k) => has(`ui.gate.${k}`));
    ["none", "home", "done"].forEach((k) => expect(list(`ui.gate.${k}`).length, k).toBe(3));
    expect([list("ui.gate.how").length, list("ui.through").length, list("outcome.word.home").length, list("outcome.word.done").length]).toEqual([3, 3, 3, 2]);
    ["title", "does", "go", "full", "spent", "abed"].forEach((k) => has(`ui.hand.${k}`));
    ["ui.told", "ui.wontAgain", "chat.sitDone", "chat.sitAbed", "chat.sitHurt", "chat.sitYard", "change.abed", "change.refuses", "change.unheard", "fightUi.homeTip", "fightUi.doneTip", "beacons.sits", "story.knew"].forEach(has);
    // Whoever asks it in a way of their own asks it in both languages, and it is a question.
    const theirs = (x: typeof en | typeof tr) => Object.entries(x.cast as Record<string, CastText>).filter(([, c]) => c.knew).map(([k]) => k);
    expect(theirs(tr)).toEqual(theirs(en));
    for (const x of [en, tr]) for (const k of theirs(x)) expect((x.cast as Record<string, CastText>)[k].knew, k).toMatch(/\?/);
  });
  it("leaves nothing in a story that nobody would fill in", () => {
    const known = ["who", "hero", "other", "you", "their", "them", "first", "second", "hand", "guild", "before", "rival"];
    for (const table of [en, tr]) {
      const left = [...JSON.stringify(table.events).matchAll(/\{(\w+)/g)].map((m) => m[1].toLowerCase()).filter((k) => !known.includes(k));
      expect([...new Set(left)]).toEqual([]);
    }
  });
  it("covers every event choice, and every way it can go", () => {
    for (const [id, def] of Object.entries(EVENTS)) {
      has(`events.${id}`);
      const c = raw(`events.${id}.c`) as string[][];
      expect(c.length, id).toBe(def.choices.length);
      def.choices.forEach((choice, i) => expect(c[i].length, `${id} choice ${i}`).toBe(choice.check ? 3 : 2));
    }
  });
  it("gives everyone in the cast a whole life", () => {
    for (const id of Object.keys(CAST)) {
      const c = raw(`cast.${id}`) as CastText;
      expect(c, id).toBeTruthy();
      expect([c.barks.length, c.late.length, c.battle.length], id).toEqual([6, 2, 3]);
      for (const k of ["story", "arrive", "fear", "epilogue", "lost", "quest"] as const) expect(c[k].length, `${id}.${k}`).toBeGreaterThan(8);
    }
  });
  it("fills in names and plurals", () => {
    expect(fill("{n} {n|night|nights}", { n: 1 })).toBe("1 night");
    expect(fill("{n} {n|night|nights}", { n: 4 })).toBe("4 nights");
    expect(t("ui.day", { day: 3 })).toBe("Day 3");
  });
});

describe("Turkish", () => {
  it("has everything the English has, and the same blanks to fill", () => {
    expect(differ(en, tr)).toEqual([]);
  });
  it("hangs the right ending on a name", () => {
    const said = (name: string) => ["i", "e", "de", "den", "in", "le"].map((x) => withSuffix(name, x)).join(" ");
    expect(said("Maria")).toBe("Maria'yı Maria'ya Maria'da Maria'dan Maria'nın Maria'yla");
    expect(said("Joss")).toBe("Joss'u Joss'a Joss'ta Joss'tan Joss'un Joss'la");
    expect(said("Edmund Vane")).toBe("Edmund Vane'i Edmund Vane'e Edmund Vane'de Edmund Vane'den Edmund Vane'in Edmund Vane'le");
    expect(withSuffix("Diken Ormanı", "nde")).toBe("Diken Ormanı'nda");
    expect(["3", "6", "10", "40", "100"].map((n) => withSuffix(n, "e"))).toEqual(["3'e", "6'ya", "10'a", "40'a", "100'e"]);
    expect(fill("{hero'in} sırası", { hero: "Yorick" })).toBe("Yorick'in sırası");
  });
  it("knows which i is which, and where the percent sign goes", () => {
    setLanguage("tr");
    expect([cap("insan"), low("Işık"), low("İşaretli")]).toEqual(["İnsan", "ışık", "işaretli"]);
    expect(t("mod.hpPct", { n: "+12" })).toBe("+%12 can");
    Object.keys(MOVES).forEach((k) => expect(moveDoes(k, 10), k).not.toMatch(/undefined|does\.|area\.|\{/));
    setLanguage("en");
  });
});
