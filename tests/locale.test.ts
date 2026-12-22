import { describe, expect, it } from "vitest";
import { EVENTS } from "../src/content/events";
import { AFFIXES, BANNERS, ITEMS } from "../src/content/items";
import { EPITHETS, ORIGINS, SKILLS, TRAITS } from "../src/content/people";
import { BOSSES, ENEMIES, REGIONS, ROOMS } from "../src/content/world";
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
    Object.keys(ENEMIES).forEach((k) => (has(`enemy.${k}`), ENEMIES[k].ability && has(`ability.${ENEMIES[k].ability}`)));
    Object.keys(ROOMS).forEach((k) => has(`room.${k}`));
    Object.keys(BOSSES).forEach((k) => (has(`omen.${k}`), has(`quest.boss.${k}`)));
    for (const r of Object.keys(REGIONS)) expect(list(`quest.${r}`).length).toBe(REGIONS[r as keyof typeof REGIONS].titles);
    expect(list("origin").length).toBe(ORIGINS);
    expect(list("epithet").length).toBe(EPITHETS);
  });
  it("covers every event choice, and every way it can go", () => {
    for (const [id, def] of Object.entries(EVENTS)) {
      has(`events.${id}`);
      const c = raw(`events.${id}.c`) as string[][];
      expect(c.length, id).toBe(def.choices.length);
      def.choices.forEach((choice, i) => expect(c[i].length, `${id} choice ${i}`).toBe(choice.check ? 3 : 2));
    }
  });
  it("fills in names and plurals", () => {
    expect(fill("{n} {n|night|nights}", { n: 1 })).toBe("1 night");
    expect(fill("{n} {n|night|nights}", { n: 4 })).toBe("4 nights");
    expect(t("ui.day", { day: 3 })).toBe("Day 3");
  });
});
