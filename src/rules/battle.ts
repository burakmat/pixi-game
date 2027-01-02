import { COMPANY } from "../content/company";
import { END, ENDS, type EndId } from "../content/ends";
import { COMES_OUT, fed, giftMove, SHARE, type Gift } from "../content/gifts";
import { MOVES, ORIGIN_KIT, type Effect, type Move, type Status } from "../content/moves";
import type { Kept, Lead } from "../content/goals";
import { GREAT, GREATLY } from "../content/great";
import { POTION } from "../content/guild";
import type { PathId } from "../content/paths";
import { ENEMIES, HOLLOW_PHASES, LAST, PHASES, type Faction, type Phase } from "../content/world";
import { isKeeperLook, unpackFace } from "../pixel/face";
import { around, at, beside, COLS, dist, inside, lit, makeField, ROWS, solid, TILES, xOf, yOf, type Tile } from "./field";
import { kitOf } from "./kit";
import { HEARD } from "../content/heard";
import { addMods, derive, levelOf, paired, partyMods } from "./people";
import { int } from "./rng";
import { third } from "./rooms";
import type { Adventurer, ClassId, Game, Mods, RegionId } from "./types";

/**
 * A fight is plain data on a board. There are no dice in it: every blow does what it says it will, and
 * the other side always shows what it means to do. All the uncertainty is in choosing.
 *
 * A round is yours first (walk and act with each of your people, in any order), then theirs.
 */
export interface Intent {
  move: string;
  /** Whom it is after. It will follow. */
  to?: number;
  /** Ground it has marked. It will strike there whoever is standing on it. */
  tiles?: number[];
}
export interface Unit {
  id: number;
  side: 0 | 1;
  who?: string;
  cls?: ClassId;
  cast?: string;
  enemy?: string;
  name: string;
  level: number;
  faction?: Faction;
  boss: boolean;
  /** The door of the hall. It cannot walk, and it must not fall. */
  door?: true;
  /** The same, when it is not the door of the hall: they go for this one as they would for anybody. */
  kept?: Kept;
  /** The light they brought. Whoever cannot get to one of yours goes for it, and three blows put it out. */
  lantern?: true;
  /** What you came for. The rest run when it falls. */
  mark?: true;
  /** The rest of them do as this one says. */
  lead?: true;
  /** What put them down. */
  by?: string;
  /** Walks with yours, and is none of yours. She gets up again. */
  guest?: true;
  tile: number;
  hp: number;
  maxHp: number;
  shield: number;
  /** Turns the next blow aside altogether. */
  ward: boolean;
  atk: number;
  armor: number;
  dodge: number;
  flank: number;
  move: number;
  mods: Mods;
  kit: string[];
  cds: Record<string, number>;
  used: string[];
  st: Partial<Record<Status, number>>;
  /** Which of yours put each of those there, where anybody did. */
  whose?: Partial<Record<Status, number>>;
  /** The way they went, if it is one that ends what others begin. */
  path?: PathId;
  /** Steps left this round. */
  steps: number;
  walked: boolean;
  /** Where they stood when the round began. */
  began?: number;
  acted: boolean;
  /** The round in which they last did something that takes a turn. Being told to go again does not undo it. */
  did?: number;
  intent?: Intent;
  sworn: number[];
  phases: Phase[];
  /** Rounds until the bones get up again. */
  bones?: number;
  /** It may be cut down, and it gets up. */
  deathless?: true;
  /** You, once you know what you are: twice a round, and not like anybody else. */
  divine?: true;
  /** What it is winding up for, the only places it will not reach, the round it lands in, and how much more it has to be hurt for it never to come. */
  great?: { move: string; safe: number[]; at: number; left: number; of: number };
  /** The round in which it can begin another. */
  next?: number;
  /** So much of their health is somebody's work in the middle of a fight. */
  patched?: number;
  /** You: so much of yours has gone on what was meant for somebody else, and is not to be had back. */
  carried?: number;
  dealt: number;
  healed: number;
  kills: number;
  /** What they will be known for, if they live: see rules/deeds.ts. */
  took?: number;
  slew?: true;
  brought?: true;
}
/** What whoever was here before you had with them. */
export type Left = "chest" | "bottle" | "ember";
/** Somebody who is not here yet, and can be heard. */
export interface Coming {
  tile: number;
  /** They are here at the end of this round. */
  at: number;
  u: Unit;
  /** Who called them. If there is nobody left to come to, they do not. */
  by?: number;
  /** The round in which somebody stood in the way. Nobody can do that twice. */
  held?: number;
}
export interface Battle {
  /** Everywhere but on the last night, whoever comes is heard first. */
  coming?: Coming[];
  /** It is lying over there. Whoever stands on it for a round and does nothing else has it, and after some rounds nobody can find it any more. */
  left?: { what: Left; tile: number; till: number; got?: true };
  /** Owed for a blow that did not kill. */
  fee?: number;
  rng: number;
  round: number;
  region: RegionId | "siege";
  tiles: Tile[];
  units: Unit[];
  nextId: number;
  embers: number;
  freeOrders: number;
  spent: number;
  /** Braneth's bottles: how many came, how many are empty, what one mends, and the round the last was opened in. */
  potions: number;
  drunk: number;
  brew: number;
  sip?: number;
  /** Fire, thorns and falling hurt about this much here. */
  sting: number;
  /** Lasting this many rounds is enough. */
  hold?: number;
  waves: Unit[][];
  /** What they have been told, for as long as whoever said it is standing. */
  order?: Lead;
  reserve: Unit[];
  leaving?: boolean;
  /** Nobody gets away from here for nothing. And who it was. */
  toll?: true;
  stays?: string;
  /** No star over this place: whoever is not standing in some light at the end of a round is the worse for it. */
  dark?: true;
  /** The lantern is out, and the embers with it: they are carried in there. */
  out?: true;
  /** How often she got up. */
  rose?: number;
  /** When this wave came. The dark gets impatient, counting from here. */
  clock: number;
  /** The last night only: how much of the thirteenth flame you have used. Without it nobody gets up. */
  flame?: number;
  /** The round it first got up again, and the round you did. */
  despair?: number;
  awake?: number;
  /** You, inside, until then. */
  you?: Unit;
  /** What the year gives back to you, one a round, and how many of them have come. */
  gifts?: Gift[];
  back?: number;
  /** The door is about to go, with you behind it. */
  going?: true;
  /** Where it was. It stands open from then on. */
  sill?: number;
  /** You have struck once. Until then everybody waits for it. */
  struck?: true;
  /** You, before any of it came back, and how much of it has. */
  man?: { hp: number; atk: number; kit: string[]; got: number };
  /** How much stronger it gets with every round, once you are out, and what it was when you came. */
  gains?: number;
  met?: number;
  /** How many of them were still loose when you had to come out, and went into it. */
  into?: number;
  /** What the blow that is falling just now has laid on you, of what it was for the others. */
  laid?: number;
  /** Everybody you ever lost, once they have got up too: each of them will stand in front of one blow. */
  lost?: { id: string; name: string }[];
  /** You gave yourself for it. */
  given?: true;
  /** You could say it here, and it has not been said yet. Then: to whom you did. */
  voice?: true;
  called?: string;
  /** You knew what to say, and did not. */
  hushed?: true;
  /** Looking ahead: a forecast does not promise miracles. */
  blind?: true;
  heard?: { by: number; to: number; how: "after" | "round" };
  /** Somebody is playing this for the first time: see SCHOOL. */
  school?: true;
  noRecall?: boolean;
  over?: "win" | "loss" | "recalled";
}
/** `carried`: a blow that was meant for somebody else. */
export type Cause = "blow" | "carried" | "dark" | "fire" | "poison" | "fall" | "crash" | "thorn" | "trap";
export type BattleEvent =
  | { k: "round"; n: number }
  | { k: "turn"; side: 0 | 1 }
  | { k: "walk"; id: number; path: number[] }
  | { k: "use"; id: number; move: string; at: number; tiles: number[] }
  | { k: "hit"; to: number; from?: number; n: number; hp: number; shield: number; cause: Cause; flank?: boolean; big?: boolean }
  | { k: "ward"; to: number; on: boolean }
  | { k: "heal"; to: number; n: number; hp: number }
  | { k: "shield"; to: number; n: number; shield: number }
  | { k: "status"; to: number; s: Status }
  | { k: "shoved"; id: number; path: number[]; crash?: true }
  | { k: "leap"; id: number; tile: number }
  | { k: "swap"; a: number; b: number }
  | { k: "ground"; tiles: number[] }
  /** `late`: it was stopped for now, and not for good. */
  | { k: "broken"; id: number; late?: true }
  /** One of the great ones has begun on something. */
  | { k: "winds"; id: number }
  | { k: "again"; id: number }
  | { k: "ember"; order: "mend" | "again"; to: number }
  | { k: "drink"; to: number }
  | { k: "save"; to: number; by?: number; how: "laststand" | "notyet" | "sworn" | "dead" | "paid"; ghost?: string }
  | { k: "together"; id: number; to: number }
  /** Somebody ended what somebody else had begun. */
  | { k: "ended"; id: number; to: number; how: EndId }
  | { k: "down"; id: number }
  /** They were talked to, and they have gone home. */
  | { k: "goes"; id: number }
  /** Whoever told the others what to do has gone down. */
  | { k: "leaderless"; id: number }
  /** There was a light, and there is none. */
  | { k: "snuffed"; id: number }
  /** Somebody has what was lying there, or nobody ever will. */
  | { k: "taken"; tile: number; id?: number }
  | { k: "sunk"; tile: number }
  /** One of yours was standing where somebody wanted to come in. */
  | { k: "kept"; id: number; tile: number }
  | { k: "rise"; id: number; hp: number }
  | { k: "spawn"; ids: number[]; why: "wave" | "adds" | "rally" | "bones" | "faces"; old?: boolean }
  | { k: "phase"; id: number; left: number; as?: string }
  /** It is whole again. `n` counts the rounds of it. */
  | { k: "despair"; id: number; n: number }
  /** Everything that was loose goes into it, on the board or not here yet. `hp`: what it could take before. */
  | { k: "into"; id: number; ids: number[]; hp: number }
  | { k: "awaken"; id: number; foe: number }
  /** There is a mark on it, and it stays. */
  | { k: "mark"; to: number }
  /** Something has come back to you. */
  | { k: "gift"; id: number; of: Gift["k"]; s: Gift["s"]; move: string }
  | { k: "grows"; id: number; n: number }
  /** They get up. All of them. You had only meant the ones in the yard. */
  | { k: "lost"; ids: string[] }
  | { k: "given"; id: number }
  | { k: "over"; result: NonNullable<Battle["over"]> };

const BLANK = { shield: 0, ward: false, cds: {}, used: [], st: {}, steps: 0, walked: false, acted: false, sworn: [], phases: [], dealt: 0, healed: 0, kills: 0 };
const fresh = () => structuredClone(BLANK) as typeof BLANK;

export function unitFromAdventurer(a: Adventurer, mods: Mods, id: number, side: 0 | 1): Unit {
  const d = derive(a, mods);
  return {
    ...fresh(), id, side, who: a.id, cls: a.cls, cast: a.cast, name: a.name, level: levelOf(a), boss: false, tile: -1,
    hp: Math.max(1, d.hp - a.wounds), maxHp: d.hp, shield: Math.round((d.hp * (mods.startShield ?? 0)) / 100),
    atk: d.atk, armor: d.armor, dodge: d.dodge, flank: d.flank, move: d.move, mods, kit: kitOf(a), ward: !!a.sat || !!mods.warded, ...(side === 0 && a.path && ENDS[a.path] && { path: a.path }),
  };
}
/** What yours carry adds up faster than their levels do, so what comes against them has to last longer as well. */
const late = (level: number) => Math.max(0, level - 4) ** 2;
/** A blow has to be something that can be borne, or armour, bracing and mending are only words: about a fifth of whoever stands in front, and half of whoever should not. */
export const enemyScale = (level: number) => ({ hp: 1.75 + 1.12 * (level - 1) + 0.054 * late(level), atk: 2 + 0.7 * (level - 1) });
function unitFromEnemy(key: string, level: number, id: number, tougher = 1): Unit {
  const e = ENEMIES[key];
  const s = enemyScale(level);
  const hp = Math.round(e.hp * s.hp * tougher);
  return {
    ...fresh(), id, side: 1, enemy: key, name: key, faction: e.faction, boss: !!e.boss, level, tile: -1, hp, maxHp: hp,
    atk: Math.max(1, Math.round(e.atk * s.atk * tougher)), armor: e.armor, dodge: e.mods?.dodge ?? 0, flank: e.mods?.crit ?? 0, move: e.move, mods: { ...e.mods }, kit: e.kit, phases: PHASES[key] ?? [],
  };
}
/** Someone you lost, wearing what they wore and fighting how they fought. */
function unitFromHollow(h: Adventurer, level: number, id: number, watched = false): Unit {
  // Those who come under a name of their own are not the last stand of anybody: a neighbour, a rival, a shape.
  const kin = h.id.includes(":");
  const [as] = h.id.split(":");
  const lvl = Math.max(level, levelOf(h));
  const u = unitFromAdventurer({ ...h, wounds: 0 }, partyMods(h, [h], { hung: [], bonds: {} }), id, 1);
  u.hp = u.maxHp = Math.round(u.maxHp * (as === "rival" || as === "face" ? 2.4 + lvl * 0.22 : as === "shade" ? 1 : kin ? 0.9 + lvl * 0.03 : 1.5 + lvl * 0.07));
  // They have one action a turn where yours have two, so each has to count for more.
  if (as === "rival" || as === "face") u.atk = Math.round(u.atk * (as === "face" ? 3.3 : watched ? 1.9 : 2.2));
  u.boss = !kin;
  u.faction = as === "rival" || as === "sworn" ? "human" : "dark";
  u.phases = kin ? [] : HOLLOW_PHASES;
  return u;
}

export interface BattleSetup {
  seed: number;
  level: number;
  region: RegionId | "siege";
  enemies: string[];
  party: Adventurer[];
  hollows?: Adventurer[];
  later?: { enemies: string[]; hollows?: Adventurer[] }[];
  tougher?: number;
  noRecall?: boolean;
  /** Health of the door behind them, if there is one. */
  door?: number;
  hold?: number;
  due?: number[];
  /** Which of the enemies is the one that matters. */
  mark?: number;
  lead?: Lead;
  /** Those of yours who have been waiting for this. */
  roused?: string[];
  /** It has to be done: for so many rounds all of them are fired up. */
  fired?: number;
  /** You went through it with them. One ember is theirs already. */
  through?: true;
  keep?: Kept;
  lantern?: true;
  left?: Left;
  /** One more of the least of them is on the way. */
  more?: true;
  dark?: true;
  toll?: true;
  /** One of the party who is not one of yours. */
  guest?: string;
  /** You, on the last night. Not on the board, and nobody says so, until there is nothing else left. */
  you?: Adventurer;
  gifts?: Gift[];
  reserve?: Adventurer[];
  /** Somebody has had a look at them first, and yours know what is coming. */
  watched?: boolean;
  /** See Battle. */
  flame?: number;
  /** The dead, for the end of the last night. */
  lost?: Adventurer[];
  voice?: true;
  /** For somebody who has never played: things are opened round by round. */
  school?: true;
  /** One of yours whose name has got there first, and which of them it matters to. */
  heard?: { who: string; how: "after" | "round"; boss?: string };
  guild: Pick<Game, "hung" | "bonds" | "embers" | "mood" | "trophies" | "tree" | "potions"> & Partial<Pick<Game, "staff" | "rooms" | "third">>;
}

