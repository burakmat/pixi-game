import { CLASS } from "../content/people";
import { ENEMIES, type Faction } from "../content/world";
import { addMods, bondOf, BOND_SWORN, derive, levelOf, partyMods } from "./people";
import { chance, next, pick } from "./rng";
import type { Adventurer, Game, Mods } from "./types";

/**
 * A fight is plain data stepped ten times a second. The same seed and the same orders on the same
 * ticks always give the same fight, so the screen only plays back what step() reports.
 */
export const TICKS = 10;
const LIMIT = 120 * TICKS;
export const RECALL_TICKS = 25;

export type OrderId = "mend" | "smite" | "ward";

export interface Fighter {
  id: number;
  side: 0 | 1;
  who?: string;
  enemy?: string;
  name: string;
  level: number;
  faction?: Faction;
  boss: boolean;
  row: "front" | "back";
  range: "melee" | "ranged" | "magic";
  hp: number;
  maxHp: number;
  shield: number;
  atk: number;
  interval: number;
  cd: number;
  crit: number;
  dodge: number;
  armor: number;
  stunChance: number;
  ability?: string;
  mana: number;
  mods: Mods;
  stun: number;
  burn: number;
  poison: number;
  dot: number;
  slow: number;
  haste: number;
  weak: number;
  payback: number;
  used: string[];
  sworn: number[];
  dealt: number;
  healed: number;
  kills: number;
}

export interface Battle {
  rng: number;
  tick: number;
  units: Fighter[];
  nextId: number;
  embers: number;
  freeOrders: number;
  spent: number;
  smiteTarget?: number;
  recall?: number;
  over?: "win" | "loss" | "recalled";
  /** Fighters still to come, one list per wave. */
  waves: Fighter[][];
  noRecall?: boolean;
}

export type BattleEvent =
  | { k: "attack"; from: number; to: number; range: Fighter["range"] }
  | { k: "hit"; from: number; to: number; amount: number; crit?: boolean; dot?: "burn" | "poison"; blocked?: boolean }
  | { k: "miss"; to: number }
  | { k: "heal"; to: number; amount: number }
  | { k: "shield"; to: number; amount: number }
  | { k: "status"; to: number; status: "stun" | "slow" | "burn" | "poison" | "haste" | "weak" }
  | { k: "cast"; from: number; ability: string }
  | { k: "order"; order: OrderId; to?: number }
  | { k: "save"; to: number; by?: number; how: "laststand" | "notyet" | "sworn" }
  | { k: "down"; to: number }
  | { k: "spawn"; id: number }
  | { k: "recall" }
  | { k: "wave"; ids: number[] }
  | { k: "over"; result: NonNullable<Battle["over"]> };

const blank = { shield: 0, mana: 0, stun: 0, burn: 0, poison: 0, dot: 0, slow: 0, haste: 0, weak: 0, payback: 0, dealt: 0, healed: 0, kills: 0 };

export function fighterFromAdventurer(a: Adventurer, mods: Mods, id: number, side: 0 | 1): Fighter {
  const d = derive(a, mods);
  const c = CLASS[a.cls];
  return {
    ...blank, id, side, who: a.id, name: a.name, level: levelOf(a), boss: false, row: c.row, range: c.range,
    hp: Math.max(1, d.hp - a.wounds), maxHp: d.hp, atk: d.atk, interval: d.interval, cd: 0, crit: d.crit, dodge: d.dodge,
    armor: d.armor, stunChance: d.stun, ability: c.ability, mods, used: [], sworn: [],
    shield: Math.round((d.hp * (mods.startShield ?? 0)) / 100),
  };
}

export const enemyScale = (level: number) => ({ hp: 2.1 + 0.6 * (level - 1), atk: 1.7 + 0.36 * (level - 1) });

