/** Win rate, length and leftover health of plain fights, by level. `npx vite-node tools/fights.ts` */
import { REGIONS } from "../src/content/world";
import { finish, startBattle } from "../src/rules/battle";
import { newGame } from "../src/rules/days";
import { makeAdventurer } from "../src/rules/people";
import { makeQuest, setupFor } from "../src/rules/quests";
import type { RegionId } from "../src/rules/types";

for (const level of [1, 2, 3, 5, 7, 9]) {
  const row: string[] = [];
  for (const region of Object.keys(REGIONS) as RegionId[]) {
    let wins = 0, ticks = 0, hp = 0;
    const n = 60;
    for (let i = 0; i < n; i++) {
      const g = newGame(i * 31 + level, "x");
      g.day = 1 + (level - 1) * 5;
      const party = (["warrior", "cleric", "mage", "rogue"] as const).map((cls) => makeAdventurer(g, { cls, level }));
      const b = finish(startBattle(setupFor(g, makeQuest(g, region, "hunt", { level }), party)));
      if (b.over === "win") wins++;
      ticks += b.tick;
      const ours = b.units.filter((u) => u.side === 0);
      hp += ours.reduce((s, u) => s + u.hp, 0) / ours.reduce((s, u) => s + u.maxHp, 0);
    }
    row.push(`${region} ${Math.round((wins / n) * 100)}% ${(ticks / n / 10).toFixed(0)}s hp${Math.round((hp / n) * 100)}`);
  }
  console.log(`L${level}`, row.join(" | "));
}
