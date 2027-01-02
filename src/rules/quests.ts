import { AFFIXES, BANNERS, ITEMS, RARITY } from "../content/items";
import { CAST } from "../content/cast";
import { BOSSES, ENEMIES, LAST, LONG_NIGHT, REGIONS, REGION_IDS } from "../content/world";
import type { BattleSetup, Left } from "./battle";
import { goalOf, HOLD, LEADS, type Lead } from "../content/goals";
import { BEACONS, monthOf, night, NODE, POTION } from "../content/guild";
import { fed } from "../content/gifts";
import { giftsOf } from "./gifts";
import { emberMax } from "./guild";
import { WORD } from "../content/keeper";
import { believed, comesOut, companion, household, keeperOf, others, seasoned } from "./keeper";
import { atFire, beacons, bright, glow, has, hillsLit, known } from "./lodge";
import { bondOf, BOND_FRIEND, levelOf } from "./people";
import { heardOf } from "./heard";
import { grown, takeIn, withThem } from "./passed";
import { chance, int, next, pick, weighted } from "./rng";
import { third } from "./rooms";
import { flame, isOpen, mayCall } from "./story";
import { OLD, veterans } from "./company";
import { VETERAN } from "../content/staff";
import { cameBack } from "./pleas";
import { gathered } from "./drawn";
import { ringTeam, sponsorFor, standsBy } from "./outside";
import { POWER_IDS } from "../content/powers";
import type { Adventurer, Debt, Game, Item, Quest, QuestKind, Rarity, RegionId } from "./types";

export const MAX_PARTY = 4;
export const SIEGE_PARTY = 6;
export const partyLimit = (g: Pick<Game, "tree">, q: Quest) => (q.kind === "siege" ? SIEGE_PARTY : has(g, "five") ? NODE.five : MAX_PARTY);

/** From here on nobody picks up what is only better than nothing. There are fewer things, and each is worth a look. */
export const SCARCE = 12;
export function makeItem(g: Game, rarity: Rarity, opts: { base?: string; tier?: number } = {}): Item {
  const pool = Object.keys(ITEMS).filter((k) => !!ITEMS[k].legendary === (rarity === "legendary"));
  const base = opts.base ?? pick(g, pool);
  const tier = opts.tier ?? Math.min(4, 1 + Math.floor((g.day + int(g, -4, 7)) / 15));
  const item: Item = { uid: `i${g.nextId++}`, base, rarity, tier: opts.tier ? tier : Math.max(1 + Math.floor(g.day / 20), tier) };
  if (RARITY[rarity].affix) {
    const slot = ITEMS[base].slot;
    item.affix = pick(g, Object.keys(AFFIXES).filter((a) => !AFFIXES[a].slots || AFFIXES[a].slots!.includes(slot)));
  }
  return item;
}
export const priceOf = (i: Item) => Math.round(RARITY[i.rarity].price * (0.7 + i.tier * 0.4) * (i.named ? 1.6 : 1));
export const sellPrice = (i: Item) => Math.round(priceOf(i) * 0.4);

export function newBanner(g: Game): string | undefined {
  const left = Object.keys(BANNERS).filter((b) => b !== "flame" && !g.banners.includes(b));
  if (!left.length) return undefined;
  const b = pick(g, left);
  g.banners.push(b);
  return b;
}

/** Quests are about this hard on a given day. The climb is steepest while there is most to learn. */
export const dayLevel = (day: number) => 1 + (Math.min(day, STEEP) - 1) * 0.285 + Math.max(0, day - STEEP) * 0.3;
const STEEP = 34;