function fighterFromEnemy(key: string, level: number, id: number, tougher: number, size = 1): Fighter {
  const e = ENEMIES[key];
  const s = enemyScale(level);
  const hp = Math.round(e.hp * s.hp * tougher * size);
  return {
    ...blank, id, side: 1, enemy: key, name: key, faction: e.faction, boss: !!e.boss, row: e.row, range: e.range,
    hp, maxHp: hp, atk: e.atk * s.atk * tougher * size, level, interval: e.interval, cd: 0, crit: 4 + (e.mods?.crit ?? 0), dodge: e.mods?.dodge ?? 0,
    armor: e.armor, stunChance: e.mods?.stun ?? 0, ability: e.ability, mods: { ...e.mods }, used: [], sworn: [],
    shield: Math.round((hp * (e.mods?.startShield ?? 0)) / 100),
  };
}

/** Someone you lost, wearing what they wore and fighting how they fought. */
function fighterFromHollow(h: Adventurer, level: number, id: number): Fighter {
  const lvl = Math.max(level, levelOf(h));
  const f = fighterFromAdventurer({ ...h, wounds: 0 }, partyMods(h, [h], { hung: [], bonds: {} }), id, 1);
  f.maxHp = f.hp = Math.round(f.hp * (1.9 + lvl * 0.12));
  f.boss = true;
  f.faction = "whisper";
  f.row = "front";
  f.mods.stunResist = 60;
  return f;
}

export interface BattleSetup {
  seed: number;
  level: number;
  enemies: string[];
  party: Adventurer[];
  hollows?: Adventurer[];
  later?: { enemies: string[]; hollows?: Adventurer[] }[];
  tougher?: number;
  noRecall?: boolean;
  guild: Pick<Game, "hung" | "bonds" | "embers">;
}

export function startBattle(s: BattleSetup): Battle {
  const boss = !!s.hollows?.length || [s, ...(s.later ?? [])].some((w) => w.enemies.some((e) => ENEMIES[e].boss));
  const b: Battle = { rng: s.seed, tick: 0, units: [], nextId: 0, embers: s.guild.embers, freeOrders: 0, spent: 0, waves: [], noRecall: s.noRecall };
  const all = s.party.map((a) => partyMods(a, s.party, s.guild, boss));
  const shared: Mods = {};
  for (const m of all) addMods(shared, { regen: m.partyRegen ?? 0, dodge: m.partyDodge ?? 0, dmgPct: m.partyDmg ?? 0 });
  s.party.forEach((a, i) => {
    const mods = addMods(all[i], shared);
    // Living with the Whisper is a bargain: stronger, and less in control.
    if (a.corruption >= 40) addMods(mods, { dmgPct: Math.round(a.corruption / 5), frenzy: a.corruption >= 70 ? 8 : 4 });
    b.units.push(fighterFromAdventurer(a, mods, b.nextId++, 0));
    b.freeOrders += mods.freeOrder ?? 0;
  });
  for (const u of b.units)
    for (const v of b.units) if (u !== v && bondOf(s.guild, u.who!, v.who!) >= BOND_SWORN) u.sworn.push(v.id);
  const wave = (w: { enemies: string[]; hollows?: Adventurer[] }) => [
    ...(w.hollows ?? []).map((h) => fighterFromHollow(h, s.level, b.nextId++)),
    ...w.enemies.map((e) => fighterFromEnemy(e, s.level, b.nextId++, s.tougher ?? 1)),
  ];
  b.units.push(...wave(s));
  b.waves = (s.later ?? []).map(wave);
  // Uneven starts keep the first second from being one big simultaneous blow.
  for (const u of b.units) u.cd = Math.round(u.interval * (0.4 + next(b) * 0.6));
  return b;
}

const alive = (b: Battle, side: 0 | 1) => b.units.filter((u) => u.side === side && u.hp > 0);
const other = (side: 0 | 1): 0 | 1 => (side === 0 ? 1 : 0);
const unit = (b: Battle, id: number) => b.units.find((u) => u.id === id)!;