/** Health of whoever has to be kept alive, in the points of an enemy, and how much more the one you came for can take. */
const KEPT = 34;
const MARKED = 1.5;
/** What it costs not to be killed, with the right coin. */
const FEE = 60;
const LEADER = 1.25;
/** Shoulder to shoulder, this much of a blow is lost on them. */
const CLOSE = 0.35;
/** So many rounds it can still be found. */
export const LEFT_FOR = 3;
/** Blows it takes to put it out, whoever strikes them. */
export const WICKS = 3;
/** The end of the round in which one more of them is there. */
const MORE_AT = 2;
const LINE: Record<number, number[]> = { 1: [2], 2: [1, 3], 3: [2, 0, 4] };
export function startBattle(s: BattleSetup): Battle {
  const boss = !!s.hollows?.length || [s, ...(s.later ?? [])].some((w) => w.enemies.some((e) => ENEMIES[e].boss));
  const b: Battle = {
    rng: s.seed, round: 1, region: s.region, tiles: [], units: [], nextId: 0, embers: s.guild.embers, freeOrders: (third(s.guild, "hearth", 1) ? 1 : 0) + (s.through ? 1 : 0), spent: 0,
    potions: s.guild.potions ?? 0, drunk: 0, brew: POTION.heals[s.guild.staff?.braneth ?? 0],
    sting: Math.round(4 + s.level * 0.9), hold: s.hold, waves: [], reserve: [], noRecall: s.noRecall, clock: 1, flame: s.flame, gifts: s.gifts, voice: s.voice,
    dark: s.dark, toll: s.toll, school: s.school, lost: s.lost?.map((a) => ({ id: a.id, name: a.name })),
  };
  b.tiles = makeField(b, s.region, s.dark);
  const all = s.party.map((a) => partyMods(a, s.party, s.guild, boss));
  const shared: Mods = {};
  for (const m of all) addMods(shared, { regen: m.partyRegen ?? 0, dodge: m.partyDodge ?? 0, dmgPct: m.partyDmg ?? 0, startShield: m.partyShield ?? 0 });
  s.party.forEach((a, i) => {
    const mods = addMods(all[i], shared);
    // Living with the dark is a bargain. What it gives is in darkMods, and this is what it takes.
    if (a.corruption >= 40) addMods(mods, { frenzy: a.corruption >= 70 ? 8 : 4 });
    b.units.push(unitFromAdventurer(a, mods, b.nextId++, 0));
    if (a.id === s.guest) {
      const u = b.units.at(-1)!;
      u.guest = true;
      // It knows her. They all go for her.
      u.mods.taunt = 1;
    }
    b.freeOrders += mods.freeOrder ?? 0;
  });
  for (const x of s.party) for (const y of s.party) if (x !== y && paired(x, y)) b.units.find((u) => u.who === x.id)!.sworn.push(b.units.find((u) => u.who === y.id)!.id);
  if (s.door) {
    const d = { ...unitFromEnemy("door", 1, b.nextId++), side: 0 as const, door: true as const, hp: s.door, maxHp: s.door, tile: at(0, 2) };
    b.tiles[d.tile].k = "open";
    b.units.push(d);
  }
  if (s.keep) {
    const tile = at(3, 2);
    const hp = Math.round(KEPT * enemyScale(s.level).hp);
    b.tiles[tile] = { k: "open", v: 0 };
    b.units.push({ ...unitFromEnemy("door", 1, b.nextId++), side: 0, door: true, kept: s.keep, hp, maxHp: hp, tile });
  }
  if (s.lantern && !s.keep && !s.door) {
    const tile = standing(b, 3, 2);
    b.tiles[tile] = { k: "open", v: 0 };
    b.units.push({ ...unitFromEnemy("door", 1, b.nextId++), side: 0, door: true, lantern: true, hp: WICKS, maxHp: WICKS, tile });
  }
  const wave = (w: { enemies: string[]; hollows?: Adventurer[] }) => [
    ...(w.hollows ?? []).map((h) => unitFromHollow(h, s.level, b.nextId++, s.watched)),
    ...w.enemies.map((e) => unitFromEnemy(e, s.level, b.nextId++, s.tougher)),
  ];
  const first = wave(s);
  if (s.mark !== undefined) {
    const m = first[(s.hollows?.length ?? 0) + s.mark];
    m.mark = true;
    m.hp = m.maxHp = Math.round(m.maxHp * MARKED);
  }
  if (s.lead && first.length > 2) {
    const m = first.filter((u) => u.enemy).reduce((x, y) => (ENEMIES[y.enemy!].cost > ENEMIES[x.enemy!].cost ? y : x));
    m.lead = true;
    m.hp = m.maxHp = Math.round(m.maxHp * LEADER);
    b.order = s.lead;
  }
  b.waves = (s.later ?? []).map(wave);
  b.reserve = (s.reserve ?? []).map((a) => unitFromAdventurer(a, partyMods(a, s.party, s.guild, boss), b.nextId++, 0));
  if (s.you) b.you = unitFromAdventurer(s.you, partyMods(s.you, s.party, s.guild, boss), b.nextId++, 0);
  const isFront = (a: Adventurer, u: Unit) => isKeeperLook(a.look) ? !!ORIGIN_KIT[unpackFace(a.look).origin].row : a.cls === "warrior" || (a.cls === "rogue" && !u.kit.some((k) => k.startsWith("shot"))) || (a.cls === "cleric" && !!u.mods.holds);
  const ours = b.units.filter((u) => !u.door).map((u, i) => [u, isFront(s.party[i], u)] as const);
  // A line with gaps in it: nobody hides anybody, and one blow does not reach two.
  const taken = new Set<number>();
  for (const line of [true, false]) {
    const those = ours.filter(([, f]) => f === line);
    const rows = line ? (LINE[those.length] ?? [2, 1, 3, 0, 4]) : [2, 1, 3, 0, 4].sort((p, q) => +taken.has(p) - +taken.has(q));
    those.forEach(([u], i) => {
      const want = at(line ? 2 : 1, rows[i % 5]);
      const under = (k: number) => [k - COLS, k + COLS].filter((n) => unitAt(b, n)).length;
      u.tile = Array.from({ length: TILES }, (_, k) => k).filter((k) => xOf(k) < 4 && free(b, k) && b.tiles[k].k !== "pit").sort((p, q) => dist(p, want) + under(p) * 1.6 - dist(q, want) - under(q) * 1.6 || p - q)[0];
      taken.add(yOf(u.tile));
    });
  }
  for (const u of first) b.units.push(enter(b, u));
  if (s.left) {
    // Behind them, where somebody can get to.
    const steps = distances(b, heroes(b)[0], heroes(b)[0].tile);
    const spots = Array.from({ length: TILES }, (_, i) => i).filter((i) => (xOf(i) === 6 || xOf(i) === 7) && b.tiles[i].k === "open" && !b.tiles[i].trap && !unitAt(b, i) && steps[i] < 99);
    if (spots.length) b.left = { what: s.left, tile: spots[s.seed % spots.length], till: LEFT_FOR };
  }
  // The last night does not say who is coming.
  if (s.flame === undefined) {
    b.coming = [];
    if (s.due) {
      b.waves.forEach((w, i) => { for (const u of w) hear(b, enter(b, u), s.due![i] - 1); });
      b.waves = [];
    }
    const least = first.filter((u) => u.enemy && !u.boss && !u.mark).map((u) => u.enemy!).sort((x, y) => ENEMIES[x].cost - ENEMIES[y].cost)[0];
    if (s.more && least) hear(b, enter(b, unitFromEnemy(least, s.level, b.nextId++, s.tougher)), MORE_AT);
  }
  // One of these is counted down before they have moved.
  for (const u of heroes(b)) { const n = Math.max(s.roused?.includes(u.who!) ? 3 : 0, s.fired ? s.fired + 1 : 0); if (n) u.st.roused = n; }
  // What somebody is known for takes a moment to come to.
  for (const u of b.units) if (u.kit.length && MOVES[u.kit.at(-1)!].once) u.cds[u.kit.at(-1)!] = 3;
  if (s.heard) {
    const to = heroes(b).find((u) => u.who === s.heard!.who);
    const by = first.find((u) => u.enemy && u.enemy === s.heard!.boss) ?? first.find((u) => u.who);
    if (to && by) {
      b.heard = { by: by.id, to: to.id, how: s.heard.how };
      // Hearing your own name over there does something to anybody.
      to.st.roused = Math.max(to.st.roused ?? 0, HEARD.roused);
    }
  }
  begin(b);
  plan(b);
  return b;
}
/** The nearest free ground to where somebody meant to stand. */
export function standing(b: Battle, x: number, y: number): number {
  const want = at(x, y);
  return Array.from({ length: TILES }, (_, i) => i).filter((i) => free(b, i) && b.tiles[i].k !== "pit").sort((p, q) => dist(p, want) - dist(q, want) || p - q)[0];
}
function enter(b: Battle, u: Unit): Unit {
  // The one you came for lets the others go first.
  const back = !!u.mark || (u.enemy ? ENEMIES[u.enemy].row === "back" : false);
  const want = at(COLS - (back ? int(b, 2, 3) : u.boss ? 4 : int(b, 4, 5)), int(b, 0, ROWS - 1));
  // Nobody in front of anybody, if there is room, and never in front of whoever this is all about.
  const hides = (k: number) => [k - COLS, k + COLS].reduce((n, i) => n + (unitAt(b, i) ? (unitAt(b, i)!.boss || u.boss ? 3 : 1.6) : 0), 0);
  u.tile = Array.from({ length: TILES }, (_, i) => i).filter((i) => free(b, i) && b.tiles[i].k !== "pit").sort((p, q) => dist(p, want) + hides(p) - dist(q, want) - hides(q) || p - q)[0];
  return u;
}

/** Where they will come in is where the snow has begun to move. No two of them in one place, and never on top of anything. */
function hear(b: Battle, u: Unit, at: number, by?: number) {
  const taken = [...b.coming!.map((c) => c.tile), b.left?.tile];
  const near = (k: number) => dist(k, u.tile);
  // Nobody would see it behind a rock.
  const behind = (k: number) => (yOf(k) + 1 < ROWS && solid(b.tiles[k + COLS]) ? 3 : 0);
  const tile = Array.from({ length: TILES }, (_, i) => i).filter((i) => free(b, i) && !taken.includes(i) && b.tiles[i].k !== "pit").sort((p, q) => near(p) + behind(p) - near(q) - behind(q) || p - q)[0];
  if (tile !== undefined) b.coming!.push({ tile, at, u: { ...u, tile }, by });
}
const plainPow = (id: string) => (MOVES[id].does.find((e) => e.e === "hit") as { pow: number } | undefined)?.pow ?? 1;
/** Whoever was heard is here now. What is waiting for them there is whatever you have put there. */
function arrive(b: Battle, out: Out) {
  const now = b.coming?.filter((c) => c.at <= b.round) ?? [];
  const here: [Coming, Unit | undefined][] = [];
  for (const c of now) {
    const who = unitAt(b, c.tile);
    if (who?.side === 0 && !who.door && !c.held) {
      c.held = b.round;
      c.at = b.round + 1;
      out.push({ k: "kept", id: who.id, tile: c.tile });
      hurt(b, undefined, who, worth(b, c.u, who, plainOf(c.u), plainPow(plainOf(c.u))).n, "blow", out);
      continue;
    }
    b.coming = b.coming!.filter((x) => x !== c);
    c.u.tile = who || solid(b.tiles[c.tile]) ? standing(b, xOf(c.tile), yOf(c.tile)) : c.tile;
    b.units.push(c.u);
    here.push([c, who]);
  }
  if (!here.length) return;
  // Whoever is called to somebody does not make the others any more patient.
  if (here.some(([c]) => c.by === undefined)) b.clock = b.round;
  out.push({ k: "spawn", ids: here.map(([c]) => c.u.id), why: here.some(([c]) => c.by === undefined) ? "wave" : "adds" });
  for (const [c, who] of here) {
    // Two of them in one place.
    if (who?.side === 1) for (const v of [who, c.u]) hurt(b, undefined, v, bruise(b, v, 1.1), "crash", out);
    if (c.u.hp > 0) land(b, c.u, out);
  }
}

// ---- looking at the board ----
export function unitAt(b: Battle, tile: number): Unit | undefined {
  for (const u of b.units) if (u.tile === tile && u.hp > 0) return u;
}
export const unit = (b: Battle, id: number) => b.units.find((u) => u.id === id)!;
export const alive = (b: Battle, side: 0 | 1) => b.units.filter((u) => u.side === side && u.hp > 0);
export const heroes = (b: Battle) => b.units.filter((u) => u.side === 0 && !u.door);
const free = (b: Battle, tile: number) => !solid(b.tiles[tile]) && !unitAt(b, tile);
const is = (u: Unit, s: Status) => (u.st[s] ?? 0) > 0;
const lame = (u: Unit) => (is(u, "slow") ? Math.ceil(u.move / 2) : u.move);
const melee = (id: string) => !!MOVES[id].melee;

/** Nothing solid between two tiles. */
function sees(b: Battle, from: number, to: number): boolean {
  const [x0, y0, x1, y1] = [xOf(from), yOf(from), xOf(to), yOf(to)];
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2;
  for (let i = 1; i < n; i++) {
    const k = at(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n));
    if (k !== from && k !== to && solid(b.tiles[k])) return false;
  }
  return true;
}

export interface Reach { tile: number; cost: number; from: number }
/** Everywhere somebody can walk to with the steps they have. */
export function reach(b: Battle, u: Unit, steps = u.steps, wary = false): Map<number, Reach> {
  const out = new Map<number, Reach>([[u.tile, { tile: u.tile, cost: 0, from: -1 }]]);
  if (is(u, "root") || is(u, "stun")) return out;
  const ghost = !!u.mods.ghost;
  const holders = ghost || after(b, u) ? [] : alive(b, u.side === 0 ? 1 : 0).filter((v) => v.mods.holds && !is(v, "stun"));
  const todo = [out.get(u.tile)!];
  while (todo.length) {
    todo.sort((p, q) => p.cost - q.cost);
    const here = todo.shift()!;
    if (out.get(here.tile)!.cost < here.cost) continue;
    // Nobody walks past a warrior.
    if (here.tile !== u.tile && holders.some((v) => dist(v.tile, here.tile) === 1)) continue;
    for (const n of beside(here.tile)) {
      const t = b.tiles[n];
      if (solid(t) && !ghost) continue;
      if (t.k === "pit" && !ghost) continue;
      const who = unitAt(b, n);
      if (who && who.side !== u.side && !ghost && !u.mods.dive) continue;
      const cost = here.cost + ((t.k === "bog" || t.k === "thorn") && !ghost ? 2 : 1) + (wary && t.fire && !b.tiles[here.tile].fire ? 1 : 0);
      if (cost > steps || (out.get(n)?.cost ?? 99) <= cost) continue;
      const r = { tile: n, cost, from: here.tile };
      out.set(n, r);
      todo.push(r);
    }
  }
  for (const [tile] of out) if (tile !== u.tile && (unitAt(b, tile) || solid(b.tiles[tile]) || b.tiles[tile].k === "pit")) out.get(tile)!.cost = 99;
  return out;
}
const pathTo = (r: Map<number, Reach>, tile: number) => {
  const out: number[] = [];
  for (let k = tile; k >= 0 && out.length < TILES; k = r.get(k)!.from) out.unshift(k);
  return out;
};
export const canStand = (r: Map<number, Reach>, tile: number) => (r.get(tile)?.cost ?? 99) < 99;