function enemiesFor(g: Game, region: RegionId, level: number): string[] {
  const pool = REGIONS[region].pool;
  // The first levels are kind: a new house has two or three people and no gear.
  let budget = 8.4 + level * 0.55 - (level === 1 ? 2.4 : level === 2 ? 1.2 : 0) + next(g) * 2.4;
  const out: string[] = [];
  while (out.length < 7) {
    const can = pool.filter((e) => ENEMIES[e].cost <= budget && (level > 1 || ENEMIES[e].cost < 4));
    if (!can.length) break;
    const e = pick(g, can);
    out.push(e);
    budget -= ENEMIES[e].cost;
  }
  if (!out.some((e) => ENEMIES[e].row === "front")) out[0] = pool.find((e) => ENEMIES[e].row === "front") ?? out[0];
  return out;
}

/** Paid for once already. */
export const paidKey = (q: Pick<Quest, "kind" | "region" | "title">) => `paid:${titleKey(q.kind, q.region, q.title)}`;
export const titleKey = (kind: string, region: string, title: number) => `done:${kind === "delve" ? kind : region}:${title}`;
export function makeQuest(g: Game, region: RegionId, kind: QuestKind = "hunt", over: Partial<Quest> = {}): Quest {
  const r = REGIONS[region];
  const level = over.level ?? Math.max(1, Math.round(dayLevel(g.day) + pick(g, [-1, -0.5, 0, 0, 0.6, 1.2])));
  const far = int(g, r.days[0], r.days[1]);
  const days = far > 1 && has(g, "horses") ? far - NODE.horses : far;
  // Two notices with the same headline look like a mistake.
  const used = [...g.board, ...g.active].filter((x) => (kind === "delve" ? x.kind === kind : x.region === region && x.kind === kind)).map((x) => x.title);
  const titles = Array.from({ length: kind === "delve" ? 6 : r.titles }, (_, i) => i);
  const fresh = titles.filter((i) => !used.includes(i));
  // One they have not done yet, or else the one longest ago.
  const last = (i: number) => g.flags[titleKey(kind, region, i)] ?? 0;
  const pool = fresh.length ? fresh : titles;
  const old = Math.min(...pool.map(last));
  const title = pick(g, pool.filter((i) => last(i) === old));
  const hard = 1 + g.regions[region].threat / 250;
  const q: Quest = {
    id: `q${g.nextId++}`,
    kind,
    region,
    title,
    level,
    days,
    enemies: kind === "delve" ? [] : enemiesFor(g, region, level),
    gold: Math.round(((84 + Math.min(level, 10) * 17 + Math.max(0, level - 10) * 7) * (0.75 + far * 0.3) * hard * (has(g, "maps") ? 1 + NODE.maps.gold / 100 : 1) * (0.9 + next(g) * 0.25)) / 5) * 5,
    xp: Math.round(40 + level * 17),
    rep: 5 + Math.round(level * 1.6),
    expires: g.day + int(g, 3, 6) + (kind === "hunt" && third(g, "tower", 0) ? 3 : 0),
    seed: int(g, 1, 2 ** 30),
    party: [],
    posted: g.day,
    ...over,
  };
  if (kind === "hunt" && monthOf(g.day) >= HEAVY) for (const k of ["gold", "xp", "rep"] as const) q[k] = Math.round(q[k] * WEIGHT);
  // Whoever the notice is about is there.
  const goal = goalOf(q);
  if (goal?.k === "mark" && !q.enemies.includes(goal.enemy)) q.enemies = [goal.enemy, ...without(q.enemies, goal.enemy)];
  // A crowd that takes its orders from one of them does not have to be a crowd.
  if (kind === "hunt" && !goal && monthOf(g.day) >= FEWER) q.enemies.splice(5);
  if (kind === "delve") {
    g.flags.delved = monthOf(g.day);
    q.gold = 0;
    q.xp = Math.round(q.xp * 0.6);
    q.rep = Math.round(q.rep / 2);
  } else if (g.day > SCARCE) {
    // What is not lying about is in the purse.
    if (!q.loot && chance(g, 20 + level)) q.loot = chance(g, 60) ? "rare" : "uncommon";
    if (kind === "hunt") q.gold += 12 + level;
  } else if (!q.loot && chance(g, 28 + level * 3)) q.loot = chance(g, 18 + level * 2) ? "rare" : chance(g, 60) ? "uncommon" : "common";
  return q;
}