function chooseTarget(b: Battle, u: Fighter): Fighter | undefined {
  const foes = alive(b, other(u.side));
  if (!foes.length) return undefined;
  const taunters = foes.filter((f) => f.mods.taunt);
  if (taunters.length && !u.mods.dive && chance(b, 70)) return pick(b, taunters);
  if (u.side === 0 && b.smiteTarget !== undefined) {
    const marked = foes.find((f) => f.id === b.smiteTarget);
    if (marked) return marked;
  }
  const front = foes.filter((f) => f.row === "front");
  const back = foes.filter((f) => f.row === "back");
  if (u.mods.dive && back.length) return back.reduce((x, y) => (y.hp < x.hp ? y : x));
  if (u.range === "melee") {
    const reach = front.length ? front : back;
    return reach.reduce((x, y) => (y.hp < x.hp ? y : x));
  }
  return chance(b, 60) && front.length ? pick(b, front) : pick(b, foes);
}

function heal(by: Fighter, to: Fighter, amount: number, out: BattleEvent[]) {
  const n = Math.min(to.maxHp - to.hp, Math.round(amount));
  const extra = by.mods.healShield ? Math.round((amount * by.mods.healShield) / 100) : 0;
  if (n > 0) {
    to.hp += n;
    by.healed += n;
    out.push({ k: "heal", to: to.id, amount: n });
  }
  if (extra > 0) shield(to, extra, out);
}

function shield(to: Fighter, amount: number, out: BattleEvent[]) {
  const n = Math.round(Math.min(amount, to.maxHp * 0.8 - to.shield));
  if (n <= 0) return;
  to.shield += n;
  out.push({ k: "shield", to: to.id, amount: n });
}

function stun(b: Battle, to: Fighter, ticks: number, out: BattleEvent[]) {
  if (chance(b, to.mods.stunResist ?? 0) || to.stun > 0) return;
  to.stun = ticks;
  if (to.mods.payback) to.payback = 3;
  out.push({ k: "status", to: to.id, status: "stun" });
}

function hurt(b: Battle, from: Fighter, to: Fighter, raw: number, out: BattleEvent[], opts: { crit?: boolean; dot?: "burn" | "poison" } = {}) {
  if (to.hp <= 0) return;
  let amount = Math.max(1, Math.round(raw * (opts.dot ? 1 : 1 - to.armor / 100)));
  let blocked = false;
  const shown = amount;
  if (to.shield > 0) {
    const soak = Math.min(to.shield, amount);
    to.shield -= soak;
    amount -= soak;
    blocked = amount === 0;
  }
  to.hp -= amount;
  from.dealt += shown;
  to.mana += 4;
  out.push({ k: "hit", from: from.id, to: to.id, amount: shown, crit: opts.crit, dot: opts.dot, blocked });
  if (to.hp > 0) return;

  // Three ways to not die, in order.
  if (to.mods.lastStand && !to.used.includes("laststand")) {
    to.used.push("laststand");
    to.hp = 1;
    shield(to, to.maxHp * 0.3, out);
    out.push({ k: "save", to: to.id, how: "laststand" });
    return;
  }
  const friend = to.sworn.map((id) => unit(b, id)).find((f) => f.hp > f.maxHp * 0.25 && f.stun <= 0 && !f.used.includes("sworn"));
  if (friend) {
    friend.used.push("sworn");
    to.hp = 1;
    shield(to, to.maxHp * 0.15, out);
    friend.hp = Math.max(1, friend.hp - Math.round(friend.maxHp * 0.15));
    out.push({ k: "save", to: to.id, by: friend.id, how: "sworn" });
    return;
  }
  const saviour = b.units.find((u) => u.side === to.side && u.hp > 0 && u.id !== to.id && u.mods.revive && !u.used.includes("notyet"));
  if (saviour) {
    saviour.used.push("notyet");
    to.hp = Math.round(to.maxHp * 0.35);
    out.push({ k: "save", to: to.id, by: saviour.id, how: "notyet" });
    return;
  }
  to.hp = 0;
  to.shield = 0;
  from.kills++;
  if (b.smiteTarget === to.id) b.smiteTarget = undefined;
  out.push({ k: "down", to: to.id });
}

