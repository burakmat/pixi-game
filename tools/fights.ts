/** Fights by the hundred, to see who wins, how long it takes and what it costs. `npx vite-node tools/fights.ts -- 80` */
import { ENEMIES, REGIONS, REGION_IDS } from "../src/content/world";
import { finish, startBattle } from "../src/rules/battle";
import { newGame } from "../src/rules/days";
import { makeAdventurer } from "../src/rules/people";
import { makeQuest, setupFor, bossQuest, makeItem } from "../src/rules/quests";
import { CLASSES } from "../src/rules/types";

const N = +(process.argv.at(-1) ?? 60) || 60;
const LEVELS = [[1, 1], [2, 2], [3, 4], [5, 5], [6, 7], [8, 9], [9, 10]];
const line = (name: string, r: { win: number; rounds: number; left: number; down: number; ms: number }[]) => {
  const a = (f: (x: (typeof r)[number]) => number) => r.reduce((s, x) => s + f(x), 0) / r.length;
  console.log(name.padEnd(22), "won", `${Math.round(a((x) => x.win) * 100)}%`.padStart(4), " rounds", a((x) => x.rounds).toFixed(1), " health left", `${Math.round(a((x) => x.left) * 100)}%`, " down", a((x) => x.down).toFixed(2), " ms", a((x) => x.ms).toFixed(1));
};
const party = (g: ReturnType<typeof newGame>, level: number, n: number) => CLASSES.slice(0, n).map((cls) => {
  const a = makeAdventurer(g, { cls, level });
  const tier = Math.min(4, Math.ceil(level / 3));
  if (level > 1) a.gear = { weapon: makeItem(g, "uncommon", { base: { warrior: "sword", mage: "staff", cleric: "censer", rogue: "dagger" }[cls], tier }), armor: makeItem(g, "common", { base: { warrior: "mail", mage: "robe", cleric: "mail", rogue: "leather" }[cls], tier }) };
  return a;
});
const run = (g: ReturnType<typeof newGame>, q: ReturnType<typeof makeQuest>, who: ReturnType<typeof party>, careful: boolean) => {
  const t = performance.now();
  const b = finish(startBattle(setupFor(g, q, who)), careful);
  const us = b.units.filter((u) => u.side === 0 && !u.door);
  return { win: b.over === "win" ? 1 : 0, rounds: b.round, left: us.reduce((s, u) => s + u.hp / u.maxHp, 0) / us.length, down: us.filter((u) => u.hp <= 0).length, ms: performance.now() - t };
};
for (const [level, ql] of LEVELS) {
  const out = [];
  for (let i = 0; i < N; i++) {
    const g = newGame(i * 91 + level, "x", "true");
    g.day = Math.max(2, 1 + Math.round((ql - 1) / 0.27));
    g.totals.quests = 1;
    const open = REGION_IDS.filter((r) => REGIONS[r].from <= g.day);
    out.push(run(g, makeQuest(g, open[i % open.length], "hunt", { level: ql }), party(g, level, level === 1 ? 3 : 4), false));
  }
  line(`level ${level} on quest ${ql}`, out);
}
for (const [boss, level] of [["grukthak", 3], ["redLedger", 6], ["barrowKing", 8]] as const) {
  const out = [];
  for (let i = 0; i < N; i++) { const g = newGame(i * 17 + 5, "x", "true"); g.totals.quests = 1; out.push(run(g, bossQuest(g, boss), party(g, level, 4), true)); }
  line(boss, out);
}
for (const e of Object.keys(ENEMIES).filter((k) => ENEMIES[k].cost)) {
  const r = REGION_IDS.find((x) => REGIONS[x].pool.includes(e))!;
  const out = [];
  for (let i = 0; i < 24; i++) { const g = newGame(i * 13 + 5, "x", "true"); g.totals.quests = 1; const n = Math.max(1, Math.round(9 / ENEMIES[e].cost)); out.push(run(g, makeQuest(g, r, "hunt", { level: 5, enemies: Array(n).fill(e) }), party(g, 5, 4), false)); }
  if (process.env.EACH) line(`${e}`, out);
}