export const openRegions = (g: Game) => REGION_IDS.filter((r) => g.day >= REGIONS[r].from && !g.regions[r].lost);

export function boardSize(g: Game) {
  return 3 + Math.min(2, Math.floor(g.day / 20)) + (g.rooms.tower >= 2 ? 1 : 0) + (has(g, "maps") ? NODE.maps.notices : 0);
}

/** From this month on there are fewer notices, and each is worth more. */
export const HEAVY = 4;
const WEIGHT = 1.35;
/** The nearest are the easiest, and the Vale is the Vale. By the second they know what you are doing. */
const STEEPER = [-1, -0.5, 0, 0.5, 1, 2];
const SECOND = 1.5;
/** The nights on which the first star goes and the last, and with how many hills it begins. */
const STARS = { from: night(10, 2), to: night(13, 2), first: 2 };
/** For every star that goes there is a hill where they would like to have something instead. The worst country asks first, and one hill at a time. */
export function raiseHills(g: Game): RegionId[] {
  const due = Math.min(BEACONS.all, STARS.first + Math.floor(((g.day - STARS.from) * (BEACONS.all - STARS.first)) / (STARS.to - STARS.from)));
  const up = () => [...g.board, ...g.active].filter((q) => q.kind === "hill");
  const asks = REGION_IDS.filter((r) => !bright(g, r) && !up().some((q) => q.region === r)).sort((a, b) => g.regions[b].threat - g.regions[a].threat).slice(0, Math.max(0, due - beacons(g) - up().length));
  for (const r of asks) {
    const i = REGION_IDS.indexOf(r);
    const q = makeQuest(g, r, "hill", { title: hillsLit(g, r), level: Math.round(dayLevel(g.day) + STEEPER[i] + hillsLit(g, r) * SECOND), days: 1, expires: 999 });
    // They give what they have. It is not much.
    q.gold = Math.round(q.gold / 10) * 5;
    q.xp *= 2;
    g.board.push(q);
  }
  return asks;
}

export function refillBoard(g: Game) {
  // The first notice is always the same one: near, and small.
  if (g.day === 1) return void (g.board = [makeQuest(g, "marsh", "hunt", { level: 1, days: 1, title: 0, expires: 9, enemies: ["goblin", "goblin", "slinger"], gold: 110 })]);
  // Nobody asks about wolves any more.
  if (g.flags.beacons) {
    const asks = raiseHills(g);
    if (asks.length && g.report) g.report.asks = asks;
    return;
  }
  const calm = (r: RegionId) => (g.flags[`quiet:${r}`] ?? 0) > g.day;
  const open = openRegions(g).filter((r) => !calm(r));
  const plain = () => g.board.filter((q) => q.kind === "hunt" || q.kind === "delve");
  // After the first week a notice comes in most nights, and not a wall of them: there is always one you are glad of and one you have to let go.
  // Later they come three at a time, and none of them can wait: whoever is on the way to one of them is not at the other two.
  const heavy = monthOf(g.day) >= HEAVY;
  let come = g.day <= 7 ? 9 : (heavy ? (chance(g, AT_ONCE.chance) ? AT_ONCE.n : 0) : chance(g, 80) ? 1 : 0) + (chance(g, 10 + (has(g, "maps") ? 12 : 0) + (g.rooms.tower >= 2 ? 12 : 0)) ? 1 : 0);
  while (open.length && plain().length < boardSize(g) && come-- > 0) {
    const region = weighted(g, open, (r) => (15 + g.regions[r].threat) / (1 + g.board.filter((q) => q.region === r).length * 1.5));
    // Once a month at the most: there are only so many cellars.
    const delve = isOpen(g, "delve") && g.flags.delved !== monthOf(g.day) && !g.board.some((q) => q.kind === "delve") && chance(g, 30);
    const q = makeQuest(g, region, delve ? "delve" : "hunt");
    q.sponsor = sponsorFor(g, q);
    if (heavy && !delve) q.expires = Math.min(q.expires, g.day + AT_ONCE.keeps);
    g.board.push(q);
  }
  // There is always something a fresh or battered party could try.
  if ((g.day <= 7 || !plain().length) && !plain().some((q) => q.level <= dayLevel(g.day)) && open.length)
    g.board.push(makeQuest(g, open[0], "hunt", { level: Math.max(1, Math.floor(dayLevel(g.day)) - 1) }));
  // The notices go by the time of year. For a house that has fallen behind it Kirel finds something smaller, one at a time, or nobody there would go out again.
  const best = others(g).map(levelOf).sort((a, b) => b - a).slice(0, 4);
  const reach = best.length ? best.reduce((n, l) => n + l, 0) / best.length : 1;
  if (g.day > 7 && open.length && dayLevel(g.day) - reach >= BEHIND && !g.board.some((q) => q.kind === "hunt" && q.level <= reach + 1)) g.board.push(makeQuest(g, open[0], "hunt", { level: Math.round(reach), days: 1 }));
}
/** From the fourth month on: how often a bad night comes, how many notices there are on it, and how many nights they keep. */
const AT_ONCE = { chance: 26, n: 3, keeps: 1 };
/** So many levels under what the time of year asks for is behind. */
const BEHIND = 3;