/** Straight out from someone, until something solid. */
function ray(b: Battle, from: number, to: number, len: number): number[] {
  const [dx, dy] = [Math.sign(xOf(to) - xOf(from)), Math.sign(yOf(to) - yOf(from))];
  const out: number[] = [];
  if (dx && dy) return out;
  for (let i = 1; i <= len; i++) {
    const [x, y] = [xOf(from) + dx * i, yOf(from) + dy * i];
    if (!inside(x, y) || solid(b.tiles[at(x, y)])) break;
    out.push(at(x, y));
  }
  return out;
}
const straight = (a: number, c: number) => xOf(a) === xOf(c) || yOf(a) === yOf(c);
const inLine = (m: Move) => m.area === "line" || m.area === "path" || m.area === "bolt";
const jumps = (m: Move) => m.does.some((d) => d.e === "leap") && m.aim === "empty" && m.area !== "path";
/** What keeps a move from getting from one tile to another, whoever is standing there. */
export function short(b: Battle, id: string, from: number, to: number): "near" | "far" | "line" | "sight" | undefined {
  const m = MOVES[id];
  const [lo, hi] = m.range ?? [1, 1];
  const d = dist(from, to);
  if (d < lo) return "near";
  if (d > hi) return "far";
  if (inLine(m)) return d > 0 && !straight(from, to) ? "line" : ray(b, from, to, d).length < d ? "sight" : undefined;
  return !jumps(m) && d > 1 && !sees(b, from, to) ? "sight" : undefined;
}

/** Everything a move may be pointed at, from where they stand or from somewhere they might. */
export function targets(b: Battle, u: Unit, id: string, from = u.tile): number[] {
  const m = MOVES[id];
  if (m.aim === "self") return [from];
  const [lo, hi] = m.range ?? [1, 1];
  const out: number[] = [];
  const line = inLine(m);
  const leaps = jumps(m);
  const on: (Unit | undefined)[] = [];
  for (const v of b.units) if (v.hp > 0) on[v.tile] ??= v;
  for (let k = 0; k < TILES; k++) {
    const d = dist(from, k);
    if (d < lo || d > hi || (line && d > 0 && !straight(from, k))) continue;
    const v = k === from ? u : k === u.tile ? undefined : on[k];
    if (m.aim === "foe" && !(v && v.side !== u.side && !is(v, "hidden"))) continue;
    if (m.aim === "ally" && !(v && v.side === u.side && (!v.door || m.does.some((e) => (e.e === "heal" && !v.lantern) || e.e === "ward")))) continue;
    if (m.aim === "other" && !(v && v !== u && v.side === u.side && !v.door)) continue;
    if (m.aim === "any" && (!v || (v.door && m.does.some((e) => e.e === "swap")))) continue;
    if (m.aim === "spot" && solid(b.tiles[k])) continue;
    if (m.aim === "empty" && (v || solid(b.tiles[k]) || b.tiles[k].k === "pit")) continue;
    if (line && ray(b, from, k, d).length < d) continue;
    if (!leaps && d > 1 && !sees(b, from, k)) continue;
    out.push(k);
  }
  return out;
}
/** The ground a move touches when pointed at a tile. */
export function caught(b: Battle, u: Unit, id: string, to: number, from = u.tile): number[] {
  const m = MOVES[id];
  const foes = alive(b, u.side === 0 ? 1 : 0).filter((v) => !v.door);
  switch (m.area ?? "one") {
    case "one": return [to];
    case "cross": return [to, ...beside(to)].filter((k) => !solid(b.tiles[k]));
    case "square": return [to, ...around(to)].filter((k) => !solid(b.tiles[k]));
    case "ring": return [...around(m.does.some((d) => d.e === "leap") ? to : from)];
    case "disc": return Array.from({ length: TILES }, (_, k) => k).filter((k) => k !== from && dist(k, from) <= 2);
    case "line": return ray(b, from, to, m.len ?? 3);
    case "path": return ray(b, from, to, dist(from, to));
    case "bolt": return ray(b, from, to, COLS);
    case "row": return Array.from({ length: COLS }, (_, x) => at(x, yOf(to))).filter((k) => k !== from);
    case "arc": {
      const [dx, dy] = [Math.sign(xOf(to) - xOf(from)), Math.sign(yOf(to) - yOf(from))];
      return [[0, 0], [dy, dx], [-dy, -dx]].map(([ox, oy]) => [xOf(to) + ox, yOf(to) + oy]).filter(([x, y]) => inside(x, y)).map(([x, y]) => at(x, y));
    }
    case "foes": return foes.sort((x, y) => x.hp - y.hp || x.id - y.id).slice(0, m.most ?? 99).map((v) => v.tile);
    case "party": return b.units.filter((v) => v.side === u.side && !v.door).map((v) => v.tile);
    case "rest": return [];
    case "dark": return Array.from({ length: TILES }, (_, k) => k).filter((k) => !solid(b.tiles[k]) && !litAt(b, k));
  }
}
export const cooldown = (u: Unit, id: string) => u.cds[id] ?? 0;
export const spentMove = (u: Unit, id: string) => !!MOVES[id].once && u.used.includes(id);
/**
 * The first fight of the first game opens the rules one at a time: how many of their moves each of yours has in each round, the plain one first.
 * Until SCHOOL_EMBER there is nothing to spend, and nobody strikes back in it at all. That is for the next fight.
 */
export const SCHOOL = [1, 1, 2, 2, 3];
export const SCHOOL_EMBER = 4;
export const taught = (b: Battle, u: Unit, id: string) => !b.school || u.side === 1 || u.kit.indexOf(id) < (SCHOOL[b.round - 1] ?? 99);
export function ready(b: Battle, u: Unit, id: string): boolean {
  return !b.over && !(rising(b) && !u.divine) && taught(b, u, id) && u.hp > 0 && !is(u, "stun") && u.kit.includes(id) && !cooldown(u, id) && !spentMove(u, id) && (!u.acted || !!MOVES[id].free) && (!MOVES[id].low || ending(b, u.side));
}
/** One of the great ones on the other side is under half. */
export const ending = (b: Battle, side: 0 | 1) => alive(b, side === 0 ? 1 : 0).some((v) => v.boss && !v.deathless && v.hp < v.maxHp / 2);

/** You are out, and the first blow is yours alone. */
export const rising = (b: Battle) => !!b.awake && !b.struck;
/** What is at the other end of the yard, once you are out. */
const great = (b: Battle) => b.units.find((u) => u.enemy === "you" && u.side === 1);
/** You, from the moment you have asked them for it: most of any blow meant for one of yours is yours. */
export const carrier = (b: Battle) => ((b.back ?? 0) > CARRY && b.units.find((u) => u.divine && u.hp > 0)) || undefined;
const CARRY = 1;

/** None of theirs within two steps. */
const lonely = (b: Battle, u: Unit, from = u.tile) => !alive(b, u.side).some((x) => x !== u && !x.door && dist(x.tile, from) <= 2);
/** Where the dark is kept off: a light, or somebody who carries one. */
export const litAt = (b: Battle, i: number) => lit(b.tiles, i) || b.units.some((u) => u.hp > 0 && (u.lantern ? u.tile === i || around(u.tile).includes(i) : !!u.mods.candle && dist(u.tile, i) <= 1));
/** What a blow comes to. The one place that decides it, for the fight, the forecast and the tooltip alike. */
export function worth(b: Battle, u: Unit, v: Unit, id: string, pow: number, from = u.tile): { n: number; flank: boolean } {
  const close = melee(id);
  let k = 1;
  const foe = v.faction ?? "human";
  if (foe === "undead" || foe === "dark") k += (u.mods.vsUndead ?? 0) / 100;
  if (foe === "beast" || foe === "frost") k += (u.mods.vsBeast ?? 0) / 100;
  if (v.boss) k += (u.mods.vsBoss ?? 0) / 100;
  if (u.mods.rage) k += (u.mods.rage / 100) * (1 - u.hp / u.maxHp);
  if (u.mods.execute && v.hp < v.maxHp * 0.4) k += u.mods.execute / 100;
  if (u.mods.opening && v.hp === v.maxHp) k += u.mods.opening / 100;
  if (u.mods.still && !u.walked && from === u.tile) k += u.mods.still / 100;
  if (is(u, "roused")) k += 0.3;
  const mates = alive(b, u.side).filter((x) => x !== u && !x.door && dist(x.tile, v.tile) === 1).length;
  if (u.mods.pack) k += (u.mods.pack / 100) * Math.min(2, mates);
  // Someone with an enemy on two sides cannot watch both.
  const flank = close && !v.door && (mates > 0 || !!u.mods.dive);
  if (flank && (u.side === 0 || u.flank)) k += (u.side === 0 ? 25 : 0) / 100 + u.flank / 100;
  if (is(u, "weak")) k *= 0.6;
  if (is(v, "mark")) k *= 1.35;
  if (is(v, "brace")) k *= 0.5;
  // Hard to hit, for as long as they keep moving. Out and back again is not moving.
  if (v.mods.nimble && v.walked && v.tile !== v.began) k *= 1 - v.mods.nimble / 100;
  if (u.mods.alone && lonely(b, u, from)) k += u.mods.alone / 100;
  if (v.mods.alone && lonely(b, v)) k *= 1 - v.mods.alone / 100;
  const there = alive(b, v.side).filter((x) => x !== v && dist(x.tile, v.tile) === 1);
  if (!is(v, "brace") && there.some((x) => x.mods.oath && is(x, "brace"))) k *= 0.5;
  const guard = Math.max(0, ...there.map((x) => x.mods.guards ?? 0));
  if (guard) k *= 1 - guard / 100;
  else if (b.order === "close" && v.side === 1 && alive(b, 1).some((x) => x !== v && dist(x.tile, v.tile) === 1)) k *= 1 - CLOSE;
  const m = MOVES[id].does.find((d) => d.e === "hit");
  if (!(m && m.e === "hit" && m.pierce)) k *= 1 - (close ? v.armor : v.dodge) / 100;
  return { n: Math.max(1, Math.round(u.atk * pow * k)), flank: flank && k > 0 };
}