function strike(b: Battle, u: Fighter, t: Fighter, power: number, out: BattleEvent[], sure = false) {
  if (!sure && chance(b, t.dodge)) {
    out.push({ k: "miss", to: t.id });
    return;
  }
  const m = u.mods;
  const crit = chance(b, u.crit);
  let bonus = 0;
  if (m.shieldBreak && t.shield > 0) bonus += m.shieldBreak;
  if (m.rage) bonus += m.rage * (1 - u.hp / u.maxHp);
  if (m.execute && t.hp < t.maxHp * 0.35) bonus += m.execute;
  if (u.payback > 0) {
    bonus += m.payback ?? 0;
    u.payback--;
  }
  if (t.faction === "undead" || t.faction === "whisper") bonus += m.vsUndead ?? 0;
  if (t.faction === "beast" || t.faction === "frost") bonus += m.vsBeast ?? 0;
  if (t.boss) bonus += m.vsBoss ?? 0;
  if (u.weak > 0) bonus -= 30;
  const damage = u.atk * power * (0.9 + next(b) * 0.2) * (1 + bonus / 100) * (crit ? 1.7 + (m.critDmg ?? 0) / 100 : 1);
  hurt(b, u, t, damage, out, { crit });
  if (m.lifesteal) heal(u, u, (damage * m.lifesteal) / 100, out);
  if (t.hp > 0) {
    if (t.mods.thorns && u.range === "melee") hurt(b, t, u, (damage * t.mods.thorns) / 100, out, { dot: "poison" });
    if (chance(b, u.stunChance)) stun(b, t, 12, out);
    if (m.burn && chance(b, 45)) dot(t, "burn", u.atk * (m.burn / 100), out);
    if (m.poison && chance(b, 50)) dot(t, "poison", u.atk * (m.poison / 100) * 0.8, out);
    if (m.slow && t.slow <= 0 && chance(b, m.slow)) {
      t.slow = 30;
      out.push({ k: "status", to: t.id, status: "slow" });
    }
  }
}

/** Burn is short and hot, poison long. Both stack into one running total per second. */
function dot(t: Fighter, kind: "burn" | "poison", perSecond: number, out: BattleEvent[]) {
  if (t[kind] <= 0) out.push({ k: "status", to: t.id, status: kind });
  t[kind] = kind === "burn" ? 30 : 50;
  t.dot = Math.min(t.maxHp * 0.06, Math.max(t.dot, 0) * 0.6 + perSecond);
}