export function bossQuest(g: Game, boss: string): Quest {
  const b = BOSSES[boss];
  return gathered(g, takeIn(g, makeQuest(g, b.region, "boss", { boss, level: b.level, enemies: ENEMIES[boss] ? [boss, ...b.guard] : [...b.guard], gold: b.gold, xp: 120 + b.level * 38, rep: 30 + b.level * 2, loot: BOSSES[boss].legendary ? "legendary" : "rare", days: 1, expires: 999 })));
}
/** Yours again, and the three who were with you, a good deal stronger than they were that night. */
export const fourFaces = (g: Game, level: number): Adventurer[] => {
  return [seasoned(structuredClone(keeperOf(g)), level), ...(["braneth", "kirel", "solira"] as const).map((c) => companion(c, level))].map((a) => ({ ...a, id: `face:${a.id}` }));
};

export function hollowQuest(g: Game, who: Adventurer, region: RegionId): Quest {
  // The first of them is one this house can face. After that it has been out there as long as the winter has, and it is not alone.
  const early = g.day <= 18;
  const level = early ? Math.max(2, Math.min(levelOf(who) + 1, Math.round(dayLevel(g.day) + 0.5))) : Math.round(dayLevel(g.day) + 2.5);
  return makeQuest(g, region, "hollow", { hollowId: who.id, level, enemies: early ? ["cultist", "hollow"] : ["cultist", "hollow", "hollow"], gold: 60, xp: 90 + level * 26, rep: 15, days: 1, expires: 999 });
}

export function reclaimQuest(g: Game, region: RegionId): Quest {
  const level = Math.round(dayLevel(g.day)) + 2;
  return makeQuest(g, region, "reclaim", { level, gold: 180 + level * 30, rep: 30, loot: "rare", expires: 999 });
}