// ---- things that happen ----
type Out = BattleEvent[];
function shield(v: Unit, n: number, out: Out) {
  n = Math.round(Math.min(n, v.maxHp * 0.8 - v.shield));
  if (n <= 0) return;
  v.shield += n;
  out.push({ k: "shield", to: v.id, n, shield: v.shield });
}
function heal(u: Unit | undefined, v: Unit, n: number, out: Out) {
  n = Math.min(v.maxHp - v.hp, Math.round(n));
  if (n <= 0) return;
  v.hp += n;
  if (u) {
    u.healed += n;
    if (u !== v && !u.mods.firm) v.patched = (v.patched ?? 0) + n;
  }
  out.push({ k: "heal", to: v.id, n, hp: v.hp });
}
/** What somebody else has tied up out here holds until they are home, and half of it no longer. An ember or a bottle is not a bandage. */
const HOLDS = 0.5;
export const bandage = (u: Unit) => Math.max(0, Math.min(u.hp - 1, Math.round((u.patched ?? 0) * (1 - HOLDS))));
const BUFFS: Status[] = ["hidden", "taunt", "brace", "roused"];
/** `by`: whose work it is. If two of them have a hand in it, or nobody, it is not only the one's. */
export function afflict(b: Battle, v: Unit, s: Status, n: number, out: Out, by?: Unit) {
  if (v.hp <= 0 || v.door) return;
  // Nothing holds it but the light, and that once.
  const held = !!b.awake && v === great(b) && (s === "stun" || s === "root" || s === "slow");
  if (held && (s !== "stun" || !by?.divine || v.used.includes("dazzled"))) return;
  if (held) { v.used.push("dazzled"); interrupt(v, out); } else if (s === "stun") {
    // The big ones get their breath back between one stun and the next.
    if (v.used.includes("dazed") || (v.mods.stunResist ?? 0) >= 60) s = "slow";
    else if (v.boss) v.used.push("dazed");
    if (s === "stun") {
      interrupt(v, out);
      // What it was going to do to everybody can wait a round. It does not forget.
      if (v.great && greatly(v)) { v.great.at++; v.intent = undefined; out.push({ k: "broken", id: v.id, late: true }); }
    }
  }
  if (s === "root" && v.boss) s = "slow";
  if (s === "roused" && !v.st.roused && v.side === 0 && !v.walked) v.steps++;
  if (v.side === 1) (v.whose ??= {})[s] = !by || (is(v, s) && v.whose[s] !== by.id) ? -1 : by.id;
  v.st[s] = Math.max(v.st[s] ?? 0, n);
  out.push({ k: "status", to: v.id, s });
}
/** This round it is that, and not something it does by the way. */
export const greatly = (u: Unit) => !!u.great && u.intent?.move === u.great.move;
function interrupt(v: Unit, out: Out) {
  if (!v.intent?.tiles) return;
  if (greatly(v)) return;
  v.intent = undefined;
  out.push({ k: "broken", id: v.id });
}
function hurt(b: Battle, u: Unit | undefined, v: Unit, n: number, cause: Cause, out: Out, flank = false) {
  if (v.hp <= 0 || n <= 0) return;
  if (v.ward && cause === "blow") {
    v.ward = false;
    out.push({ k: "ward", to: v.id, on: false });
    return;
  }
  // It does not matter how hard. A blow is a blow, and a wick is a wick.
  if (v.lantern) {
    if (cause !== "blow") return;
    v.hp--;
    out.push({ k: "hit", to: v.id, from: u?.id, n: 1, hp: v.hp, shield: 0, cause });
    if (v.hp > 0) return;
    b.out = b.dark = true;
    out.push({ k: "down", id: v.id }, { k: "snuffed", id: v.id });
    return;
  }
  const he = cause === "blow" && v.side === 0 && !v.door && !v.divine ? carrier(b) : undefined;
  const kept = he ? Math.min(n - 1, Math.round(n * COMES_OUT.carries)) : 0;
  // One blow is one blow, however many of them stand in it: he has the heaviest of it, and not the sum. And never more than they had to lose.
  const borne = Math.max(0, Math.min(kept, Math.round((v.hp + v.shield) * COMES_OUT.carries)) - (b.laid ?? 0));
  n -= kept;
  if (b.laid !== undefined) b.laid += borne;
  const soak = cause === "carried" ? 0 : Math.min(v.shield, n);
  v.shield -= soak;
  v.hp -= n - soak;
  // It is about to go, and that is enough: somebody is behind it.
  if (v.hp <= 0 && v.door && !v.kept && b.you && !b.blind) {
    v.hp = 1;
    b.going = true;
  }
  if (cause === "carried") {
    // No more than there is of him to lose, or whoever takes it off him would give back more than it was.
    const off = Math.min(n, v.maxHp - 1);
    v.carried = (v.carried ?? 0) + off;
    v.maxHp -= off;
  }
  if (u) u.dealt += n;
  // The bandage comes off with the rest of it.
  if (v.patched) v.patched = Math.min(v.patched, Math.max(0, v.hp));
  if (v.side === 0 && cause === "blow") v.took = (v.took ?? 0) + n + Math.min(0, v.hp);
  const line = v.phases[0] && Math.round(v.maxHp * v.phases[0].at);
  if (line !== undefined && v.hp <= line) v.hp = Math.max(1, line);
  if (v.great && v.hp > 0 && (v.great.left -= n - soak) <= 0) spoil(b, v, out);
  // It bleeds. It does not mind.
  if (v.deathless) v.hp = Math.max(v.hp, Math.ceil(v.maxHp * 0.3));
  out.push({ k: "hit", to: v.id, from: u?.id, n, hp: Math.max(0, v.hp), shield: v.shield, cause, flank, big: n >= v.maxHp * 0.3 });
  if (borne) hurt(b, undefined, he!, Math.max(1, Math.round(borne * COMES_OUT.feels[b.gifts?.find((g) => g.k === "told")?.s ?? 0])), "carried", out);
  if (line !== undefined && v.hp <= line) return turnPhase(b, v, out);
  if (v.hp > 0) return;

  // Three ways to not die, in order.
  if (v.mods.lastStand && !v.used.includes("laststand")) {
    v.used.push("laststand");
    v.hp = 1;
    out.push({ k: "save", to: v.id, how: "laststand" });
    return shield(v, v.maxHp * 0.25, out);
  }
  if (v.side === 0 && v.mods.paid && !v.used.includes("paid")) {
    v.used.push("paid");
    v.hp = 1;
    b.fee = (b.fee ?? 0) + FEE;
    out.push({ k: "save", to: v.id, how: "paid" });
    return;
  }
  const friend = v.sworn.map((id) => unit(b, id)).find((f) => f.hp > f.maxHp * 0.25 && !f.used.includes("sworn") && dist(f.tile, v.tile) <= 3);
  if (friend) {
    friend.used.push("sworn");
    v.hp = 1;
    out.push({ k: "save", to: v.id, by: friend.id, how: "sworn" });
    friend.hp = Math.max(1, friend.hp - Math.round(friend.maxHp * 0.15));
    out.push({ k: "hit", to: friend.id, n: Math.round(friend.maxHp * 0.15), hp: friend.hp, shield: friend.shield, cause: "blow" });
    return shield(v, v.maxHp * 0.15, out);
  }
  const saviour = v.door ? undefined : b.units.find((x) => x.side === v.side && x.hp > 0 && x !== v && x.mods.revive && !x.used.includes("notyet"));
  if (saviour) {
    saviour.used.push("notyet");
    saviour.brought = true;
    v.hp = Math.round(v.maxHp * 0.35);
    out.push({ k: "save", to: v.id, by: saviour.id, how: "notyet" });
    return;
  }
  // Somebody has already done this once, and does not mind.
  if (b.awake && !b.blind && b.lost?.length && v.side === 0 && v.who && !v.guest) {
    const ghost = b.lost.shift()!;
    // From you they take all that you have carried, and it is gone with them.
    v.maxHp += v.carried ?? 0;
    delete v.carried;
    v.hp = Math.round(v.maxHp * (v.divine ? COMES_OUT.stands : 0.25));
    out.push({ k: "save", to: v.id, how: "dead", ghost: ghost.id });
    return;
  }
  v.hp = 0;
  v.st = {};
  v.intent = undefined;
  if (u && u !== v) {
    u.kills++;
    if (v.boss && v.enemy) u.slew = true;
    // It has a taste for it.
    const slow = u.mods.hungry ? u.kit.filter((k) => u.cds[k] > 0 && !MOVES[k].once).sort((x, y) => u.cds[y] - u.cds[x])[0] : undefined;
    if (slow) u.cds[slow] = 0;
    // A rogue is gone again before the body lands.
    if (u.cls === "rogue" && u.side === 0 && !u.used.includes(`free${b.round}`)) {
      u.used.push(`free${b.round}`);
      u.steps = u.move;
      out.push({ k: "again", id: u.id });
    }
  }
  if (v.mods.rises && !v.used.includes("rose") && cause !== "fire") v.bones = 2;
  if (v.side === 0) v.by = u?.enemy;
  out.push({ k: "down", id: v.id });
  for (const f of v.sworn.map((id) => unit(b, id))) if (f.hp > 0) afflict(b, f, "roused", 3, out);
  if (v.side === 1 && b.order) {
    const rest = alive(b, 1);
    if (v.lead) {
      // For one round nobody knows whose turn it is.
      b.order = undefined;
      v.lead = undefined;
      for (const x of rest) { x.intent = undefined; x.st.stun = 1; }
      if (rest.length) out.push({ k: "leaderless", id: v.id });
    } else if (b.order === "blood") for (const x of rest) x.st.roused = 2;
  }
}
/** Hurt badly enough, it lets go of what it was doing, and has nothing else in hand. */
function spoil(b: Battle, v: Unit, out: Out) {
  if (!v.great) return;
  if (greatly(v)) v.intent = undefined;
  delete v.great;
  v.next = b.round + GREATLY.again;
  out.push({ k: "broken", id: v.id });
}
/** Where it will not reach: fixed from the moment it begins, and never enough for everybody. */
function rings(b: Battle, e: Unit): number[] {
  const { room } = GREAT[e.enemy!];
  const light = b.units.find((u) => u.lantern && u.hp > 0);
  if (room === "lantern" && !light) return [];
  const n = Math.max(1, heroes(b).filter((u) => u.hp > 0).length - GREATLY.short);
  const far = (k: number) => room === "beside" ? dist(k, e.tile) * 10 + xOf(k) : room === "lantern" ? dist(k, light!.tile) * 10 + xOf(k)
    : room === "back" ? xOf(k) * 10 + (yOf(k) % (ROWS - 1) ? 5 : 0) : Math.abs(xOf(k) - (COLS >> 1)) * 10 + (yOf(k) % (ROWS - 1) ? 25 : 0);
  return Array.from({ length: TILES }, (_, k) => k)
    .filter((k) => { const v = unitAt(b, k); return !solid(b.tiles[k]) && b.tiles[k].k !== "pit" && !(v && (v.side === 1 || v.door)); })
    .sort((x, y) => far(x) - far(y) || x - y).slice(0, n);
}
function turnPhase(b: Battle, u: Unit, out: Out) {
  const [p, ...rest] = u.phases;
  u.phases = rest;
  spoil(b, u, out);
  interrupt(u, out);
  u.st = {};
  out.push({ k: "phase", id: u.id, left: rest.length, as: u.enemy });
  if (p.ability && !u.kit.includes(p.ability)) u.kit = [p.ability, ...u.kit];
  if (p.dmg) u.atk = Math.round(u.atk * (1 + p.dmg / 100));
  if (p.dodge) u.dodge += p.dodge;
  if (p.haste) u.move += 1;
  if (p.shield) shield(u, u.maxHp * p.shield, out);
  // For a moment they know you.
  if (u.who) u.st.stun = 1;
  if (p.adds) spawn(b, u, p.adds, "adds", out);
  if (p.despair && b.flame !== undefined) {
    // Your own face, as it would be if nobody had ever said your name to it again.
    Object.assign(u, { enemy: "you", deathless: true, hp: u.maxHp, atk: Math.round(u.atk * 1.25), kit: ENEMIES.you.kit, cds: {} });
    b.despair = b.round;
    out.push({ k: "despair", id: u.id, n: 0 });
  }
  if (p.dread) for (const v of heroes(b)) afflict(b, v, "weak", 1, out);
  if (p.rally) {
    comeRound(b, out);
    for (const v of heroes(b).filter((x) => x.hp > 0)) {
      v.used = v.used.filter((x) => !MOVES[x]?.once);
      out.push({ k: "again", id: v.id });
    }
  }
}
/** Whoever was still in the house. The old party first, and then there is room for one more. They come round by the woodshed: nobody opens the door. */
function comeRound(b: Battle, out: Out) {
  const old = b.reserve.some((v) => v.who! in COMPANY);
  const come = b.reserve.splice(0, (old ? 4 : 3) + b.reserve.filter((v) => v.who!.startsWith("home:")).length);
  b.reserve = [];
  for (const v of come) {
    v.tile = standing(b, 1, 2);
    v.steps = v.move;
    b.units.push(v);
  }
  if (come.length) out.push({ k: "spawn", ids: come.map((v) => v.id), why: "rally", old });
}
function spawn(b: Battle, by: Unit, keys: string[], why: "adds" | "wave", out: Out) {
  const ids: number[] = [];
  for (const key of keys) {
    if (alive(b, 1).length + (b.coming?.length ?? 0) >= 8) break;
    const v = unitFromEnemy(key, by.level, b.nextId++, 0.85);
    v.used.push("rose");
    v.tile = standing(b, Math.min(COLS - 1, xOf(by.tile) + 1), yOf(by.tile));
    if (b.coming) { hear(b, v, b.round + 1, by.id); continue; }
    b.units.push(v);
    ids.push(v.id);
  }
  if (ids.length) out.push({ k: "spawn", ids, why });
}

/** Moved by someone else. Walls, people and holes are all there to be used. */
export function shove(b: Battle, u: Unit, v: Unit, dx: number, dy: number, n: number, out: Out) {
  if (v.hp <= 0 || v.door) return;
  if (v.enemy && ENEMIES[v.enemy].boss) n = Math.min(1, n);
  if ((v.mods.stunResist ?? 0) >= 60) n = Math.max(0, n - 1);
  if (!n || (!dx && !dy)) return;
  const path = [v.tile];
  let hit: Unit | "wall" | undefined;
  for (let i = 0; i < n; i++) {
    const [x, y] = [xOf(v.tile) + dx, yOf(v.tile) + dy];
    if (!inside(x, y)) break;
    const k = at(x, y);
    if (solid(b.tiles[k])) { hit = "wall"; break; }
    const who = unitAt(b, k);
    if (who) { hit = who; break; }
    v.tile = k;
    path.push(k);
    if (b.tiles[k].k === "pit") break;
    if (b.tiles[k].k === "ice" && i === n - 1 && path.length < 9) n++;
  }
  if (path.length > 1 || hit) out.push({ k: "shoved", id: v.id, path, crash: hit ? true : undefined });
  if (path.length > 1 && v.intent?.tiles && melee(v.intent.move)) interrupt(v, out);
  if (hit) {
    const k = 1.1 + (u.mods.jolt ?? 0) / 100;
    hurt(b, u, v, bruise(b, v, k), "crash", out);
    if (hit !== "wall") hurt(b, u, hit, bruise(b, hit, k), "crash", out);
  }
  if (path.length > 1) land(b, v, out);
}
/** What rock, fire and thorns do. It keeps up with whoever is thrown at them, all year. */
const bruise = (b: Battle, v: Unit, k: number) => Math.round(Math.max(b.sting, v.side === 1 && !v.boss ? v.maxHp * GROUND : 0) * k);
const GROUND = 0.1;
/** Whatever is waiting where somebody has come to rest, or passed. */
function land(b: Battle, v: Unit, out: Out, burnt = false) {
  const t = b.tiles[v.tile];
  if (v.hp <= 0) return;
  if (t.k === "pit" && !v.mods.ghost) {
    t.k = "open";
    out.push({ k: "ground", tiles: [v.tile] });
    hurt(b, undefined, v, v.boss ? b.sting * 2 : Math.max(b.sting * 2, Math.round(v.maxHp * 0.4)), "fall", out);
    afflict(b, v, "stun", 1, out);
  }
  if (t.fire && !burnt) hurt(b, undefined, v, bruise(b, v, 1), "fire", out);
  if (t.k === "thorn" && !v.mods.ghost) hurt(b, undefined, v, bruise(b, v, 0.7), "thorn", out);
  if (t.trap && v.side === 1) {
    delete t.trap;
    out.push({ k: "ground", tiles: [v.tile] });
    hurt(b, undefined, v, bruise(b, v, 1.8), "trap", out);
    afflict(b, v, "root", 1, out);
  }
}

function walkPath(b: Battle, u: Unit, path: number[], out: Out) {
  const done = [path[0]];
  const event: BattleEvent = { k: "walk", id: u.id, path: done };
  out.push(event);
  let burnt = false;
  for (const k of path.slice(1)) {
    done.push(k);
    u.walked = true;
    const passing = unitAt(b, k);
    u.tile = k;
    if (passing) continue;
    land(b, u, out, burnt);
    burnt ||= !!b.tiles[k].fire;
    if (u.hp <= 0 || is(u, "root") || is(u, "stun")) break;
  }
}

