/** How the Long Night goes for bots that reach it, at a few strengths, and when others go broke. */
import { finish, startBattle } from "../src/rules/battle";
import { playDay, playGame } from "../src/rules/bot";
import { canEndDay, endDay, newGame } from "../src/rules/days";
import { levelOf } from "../src/rules/people";
import { setupFor } from "../src/rules/quests";
const n = 40;
const ready = Array.from({ length: n }, (_, i) => {
  const g = newGame(500 + i * 13, "x");
  while (!g.over && !g.board.some((q) => q.kind === "siege")) { playDay(g); if (canEndDay(g)) endDay(g); }
  return g;
}).filter((g) => !g.over);
for (const level of [14, 17, 20, 24, 28]) {
  let wins = 0, t = 0, waves = 0;
  for (const g of ready) {
    const q = { ...g.board[0], level };
    const party = [...g.roster].sort((a, b) => levelOf(b) - levelOf(a)).slice(0, 6);
    const b = finish(startBattle(setupFor(g, q, party)));
    wins += +(b.over === "win"); t += b.tick; waves += b.waves.length;
  }
  console.log("siege level", level, "won", wins, "/", ready.length, "avg", (t / ready.length / 10).toFixed(0), "s, waves unseen", (waves / ready.length).toFixed(1));
}
const days: Record<string, number> = {};
for (let i = 0; i < 80; i++) { const g = playGame(9000 + i * 7, "true", 0); if (g.over?.reason === "ruin") { const k = `d${Math.floor(g.day / 5) * 5}`; days[k] = (days[k] ?? 0) + 1; } }
console.log("ruin by day (skill 0)", days);
const g0 = ready[3];
const party = [...g0.roster].sort((a, b) => levelOf(b) - levelOf(a)).slice(0, 6);
const b0 = startBattle(setupFor(g0, { ...g0.board[0], level: 17 }, party));
for (const u of b0.units) console.log(u.side, u.name, u.level, "hp", u.maxHp, "atk", Math.round(u.atk), "int", u.interval, "arm", Math.round(u.armor), "dodge", Math.round(u.dodge), "crit", Math.round(u.crit), "sh", u.shield, JSON.stringify(u.side ? "" : u.mods));
finish(b0);
for (const u of b0.units.filter((u) => u.side === 0)) console.log(u.name, "hp left", u.hp, "dealt", Math.round(u.dealt), "healed", Math.round(u.healed));
