/**
 * Is there anything to think about? The same fights, out of real games, played by five people of five kinds:
 *   plain    walks up to whoever is nearest and hits them with the first button;
 *   buttons  presses whatever does the most damage, wherever it leaves them standing;
 *   button   what "Let them" does;
 *   auto     the same with embers and bottles, and a look at what is lying about;
 *   thinker  tries every step, move and target, in any order, looks at what the round would come to, and takes the best.
 * If plain does as well as thinker, there is no game here. `npx vite-node tools/depth.ts -- 6` (games to take fights from)
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { MOVES } from "../src/content/moves";
import { PATHS } from "../src/content/paths";
import { SKILL_TREE } from "../src/content/people";
import { alive, autoTurn, bandage, canStand, caught, endTurn, heroes, mayWalk, reach, ready, startBattle, startLate, targets, unit, unitAt, use, walk, worth, type Battle, type BattleEvent, type BattleSetup, type Unit } from "../src/rules/battle";
import { playGame, watching } from "../src/rules/bot";
import { dist } from "../src/rules/field";

const args = process.argv.slice(2).filter((a) => a !== "--");
const GAMES = +(args[0] ?? 6);
const ONLY = args[1]?.split(",");

interface Sample { day: number; kind: string; late: boolean; setup: BattleSetup }
/** Every fight that somebody would have had on their screen, and how it was begun. Kept, so that the same ones can be looked at before and after a change: `FIGHTS=file` */
function samples(): Sample[] {
  const file = process.env.FIGHTS;
  if (file && existsSync(file)) return JSON.parse(readFileSync(file, "utf8"));
  const out: Sample[] = [];
  watching.fight = (g, q, setup) => { if (q.kind !== "siege") out.push(structuredClone({ day: g.day, kind: q.kind, late: !!q.late, setup })); };
  for (let s = 0; s < GAMES; s++) playGame(4000 + s * 131, "true", 1);
  if (file) writeFileSync(file, JSON.stringify(out));
  return out;
}

/** Quicker than structuredClone, and it is asked for a great many times. */
function copy(b: Battle): Battle {
  const c = { ...b, tiles: b.tiles.map((t) => ({ ...t })), units: b.units.map((u) => ({ ...u, cds: { ...u.cds }, st: { ...u.st }, used: [...u.used], sworn: [...u.sworn], phases: [...u.phases], great: u.great && { ...u.great }, intent: u.intent && { ...u.intent } })) };
  c.waves = b.waves.length ? structuredClone(b.waves) : [];
  c.reserve = b.reserve.length ? structuredClone(b.reserve) : [];
  if (b.left) c.left = { ...b.left };
  if (b.coming) c.coming = b.coming.map((x) => ({ ...x, u: { ...x.u, cds: { ...x.u.cds }, st: { ...x.u.st }, used: [...x.u.used], sworn: [...x.u.sworn], phases: [...x.u.phases] } }));
  if (b.lost) c.lost = [...b.lost];
  return c;
}

type Act = { tile: number; id: string; to: number };
/** Everything somebody could do now, by walking first or not. */
function options(b: Battle, u: Unit): Act[] {
  const out: Act[] = [];
  const usable = u.kit.filter((id) => ready(b, u, id));
  const r = mayWalk(b, u) ? reach(b, u) : undefined;
  for (const tile of r ? [...r.keys()].filter((k) => k === u.tile || canStand(r, k)) : [u.tile]) {
    if (tile !== u.tile) out.push({ tile, id: "", to: -1 });
    for (const id of usable) for (const to of targets(b, u, id, tile)) out.push({ tile, id, to });
  }
  return out;
}
function act(b: Battle, id: number, a: Act): BattleEvent[] {
  const u = unit(b, id);
  const out: BattleEvent[] = [];
  if (a.tile !== u.tile) out.push(...walk(b, id, a.tile));
  if (a.id && u.tile === a.tile && u.hp > 0) out.push(...use(b, id, a.id, a.to));
  return out;
}
const ORDER = ["warrior", "mage", "rogue", "cleric"];
const inOrder = (b: Battle) => heroes(b).filter((u) => u.hp > 0).sort((x, y) => ORDER.indexOf(x.cls!) - ORDER.indexOf(y.cls!));