function perform(b: Battle, u: Unit, id: string, to: number, tiles: number[], out: Out) {
  const m = MOVES[id];
  if (carrier(b)) b.laid = 0;
  out.push({ k: "use", id: u.id, move: id, at: to, tiles });
  const from = u.tile;
  const target = unitAt(b, to);
  let on = tiles;
  // First everybody it is meant for is picked, then it happens to them. Being shoved clear does not save anyone.
  const foes = () => {
    const all = on.map((k) => unitAt(b, k)).filter((v): v is Unit => !!v && v !== u && (m.ground && m.area !== "rest" ? true : v.side !== u.side) && !(v.door && v.side === u.side && u.side === 0));
    return m.area === "bolt" ? all.slice(0, 1) : all;
  };
  const friends = (e: Effect & { on?: string }) => (e.on === "self" ? [u] : e.on === "all" || m.area === "party" || m.aim === "self" ? b.units.filter((v) => v.side === u.side && !v.door) : target ? [target] : [u]);
  let hit = foes();
  for (const e of m.does) {
    switch (e.e) {
      case "pay": {
        const n = Math.min(u.hp - 1, Math.round(u.maxHp * e.pct));
        if (n > 0) {
          u.hp -= n;
          out.push({ k: "hit", to: u.id, n, hp: u.hp, shield: u.shield, cause: "blow" });
        }
        break;
      }
      case "leap": {
        if (u.hp <= 0) break;
        let spot = to;
        if (m.area === "line") spot = [...tiles].filter((k) => free(b, k) || k === u.tile).at(-1) ?? u.tile;
        else if (!free(b, to)) spot = beside(to).filter((k) => free(b, k) && b.tiles[k].k !== "pit").sort((p, q) => dist(p, u.tile) - dist(q, u.tile))[0] ?? u.tile;
        if (spot === u.tile) break;
        u.tile = spot;
        u.walked = true;
        out.push({ k: "leap", id: u.id, tile: spot });
        land(b, u, out);
        if (m.area === "ring") { on = [...around(u.tile)]; hit = foes(); }
        break;
      }
      case "hit":
        for (const v of hit) {
          const w = worth(b, u, v, id, e.pow * (e.execute && v.hp < v.maxHp * 0.4 ? 1 + e.execute / 100 : 1), m.area === "line" || m.area === "path" ? from : u.tile);
          const before = v.hp;
          const warded = v.ward;
          hurt(b, u, v, w.n, "blow", out, w.flank);
          if (warded) continue;
          const drain = (e.drain ?? 0) + (u.mods.lifesteal ?? 0);
          if (drain) heal(u, u, (Math.max(0, before - Math.max(0, v.hp)) * drain) / 100, out);
          if (v.hp <= 0) continue;
          if (u.mods.shieldBreak) v.armor = Math.max(0, v.armor - Math.round(u.mods.shieldBreak / 4));
          if (u.mods.burn && !m.melee) afflict(b, v, "burn", u.mods.burn >= 60 ? 2 : 1, out, u);
          if (u.mods.poison) afflict(b, v, "poison", u.mods.poison >= 45 ? 2 : 1, out, u);
          // It takes standing still.
          if ((u.mods.slow ?? 0) >= 25 && !u.walked) afflict(b, v, "slow", 1, out, u);
          if (m.melee && v.mods.thorns) hurt(b, v, u, Math.round((w.n * v.mods.thorns) / 100), "thorn", out);
          if (m.melee && !m.ground && u.side !== v.side) answer(b, v, u, out);
        }
        // Whoever got it back, and fell for it, does nothing more.
        if (u.hp <= 0) return;
        if (u.mods.cleave && m.melee && m.aim === "foe" && !m.area && target) {
          const near = alive(b, u.side === 0 ? 1 : 0).find((v) => v !== target && dist(v.tile, u.tile) === 1);
          if (near) hurt(b, u, near, worth(b, u, near, id, (e.pow * u.mods.cleave) / 100).n, "blow", out);
        }
        // Too deep in the dark to tell which side is which.
        if (u.mods.frenzy && u.side === 0 && m.melee) for (const v of alive(b, 0)) if (v !== u && !v.door && dist(v.tile, u.tile) === 1) hurt(b, undefined, v, Math.round((u.atk * u.mods.frenzy) / 100) + 1, "blow", out);
        break;
      case "push":
      case "pull": {
        const s = e.e === "push" ? 1 : -1;
        // Far ones first, so a row of people goes back like a row and not like a heap.
        for (const v of [...hit].sort((p, q) => s * (dist(q.tile, from) - dist(p.tile, from)))) {
          let [dx, dy] = [xOf(v.tile) - xOf(from), yOf(v.tile) - yOf(from)];
          if (Math.abs(dx) >= Math.abs(dy)) dy = 0;
          else dx = 0;
          shove(b, u, v, Math.sign(dx) * s, Math.sign(dy) * s, e.n, out);
        }
        break;
      }
      case "set":
        if (e.on) for (const v of friends(e)) { if (v.hp > 0) afflict(b, v, e.s, e.n, out); }
        else for (const v of hit) if (v.hp > 0) afflict(b, v, e.s, e.n, out, u);
        break;
      case "heal":
        for (const v of friends(e)) if (v.hp > 0) {
          heal(u, v, v.maxHp * e.pct * (1 + (u.mods.healPct ?? 0) / 100), out);
          if (u.mods.healShield) shield(v, (v.maxHp * e.pct * u.mods.healShield) / 100, out);
        }
        break;
      case "shield":
        for (const v of friends(e)) if (v.hp > 0) shield(v, v.maxHp * e.pct, out);
        break;
      case "raise":
        for (const v of friends(e)) if (v.hp <= 0 && v !== u) {
          v.tile = free(b, v.tile) ? v.tile : standing(b, xOf(u.tile), yOf(u.tile));
          v.hp = Math.round(v.maxHp * e.pct);
          u.brought = true;
          v.bones = undefined;
          v.st = {};
          v.steps = v.move;
          v.acted = false;
          out.push({ k: "rise", id: v.id, hp: v.hp });
        }
        break;
      case "ward":
        for (const v of friends(e)) if (v.hp > 0 && !v.ward) {
          v.ward = true;
          out.push({ k: "ward", to: v.id, on: true });
        }
        break;
      case "clear":
        for (const v of friends(e)) for (const s of ["stun", "root", "slow", "weak", "mark", "poison", "burn"] as Status[]) delete v.st[s];
        break;
      case "again":
        for (const v of friends(e)) if (v.hp > 0 && !(m.area === "party" && v === u)) {
          v.acted = false;
          out.push({ k: "again", id: v.id });
        }
        break;
      case "fleet":
        for (const v of friends(e)) if (v.hp > 0) {
          v.steps = Math.max(v.steps, v.move);
          v.used.push(`fleet${b.round}`);
          out.push({ k: "again", id: v.id });
        }
        break;
      case "cool":
        for (const v of friends(e)) for (const k in v.cds) v.cds[k] = Math.max(0, v.cds[k] - e.n);
        break;
      case "fire":
        for (const k of on) kindle(b, k, e.n);
        out.push({ k: "ground", tiles: on });
        break;
      case "lay":
        for (const k of m.area ? on : [to]) {
          const t = b.tiles[k];
          if (solid(t) || (e.tile !== "trap" && e.tile !== "thorn" && unitAt(b, k))) continue;
          if (e.tile === "trap") t.trap = true;
          else {
            t.k = e.tile;
            t.left = e.n;
            delete t.fire;
          }
        }
        out.push({ k: "ground", tiles: m.area ? on : [to] });
        break;
      case "swap":
        if (target && !target.door) {
          [u.tile, target.tile] = [target.tile, u.tile];
          u.walked = true;
          out.push({ k: "swap", a: u.id, b: target.id });
          if (target.side !== u.side) {
            if (target.intent?.tiles && melee(target.intent.move)) interrupt(target, out);
            land(b, target, out);
          }
          land(b, u, out);
        }
        break;
      case "ember":
        b.freeOrders++;
        break;
      case "given":
        out.push({ k: "given", id: u.id });
        for (const v of [...alive(b, 1), u]) {
          out.push({ k: "hit", to: v.id, n: v.hp, hp: 0, shield: 0, cause: "blow", big: true });
          v.hp = 0;
          v.bones = undefined;
          out.push({ k: "down", id: v.id });
        }
        b.given = true;
        break;
      case "call":
        spawn(b, u, Array.from({ length: e.n }, () => e.who), "adds", out);
        break;
    }
  }
}
/** Whoever has not taken a step this round is ready for whoever comes: the first of them gets it back in full. */
export const set = (b: Battle, u: Unit) => !b.school && u.side === 0 && !u.door && u.hp > 0 && !u.walked && !is(u, "stun") && !is(u, "hidden") && !u.used.includes(`set${b.round}`);
function answer(b: Battle, v: Unit, u: Unit, out: Out) {
  if (v.hp <= 0 || u.hp <= 0 || is(v, "stun") || dist(u.tile, v.tile) > 1) return;
  const plain = v.kit[0];
  const pow = set(b, v) ? plainPow(plain) : (v.mods.payback ?? 0) / 200;
  if (!pow) return;
  if (set(b, v)) v.used.push(`set${b.round}`);
  hurt(b, v, u, worth(b, v, u, plain, pow).n, "blow", out);
}
function kindle(b: Battle, k: number, n: number) {
  const t = b.tiles[k];
  if (solid(t) || t.k === "bog" || t.k === "pit") return;
  if (t.k === "ice" || t.k === "thorn") { t.k = "open"; delete t.left; }
  t.fire = Math.max(t.fire ?? 0, n);
}

// ---- your side ----
/** Walk somewhere. A rogue may do it after acting as well, and so may anyone who has been given the legs for it. */
export const mayWalk = (b: Battle, u: Unit) => !b.over && u.side === 0 && !u.door && u.hp > 0 && u.steps > 0 && (!u.acted || !!u.mods.light || u.used.includes(`fleet${b.round}`)) && !is(u, "root") && !is(u, "stun");
export function walk(b: Battle, id: number, tile: number): BattleEvent[] {
  const u = unit(b, id);
  const out: Out = [];
  if (!mayWalk(b, u)) return out;
  const r = reach(b, u);
  if (!canStand(r, tile) || tile === u.tile) return out;
  u.steps -= r.get(tile)!.cost;
  walkPath(b, u, pathTo(r, tile), out);
  // Some of them do not have to stop for it.
  if (b.left && !b.left.got && u.mods.quick && u.hp > 0 && u.tile === b.left.tile) {
    b.left.got = true;
    out.push({ k: "taken", tile: u.tile, id: u.id });
  }
  settle(b, out);
  return out;
}
export function use(b: Battle, id: number, move: string, to: number): BattleEvent[] {
  const u = unit(b, id);
  const out: Out = [];
  if (!ready(b, u, move) || !targets(b, u, move).includes(to)) return out;
  const first = rising(b);
  const m = MOVES[move];
  if (!m.free) {
    u.acted = true;
    u.did = b.round;
    if (!u.mods.light) u.used = u.used.filter((x) => x !== `fleet${b.round}`);
  }
  if (m.once) u.used.push(move);
  if (u.divine && !m.free && !first && !u.used.includes(`god${b.round}`)) {
    u.used.push(`god${b.round}`);
    u.acted = false;
    u.steps = u.move;
  }
  // The round it is used in counts as one.
  // What takes no turn can still be done only once in one.
  if (m.cd || m.free) u.cds[move] = Math.max(1, (m.cd ?? 0) + 1 - ((u.mods.mana ?? 0) >= 30 ? 1 : 0));
  const open = begun(b, u);
  // Nothing turns that one aside.
  if (first) for (const v of alive(b, 1)) v.ward = false;
  perform(b, u, move, to, caught(b, u, move, to), out);
  if (first) { b.struck = true; out.push({ k: "mark", to: great(b)!.id }); }
  finishes(b, u, open, out);
  together(b, u, out);
  settle(b, out);
  // Everybody has a fresh turn when more of them come, so in the taught fight it is a round of its own: otherwise it is over before its lessons are.
  if (b.school && out.some((e) => e.k === "spawn")) b.round++;
  return out;
}
/** On whom somebody else has already put something that this one knows how to end. */
export const begun = (b: Battle, u: Unit): { v: Unit; s: Status }[] => {
  const e = u.path && ENDS[u.path];
  return e ? alive(b, 1).flatMap((v) => { const s = v.used.includes(`end:${e.k}`) ? undefined : e.of.find((x) => is(v, x) && v.whose?.[x] !== u.id); return s ? [{ v, s }] : []; }) : [];
};
/** One of them for each blow, and never the same way twice on one enemy. */
function finishes(b: Battle, u: Unit, open: { v: Unit; s: Status }[], out: Out) {
  const hit = out.flatMap((e) => (e.k === "hit" && e.from === u.id && e.cause === "blow" ? [e.to] : []));
  const at = open.filter((x) => x.v.hp > 0 && hit.includes(x.v.id)).sort((x, y) => hit.indexOf(x.v.id) - hit.indexOf(y.v.id))[0];
  if (!at || u.hp <= 0) return;
  const { v } = at;
  const how = ENDS[u.path!]!;
  v.used.push(`end:${how.k}`);
  for (const s of how.of) delete v.st[s];
  out.push({ k: "ended", id: u.id, to: v.id, how: how.k });
  if (how.k === "fell") { hurt(b, u, v, bruise(b, v, END.fell), "crash", out); afflict(b, v, "stun", 1, out); }
  if (how.k === "burst") hurt(b, u, v, bruise(b, v, END.burst), "poison", out);
  if (how.k === "fan") for (const x of alive(b, 1).filter((x) => x === v || around(v.tile).includes(x.tile))) hurt(b, u, x, bruise(b, x, END.fan), "fire", out);
  if (how.k === "spare") { const low = heroes(b).filter((x) => x.hp > 0).reduce((x, y) => (y.hp / y.maxHp < x.hp / x.maxHp ? y : x)); heal(u, low, low.maxHp * END.spare, out); }
}
/** Once a fight, whoever walks beside them ends what they began. */
function together(b: Battle, u: Unit, out: Out) {
  const p = u.sworn.map((x) => unit(b, x)).find((x) => x.hp > 0 && !is(x, "stun"));
  if (!p || u.hp <= 0 || u.used.includes("together") || p.used.includes("together")) return;
  const plain = p.kit[0];
  for (const v of new Set(out.flatMap((e) => (e.k === "hit" && e.from === u.id ? [unit(b, e.to)] : [])))) {
    if (v.side === u.side || v.hp <= 0 || v.ward || v.deathless || v.phases.length || dist(p.tile, v.tile) > 2) continue;
    const { n, flank } = worth(b, p, v, plain, TOGETHER);
    if (n < v.hp + v.shield) continue;
    u.used.push("together");
    p.used.push("together");
    out.push({ k: "together", id: p.id, to: v.id });
    return hurt(b, p, v, n, "blow", out, flank);
  }
}
const TOGETHER = 0.5;
export const ordersLeft = (b: Battle) => b.out || (b.school && b.round < SCHOOL_EMBER) ? 0 : b.embers - b.spent + b.freeOrders;
/** Embers bend the one rule nobody else can: another turn for somebody who has had theirs, or a wound closed for nothing. */
export function ember(b: Battle, order: "mend" | "again", id: number): BattleEvent[] {
  const u = unit(b, id);
  const out: Out = [];
  if (b.over || rising(b) || ordersLeft(b) <= 0 || !u || u.side !== 0 || u.door || u.hp <= 0) return out;
  if (order === "again" ? !u.acted : u.hp === u.maxHp) return out;
  if (b.freeOrders > 0) b.freeOrders--;
  else b.spent++;
  out.push({ k: "ember", order, to: id });
  if (order === "mend") {
    heal(undefined, u, u.maxHp * 0.4, out);
    for (const s of ["stun", "root", "slow", "weak", "mark", "poison", "burn"] as Status[]) delete u.st[s];
  } else {
    u.acted = false;
    u.steps = Math.max(u.steps, u.move);
    out.push({ k: "again", id });
  }
  return out;
}
export const bottlesLeft = (b: Battle) => b.potions - b.drunk;
/** One a round. It costs nobody their turn, and there are never many. */
export function drink(b: Battle, id: number): BattleEvent[] {
  const u = unit(b, id);
  const out: Out = [];
  if (b.over || rising(b) || bottlesLeft(b) <= 0 || !b.brew || b.sip === b.round || !u || u.side !== 0 || u.door || u.hp <= 0 || u.hp === u.maxHp) return out;
  b.drunk++;
  b.sip = b.round;
  out.push({ k: "drink", to: id });
  heal(undefined, u, u.maxHp * b.brew, out);
  delete u.st.poison;
  return out;
}
/** Whoever has just gone down, if it is that night. You see it in the fire, or in the lamp. */
export const lying = (b: Battle): Unit | undefined => (b.voice && !b.over ? heroes(b).find((u) => u.hp <= 0 && u.bones === undefined && !u.guest) : undefined);
/** Two words, in that voice. It works once, and nobody plays it for you: the odds do not know about it. */
export function callUp(b: Battle, id: number): BattleEvent[] {
  const u = lying(b);
  const out: Out = [];
  if (u?.id !== id) return out;
  delete b.voice;
  b.called = u.who;
  if (!free(b, u.tile)) u.tile = standing(b, xOf(u.tile), yOf(u.tile));
  u.hp = Math.round(u.maxHp * 0.6);
  Object.assign(u, { st: {}, steps: u.move, walked: false, acted: false, bones: undefined });
  out.push({ k: "rise", id, hp: u.hp });
  return out;
}
export function hush(b: Battle) {
  delete b.voice;
  b.hushed = true;
}
/** They will go at the end of this round. Everyone still standing gets away. */
export function recall(b: Battle): boolean {
  if (b.noRecall || b.over || stayers(b).length) return false;
  b.leaving = !b.leaving;
  return true;
}
/** Once the roads are bad, somebody has to be the last one on them. Whoever could be, if there is anybody to do it for. */
export const stayers = (b: Battle): Unit[] => {
  const up = heroes(b).filter((u) => u.hp > 0 && !u.guest);
  return b.toll && !b.noRecall && !b.over && up.length > 1 ? up : [];
};
/** The rest are gone at once. */
export function leave(b: Battle, id: number): BattleEvent[] {
  const u = stayers(b).find((x) => x.id === id);
  if (!u) return [];
  b.stays = u.who;
  b.over = "recalled";
  return [{ k: "over", result: "recalled" }];
}