function cast(b: Battle, u: Fighter, out: BattleEvent[]) {
  const foes = alive(b, other(u.side));
  const friends = alive(b, u.side);
  if (!foes.length) return;
  out.push({ k: "cast", from: u.id, ability: u.ability! });
  const healPower = (1 + (u.mods.healPct ?? 0) / 100) * u.atk;
  switch (u.ability) {
    case "slam": {
      const t = chooseTarget(b, u);
      if (t) {
        strike(b, u, t, 1.7, out, true);
        if (t.hp > 0) stun(b, t, 14, out);
      }
      shield(u, u.maxHp * 0.08, out);
      break;
    }
    case "fireball":
      for (const t of foes) strike(b, u, t, 0.95, out, true);
      break;
    case "prayer":
      for (const f of friends) heal(u, f, healPower * 0.85, out);
      break;
    case "shadowstep": {
      const back = foes.filter((f) => f.row === "back");
      const t = (back.length ? back : foes).reduce((x, y) => (y.hp < x.hp ? y : x));
      strike(b, u, t, 2.3, out, true);
      break;
    }
    case "guard": for (const f of friends) shield(f, u.atk * 2.2, out); break;
    case "mendAlly": {
      const f = friends.reduce((x, y) => (y.hp / y.maxHp < x.hp / x.maxHp ? y : x));
      heal(u, f, u.atk * 4, out);
      break;
    }
    case "howl":
    case "warcry":
      for (const f of friends) {
        f.haste = 40;
        out.push({ k: "status", to: f.id, status: "haste" });
      }
      if (u.ability === "warcry") for (const t of foes) if (chance(b, 40)) stun(b, t, 10, out);
      break;
    case "web": stun(b, pick(b, foes), 20, out); break;
    case "volley": for (let i = 0; i < 3; i++) strike(b, u, pick(b, foes), 0.6, out); break;
    case "drain": {
      const t = pick(b, foes);
      strike(b, u, t, 1.4, out, true);
      heal(u, u, u.atk * 1.4, out);
      break;
    }
    case "blizzard":
    case "hex":
      for (const t of foes) {
        if (u.ability === "hex") t.weak = 40;
        else {
          t.slow = 35;
          strike(b, u, t, 0.45, out, true);
        }
        out.push({ k: "status", to: t.id, status: u.ability === "hex" ? "weak" : "slow" });
      }
      break;
    case "gaze": strike(b, u, foes.reduce((x, y) => (y.hp > x.hp ? y : x)), 1.9, out, true); break;
    case "raiseDead":
      if (friends.length < 5) spawn(b, u, chance(b, 60) ? "skeleton" : "ghoul", 0.6, out);
      else for (const f of friends) shield(f, u.atk * 2, out);
      break;
    case "longNight":
      for (const t of foes) strike(b, u, t, 0.7, out, true);
      if (friends.length < 5 && chance(b, 60)) spawn(b, u, pick(b, ["hollow", "cultist"]), 0.5, out);
      break;
  }
}

function spawn(b: Battle, by: Fighter, key: string, strength: number, out: BattleEvent[]) {
  const f = fighterFromEnemy(key, by.level, b.nextId++, 1, strength);
  f.cd = f.interval;
  b.units.push(f);
  out.push({ k: "spawn", id: f.id });
}

export const ordersLeft = (b: Battle) => b.embers - b.spent + b.freeOrders;

export function order(b: Battle, id: OrderId, target?: number): BattleEvent[] {
  if (b.over || b.recall !== undefined || ordersLeft(b) <= 0) return [];
  const out: BattleEvent[] = [];
  const ours = alive(b, 0);
  // The hearth itself acts here, so nobody gets the credit.
  const flame = { ...ours[0], id: -1, dealt: 0, healed: 0, kills: 0, mods: {} } as Fighter;
  if (id === "mend") {
    const t = ours.find((u) => u.id === target) ?? ours.reduce((x, y) => (y.hp / y.maxHp < x.hp / x.maxHp ? y : x));
    out.push({ k: "order", order: id, to: t.id });
    t.stun = t.burn = t.poison = t.weak = t.slow = 0;
    heal(flame, t, t.maxHp * 0.45, out);
  } else if (id === "ward") {
    out.push({ k: "order", order: id });
    for (const u of ours) shield(u, u.maxHp * 0.25, out);
  } else {
    const foes = alive(b, 1);
    const t = foes.find((u) => u.id === target) ?? foes.reduce((x, y) => (y.hp > x.hp ? y : x));
    out.push({ k: "order", order: id, to: t.id });
    b.smiteTarget = t.id;
    const power = ours.reduce((sum, u) => sum + u.atk, 0);
    hurt(b, flame, t, power * 1.3, out, { crit: true });
    if (t.hp > 0) t.stun = Math.max(t.stun, t.boss ? 12 : 25);
  }
  if (b.freeOrders > 0) b.freeOrders--;
  else b.spent++;
  settle(b, out);
  return out;
}

export function recall(b: Battle): BattleEvent[] {
  if (b.over || b.recall !== undefined || b.noRecall) return [];
  b.recall = RECALL_TICKS;
  return [{ k: "recall" }];
}