function plainAct(b: Battle, u: Unit): Act {
  const id = u.kit.find((k) => MOVES[k].aim === "foe" && !MOVES[k].once && !MOVES[k].cd && ready(b, u, k));
  const foe = alive(b, 1).sort((x, y) => dist(x.tile, u.tile) - dist(y.tile, u.tile) || x.hp - y.hp)[0];
  if (!foe) return { tile: u.tile, id: "", to: -1 };
  const r = mayWalk(b, u) ? reach(b, u) : new Map([[u.tile, { tile: u.tile, cost: 0, from: -1 }]]);
  const spots = [...r.values()].filter((s) => s.tile === u.tile || canStand(r, s.tile)).sort((p, q) => p.cost - q.cost);
  const from = id ? spots.find((s) => targets(b, u, id, s.tile).includes(foe.tile)) : undefined;
  if (from) return { tile: from.tile, id: id!, to: foe.tile };
  const near = [...spots].sort((p, q) => dist(p.tile, foe.tile) - dist(q.tile, foe.tile) || p.cost - q.cost)[0];
  const other = id ? targets(b, u, id, near.tile)[0] : undefined;
  return id && other !== undefined ? { tile: near.tile, id, to: other } : { tile: near.tile, id: "", to: -1 };
}
function plain(b: Battle, seen: (u: Unit, a: Act, e: BattleEvent[]) => void) {
  for (const u of inOrder(b)) if (u.hp > 0 && !b.over) { const a = plainAct(b, u); seen(u, a, act(b, u.id, a)); }
}
function buttons(b: Battle, seen: (u: Unit, a: Act, e: BattleEvent[]) => void) {
  for (const u of inOrder(b)) for (let n = 0; n < 3 && u.hp > 0 && !b.over; n++) {
    let best: { a: Act; s: number } | undefined;
    for (const a of options(b, u)) {
      if (!a.id) continue;
      const hit = MOVES[a.id].does.reduce((s, e) => s + (e.e === "hit" ? caught(b, u, a.id, a.to, a.tile).reduce((n2, k) => { const v = unitAt(b, k); return n2 + (v?.side === 1 ? Math.min(v.hp, worth(b, u, v, a.id, e.pow, a.tile).n) : 0); }, 0) : e.e === "heal" ? Math.max(0, ((x) => (x ? x.maxHp - x.hp : 0))(unitAt(b, a.to)) * 0.4) : 0), 0);
      if (hit > (best?.s ?? 0)) best = { a, s: hit };
    }
    const a = best?.a ?? { ...plainAct(b, u), id: "", to: -1 };
    seen(u, a, act(b, u.id, a));
    if (!best) break;
  }
}