/** Everyone gets their breath back. */
function begin(b: Battle, out: Out = []) {
  for (const u of b.units) {
    if (u.side !== 0 || u.door) continue;
    for (const s of BUFFS) if (u.st[s]) u.st[s]!--;
    if (u.hp <= 0) continue;
    u.steps = lame(u) + (is(u, "roused") ? 1 : 0);
    u.walked = false;
    u.began = u.tile;
    u.acted = is(u, "stun");
    if (u.acted) u.steps = 0;
    for (const k in u.cds) u.cds[k] = Math.max(0, u.cds[k] - 1);
    if (u.mods.regen && b.round > 1) heal(undefined, u, (u.maxHp * u.mods.regen * 3) / 100, out);
    // A cleric's place is beside somebody.
    const by = b.round > 1 && alive(b, 0).find((v) => v !== u && v.cls === "cleric" && dist(v.tile, u.tile) === 1);
    if (by) heal(by, u, u.maxHp * 0.06, out);
    if (b.round > 1 && beside(u.tile).some((k) => b.tiles[k].k === "lamp")) heal(undefined, u, u.maxHp * 0.1, out);
  }
}
/** A fight that drags on without anybody new coming into it gets worse with every round. */
export const impatient = (b: Battle) => !b.awake && b.round - b.clock > 8;
/** Poison, burns, and what wears off. */
function wear(b: Battle, side: 0 | 1, out: Out) {
  for (const u of alive(b, side)) {
    if (is(u, "poison")) hurt(b, undefined, u, Math.ceil(b.sting * 0.7), "poison", out);
    if (is(u, "burn") && u.hp > 0) hurt(b, undefined, u, Math.ceil(b.sting * 0.6), "fire", out);
    for (const s in u.st) if (!BUFFS.includes(s as Status) && u.st[s as Status]) u.st[s as Status]!--;
  }
}

// ---- theirs ----
/** Whom one of them would go for now. Loud people come first, and nobody goes for someone they cannot see. */
function quarry(b: Battle, e: Unit): Unit | undefined {
  const you = after(b, e);
  if (you) return you;
  let all = alive(b, 0).filter((u) => !is(u, "hidden") && !u.lantern);
  // They take one of yours for one of theirs.
  if ((e.faction === "undead" || e.faction === "dark") && all.some((u) => !u.door && !u.mods.deadkin)) all = all.filter((u) => !u.mods.deadkin || (b.heard?.by === e.id && b.heard.to === u.id));
  let people = all.filter((u) => !u.door || u.kept);
  const loud = people.filter((u) => is(u, "taunt") && dist(u.tile, e.tile) <= 4);
  if (loud.length) return near(loud, e);
  const known = b.heard?.by === e.id ? people.find((u) => u.id === b.heard!.to) : undefined;
  if (known && b.heard!.how === "after") return known;
  if (known && people.length > 1) people = people.filter((u) => u !== known);
  const door = all.find((u) => u.door && !u.kept) ?? (people.length ? undefined : alive(b, 0).find((u) => u.lantern));
  if (b.order === "hunt" && !e.lead) {
    const first = alive(b, 1).find((x) => x.lead);
    const prey = first && quarry(b, first);
    if (prey) return prey;
  }
  const smart = e.enemy ? ENEMIES[e.enemy].smart : "hurt";
  if (door && (smart === "door" || !people.length)) return door;
  if (!people.length) return undefined;
  const heavy = people.filter((u) => u.mods.taunt && dist(u.tile, e.tile) <= 3);
  if (heavy.length) return near(heavy, e);
  // A long walk makes anybody less attractive.
  const far = (u: Unit) => Math.max(0, dist(u.tile, e.tile) - e.move - 1) * 0.35;
  const by = (f: (u: Unit) => number) => people.reduce((x, y) => (f(y) + far(y) < f(x) + far(x) ? y : x));
  if (smart === "frail") return by((u) => (u.armor + u.dodge) / 60 + u.maxHp / 90);
  if (smart === "hurt") return by((u) => (u.hp / u.maxHp) * 1.5);
  if (smart === "alone") return by((u) => people.filter((v) => v !== u && dist(u.tile, v.tile) === 1).length);
  return near(people, e);
}
/** Once you are out it goes for you, whoever shouts. */
const after = (b: Battle, e: Unit) => (b.awake && e === great(b) ? alive(b, 0).find((u) => u.divine) : undefined);
const near = (list: Unit[], e: Unit) => list.reduce((x, y) => (dist(y.tile, e.tile) < dist(x.tile, e.tile) || (dist(y.tile, e.tile) === dist(x.tile, e.tile) && y.hp < x.hp) ? y : x));

/** After everyone has moved, each of them decides, and says so. */
export function plan(b: Battle, out: Out = []) {
  for (const e of alive(b, 1)) {
    e.intent = undefined;
    // They are looking at you.
    if (rising(b)) continue;
    if (b.flame === undefined && e.boss && e.enemy && GREAT[e.enemy] && !e.great && b.round >= (e.next ?? GREATLY.from)) {
      const of = Math.round(e.maxHp * GREATLY.stops);
      e.great = { move: GREAT[e.enemy].move, safe: rings(b, e), at: b.round + 1, left: of, of };
      out.push({ k: "winds", id: e.id });
    }
    if (is(e, "stun")) continue;
    if (e.great && e.great.at <= b.round) {
      const { move, safe } = e.great;
      e.intent = { move, tiles: Array.from({ length: TILES }, (_, k) => k).filter((k) => !solid(b.tiles[k]) && !safe.includes(k)) };
      continue;
    }
    const prey = quarry(b, e);
    for (const id of e.kit) {
      const m = MOVES[id];
      if (cooldown(e, id) || spentMove(e, id)) continue;
      if (m.aim === "self" && !m.ground) {
        const mates = alive(b, 1).length;
        if (m.area === "foes" && !e.who ? true : m.does.some((d) => d.e === "call") ? mates < 6 : m.area === "party" ? mates > 1 : around(e.tile).some((k) => { const v = unitAt(b, k); return v?.side === 0 && !v.lantern; })) { e.intent = { move: id, to: e.id }; break; }
        continue;
      }
      if (m.aim === "ally" || m.aim === "other") {
        const hurtOne = targets(b, e, id).map((k) => unitAt(b, k)!).filter((v) => m.does.some((d) => d.e === "heal") && v.hp < v.maxHp * 0.75).sort((x, y) => x.hp / x.maxHp - y.hp / y.maxHp)[0];
        if (hurtOne) { e.intent = { move: id, to: hurtOne.id }; break; }
        continue;
      }
      if (m.ground) {
        const best = targets(b, e, id).map((to) => {
          const tiles = caught(b, e, id, to);
          const on = tiles.map((k) => unitAt(b, k)).filter((v): v is Unit => !!v && v !== e);
          return { to, tiles, score: (m.area === "bolt" ? on.slice(0, 1) : on).reduce((s, v) => s + (v.lantern ? 0.25 : v.side === 0 ? (b.heard?.by === e.id && b.heard.to === v.id ? (b.heard.how === "after" ? 4 : 0.4) : v === prey ? 1.5 : 1) : -1.5), 0) };
        }).sort((x, y) => y.score - x.score)[0];
        if (best && best.score > 0.25) { e.intent = { move: id, tiles: best.tiles, to: unitAt(b, best.to)?.id }; break; }
        continue;
      }
      if (m.aim === "empty" || m.aim === "spot") continue;
      if (prey && (id === e.kit.at(-1) || !e.who || !m.free)) { e.intent = { move: id, to: prey.id }; break; }
    }
    if (!e.intent && prey) e.intent = { move: e.kit.find((k) => MOVES[k].aim === "foe" && !MOVES[k].once && !MOVES[k].cd) ?? "bite", to: prey.id };
  }
}
/** Who it would really go for if the round ended now, after whatever you have done since it decided. */
export function aimOf(b: Battle, e: Unit): Unit | undefined {
  if (!e.intent || e.intent.tiles) return undefined;
  const m = MOVES[e.intent.move];
  const to = e.intent.to === undefined ? undefined : unit(b, e.intent.to);
  if (m.aim !== "foe") return to?.hp ? to : undefined;
  const you = after(b, e);
  if (you) return you;
  const loud = alive(b, 0).filter((u) => is(u, "taunt") && dist(u.tile, e.tile) <= 4);
  if (loud.length) return near(loud, e);
  return to && to.hp > 0 && !is(to, "hidden") ? to : quarry(b, e);
}

function theirTurn(b: Battle, e: Unit, out: Out) {
  for (const s of BUFFS) if (e.st[s]) e.st[s]!--;
  for (const k in e.cds) e.cds[k] = Math.max(0, e.cds[k] - 1);
  e.walked = false;
  const { intent } = e;
  if (is(e, "stun")) { if (e.great && e.great.at <= b.round) e.great.at = b.round + 1; return; }
  if (!intent) return;
  if (greatly(e)) {
    delete e.great;
    e.next = b.round + GREATLY.again;
    return perform(b, e, intent.move, e.tile, intent.tiles!, out);
  }
  const m = MOVES[intent.move];
  const spend = (id: string) => {
    if (MOVES[id].cd) e.cds[id] = MOVES[id].cd! + 1;
    if (MOVES[id].once) e.used.push(id);
  };
  if (intent.tiles) {
    spend(intent.move);
    const to = m.area === "line" || m.area === "bolt" ? intent.tiles[0] : (intent.tiles.find((k) => unitAt(b, k)?.side === 0) ?? intent.tiles[0]);
    // The light may have changed since.
    const tiles = m.area === "dark" ? intent.tiles.filter((k) => !litAt(b, k)) : m.area === "bolt" || m.area === "line" ? intent.tiles.slice(0, Math.max(0, ray(b, e.tile, intent.tiles.at(-1)!, intent.tiles.length).length)) : intent.tiles;
    if (tiles.length) perform(b, e, intent.move, to, tiles, out);
    return;
  }
  if (m.aim !== "foe") {
    const v = unit(b, intent.to ?? e.id);
    if (v.hp <= 0) return;
    spend(intent.move);
    return perform(b, e, intent.move, v.tile, caught(b, e, intent.move, v.tile), out);
  }
  const prey = aimOf(b, e);
  if (!prey) return;
  const can = (id: string, from: number) => targets(b, e, id, from).includes(prey.tile);
  const far = (MOVES[intent.move].range?.[1] ?? 1) > 1 && !melee(intent.move);
  if (!can(intent.move, e.tile) || (far && dist(e.tile, prey.tile) === 1)) {
    const r = reach(b, e, lame(e) + (is(e, "roused") ? 1 : 0), true);
    const spots = [...r.values()].filter((s) => s.cost < 99);
    const bad = (k: number) => (b.tiles[k].fire ? 3 : 0) + (b.tiles[k].k === "thorn" ? 2 : 0);
    const from = spots.filter((s) => can(intent.move, s.tile)).sort((p, q) => bad(p.tile) - bad(q.tile) || (far ? dist(q.tile, prey.tile) - dist(p.tile, prey.tile) : 0) || p.cost - q.cost || p.tile - q.tile)[0];
    let go = from?.tile;
    const light = alive(b, 0).find((v) => v.lantern && v !== prey);
    // Whoever cannot get to the one they want takes whoever they can get to, the nearest first. If there is nobody, it is the light.
    if (go === undefined && !can(intent.move, e.tile)) for (const some of [is(prey, "taunt") ? [] : alive(b, 0).filter((v) => v !== prey && !is(v, "hidden") && (!v.door || v.kept)), light ? [light] : []]) for (const id of new Set([intent.move, plainOf(e)])) {
      const picks = some.flatMap((v) => {
        const hits = (k: number) => targets(b, e, id, k).includes(v.tile);
        const s = hits(e.tile) ? { tile: e.tile, cost: 0 } : spots.filter((x) => hits(x.tile)).sort((p, q) => bad(p.tile) - bad(q.tile) || p.cost - q.cost || p.tile - q.tile)[0];
        return s ? [{ v, tile: s.tile, cost: s.cost }] : [];
      }).sort((p, q) => p.cost - q.cost || p.v.hp - q.v.hp || p.v.id - q.v.id);
      const it = picks[0];
      if (!it) continue;
      if (it.tile !== e.tile) walkPath(b, e, pathTo(r, it.tile), out);
      if (e.hp <= 0 || is(e, "stun") || !targets(b, e, id).includes(it.v.tile)) return;
      spend(id);
      return perform(b, e, id, it.v.tile, caught(b, e, id, it.v.tile), out);
    }
    if (go === undefined) {
      const d = distances(b, e, (light || prey).tile);
      go = spots.sort((p, q) => d[p.tile] + bad(p.tile) - d[q.tile] - bad(q.tile) || p.cost - q.cost)[0]?.tile;
    }
    if (go !== undefined && go !== e.tile) walkPath(b, e, pathTo(r, go), out);
  }
  if (e.hp <= 0 || is(e, "stun")) return;
  if (can(intent.move, e.tile)) {
    spend(intent.move);
    return perform(b, e, intent.move, prey.tile, caught(b, e, intent.move, prey.tile), out);
  }
  // Kept from the one they wanted, they take the one in the way.
  const basic = plainOf(e);
  const other = targets(b, e, basic).map((k) => unitAt(b, k)!).sort((x, y) => x.hp - y.hp)[0];
  if (other) perform(b, e, basic, other.tile, caught(b, e, basic, other.tile), out);
}
/** What one of them can always do. */
const plainOf = (e: Unit) => e.kit.findLast((k) => MOVES[k].aim === "foe" && !MOVES[k].ground && !MOVES[k].once && !cooldown(e, k)) ?? "bite";
/** Steps from everywhere to one tile, as if nobody stood in the way. */
function distances(b: Battle, e: Unit, to: number): number[] {
  const d = Array<number>(TILES).fill(99);
  d[to] = 0;
  const todo = [to];
  while (todo.length) {
    const k = todo.shift()!;
    for (const n of beside(k)) if (d[n] > d[k] + 1 && (e.mods.ghost || (!solid(b.tiles[n]) && b.tiles[n].k !== "pit"))) { d[n] = d[k] + 1; todo.push(n); }
  }
  return d;
}

