import { describe, expect, it } from "vitest";
import { LOST } from "../src/content/keeper";
import { MOVES } from "../src/content/moves";
import { ORIGINS } from "../src/pixel/face";
import { moveDoes } from "../src/screens/say";
import { EVENTS } from "../src/content/events";
import { AFFIXES, BANNERS, ITEMS } from "../src/content/items";
import { CAST } from "../src/content/cast";
import { ANSWERS, CLUES, DOORS } from "../src/content/story";
import { SKILLS, TRAITS } from "../src/content/people";
import { BOSSES, ENEMIES, REGIONS, ROOMS } from "../src/content/world";
import type { CastText } from "../src/locale/cast/types";
import { fill, list, raw, t } from "../src/locale";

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
    Object.keys(BOSSES).forEach((k) => (has(`omen.${k}`), has(`quest.boss.${k}`)));
    for (const r of Object.keys(REGIONS)) expect(list(`quest.${r}`).length).toBe(REGIONS[r as keyof typeof REGIONS].titles);
    DOORS.forEach((k) => has(`door.${k}`));
    CLUES.forEach((k) => has(`story.question.clue.${k}`));
    ANSWERS.forEach((k) => has(`story.question.options.${k}`));
  });
  it("exists for every move, and everything a move can do", () => {
    Object.keys(MOVES).forEach((k) => {
      has(`move.${k}`);
      expect(moveDoes(k, 10), k).not.toMatch(/undefined|does\.|area\./);
    });
    ORIGINS.forEach((k) => has(`origin.${k}`));
    LOST.forEach((k) => (has(`lost.${k}`), has(`chat.marraSays.${k}`), has(`story.murmur.${k}`)));
    Object.keys(CAST).forEach((k) => has(`talk.${k}`));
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
      for (const k of ["story", "arrive", "whisper", "epilogue", "lost", "quest"] as const) expect(c[k].length, `${id}.${k}`).toBeGreaterThan(8);
    }
  });
  it("fills in names and plurals", () => {
    expect(fill("{n} {n|night|nights}", { n: 1 })).toBe("1 night");
    expect(fill("{n} {n|night|nights}", { n: 4 })).toBe("4 nights");
    expect(t("ui.day", { day: 3 })).toBe("Day 3");
  });
});
