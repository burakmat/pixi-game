/**
 * The last night, from evenings that somebody has lived up to: what each of the four things is worth, and whether a year makes a difference.
 * npx vite-node tools/last.ts -- <folder with the evenings> <1 careful, 0 careless> [how many evenings] [nights from each]
 * Evenings that are not there yet are played first, and that takes a while: forty seconds for a careful one.
 * SET='{"carries":0.6,"it":{"atk":2}}' tries other numbers than those in src/content/gifts.ts, {"pow":{"hisWord":1.2}} other blows, and {"yard":0.9,"door":40} what comes before he does.
 * PLAYS=0: a careful year, and then a careless night. SPLIT=1: by how it went before he came out, and by what had been done.
 * YEARS=full,-told,+told,faint,real in front of it: all of them in full, all but one, one alone, none of them, and as the year was.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { COMES_OUT, GIFT_ORDER, SHARE, type Gift } from "../src/content/gifts";
import { MOVES } from "../src/content/moves";
import { autoTurn, endTurn, heroes, startBattle } from "../src/rules/battle";
import { playGame } from "../src/rules/bot";
import { others } from "../src/rules/keeper";
import { levelOf } from "../src/rules/people";
import { setupFor } from "../src/rules/quests";
import type { Game } from "../src/rules/types";

const [dir, skill = "1", many = "80", nights = "3"] = process.argv.slice(2).filter((x) => x !== "--");
const plays = process.env.PLAYS ?? skill;
const years = (process.env.YEARS ?? ["full", ...GIFT_ORDER.map((k) => `-${k}`), ...GIFT_ORDER.map((k) => `+${k}`), "steady", "faint", "real"].join(",")).split(",");
const { it, share, pow = {}, ...set } = JSON.parse(process.env.SET ?? "{}") as { it?: object; share?: number[]; pow?: Record<string, number> };
const { yard = 1, door = 0 } = set as { yard?: number; door?: number };
Object.assign(COMES_OUT, set);
Object.assign(COMES_OUT.it, it);
for (const [id, n] of Object.entries(pow)) (MOVES[id].does.find((e) => e.e === "hit") as { pow: number }).pow = n;
if (share) SHARE.splice(0, 3, ...share);
interface Night { year: string; win: boolean; out: boolean; early: boolean; after: number; low: number; up: number; came: string; tougher: number }
const given = (year: string, real: Gift[]): Gift[] =>
  year === "real" ? real : real.map((g) => ({ ...g, s: year === "full" || year === `+${g.k}` || (year[0] === "-" && year !== `-${g.k}`) ? 2 : year === "steady" ? 1 : 0 }));

if (process.env.PART) {
  const [i, of] = process.env.PART.split("/").map(Number);
  for (let s = i; s < +many; s += of) {
    const f = `${dir}/${skill}-${s}.json`;
    if (!existsSync(f)) writeFileSync(f, JSON.stringify(playGame(1000 + s * 77, "true", +skill, 78)));
    const g = JSON.parse(readFileSync(f, "utf8")) as Game;
    const q = g.board.find((x) => x.kind === "siege");
    if (!q || g.over) continue;
    const six = others(g).filter((a) => !a.questId).sort((a, b) => levelOf(b) - levelOf(a)).slice(0, 6);
    for (const year of years) for (let k = 0; k < +nights; k++) {
      const setup = setupFor(g, { ...q, seed: q.seed + k * 7919 }, six);
      const real = setup.gifts!;
      const b = startBattle({ ...setup, tougher: setup.tougher! * yard, door: setup.door! + door, gifts: given(year, real) });
      let low = 1;
      let early = false;
      while (!b.over) {
        const before = b.despair;
        autoTurn(b, +plays > 0, 0, +plays === 0);
        endTurn(b);
        if (b.awake === b.round && before === undefined) early = true;
        const you = b.units.find((u) => u.divine);
        if (you) low = Math.min(low, Math.max(0, you.hp) / (you.maxHp + (you.carried ?? 0)));
      }
      console.log(JSON.stringify({ year, win: b.over === "win", out: !!b.awake, early, after: b.awake ? b.round - b.awake : 0, low, up: heroes(b).filter((u) => u.hp > 0).length, came: real.map((x) => x.s).join(""), tougher: setup.tougher! } satisfies Night));
    }
  }
} else {
  mkdirSync(dir, { recursive: true });
  const of = Math.max(1, availableParallelism() - 2);
  const all: Night[] = [];
  await Promise.all(Array.from({ length: of }, (_, i) => new Promise<void>((done) => {
    const p = spawn("npx", ["vite-node", "tools/last.ts", "--", dir, skill, many, nights], { env: { ...process.env, PART: `${i}/${of}` }, stdio: ["ignore", "pipe", "inherit"] });
    let text = "";
    p.stdout.on("data", (x) => (text += x));
    p.on("close", () => { all.push(...text.split("\n").filter((x) => x[0] === "{").map((x) => JSON.parse(x) as Night)); done(); });
  })));
  const pct = (n: number, d: number) => `${Math.round((n / Math.max(1, d)) * 100)}%`.padStart(5);
  const mean = (l: number[]) => l.reduce((n, x) => n + x, 0) / Math.max(1, l.length);
  for (const year of years) {
    const l = all.filter((x) => x.year === year);
    const lost = l.filter((x) => !x.win);
    console.log(`${year.padEnd(8)} n ${String(l.length).padStart(4)}  won${pct(l.filter((x) => x.win).length, l.length)}  lowest${pct(mean(l.map((x) => x.low)), 1)}  under half${pct(l.filter((x) => x.low < 0.5).length, l.length)}  rounds ${mean(l.map((x) => x.after)).toFixed(1)}  early${pct(l.filter((x) => x.early).length, l.length)}  lost unseen ${lost.filter((x) => !x.out).length}`);
  }
  if (process.env.SPLIT) for (const year of years) {
    const l = all.filter((x) => x.year === year);
    const say = (name: string, of: (x: Night) => string) => console.log(`  ${year} ${name}: ${[...new Set(l.map(of))].sort().map((k) => { const m = l.filter((x) => of(x) === k); return `${k} ${m.filter((x) => x.win).length}/${m.length}`; }).join("  ")}`);
    say("early", (x) => `${x.early}`);
    say("gifts", (x) => x.came);
    say("tougher", (x) => `${Math.round(x.tougher * 10) / 10}`);
  }
  const came = all.filter((x) => x.year === years[0]).map((x) => x.came);
  for (const [i, k] of GIFT_ORDER.entries()) console.log(`${k.padEnd(8)} faint${pct(came.filter((c) => c[i] === "0").length, came.length)}  steady${pct(came.filter((c) => c[i] === "1").length, came.length)}  full${pct(came.filter((c) => c[i] === "2").length, came.length)}`);
}