export function endTurn(b: Battle): BattleEvent[] {
  const out: Out = [];
  if (b.over) return out;
  const was = b.awake;
  // When you come out everything stops where it is, and the round is yours.
  const stops = () => {
    settle(b, out);
    if (b.awake !== was) out.push({ k: "turn", side: 0 });
    return !!b.over || b.awake !== was;
  };
  wear(b, 0, out);
  if (stops()) return out;
  out.push({ k: "turn", side: 1 });
  for (const e of [...alive(b, 1)]) {
    if (e.hp > 0) theirTurn(b, e, out);
    if (b.going || !alive(b, 0).some((u) => !u.door)) break;
  }
  wear(b, 1, out);
  for (const u of b.units) u.used = u.used.filter((x) => x !== "dazed" || u.st.slow);
  if (b.leaving && heroes(b).some((u) => u.hp > 0)) {
    settle(b, out);
    if (!b.over) {
      b.over = "recalled";
      out.push({ k: "over", result: "recalled" });
    }
    return out;
  }
  if (stops()) return out;
  if (b.left && !b.left.got) {
    const who = holding(b);
    if (who) { b.left.got = true; out.push({ k: "taken", tile: b.left.tile, id: who.id }); }
    else if (b.round >= b.left.till) { out.push({ k: "sunk", tile: b.left.tile }); delete b.left; }
  }
  arrive(b, out);
  if (stops()) return out;
  // The ground
  const changed: number[] = [];
  b.tiles.forEach((t, i) => {
    if (t.fire && !--t.fire) { delete t.fire; changed.push(i); }
    if (t.left !== undefined && --t.left <= 0) { t.k = "open"; delete t.left; changed.push(i); }
  });
  if (changed.length) out.push({ k: "ground", tiles: changed });
  for (const u of b.units) {
    if (u.bones === undefined || u.hp > 0) continue;
    // Somebody standing on them is enough. One of yours makes room.
    if (unitAt(b, u.tile)) {
      if (u.side === 1 || unitAt(b, u.tile)!.side === 1) { u.bones = undefined; continue; }
    }
    // Nor does anybody get up inside a wall that was put over them.
    if (u.bones === 1 && !free(b, u.tile)) u.tile = standing(b, xOf(u.tile), yOf(u.tile));
    if (--u.bones > 0) continue;
    u.bones = undefined;
    u.used.push("rose");
    u.hp = Math.round(u.maxHp * 0.6);
    out.push({ k: "rise", id: u.id, hp: u.hp });
  }
  if (b.dark) for (const u of heroes(b)) if (u.hp > 1 && !u.guest && !litAt(b, u.tile)) hurt(b, undefined, u, Math.min(u.hp + u.shield - 1, Math.ceil(u.maxHp * NIGHT)), "dark", out);
  // Nobody has said anything to her.
  for (const u of heroes(b)) if (u.guest && u.hp <= 0) {
    u.tile = free(b, u.tile) ? u.tile : standing(b, xOf(u.tile), yOf(u.tile));
    u.hp = u.maxHp;
    u.st = {};
    b.rose = (b.rose ?? 0) + 1;
    out.push({ k: "rise", id: u.id, hp: u.hp });
  }
  b.round++;
  if (b.hold && b.round > b.hold) {
    b.over = "win";
    out.push({ k: "over", result: "win" });
    return out;
  }
  // The dark gets impatient.
  if (impatient(b)) for (const e of alive(b, 1)) e.atk = Math.ceil(e.atk * 1.15);
  begin(b, out);
  if (rising(b)) wait(b);
  else if (b.awake) giveBack(b, out);
  const it = b.awake ? undefined : alive(b, 1).find((u) => u.deathless);
  if (it) {
    heal(undefined, it, it.maxHp, out);
    out.push({ k: "despair", id: it.id, n: b.round - b.despair! });
    if (b.round - b.despair! >= HOPELESS && !b.blind) awaken(b, out);
  }
  plan(b, out);
  out.push({ k: "round", n: b.round }, { k: "turn", side: 0 });
  return out;
}
/** What an unlit round costs, as a share of health. It never kills anybody. */
const NIGHT = 0.05;
/** Rounds of cutting it down and watching it get up. */
const HOPELESS = 2;
/** Nobody has their feet under them yet, and you are not going anywhere. There is one thing to do. */
function wait(b: Battle) {
  for (const u of heroes(b)) Object.assign(u, { steps: 0, acted: !u.divine });
}
/**
 * The house is about to fall, and this does not wait for the end of it. Everything that is loose goes into the one thing, and it stands up.
 * Whoever can still hit it does, and there is not a mark on it. Without that, the first mark would be the answer to nothing.
 */
function early(b: Battle, out: Out): number {
  const waiting = b.waves.flat();
  const it = [...b.units, ...waiting].find((u) => u.side === 1 && (u.enemy === LAST || u.enemy === "you"))!;
  const here = alive(b, 1).filter((u) => u !== it);
  const unmet = waiting.filter((u) => u !== it).length;
  // What they had already done to it was for nothing, and so was what they had not.
  const whole = b.units.includes(it) && !it.deathless ? it.hp / it.maxHp : 0;
  b.into = unmet + here.length;
  b.waves = [];
  b.units = b.units.filter((u) => u === it || u.side === 0);
  if (!b.units.includes(it)) { it.tile = standing(b, COLS - 3, ROWS >> 1); b.units.push(it); }
  out.push({ k: "into", id: it.id, ids: here.map((u) => u.id), hp: it.maxHp });
  comeRound(b, out);
  if (!it.deathless) {
    for (const p of it.phases) if (p.dmg) it.atk = Math.round(it.atk * (1 + p.dmg / 100));
    Object.assign(it, { deathless: true, atk: Math.round(it.atk * 1.25) });
  }
  Object.assign(it, { st: {}, shield: 0, ward: false, intent: undefined, phases: [] });
  for (const u of heroes(b)) {
    const plain = u.kit[0];
    if (u.hp <= 0 || is(u, "stun") || !MOVES[plain].does.some((e) => e.e === "hit")) continue;
    if (melee(plain) && dist(u.tile, it.tile) > 1) {
      const spot = beside(it.tile).filter((k) => free(b, k) && b.tiles[k].k !== "pit")[0];
      if (spot === undefined) continue;
      u.tile = spot;
      out.push({ k: "leap", id: u.id, tile: spot });
    }
    out.push({ k: "use", id: u.id, move: plain, at: it.tile, tiles: [it.tile] });
    hurt(b, u, it, worth(b, u, it, plain, plainPow(plain)).n, "blow", out);
  }
  it.enemy = "you";
  b.despair ??= b.round;
  heal(undefined, it, it.maxHp, out);
  out.push({ k: "despair", id: it.id, n: 0 });
  return 1 + COMES_OUT.each * (unmet + here.reduce((n, u) => n + u.hp / u.maxHp, 0) + whole * 2);
}
/**
 * The worst moment of the last night. You open your own door, and say to all of them what you said once to one of them, and this time you know what you are saying.
 * Everybody gets up. What is standing at the other end of the yard can bleed now, because there are two of you.
 */
function awaken(b: Battle, out: Out, lost = false): boolean {
  const you = b.you;
  if (b.awake || b.blind || b.flame === undefined || !you) return false;
  const more = lost ? early(b, out) : 1;
  const it = great(b)!;
  b.awake = b.clock = b.round;
  b.leaving = false;
  delete b.you;
  delete b.going;
  // Nobody has to hold it any more.
  const door = b.units.find((u) => u.door);
  b.units = b.units.filter((u) => u !== door);
  you.tile = door && free(b, door.tile) ? door.tile : standing(b, 0, ROWS >> 1);
  b.sill = door?.tile ?? you.tile;
  b.units.push(you);
  out.push({ k: "awaken", id: you.id, foe: it.id });
  out.push({ k: "lost", ids: (b.lost ?? []).map((x) => x.id) });
  for (const u of heroes(b)) {
    if (u.hp <= 0) {
      u.tile = free(b, u.tile) ? u.tile : standing(b, 1, 2);
      u.hp = Math.round(u.maxHp * 0.6);
      out.push({ k: "rise", id: u.id, hp: u.hp });
    } else heal(undefined, u, u.maxHp * 0.6, out);
    Object.assign(u, { st: {}, bones: undefined });
  }
  const man = (b.man = { hp: you.maxHp, atk: you.atk, kit: you.kit.slice(0, 2), got: 0 });
  Object.assign(you, { divine: true, maxHp: Math.round(man.hp * COMES_OUT.hp[0]), atk: Math.round(man.atk * COMES_OUT.atk[0]), move: you.move + 1, kit: ["oneBlow"], cds: {}, used: [], shield: 0, ward: false });
  you.hp = you.maxHp;
  you.mods = { ...you.mods, frenzy: 0, stunResist: 100 };
  // Those who came to watch are only what they were afraid of, and somebody has just turned round.
  const s = enemyScale(it.level);
  const hp = Math.round(ENEMIES.you.hp * s.hp * fed(b.flame) * COMES_OUT.it.hp * more);
  Object.assign(it, { deathless: undefined, kit: ENEMIES.you.kit, cds: {}, st: {}, shield: 0, phases: PHASES.you, hp, maxHp: hp, atk: Math.round(ENEMIES.you.atk * s.atk * COMES_OUT.it.atk) });
  b.met = it.atk;
  b.gains = Math.round(it.atk * COMES_OUT.it.gains);
  out.push({ k: "heal", to: it.id, n: 0, hp: it.hp });
  wait(b);
  plan(b);
  return true;
}
/** One thing a round. And what is at the other end of the yard is not waiting for you either. */
function giveBack(b: Battle, out: Out) {
  const you = b.units.find((u) => u.divine && u.hp > 0);
  const it = great(b);
  if (!you || !b.man) return;
  const n = (b.back = (b.back ?? 0) + 1);
  if (n > 1 && it && it.hp > 0) {
    it.atk += b.gains!;
    out.push({ k: "grows", id: it.id, n: b.gains! });
  }
  const gift = b.gifts?.[n - 1];
  if (!gift) return;
  const { man } = b;
  const before = man.got;
  man.got += SHARE[gift.s] / b.gifts!.length;
  const [low, high] = COMES_OUT.hp;
  const more = Math.round(man.hp * (high - low) * man.got) - Math.round(man.hp * (high - low) * before);
  you.maxHp += more;
  you.hp += more;
  you.atk = Math.round(man.atk * (COMES_OUT.atk[0] + (COMES_OUT.atk[1] - COMES_OUT.atk[0]) * man.got));
  const move = giftMove(gift);
  const gifts = b.gifts!.slice(0, n);
  const own = gifts.some((g) => g.k === "leg") ? [giftMove(gift), man.kit[1]] : man.kit;
  you.kit = [...own, ...gifts.filter((g) => g.k !== "leg").map(giftMove), "giveYourself"];
  out.push({ k: "gift", id: you.id, of: gift.k, s: gift.s, move });
}
/** The next lot. */
function come(b: Battle, out: Out) {
  const wave = b.waves.shift();
  if (!wave) return;
  b.clock = b.round;
  // Four people you know. Each comes up opposite whoever they are, and nobody lifts a hand before they have been seen.
  const faces = wave.some((u) => u.who?.startsWith("shade:"));
  for (const u of wave) {
    const own = faces && heroes(b).find((v) => u.who === `shade:${v.who}`);
    if (own) u.tile = standing(b, Math.max(5, COLS - 1 - xOf(own.tile)), yOf(own.tile));
    b.units.push(own ? u : enter(b, u));
  }
  out.push({ k: "spawn", ids: wave.map((u) => u.id), why: faces ? "faces" : "wave" });
  // Nor is somebody who has never played struck by what they had no turn left to answer.
  if (faces || b.school) for (const v of heroes(b)) if (v.hp > 0 && !is(v, "stun")) Object.assign(v, { acted: false, walked: false, steps: lame(v) });
}
function settle(b: Battle, out: Out) {
  if (b.over) return;
  if (b.given) {
    b.over = "win";
    return void out.push({ k: "over", result: "win" });
  }
  const door = b.units.find((u) => u.door && !u.lantern);
  // Once it is you, it is only you.
  const gone = !!b.awake && !b.units.some((u) => u.divine && u.hp > 0);
  if (!heroes(b).some((u) => u.hp > 0 && !u.guest) || (door && door.hp <= 0) || b.going || gone || b.round - b.clock > (b.awake ? 99 : 29)) {
    if (awaken(b, out, true)) return;
    b.over = "loss";
    return void out.push({ k: "over", result: "loss" });
  }
  // Nobody comes to somebody who is not there any more.
  if (b.coming?.length) b.coming = b.coming.filter((c) => c.by === undefined || unit(b, c.by).hp > 0 || unit(b, c.by).bones !== undefined);
  const named = b.units.find((u) => u.mark);
  if ((!named || named.hp > 0) && (alive(b, 1).length || b.units.some((u) => u.side === 1 && u.bones !== undefined))) return;
  if (b.waves.length) {
    come(b, out);
    return plan(b);
  }
  // Those who were heard are not put off by it. They only hurry.
  if (b.coming?.length && !(named && named.hp <= 0)) {
    for (const c of b.coming) c.at = Math.min(c.at, c.held === b.round ? b.round + 1 : b.round);
    return;
  }
  // There is time to look about, once there is nobody left to stop you.
  if (b.left && !b.left.got) { b.left.got = true; out.push({ k: "taken", tile: b.left.tile }); }
  b.over = "win";
  out.push({ k: "over", result: "win" });
}
/** Whoever has it in their hands, and nothing else. */
export const holding = (b: Battle) => (b.left && !b.left.got ? heroes(b).find((u) => u.hp > 0 && !u.guest && u.tile === b.left!.tile && u.did !== b.round && !is(u, "stun")) : undefined);