const GREED = +(process.env.GREED ?? 0.9);
/** What a round came to, as one number. */
function good(b: Battle, here: Set<number>): number {
  if (b.over === "win") return 100 + heroes(b).reduce((s, u) => s + (u.hp > 0 ? 1.2 + u.hp / u.maxHp : 0), 0) * 3 - b.round * 0.5;
  if (b.over) return -100;
  let s = 0;
  for (const u of heroes(b)) if (u.hp > 0) s += 1.3 + (u.hp + u.shield * 0.6) / u.maxHp + (u.ward ? 0.15 : 0) - (u.used.some((x) => MOVES[x]?.once) ? 0.35 : 0);
  // How many rounds of everybody's work are still standing over there, and how hard it hits until then.
  // Worth about as much as most of somebody's health.
  if (b.left?.got) s += GREED;
  const arm = heroes(b).reduce((n, u) => n + (u.hp > 0 ? u.atk : u.atk * 0.3), 0);
  // Not here yet, and just as much work.
  for (const c of b.coming ?? []) if (here.has(c.u.id)) s -= 0.6 + (1.5 * c.u.hp) / arm;
  const size = heroes(b).reduce((n, u) => n + u.maxHp, 0) / heroes(b).length;
  for (const e of b.units) {
    if (e.side === 1 && e.hp > 0 && soonHere.has(e.id)) s -= (e.atk / size) * 0.9;
    if (e.lantern) s += 0.3 * e.hp + (e.hp ? 0.6 : 0);
    else if (e.door) s += (2.5 * e.hp) / e.maxHp;
    // Whoever comes because it is going well is no reason for it not to go well.
    if (e.side !== 1 || !here.has(e.id)) continue;
    const dead = e.hp <= 0;
    if (dead && e.bones === undefined) continue;
    // What it is winding up for, and how much of the way to stopping it is still to go.
    if (e.great && !dead) s -= 1.5 * (0.4 + (0.6 * e.great.left) / e.great.of);
    const left = e.hp + e.maxHp * 0.25 * e.phases.length;
    s -= (e.mark || e.lead ? 1.6 : 1) * (b.hold ? 0.6 : 1) * ((dead ? 0.3 : 0.6) + (1.5 * (dead ? e.maxHp * 0.5 : left + (e.boss ? 0 : e.shield))) / arm);
  }
  return s;
}
/** Whoever is here already can strike next round, and whoever is held back cannot. */
const soonHere = new Set<number>();
const after = (b: Battle, here: Set<number>) => { const c = copy(b); c.blind = true; endTurn(c); return good(c, here); };
const stats = { turns: 0, same: 0, gap: 0, close: 0 };
function thinker(b: Battle, seen: (u: Unit, a: Act, e: BattleEvent[]) => void) {
  const here = new Set(b.units.map((u) => u.id));
  soonHere.clear();
  for (const c of b.coming ?? []) { here.add(c.u.id); soonHere.add(c.u.id); }
  for (let n = 0; n < 14 && !b.over; n++) {
    const now = after(b, here);
    let best: { u: number; a: Act; s: number } | undefined;
    const all: number[] = [];
    for (const u of heroes(b)) {
      if (u.hp <= 0) continue;
      for (const a of options(b, u)) {
        const c = copy(b);
        c.blind = true;
        act(c, u.id, a);
        const s = after(c, here) - (a.id ? 0 : 0.02);
        all.push(s);
        if (!best || s > best.s) best = { u: u.id, a, s };
      }
    }
    if (!best || best.s <= now + 0.001) break;
    const u = unit(b, best.u);
    if (best.a.id && !MOVES[best.a.id].free) {
      const p = plainAct(b, u);
      stats.turns++;
      if (p.id === best.a.id && p.to === best.a.to) stats.same++;
      all.sort((x, y) => y - x);
      stats.gap += best.s - all[Math.floor(all.length / 2)];
      stats.close += all.filter((x) => x > best!.s - 0.05).length;
    }
    seen(u, best.a, act(b, best.u, best.a));
  }
}