function settle(b: Battle, out: BattleEvent[]) {
  if (b.over) return;
  if (!alive(b, 1).length && b.waves.length && alive(b, 0).length) {
    const next = b.waves.shift()!;
    for (const u of next) u.cd = u.interval;
    b.units.push(...next);
    out.push({ k: "wave", ids: next.map((u) => u.id) });
    return;
  }
  if (!alive(b, 1).length) b.over = "win";
  else if (!alive(b, 0).length || b.tick >= LIMIT) b.over = "loss";
  else if (b.recall !== undefined && b.recall <= 0) b.over = "recalled";
  if (b.over) out.push({ k: "over", result: b.over });
}

export function step(b: Battle): BattleEvent[] {
  const out: BattleEvent[] = [];
  if (b.over) return out;
  b.tick++;
  if (b.recall !== undefined) b.recall--;
  // A stalemate breaks on its own: after a minute everyone hits harder.
  const fury = b.tick > 45 * TICKS ? 1 + (b.tick - 45 * TICKS) / 300 : 1;

  for (const u of [...b.units]) {
    if (u.hp <= 0) continue;
    if (b.tick % TICKS === 0) {
      if (u.burn > 0 || u.poison > 0) {
        const foe = alive(b, other(u.side))[0];
        if (foe) hurt(b, { ...foe, id: -1 } as Fighter, u, u.dot, out, { dot: u.burn > 0 ? "burn" : "poison" });
        if (u.hp <= 0) continue;
      } else u.dot = 0;
      if (u.mods.regen) u.hp = Math.min(u.maxHp, u.hp + Math.round((u.maxHp * u.mods.regen) / 100));
    }
    for (const s of ["burn", "poison", "slow", "haste", "weak"] as const) if (u[s] > 0) u[s]--;
    if (u.stun > 0) {
      u.stun--;
      continue;
    }
    if (u.side === 0 && b.recall !== undefined) continue;
    u.cd -= (u.slow > 0 ? 0.65 : 1) * (u.haste > 0 ? 1.4 : 1);
    if (u.cd > 0) continue;
    u.cd += u.interval;

    u.mana += 22 * (1 + (u.mods.mana ?? 0) / 100);
    if (u.ability && u.mana >= 100) {
      u.mana = 0;
      cast(b, u, out);
      continue;
    }
    // Clerics tend the badly hurt instead of swinging.
    if (u.who && u.ability === "prayer") {
      const worst = alive(b, u.side).reduce((x, y) => (y.hp / y.maxHp < x.hp / x.maxHp ? y : x));
      if (worst.hp / worst.maxHp < 0.6) {
        out.push({ k: "attack", from: u.id, to: worst.id, range: "magic" });
        heal(u, worst, u.atk * 0.95 * (1 + (u.mods.healPct ?? 0) / 100), out);
        continue;
      }
    }
    let t = chooseTarget(b, u);
    if (u.mods.frenzy && chance(b, u.mods.frenzy)) {
      const friends = alive(b, u.side).filter((f) => f !== u);
      if (friends.length) t = pick(b, friends);
    }
    if (!t) continue;
    out.push({ k: "attack", from: u.id, to: t.id, range: u.range });
    strike(b, u, t, fury, out);
    if (u.mods.cleave) {
      const near = alive(b, t.side).find((f) => f !== t && f.row === t.row);
      if (near) strike(b, u, near, (fury * u.mods.cleave) / 100, out);
    }
  }
  settle(b, out);
  return out;
}

export function finish(b: Battle): Battle {
  while (!b.over) step(b);
  return b;
}

/** Share of fights won with nobody at the flame, 0 to 1. */
export function odds(s: BattleSetup, runs = 30): number {
  let wins = 0;
  for (let i = 0; i < runs; i++) if (finish(startBattle({ ...s, seed: s.seed + 7919 * (i + 1) })).over === "win") wins++;
  return wins / runs;
}