export interface Harm { n: number; from?: number; cause: Cause }
/** What the end of this round would do, person by person. The other side keeps its word, so this is a promise. */
export interface Forecast {
  /** Health left, for whoever is hurt. */
  hp: Map<number, number>;
  lost: Map<number, number>;
  /** For each of them, everyone they reach and how hard. */
  by: Map<number, { to: number; n: number }[]>;
  /** The same from the other end: for whoever is hurt, by whom or by what, and how much of it. */
  why: Map<number, Harm[]>;
  ends?: Battle["over"];
  /** What was lying there is yours at the end of it. */
  taken?: true;
  /** What is waiting for those who come in at the end of it, by who they are. */
  met: Map<number, number>;
}
/** A board to try something on. Whatever nobody can know beforehand does not happen on it. */
export const guess = (b: Battle): Battle => Object.assign(structuredClone(b), { blind: true as const });
export function forecast(b: Battle): Forecast {
  const c = guess(b);
  // Some of those who are hit may only have come up in the middle of it. Nobody can be shown what happens to them.
  const here = new Set(b.units.map((u) => u.id));
  const coming = new Set(b.coming?.map((x) => x.u.id));
  const met: Forecast["met"] = new Map();
  const all = endTurn(c);
  for (const e of all) if (e.k === "hit" && coming.has(e.to)) met.set(e.to, (met.get(e.to) ?? 0) + e.n);
  const out = all.filter((e) => (e.k === "hit" || e.k === "save") && here.has(e.to));
  const lost = new Map<number, number>();
  for (const e of out) if (e.k === "hit") lost.set(e.to, (lost.get(e.to) ?? 0) + e.n);
  const low = new Map(b.units.map((u) => [u.id, u.hp]));
  const by: Forecast["by"] = new Map();
  const why: Forecast["why"] = new Map();
  for (const e of out) {
    // Whatever it was that kept them from falling, it is going to.
    if (e.k === "save") low.set(e.to, Math.max(1, low.get(e.to) ?? 1));
    if (e.k !== "hit") continue;
    low.set(e.to, e.hp);
    // Whoever struck, or else whatever it was. What somebody threw them into counts as the one who threw them.
    const all = why.get(e.to) ?? [];
    const same = all.find((x) => x.from === e.from && (e.from !== undefined || x.cause === e.cause));
    if (same) same.n += e.n;
    else all.push({ n: e.n, from: e.from, cause: e.cause });
    why.set(e.to, all);
    if (e.from === undefined) continue;
    const list = by.get(e.from) ?? [];
    const old = list.find((x) => x.to === e.to);
    if (old) old.n += e.n;
    else list.push({ to: e.to, n: e.n });
    by.set(e.from, list);
  }
  return { hp: low, lost, by, why, met, ends: c.over, taken: (c.left?.got && !b.left?.got) || undefined };
}
/** The board after a move, as far as anybody can know it: without whoever the move would bring in. */
export function known(after: Battle, now: Battle): Battle {
  const here = new Set(now.units.map((u) => u.id));
  return after.units.every((u) => here.has(u.id)) ? after : { ...after, units: after.units.filter((u) => here.has(u.id)) };
}
export interface Seen { n: number; hp: number; heal: number; broken?: boolean; flank?: boolean; with?: string; ended?: EndId }
/** The same for one move, before it is made. */
export function preview(b: Battle, id: number, move: string, to: number): Map<number, Seen> {
  const c = guess(b);
  const seen = new Map<number, Seen>();
  const on = (x: number) => { if (!seen.has(x)) seen.set(x, { n: 0, hp: unit(b, x).hp, heal: 0 }); return seen.get(x)!; };
  const here = new Set(b.units.map((u) => u.id));
  for (const e of use(c, id, move, to)) {
    if (!here.has("to" in e ? (e.to as number) : "id" in e ? (e.id ?? -1) : -1)) continue;
    if (e.k === "hit") { const s = on(e.to); s.n += e.n; s.hp = e.hp; s.flank ||= e.flank; }
    if (e.k === "heal" || e.k === "shield") on(e.to).heal += e.n;
    if (e.k === "broken") on(e.id).broken = true;
    if (e.k === "together") on(e.to).with = unit(b, e.id).name;
    if (e.k === "ended") on(e.to).ended = e.how;
    if (e.k === "save") on(e.to).hp = Math.max(1, on(e.to).hp);
    if (e.k === "down") on(e.id).hp = 0;
    if (e.k === "rise") on(e.id).hp = e.hp;
  }
  return seen;
}

// ---- playing by itself: for the odds, for skipping, and for measuring ----
/** Plays one of yours sensibly. Not brilliantly: whoever is at the table should do better. */
/** `heedless` does not look at where they have said that they will strike: one turn in three, in `autoTurn`. */
export function autoHero(b: Battle, u: Unit, heedless = false): BattleEvent[] {
  const out: Out = [];
  for (let n = 0; n < 5 && !b.over && u.hp > 0 && !is(u, "stun"); n++) {
    const usable = u.kit.filter((id) => ready(b, u, id));
    const r = mayWalk(b, u) ? reach(b, u) : new Map([[u.tile, { tile: u.tile, cost: 0, from: -1 }]]);
    const foes = alive(b, 1);
    const danger = (k: number) => {
      let d = b.tiles[k].fire ? b.sting : b.tiles[k].k === "thorn" ? b.sting * 0.7 : 0;
      if (b.dark && !litAt(b, k)) d += u.maxHp * NIGHT;
      for (const e of foes) {
        if (is(e, "stun")) continue;
        if (e.intent?.tiles) { if (!heedless && e.intent.tiles.includes(k)) d += e.atk * 1.7; }
        else if (dist(e.tile, k) <= e.move + (MOVES[e.kit.at(-1)!].range?.[1] ?? 1)) d += e.atk * (u.cls === "warrior" ? 0.05 : 0.22);
      }
      return d * (u.hp < u.maxHp * 0.4 ? 1.6 : 1);
    };
    // Getting nearer is worth something, unless they are striking somebody already.
    const nearer = (k: number) => foes.length ? -Math.min(...foes.map((e) => dist(e.tile, k))) * 0.35 * (u.cls === "warrior" || u.cls === "rogue" ? 1.4 : 0.6) : 0;
    let best = { s: -danger(u.tile) + nearer(u.tile) + 0.01, tile: u.tile, id: "", to: -1 };
    const spots = [...r.values()].filter((x) => x.cost < 99);
    for (const s of spots) {
      const home = -danger(s.tile) - s.cost * 0.05;
      const close = nearer(s.tile);
      if (home + close > best.s + 0.001 && !best.id) best = { s: home + close, tile: s.tile, id: "", to: -1 };
      for (const id of usable) for (const to of targets(b, u, id, s.tile)) {
        const v = value(b, u, id, to, s.tile);
        const n = v > 0 ? home + v + (MOVES[id].does.some((e) => e.e === "hit") ? 0 : close) : -Infinity;
        if (n > best.s) best = { s: n, tile: s.tile, id, to };
      }
    }
    if (best.tile !== u.tile) out.push(...walk(b, u.id, best.tile));
    if (!best.id || u.tile !== best.tile) break;
    const did = use(b, u.id, best.id, best.to);
    if (!did.length) break;
    out.push(...did);
  }
  return out;
}
function value(b: Battle, u: Unit, id: string, to: number, from: number): number {
  const m = MOVES[id];
  const tiles = caught(b, u, id, to, from);
  const hit = tiles.map((k) => (k === u.tile ? undefined : unitAt(b, k))).filter((v): v is Unit => !!v && v.side === 1);
  const mine = m.area === "party" || m.aim === "self" ? heroes(b) : [to === from ? u : unitAt(b, to)].filter((v): v is Unit => !!v);
  let s = 0;
  for (const e of m.does) {
    const on = "on" in e && e.on === "self" ? [u] : "on" in e && e.on === "all" ? heroes(b) : mine;
    if (e.e === "hit") for (const v of hit) {
      const n = worth(b, u, v, id, e.pow, from).n;
      s += Math.min(n, v.hp + v.shield) * (v.mark || v.lead || v.great ? 1.5 : v.boss ? 1.1 : 1) + (n >= v.hp + v.shield ? v.atk * 1.6 + 3 : 0) + (e.drain ? Math.min(u.maxHp - u.hp, n * 0.5) * 0.6 : 0);
    }
    if (e.e === "push" || e.e === "pull") for (const v of hit) s += (v.intent?.tiles && melee(v.intent.move) ? v.atk * 1.5 : 0.8);
    if (e.e === "set" && !e.on) for (const v of hit) s += v.atk * { stun: 1.5, root: 0.5, slow: 0.25, weak: 0.5, mark: 0.4, poison: 0.45 * e.n, burn: 0.4, hidden: 0, taunt: 0, brace: 0, roused: 0 }[e.s];
    if (e.e === "set" && e.s === "roused") for (const v of on) if (v.hp > 0 && !v.acted) s += v.atk * 0.3;
    if (e.e === "set" && e.s === "taunt") s += alive(b, 1).filter((v) => dist(v.tile, from) <= 4).length * 1.2 * (u.hp / u.maxHp - 0.25);
    if (e.e === "heal") for (const v of on) if (v.hp > 0) s += Math.min(v.maxHp - v.hp, v.maxHp * e.pct) * (v.hp < v.maxHp * 0.45 ? 1.3 : 0.55);
    if (e.e === "shield") for (const v of on) if (v.hp > 0) s += v.maxHp * e.pct * (v.hp < v.maxHp * 0.5 ? 0.7 : 0.3);
    if (e.e === "ward") for (const v of on) if (v.hp > 0 && !v.ward) s += Math.max(0, ...alive(b, 1).filter((x) => x.intent?.to === v.id || x.intent?.tiles?.includes(v.tile)).map((x) => x.atk)) * 0.9;
    if (e.e === "raise") s += heroes(b).filter((v) => v.hp <= 0).length * 30;
    if (e.e === "again") for (const v of on) if (v !== u && v.acted) s += v.atk * 0.9;
    if (e.e === "lay") s += { pit: 0, wall: 0, stone: 0.2, trap: 2, thorn: hit.length * 2, lamp: 3 }[e.tile];
    if (e.e === "pay") s -= u.maxHp * e.pct * (u.hp < u.maxHp * 0.5 ? 3 : 0.6);
    if (e.e === "swap" || (e.e === "leap" && m.does.length <= 2)) s -= 1;
  }
  // Nobody else may decide this for you.
  if (m.low) return -1;
  // Not on the first thing that moves.
  if (m.once) s -= u.atk * (alive(b, 1).some((v) => v.boss) || heroes(b).some((v) => v.hp < v.maxHp * 0.35) ? 0.4 : 1.1);
  return s;
}
const FIRST: ClassId[] = ["warrior", "mage", "rogue", "cleric"];
/** One round of yours, played for you. `careful` spends embers on whoever is about to fall. */
/** Somebody to stand on what was left there: whoever is missed least, if it does not cost them half of what they have. */
function fetch(b: Battle, out: Out): Unit | undefined {
  if (!b.left || b.left.got) return undefined;
  const spot = b.left.tile;
  // If they can win it now, it is theirs anyway.
  const now = structuredClone(b);
  autoTurn(now);
  if (now.over === "win") return undefined;
  for (const u of heroes(b).filter((x) => x.hp > x.maxHp / 2 && !x.guest && !is(x, "stun")).sort((x, y) => (y.mods.quick ?? 0) - (x.mods.quick ?? 0) || x.atk - y.atk)) {
    if (u.tile !== spot && !canStand(reach(b, u), spot)) continue;
    const c = structuredClone(b);
    if (u.tile !== spot) walk(c, u.id, spot);
    if (unit(c, u.id).tile !== spot || (forecast(c).lost.get(u.id) ?? 0) > u.hp * 0.45) continue;
    if (u.tile !== spot) out.push(...walk(b, u.id, spot));
    return u.mods.quick ? undefined : u;
  }
}
export function autoTurn(b: Battle, careful = false, keep = 0, heedless = false): BattleEvent[] {
  const out: Out = [];
  const blind = (u: Unit) => heedless && (u.id + b.round) % 3 === 0;
  if (careful && bottlesLeft(b)) {
    const f = forecast(b);
    const going = heroes(b).filter((u) => u.hp > 0 && ((f.hp.get(u.id) ?? 1) <= 0 || u.hp < u.maxHp * 0.3) && u.hp < u.maxHp * 0.6)[0];
    if (going) out.push(...drink(b, going.id));
  }
  const busy = careful ? fetch(b, out) : undefined;
  // Whoever can put heart into somebody does it before that somebody goes.
  for (const u of heroes(b)) for (const id of u.kit) if (id === "onYourFeet" && ready(b, u, id)) {
    const best = targets(b, u, id).map((k) => unitAt(b, k)!).filter((v) => !v.acted).sort((x, y) => y.atk - x.atk)[0];
    if (best) out.push(...use(b, u.id, id, best.tile));
  }
  for (const u of [...heroes(b)].sort((x, y) => FIRST.indexOf(x.cls!) - FIRST.indexOf(y.cls!))) if (u.hp > 0 && !b.over && u !== busy) out.push(...autoHero(b, u, blind(u)));
  // Somebody may have been given another turn after they had gone, or have had nobody within reach until now.
  for (const u of heroes(b)) if (u.hp > 0 && !u.acted && !b.over && u !== busy) out.push(...autoHero(b, u, blind(u)));
  if (careful && !b.over && ordersLeft(b) > keep) {
    const f = forecast(b);
    const going = heroes(b).filter((u) => u.hp > 0 && (f.hp.get(u.id) ?? 1) <= 0 && u.hp < u.maxHp * 0.7)[0];
    if (going) out.push(...ember(b, "mend", going.id));
    else if (ordersLeft(b) > keep + 1 && alive(b, 1).some((v) => v.boss)) {
      const best = heroes(b).filter((u) => u.hp > 0 && u.acted).sort((x, y) => y.atk - x.atk)[0];
      if (best && ember(b, "again", best.id).length) out.push(...autoHero(b, best));
    }
  }
  return out;
}
export function finish(b: Battle, careful = false, keep = 0, heedless = false): Battle {
  while (!b.over) {
    autoTurn(b, careful, keep, heedless);
    endTurn(b);
  }
  return b;
}
/** Nothing is left to decide: they win it on their own from here, nobody goes down and nothing of yours is spent, and it would be the same in fights like it. The share of their health they would have at the end of it. The first of these is what `finish` then does. */
export function settled(b: Battle): number | undefined {
  // What was left there is still a question.
  if (b.over || b.flame !== undefined || (b.left && !b.left.got && b.left.till >= b.round)) return undefined;
  const up = heroes(b).filter((u) => u.hp > 0).map((u) => u.id);
  let left: number | undefined;
  for (let i = 0; i < 4; i++) {
    const c = structuredClone(b);
    c.rng += i * 7919;
    // Somebody who falls and is got up again has fallen.
    while (!c.over) if ([...autoTurn(c), ...endTurn(c)].some((e) => e.k === "down" && up.includes(e.id))) return undefined;
    if (c.over !== "win" || (c.out && !b.out)) return undefined;
    left ??= heroes(c).reduce((n, u) => n + Math.max(0, u.hp - bandage(u)) / u.maxHp, 0) / heroes(c).length;
  }
  return left;
}
/** The same fight, from the last moment at which nobody is lost yet. */
export function startLate(s: BattleSetup): Battle {
  let b = startBattle({ ...s, left: undefined });
  for (;;) {
    const x = structuredClone(b);
    autoTurn(x);
    endTurn(x);
    if (x.over || heroes(x).some((u) => u.hp <= 0)) return relit(b, s);
    b = x;
    if (heroes(b).some((u) => u.hp < u.maxHp * 0.35)) return relit(b, s);
  }
}
/** Whoever comes late brings the light with them. What was lost of it before that is not theirs to answer for. */
function relit(b: Battle, s: BattleSetup): Battle {
  const l = b.units.find((u) => u.lantern);
  if (!l) return b;
  if (l.hp <= 0) l.tile = standing(b, 3, 2);
  l.hp = WICKS;
  delete b.out;
  b.dark = s.dark;
  plan(b);
  return b;
}
const tried = (s: BattleSetup, i: number) => finish(startBattle({ ...s, seed: s.seed + 7919 * (i + 1) }));
/** Share of fights a party would win without you, 0 to 1. */
export const odds = (s: BattleSetup, runs = 6) => Array.from({ length: runs }).filter((_, i) => tried(s, i).over === "win").length / runs;
/** Every time, and not nearly every time: "home" if they would all walk back from it as well. It stops at the first one that goes wrong. */
export function certain(s: BattleSetup, runs: number): "home" | "won" | undefined {
  let all = true;
  for (let i = 0; i < runs; i++) {
    const b = tried(s, i);
    if (b.over !== "win") return undefined;
    all &&= heroes(b).every((u) => u.hp > 0);
  }
  return all ? "home" : "won";
}