const PLAYERS = { plain, buttons, button: (b: Battle, _seen: unknown, count: (e: BattleEvent[]) => void) => count(autoTurn(b, false)), auto: (b: Battle, _seen: unknown, count: (e: BattleEvent[]) => void) => count(autoTurn(b, true, 1)), thinker };
/** `HARD=1.4`: the same fights against stronger ones, where there is more to be seen. */
const HARD = +(process.env.HARD ?? 1);
const MOST = +(process.env.MOST ?? 80);
const KIND = process.env.KIND;
const every = samples().filter((s) => !KIND || s.kind === KIND);
/** Evenly out of the whole year. */
/** What every fight has by now, whenever these were written down. */
for (const s of every) if (s.day > 5 && !s.setup.keep && !s.setup.door && s.kind !== "tourney") s.setup.lantern = true;
for (const s of every) if (s.day > 7 && !s.late && !s.setup.keep && !s.setup.door && !s.setup.hold && s.setup.mark === undefined && !s.setup.hollows?.length && s.kind !== "tourney" && s.kind !== "boss" && !(s.setup.seed % 2 && s.day > 12 && s.setup.enemies.length > 2)) s.setup.left = (["chest", "bottle", "chest", "ember"] as const)[(s.setup.seed >> 1) % 4];
for (const s of every) if (s.day > 12 && s.setup.seed % 2 && !s.setup.hold && !s.setup.door && !s.setup.keep && s.setup.mark === undefined && !s.setup.hollows?.length && s.kind !== "boss" && s.setup.enemies.length > 2) s.setup.more = true;
/** `PAIRS=1`: every either-or of growing up, by swapping the one for the other in everybody of that calling, with the A key playing. If one half is plainly better, there is nothing to choose. It only sees the fight: what a half brings home (gold, what was lying there, less of the dark) is not in the number. */
if (process.env.PAIRS) {
  type A = BattleSetup["party"][number];
  const score = (s: Sample) => {
    const b = (s.late ? startLate : startBattle)(structuredClone(s.setup));
    for (let i = 0; i < 40 && !b.over; i++) { autoTurn(b, true, 1); endTurn(b); }
    const us = heroes(b).filter((u) => !u.guest);
    return (b.over === "win" ? 50 : 0) + (100 * us.reduce((n, u) => n + Math.max(0, u.hp - bandage(u)) / u.maxHp, 0)) / us.length - 12 * us.filter((u) => u.hp <= 0).length;
  };
  const pair = (name: string, [x, y]: readonly [string, string], has: (a: A) => boolean, put: (a: A, k: string) => void) => {
    const fs = every.filter((s) => s.kind !== "tourney" && s.setup.party.some(has));
    const as = (s: Sample, k: string) => { const c = structuredClone(s); for (const a of c.setup.party) if (has(a)) put(a, k); return score(c); };
    const d = fs.map((s) => as(s, y) - as(s, x));
    const m = d.reduce((n, v) => n + v, 0) / d.length;
    console.log(`${name.padEnd(14)} ${y} is ${m.toFixed(1)}±${Math.sqrt(d.reduce((n, v) => n + (v - m) ** 2, 0) / d.length ** 2).toFixed(1)} better than ${x}  (${fs.length} fights, ${d.filter((v) => !v).length} the same)`);
  };
  for (const cls of ["warrior", "mage", "cleric", "rogue"] as const) {
    SKILL_TREE[cls].forEach((two, i) => pair(`${cls} ${i + 1}`, two, (a) => a.cls === cls && !!a.skills[i], (a, k) => { a.skills[i] = k; }));
    pair(`${cls} path`, PATHS[cls], (a) => a.cls === cls && !!a.path, (a, k) => { a.path = k as A["path"]; });
  }
  process.exit();
}
const all = every.filter((_, i) => every.length <= MOST || Math.floor((i * MOST) / every.length) !== Math.floor(((i - 1) * MOST) / every.length));
const line = (name: string, r: { win: number; left: number; down: number; rounds: number; wicks?: number; got?: boolean; soft?: number }[]) => { const a = (f: (x: (typeof r)[number]) => number) => r.reduce((s, x) => s + f(x), 0) / Math.max(1, r.length); const lit = r.filter((x) => x.wicks !== undefined); const lay = r.filter((x) => x.got !== undefined); return `${name.padEnd(9)} won ${`${Math.round(a((x) => x.win) * 100)}%`.padStart(4)}  health left ${`${Math.round(a((x) => x.left) * 100)}%`.padStart(4)}  of it bandage ${Math.round(a((x) => x.soft ?? 0) * 100)}%  down ${a((x) => x.down).toFixed(2)}  nobody down ${`${Math.round(a((x) => +!x.down) * 100)}%`.padStart(4)}  rounds ${a((x) => x.rounds).toFixed(1)}${lit.length ? `  lantern out ${Math.round((lit.filter((x) => !x.wicks).length / lit.length) * 100)}%, wicks lost ${(lit.reduce((n, x) => n + 3 - x.wicks!, 0) / lit.length).toFixed(1)}` : ""}${lay.length ? `  taken ${Math.round((lay.filter((x) => x.got).length / lay.length) * 100)}%` : ""}`; };
console.log(`${all.length} fights`);
for (const name of Object.keys(PLAYERS) as (keyof typeof PLAYERS)[]) {
  if (ONLY && !ONLY.includes(name)) continue;
  const t = performance.now();
  const moves = new Map<string, number>();
  const cause = new Map<string, number>();
  const great = { begun: 0, stopped: 0, late: 0, landed: 0 };
  const ended = new Map<string, number>();
  const res = all.map(({ setup, day, kind, late }) => {
    const b = (late ? startLate : startBattle)({ ...structuredClone(setup), tougher: (setup.tougher ?? 1) * HARD });
    const count = (e: BattleEvent[]) => { for (const x of e) if (x.k === "winds") great.begun++; else if (x.k === "ended") ended.set(x.how, (ended.get(x.how) ?? 0) + 1); else if (x.k === "broken") great[x.late ? "late" : "stopped"]++; else if (x.k === "use" && MOVES[x.move].area === "rest") great.landed++; else if (x.k === "hit" && unit(b, x.to).side === 1) { const c = x.cause === "blow" && x.from !== undefined && unit(b, x.from).side === 1 ? "each other" : x.cause; cause.set(c, (cause.get(c) ?? 0) + x.n / unit(b, x.to).maxHp); } };
    const seen = (_u: Unit, a: Act, e: BattleEvent[]) => { if (a.id) moves.set(a.id.split("~")[0], (moves.get(a.id.split("~")[0]) ?? 0) + 1); count(e); };
    for (let i = 0; i < 40 && !b.over; i++) {
      PLAYERS[name](b, seen, count);
      count(endTurn(b));
    }
    const us = heroes(b).filter((u) => !u.guest);
    return { day, kind, win: b.over === "win" ? 1 : 0, left: us.reduce((s, u) => s + Math.max(0, u.hp) / u.maxHp, 0) / us.length, down: us.filter((u) => u.hp <= 0).length, rounds: b.round, wicks: b.units.find((u) => u.lantern)?.hp, soft: us.reduce((s, u) => s + bandage(u) / u.maxHp, 0) / us.length, got: setup.left && !late ? b.over === "win" && !!b.left?.got : undefined };
  });
  console.log(line(name, res), ` (${((performance.now() - t) / 1000).toFixed(0)}s)`);
  if (process.env.EACH) {
    for (const [lo, hi] of [[1, 14], [15, 35], [36, 54], [55, 78]]) console.log("   ", line(`${lo}-${hi}`, res.filter((r) => r.day >= lo && r.day <= hi)));
    for (const k of [...new Set(res.map((r) => r.kind))]) console.log("   ", line(k, res.filter((r) => r.kind === k)));
  }
  const sum = [...cause.values()].reduce((x, y) => x + y, 0);
  console.log("    what hurt them:", [...cause].sort((x, y) => y[1] - x[1]).map(([k, n]) => `${k} ${Math.round((n / sum) * 100)}%`).join(", "));
  if (ended.size) console.log("    ended for each other:", [...ended].map(([k, n]) => `${k} ${(n / all.length).toFixed(2)}`).join(", "), "a fight");
  if (great.begun) console.log("    great blows:", JSON.stringify(great));
  if (moves.size) { const m = [...moves.values()].reduce((x, y) => x + y, 0); console.log("    pressed:", [...moves].sort((x, y) => y[1] - x[1]).slice(0, 16).map(([k, n]) => `${k} ${Math.round((n / m) * 100)}%`).join(", ")); }
}
if (stats.turns) console.log(`thinker: the first button at the nearest foe would have been right ${Math.round((stats.same / stats.turns) * 100)}% of the time; best is ${(stats.gap / stats.turns).toFixed(2)} better than the middle one; ${(stats.close / stats.turns).toFixed(1)} choices as good as the best`);