export function taleQuest(g: Game, tale: string, hero: string): Quest {
  const t = CAST[tale].tale;
  // After the first weeks there is one more of them than there was.
  const enemies = g.day > 18 ? [...t.enemies, t.enemies[1]] : t.enemies;
  const level = Math.max(2, Math.round(dayLevel(g.day) + (g.day > 18 ? 2 : 1.4)));
  return makeQuest(g, t.region, "tale", { tale, hero, level, enemies, gold: 70 + level * 12, xp: 90 + level * 24, rep: 18, days: 1, expires: g.day + 9 });
}
/** It is still out there, it still has it, and it has not gone far. */
export function owedQuest(g: Game, owed: Debt): Quest {
  const level = Math.max(1, Math.round(dayLevel(g.day)));
  return { ...makeQuest(g, owed.region, "owed", { owed, level, gold: 40 + level * 10, xp: 60 + level * 20, rep: 12 + level, days: 1, expires: 999 }), loot: undefined };
}
/** Whatever got through comes for the hall itself, and whoever is home answers the door. */
export function raidQuest(g: Game, region: RegionId, party: string[]): Quest {
  // Everybody who is at home stands in the door, so what comes to it has to be worth all of them.
  const level = Math.max(2, Math.round(dayLevel(g.day) + 2));
  const q = makeQuest(g, region, "raid", { level, days: 0, gold: 60 + level * 16, xp: 60 + level * 18, rep: 14, loot: "uncommon", expires: g.day });
  return { ...q, party, started: g.day, arrives: g.day, enemies: q.enemies.slice(0, Math.max(2, Math.min(6, party.length + 2))) };
}
/** Men with a grievance: whoever has come for the head. */
export function bandQuest(g: Game, party: string[]): Quest {
  const q = raidQuest(g, "road", party);
  return { ...q, enemies: ["bandit", "crossbow", "brute", "bandit"].slice(0, Math.max(2, Math.min(4, party.length + 1))) };
}
/** The farm where you slept the night before. They would like you to stay again. */
export function houseQuest(g: Game, party: string[]): Quest {
  const q = raidQuest(g, "deep", party);
  return { ...q, title: 1, gold: 0, enemies: ["cultist", "hollow", "hollow"].slice(0, Math.max(1, party.length - 2)) };
}

export const LAST_LEVEL = 23;
export function siegeQuest(g: Game): Quest {
  return makeQuest(g, "deep", "siege", { level: LAST_LEVEL, enemies: ["hollow", "cultist", "hollow", "ghoul", "cultist"], days: 0, gold: 0, xp: 0, rep: 0, expires: 999 });
}

export const lostRegions = (g: Game) => REGION_IDS.filter((r) => g.regions[r].lost);
/** How strong the Long Night is, 1 being neither helped nor hurt by what you did. Above `WORN` the year weighs a third of what it does below it, or a bad autumn would have settled it. */
export const siegeStrength = (g: Game) => {
  const year = 1.5 + lostRegions(g).length * 0.05 - g.bosses.length * 0.03 + flame(g) * 0.02 - (g.flags.answered ? 0.08 : 0) - POWER_IDS.filter((p) => standsBy(g, p)).length * 0.04;
  return (year > WORN ? WORN + (year - WORN) * 0.3 : year) * (1 - dimmed(g) / 100);
};
const WORN = 1.05;
/** By how much what is in the leg makes the other side stronger on the last night, in every hundred. Told when it is over. */
export const harder = (g: Game) => Math.round(((fed(1 + flame(g)) * siegeStrength(g)) / (fed(1) * siegeStrength({ ...g, flags: { ...g.flags, flame: 0, byHand: 0 } })) - 1) * 100);
/** How much of whatever comes the fires hold off, in every hundred, and how much it would be with `level` beside one that has nobody. */
export const dimmed = (g: Game, level: number = BEACONS.alone) => (glow(g) + level - BEACONS.alone) * BEACONS.weakens * 100;


export const DIFFICULTY = {
  gentle: { tougher: 0.85, death: 18, gold: 1.15 },
  true: { tougher: 1, death: 35, gold: 1.08 },
  grim: { tougher: 1.17, death: 55, gold: 0.92 },
} as const;

/** How many of the dead there is room for along the fence. */
const GHOSTS = 8;
/** What the door can take. */
const DOOR = { raid: 45, siege: 330 };

/** Whoever stays inside on the last night keeps the fire up: one more ember for every two of them. */
export const insideEmbers = (g: Game, out: number) => Math.floor(Math.max(0, others(g).filter((a) => !atFire(a)).length - out) / 2);

/** From this month on, whoever runs leaves somebody behind to hold the road. */
const TOLL = 3;
/** The night the first star went. */
const STARLESS = STARS.from;
/** All of them but one of these. If there was none, whoever was last stays at home. */
export const without = (list: string[], e: string) => { const i = list.indexOf(e); return list.filter((_, k) => k !== (i < 0 ? list.length - 1 : i)); };

/** From this month on, one more of them is on the way when a fight begins. */
const HEARD_FROM = 3;
/** From these months on: one of them leads, and there are fewer of them. */
const LED = 4;
const FEWER = 7;
/** What the one in front has told the others. One thing at a time: not where the fight is about something else already. */
export const leadOf = (g: Game, q: Quest): Lead | undefined => (["hunt", "tale"].includes(q.kind) && !goalOf(q) && !q.guest && monthOf(g.day) >= LED ? LEADS[q.seed % LEADS.length] : undefined);
/** Somebody was there before yours, and did not come home. Money as often as not, and never what you have no room for. */
function leftAt(g: Game, q: Quest): Left {
  const what = (["chest", "bottle", "chest", "ember"] as const)[(q.seed >> 1) % 4];
  return (what === "bottle" && (!g.staff.braneth || (g.potions ?? 0) >= POTION.most)) || (what === "ember" && g.embers >= emberMax(g)) ? "chest" : what;
}
/** What there is in the box. */
export const boxOf = (q: Pick<Quest, "gold">) => Math.max(30, Math.round(q.gold / 15) * 5);
/** Out there, and not at your own door, in a ring, or under the cellar. */
export const inField = (q: Pick<Quest, "kind">) => !["siege", "raid", "tourney", "delve"].includes(q.kind);
export const tolls = (g: Pick<Game, "day">, q: Pick<Quest, "kind">) => inField(q) && monthOf(g.day) >= TOLL;
/** The same setup feeds the real fight and the odds shown before you commit. */
export function setupFor(g: Game, q: Quest, party: Adventurer[]): BattleSetup {
  if (q.through) party = party.map((a) => ({ ...a, through: true }));
  const base: BattleSetup = {
    seed: q.seed, level: q.level, region: q.kind === "siege" || q.kind === "raid" ? "siege" : q.region, enemies: q.enemies, party, guild: g,
    tougher: DIFFICULTY[g.difficulty].tougher * (q.boss ? 0.92 : g.totals.quests + g.totals.lost === 0 ? 0.8 : 1),
  };
  if (q.hollowId) {
    const h = g.hollows.find((a) => a.id === q.hollowId);
    if (h) base.hollows = [h];
  }
  if (q.boss === "fourFaces") base.hollows = fourFaces(g, q.level);
  const sworn = q.boss === "lucan" ? withThem(g, q) : undefined;
  if (sworn) Object.assign(base, { enemies: without(q.enemies, "crossbow"), hollows: [grown(sworn, q.level, "sworn")] });
  const heard = heardOf(g, q, party);
  if (heard) base.heard = { who: heard.who, how: heard.how, boss: q.boss };
  if (q.kind === "tourney") Object.assign(base, { hollows: ringTeam(g, q), watched: known(g, q.rival!) });
  if (q.kind === "raid" && q.region === "deep") base.hollows = household(q.level);
  if (q.kind === "raid") Object.assign(base, { noRecall: true, door: DOOR.raid + q.level * 5 });
  const field = inField(q);
  const goal = goalOf(q);
  if (goal?.k === "hold") {
    const now = Math.ceil(q.enemies.length * 0.6);
    Object.assign(base, { enemies: q.enemies.slice(0, now), hold: HOLD.rounds, due: HOLD.due, later: [{ enemies: q.enemies.slice(now) }, { enemies: q.enemies.slice(0, 2) }].filter((w) => w.enemies.length) });
  }
  if (goal?.k === "mark") Object.assign(base, { enemies: [goal.enemy, ...without(q.enemies, goal.enemy)], mark: 0 });
  if (goal?.k === "keep") base.keep = goal.what;
  // Nobody goes out without a light, once there is one. If they have somebody to look after already, it stays in the cart.
  else if (field && isOpen(g, "lantern")) base.lantern = true;
  // One thing more to think of, and never two: something was left there, or somebody has heard it. Where the fight is about something else already, neither.
  if (field && !goal && !q.boss && !q.hollowId && !q.guest) {
    if (q.seed % 2 && monthOf(g.day) >= HEARD_FROM && q.enemies.length > 2) base.more = true;
    else if (isOpen(g, "left")) base.left = leftAt(g, q);
  }
  base.lead = leadOf(g, q);
  if (q.owed) base.roused = party.filter((a) => bondOf(g, a.id, q.owed!.who) >= BOND_FRIEND).map((a) => a.id);
  // You have told them to come home, and nobody is left behind for that. Or it has to be done, and then nobody turns back.
  if (tolls(g, q) && !q.order) base.toll = true;
  if (q.order === "done") Object.assign(base, { noRecall: true, fired: believed(g) + 1 });
  if (q.through) base.through = true;
  if (field && g.day >= STARLESS && !bright(g, q.region)) base.dark = true;
  if (q.guest) {
    base.guest = "aeris";
    base.party = [...party, { ...companion("aeris", q.level), id: "aeris" }];
  }
  if (mayCall(g) && field) base.voice = true;
  if (q.kind === "siege") {
    base.tougher = DIFFICULTY[g.difficulty].tougher * siegeStrength(g);
    base.noRecall = true;
    base.door = Math.round(DOOR.siege + g.rooms.tower * 20);
    base.guild = { ...g, embers: g.embers + insideEmbers(g, party.length) };
    // The old party is there first. It is what they are for. And then whoever saw it from where they went.
    const old = veterans(g);
    const best = Math.max(1, ...others(g).map(levelOf));
    base.reserve = [...(old.length ? old : OLD.map((id) => companion(id, VETERAN[1]))), ...cameBack(g).map((a) => grown(a, best, "home")), ...others(g).filter((a) => !party.includes(a) && !atFire(a))];
    // Whoever you lost and never laid to rest comes with it.
    base.hollows = g.hollows.slice(0, 1);
    base.later = [
      { enemies: ["raider", "yeti", "frostWitch", "boneArcher", ...(g.drawn ?? [])], hollows: g.hollows.slice(1, 2) },
      { enemies: [LAST, "gazer", "hollow"], hollows: g.hollows.slice(2, 3) },
    ];
    // And then there is you, and you are inside.
    base.flame = 1 + flame(g);
    base.you = comesOut(g);
    base.gifts = giftsOf(g);
    const about = [...g.roster, ...g.hollows, ...base.reserve].map((a) => a.id);
    base.lost = g.fallen.filter((f) => f.cause !== "left" && f.day > 0 && !about.includes(f.who.id)).slice(-GHOSTS).map((f) => f.who);
  }
  return base;
}

/** What a job is about, whoever posts it, and however often. Nothing, if it is a notice like any other. */
const aboutOf = (q: Quest) => q.boss ?? q.tale ?? q.hollowId ?? (q.owed ? `owed:${q.owed.who}` : q.kind === "reclaim" || q.kind === "hill" ? `${q.kind}:${q.region}` : undefined);
/** They turned back from it on your word. For so many nights nobody goes there again. */
export const shutFor = (g: Pick<Game, "flags" | "day">, q: Quest) => { const k = aboutOf(q); return k ? Math.max(0, (g.flags[`shut:${k}`] ?? 0) - g.day) : 0; };
export const shut = (g: Game, q: Quest) => { const k = aboutOf(q); if (k) g.flags[`shut:${k}`] = g.day + WORD.shut; };
export const canSend = (g: Game, q: Quest) => q.kind === "siege" || (g.day + q.days < LONG_NIGHT && !shutFor(g, q));
