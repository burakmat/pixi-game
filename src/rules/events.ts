import { REGIONS } from "../content/world";
import { EVENTS, type Choice, type Effect, type EventDef, type Who } from "../content/events";
import { ORRIN } from "../content/cast";
import { others } from "./keeper";
import { atFire } from "./lodge";
import { addBond, bondOf, BOND_FRIEND, giveXp, LEVEL_XP, levelOf, POINTS_PER_LEVEL, newcomer, makeAdventurer, maxHp, ownMods, paired, partyMods, taint, totalStats, warm } from "./people";
import { bandQuest, houseQuest, makeItem, makeQuest, newBanner, raidQuest, raiseHills, taleQuest } from "./quests";
import { int, pick, shuffle, weighted } from "./rng";
import { SLOTS, type Adventurer, type Game, type Item, type Pending, type Quest, type RegionId, type StatKey } from "./types";
import { wish } from "./story";
import { COMPANY } from "../content/company";
import { please } from "./outside";
import { promise } from "./promises";
import { pleaOf } from "../content/pleas";
import { buryWith } from "./pleas";
import { MOODS } from "../content/promises";
import { CLASS, TRAITS } from "../content/people";
import { RARITY } from "../content/items";
import { answered, ASKED, takeEmber } from "./work";
import { emberMax, equip, log, robbed, rosterCap, turnHollow } from "./guild";

type EventPending = Extract<Pending, { t: "event" }>;
type DelvePending = Extract<Pending, { t: "delve" }>;

export interface EventResult {
  event: string;
  choice: number;
  win: boolean;
  roll?: { who: string; die: number; bonus: number; dc: number; stat: StatKey };
  /** What changed, for the screen to list. */
  changes: Change[];
  hero?: string;
  other?: string;
}
export interface Change {
  k: string;
  n?: number;
  who?: string;
  item?: Item;
  id?: string;
}

/** Whoever is in the house to be asked. The scenes are told to you, so none of them is about you. */
const home = (g: Game) => others(g).filter((a) => !a.questId);
export const partyOf = (g: Game, q: Quest) => q.party.map((id) => g.roster.find((a) => a.id === id)).filter((a): a is Adventurer => !!a);

function heroFor(g: Game, def: EventDef, from: Adventurer[]): Adventurer | undefined {
  const want = def.hero ?? "any";
  if (want === "strongest") return [...from].sort((a, b) => levelOf(b) - levelOf(a) || b.xp - a.xp)[0];
  const fit = from.filter((a) => {
    switch (want) {
      case "any": return true;
      case "wounded": return a.wounds > maxHp(a) * 0.3;
      case "unhappy": return a.loyalty < 28;
      case "tempted": return a.loyalty < 58 && a.quests > 1;
      case "touched": return a.corruption >= 30;
      case "drunk": return a.traits.includes("drunk");
      case "bonded": return from.some((b) => paired(a, b));
      default: return a.cls === want;
    }
  });
  return fit.length ? pick(g, fit) : undefined;
}

export function castEvent(g: Game, id: string, from: Adventurer[], questId?: string): EventPending | undefined {
  from = others({ roster: from });
  const def = EVENTS[id];
  const hero = heroFor(g, def, from);
  if (def.hero && !hero) return undefined;
  let other: Adventurer | undefined;
  if (def.two || def.hero === "bonded" || def.choices.some((c) => c.cls)) {
    const rest = shuffle(g, from.filter((a) => a !== hero));
    other = def.hero === "bonded" ? rest.find((x) => paired(hero!, x)) : rest[0];
    if (def.two && !other) return undefined;
  }
  return { t: "event", event: id, hero: hero?.id, other: other?.id, questId };
}

export function rollEvent(g: Game, at: "tavern" | "road", quest?: Quest): EventPending | undefined {
  const from = quest ? partyOf(g, quest) : home(g);
  if (!from.length) return undefined;
  const pool = shuffle(g, Object.keys(EVENTS).filter((id) => {
    const e = EVENTS[id];
    return e.at === at && (e.repeat || !g.seen.includes(id)) && g.day >= (e.from ?? 1) && g.day <= (e.to ?? 99) && (!e.needs || !!g.flags[e.needs]) && (!e.when || e.when(g)) && (!e.regions || (quest && e.regions.includes(quest.region))) && g.flags.lastEvent !== hash(id);
  }));
  while (pool.length) {
    const id = weighted(g, pool, (e) => (EVENTS[e].weight ?? 1) * (EVENTS[e].repeat ? 0.6 : 1));
    const cast = castEvent(g, id, from, quest?.id);
    if (cast) {
      g.seen.push(id);
      g.flags.lastEvent = hash(id);
      return cast;
    }
    pool.splice(pool.indexOf(id), 1);
  }
  return undefined;
}
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7);

export function delveRoom(g: Game, d: DelvePending) {
  const q = g.active.find((x) => x.id === d.questId)!;
  const rooms = Object.keys(EVENTS).filter((e) => EVENTS[e].at === "delve" && e !== "dHeart" && !d.seen.includes(e));
  // Not the same well twice, for as long as there is something down there that nobody has seen.
  const fresh = rooms.filter((e) => !g.seen.includes(e));
  d.event = d.depth >= 5 ? "dHeart" : pick(g, fresh.length ? fresh : rooms);
  d.seen.push(d.event);
  if (!g.seen.includes(d.event)) g.seen.push(d.event);
  d.hero = pick(g, partyOf(g, q)).id;
}

/** Where trouble comes from, when it comes to you. */
export const worstRegion = (g: Game): RegionId => (Object.keys(g.regions) as RegionId[]).filter((r) => r !== "deep" && g.day >= REGIONS[r].from).reduce((x, y) => (g.regions[y].threat > g.regions[x].threat ? y : x));

/** `m` is what they bring: only their own, or with what the banners and their friends add. */
export const checkBonus = (a: Adventurer, stat: StatKey, m = ownMods(a)) => {
  return Math.floor(totalStats(a, m)[stat] * 0.4) + (m.check ?? 0);
};
/** The same, for this moment and whoever is standing around them. */
export function bonusFor(g: Game, p: EventPending | DelvePending, a: Adventurer, stat: StatKey) {
  const q = p.questId ? g.active.find((x) => x.id === p.questId) : undefined;
  return checkBonus(a, stat, partyMods(a, q ? partyOf(g, q) : [a], g));
}
/** Away from home the best person for the job steps up. */
export function checker(g: Game, p: EventPending | DelvePending, stat: StatKey): Adventurer | undefined {
  const q = p.questId ? g.active.find((x) => x.id === p.questId) : undefined;
  const from = q ? partyOf(g, q) : others(g).filter((a) => a.id === p.hero);
  const pool = from.length ? from : home(g);
  // If the scene is about one of them, it is theirs to get right or wrong.
  const theirs = p.t === "event" && EVENTS[p.event].hero ? pool.find((a) => a.id === p.hero) : undefined;
  return theirs ?? [...pool].sort((a, b) => bonusFor(g, p, b, stat) - bonusFor(g, p, a, stat))[0];
}
export function checkDc(g: Game, p: EventPending | DelvePending, c: Choice): number {
  const q = p.questId ? g.active.find((x) => x.id === p.questId) : undefined;
  const level = q ? q.level : 1 + Math.floor(g.day / 9);
  return c.check!.dc + Math.floor(level * 0.9) + (p.t === "delve" ? (p.depth - 1) * 2 : 0);
}
export const checkOdds = (bonus: number, dc: number) => Math.max(5, Math.min(95, (21 + bonus - dc) * 5));

/** What only somebody in particular can do. */
export const asks = (c: Choice) => !!(c.race || c.trait || c.stat || c.deed);
/** Who that would be, and what it is about them. Never you: you have your own. */
export function opener(g: Game, p: EventPending | DelvePending, c: Choice): { who: Adventurer; why: string } | undefined {
  const q = p.questId ? g.active.find((x) => x.id === p.questId) : undefined;
  const from = q ? partyOf(g, q) : home(g);
  if (c.stat) {
    const [k, n] = c.stat;
    const who = from.filter((a) => a.stats[k] >= n).sort((x, y) => y.stats[k] - x.stats[k])[0];
    return who && { who, why: k };
  }
  // Whoever has most to pay it with.
  from.sort((x, y) => maxHp(y) - y.wounds - (maxHp(x) - x.wounds));
  for (const who of from) {
    const why = c.race ? (who.race === c.race ? c.race : undefined) : who.traits.find((x) => (c.trait ? c.trait.includes(x) : TRAITS[x]?.earned === c.deed));
    if (why) return { who, why };
  }
  return undefined;
}
/** Deeper rooms pay more and hurt more. */
const depthOf = (g: Game, p: EventPending | DelvePending) => (p.t === "delve" ? 1 + (p.depth - 1) * 0.3 + (g.active.find((x) => x.id === p.questId)?.level ?? 1) * 0.12 : 1);
const soak = (a: Adventurer, n: number) => (n > 0 ? n * Math.max(0.1, 1 + (ownMods(a).corruptPct ?? 0) / 100) : n);
/** What it takes, before it is taken. */
export function askCost(g: Game, p: EventPending | DelvePending, c: Choice, who: Adventurer): { k: string; n: number }[] {
  return c.win.flatMap((e): { k: string; n: number }[] =>
    e.k === "wound" && e.n > 0 ? [{ k: e.k, n: Math.round(e.n * Math.min(1.8, depthOf(g, p))) }]
    : e.k === "corruption" && e.n > 0 ? [{ k: e.k, n: Math.round(soak(who, e.n)) }]
    : (e.k === "loyalty" || e.k === "rep") && e.n < 0 ? [{ k: e.k, n: -e.n }]
    : e.k === "days" && e.n > 0 ? [{ k: e.k, n: e.n }] : []);
}
export function choiceOpen(g: Game, p: EventPending | DelvePending, c: Choice): boolean {
  if ((c.needs && !g.flags[c.needs]) || c.unless?.some((f) => g.flags[f])) return false;
  if ((c.gold ?? 0) > g.gold || (c.embers ?? 0) > g.embers) return false;
  if (asks(c) && !opener(g, p, c)) return false;
  // With nobody home there is nobody to try it.
  if (c.check && !checker(g, p, c.check.stat)) return false;
  if (c.cls) {
    const q = p.questId ? g.active.find((x) => x.id === p.questId) : undefined;
    if (!(q ? partyOf(g, q) : home(g)).some((a) => a.cls === c.cls && a.id !== p.hero)) return false;
  }
  return true;
}

export function resolveEvent(g: Game, index: number): EventResult | undefined {
  const p = g.pending[0];
  if (!p || (p.t !== "event" && p.t !== "delve")) return undefined;
  const c = EVENTS[p.event].choices[index];
  if (!c || !choiceOpen(g, p, c)) return undefined;
  const result: EventResult = { event: p.event, choice: index, win: true, changes: [], hero: p.hero, other: p.t === "event" ? p.other : undefined };
  if (c.gold) spend(g, c.gold, result);
  if (c.embers) {
    g.embers -= c.embers;
    result.changes.push({ k: "embers", n: -c.embers });
  }
  if (asks(c)) result.hero = p.hero = opener(g, p, c)!.who.id;
  if (c.check) {
    const who = checker(g, p, c.check.stat)!;
    const die = int(g, 1, 20);
    const bonus = bonusFor(g, p, who, c.check.stat);
    const dc = checkDc(g, p, c);
    result.roll = { who: who.id, die, bonus, dc, stat: c.check.stat };
    result.win = die === 20 || (die !== 1 && die + bonus >= dc);
    // Whoever tried it is the one it happens to, unless it is about somebody who is not here to try.
    if (!c.win.some((e) => e.k === "redeem")) result.hero = p.hero = who.id;
  }
  const effects = result.win ? c.win : (c.lose ?? []);
  // Somebody may remember which it was: "did:ledgerBook.1". Read by `story.echo` in the locale.
  g.flags[`did:${p.event}.${index + 1}`] = g.day;
  if (p.t === "event") g.pending.shift();
  // Whatever they asked of you, it is on them from now on, wherever they go with it.
  const plea = pleaOf(p.event);
  const asked = plea && g.roster.find((a) => a.id === p.hero);
  if (asked) asked.word = { k: plea, yes: index === 0, day: g.day };
  for (const e of effects) apply(g, p, e, result);
  if (asked && g.roster.includes(asked)) {
    asked.wounds = Math.min(asked.wounds, maxHp(asked) - 1);
    result.changes.push({ k: "heed", who: asked.name });
  }
  for (const id of EVENTS[p.event].opens ?? []) if (!g.flags[`open:${id}`]) {
    g.flags[`open:${id}`] = 1;
    result.changes.push({ k: "open", id });
    if (id === "delve") g.board.push(makeQuest(g, "marsh", "delve"));
  }
  for (const id of EVENTS[p.event].brings ?? []) if (!g.staff[id]) {
    g.staff[id] = 1;
    if (id === "braneth") g.potions = 1;
    g.flags[`here:${id}`] = 1;
    result.changes.push({ k: "joins", who: COMPANY[id].name });
    log(g, "came", { name: COMPANY[id].name });
  }
  for (const id of EVENTS[p.event].clues ?? []) if (!g.flags[`clue:${id}`]) {
    g.flags[`clue:${id}`] = g.day;
    result.changes.push({ k: "clue", id });
  }
  // How their own story ended is remembered, for one line on another night.
  if (p.event.endsWith("End")) {
    g.flags[`end:${p.event.slice(0, -3)}`] = index + 1;
    const a = g.roster.find((x) => x.id === p.hero);
    if (a) a.ended = index ? 2 : 1;
  }
  if (ASKED.includes(p.event)) answered(g);
  // "Not now" is not "no". They will find another evening.
  if (p.event.endsWith("Ask") && index === 1) {
    g.seen = g.seen.filter((x) => x !== p.event);
    g.flags[`said:${p.event.slice(0, -3)}`] = g.day + 2;
  }
  dropEarlyArrivals(g);
  if (p.t === "delve") {
    p.event = "";
    const q = g.active.find((x) => x.id === p.questId)!;
    if (partyOf(g, q).some((a) => a.wounds >= maxHp(a) - 1)) g.flags.delveHurt = 1;
  }
  return result;
}

/** A road event can add a day, so a fight queued behind it may not be due any more. Nor is a scene about someone who has just left. */
function dropEarlyArrivals(g: Game) {
  g.pending = g.pending.filter((p) => {
    if (p.t === "event" && p.hero && (EVENTS[p.event].at === "tavern" || ASKED.includes(p.event))) return g.roster.some((a) => a.id === p.hero);
    if (p.t !== "battle" && !(p.t === "delve" && p.event)) return true;
    const q = g.active.find((x) => x.id === p.questId);
    return !q || q.kind === "siege" || g.day >= q.arrives!;
  });
}

/** What the one it is about had in their hand. */
const theirs = (g: Game, p: EventPending | DelvePending) => { const f = g.fallen.find((x) => x.who.id === p.hero); return g.stash.find((i) => i.uid === f?.weapon); };
function spend(g: Game, n: number, r: EventResult) {
  g.gold -= n;
  r.changes.push({ k: "gold", n: -n });
}

function people(g: Game, p: EventPending | DelvePending, who: Who): Adventurer[] {
  if (who === "all") return others(g).filter((a) => !atFire(a));
  if (who === "party") {
    const q = p.questId ? g.active.find((x) => x.id === p.questId) : undefined;
    return q ? partyOf(g, q) : others(g).filter((a) => a.id === p.hero);
  }
  const id = who === "hero" ? p.hero : p.t === "event" ? p.other : undefined;
  return others(g).filter((a) => a.id === id);
}

function apply(g: Game, p: EventPending | DelvePending, e: Effect, r: EventResult) {
  const quest = p.questId ? g.active.find((x) => x.id === p.questId) : undefined;
  const deep = depthOf(g, p);
  switch (e.k) {
    case "gold": {
      const n = Math.round(e.n * deep * (p.t === "event" && e.n > 0 ? 1 + g.day / 30 : 1));
      if (p.t === "delve") p.gold = Math.max(0, p.gold + n);
      else g.gold = Math.max(0, g.gold + n);
      r.changes.push({ k: p.t === "delve" ? "pot" : "gold", n });
      break;
    }
    // A loan is a flat sum: it does not grow with the days like found gold does.
    case "loan": g.gold = Math.max(0, g.gold + e.n); r.changes.push({ k: "gold", n: e.n }); break;
    case "embers": {
      const n = Math.max(0, Math.min(e.n, emberMax(g) - g.embers));
      g.embers += n;
      if (n) r.changes.push({ k: "embers", n });
      break;
    }
    case "rep": g.rep = Math.max(0, g.rep + e.n); r.changes.push({ k: "rep", n: e.n }); break;
    case "days": if (quest) { quest.arrives = (quest.arrives ?? g.day) + e.n; r.changes.push({ k: "days", n: e.n }); } break;
    case "threat": {
      const id: RegionId | undefined = e.region ?? quest?.region;
      if (!id) break;
      const region = g.regions[id];
      region.threat = Math.max(0, Math.min(99, region.threat + e.n));
      r.changes.push({ k: "threat", n: e.n, id });
      break;
    }
    case "loyalty":
      for (const a of people(g, p, e.who)) warm(a, e.n);
      r.changes.push({ k: "loyalty", n: e.n, who: nameFor(g, p, e.who) });
      break;
    case "corruption": {
      const all = people(g, p, e.who);
      // One person's is said as it was. Among several it is what there was of it in the room.
      const n = all.length === 1 ? Math.round(soak(all[0], e.n)) : e.n;
      for (const a of all) taint(a, a.corruption + soak(a, e.n));
      r.changes.push({ k: "corruption", n, who: nameFor(g, p, e.who) });
      break;
    }
    case "wound":
      for (const a of people(g, p, e.who)) a.wounds = Math.max(0, Math.min(maxHp(a) - 1, a.wounds + Math.round((maxHp(a) * e.n * Math.min(1.8, deep)) / 100)));
      r.changes.push({ k: "wound", n: Math.round(e.n * Math.min(1.8, deep)), who: nameFor(g, p, e.who) });
      break;
    case "xp": {
      const n = Math.round(e.n * (1 + g.day / 24));
      for (const a of people(g, p, e.who)) giveXp(a, n);
      r.changes.push({ k: "xp", n, who: nameFor(g, p, e.who) });
      break;
    }
    case "bond": {
      const group = e.who === "party" || e.who === "all" ? people(g, p, e.who) : [...people(g, p, "hero"), ...people(g, p, "other")];
      for (const a of group) for (const b of group) if (a.id < b.id) addBond(g, a.id, b.id, e.n);
      if (group.length > 1) r.changes.push({ k: "bond", n: e.n });
      break;
    }
    case "trait":
      for (const a of people(g, p, e.who)) if (!a.traits.includes(e.trait)) {
        a.traits.push(e.trait);
        r.changes.push({ k: "trait", id: e.trait, who: a.name });
      }
      break;
    case "item": {
      const item = makeItem(g, e.rarity);
      if (p.t === "delve") p.items.push(item);
      else g.stash.push(item);
      r.changes.push({ k: "item", item });
      break;
    }
    case "banner": {
      if (e.id && !g.banners.includes(e.id)) g.banners.push(e.id);
      const b = e.id ?? newBanner(g);
      if (b) r.changes.push({ k: "banner", id: b });
      break;
    }
    case "recruit": {
      if (!e.named && others(g).length >= rosterCap(g)) {
        g.rep += 8;
        r.changes.push({ k: "full" }, { k: "rep", n: 8 });
        break;
      }
      const want = { cls: e.cls, level: Math.min(LEVEL_XP.length - 2, 1 + Math.floor(g.day / 9)) + (e.up ?? 0), quality: 1 };
      // Nineteen, hardly any beard, and black to the hairline.
      const a = e.named ? { ...makeAdventurer(g, { ...want, race: "human" }), name: e.named, look: ORRIN, traits: ["ironwill"], corruption: 45 } : newcomer(g, want);
      a.loyalty = 65;
      a.joined = g.day;
      g.roster.push(a);
      r.changes.push({ k: "recruit", who: a.name, id: a.id });
      log(g, "joined", { name: a.name });
      break;
    }
    case "stat":
      for (const a of e.cls ? others(g).filter((x) => x.cls === e.cls && !atFire(x)) : people(g, p, "hero")) {
        const key = e.stat === "main" ? CLASS[a.cls].main : e.stat;
        a.stats[key] = Math.max(1, a.stats[key] + e.n);
        if (!e.cls) r.changes.push({ k: "stat", n: e.n, id: key, who: a.name });
      }
      if (e.cls) r.changes.push({ k: "stat", n: e.n, id: e.stat, who: `@${e.cls}` });
      break;
    case "level":
      for (const a of e.cls ? others(g).filter((x) => x.cls === e.cls && !atFire(x)) : people(g, p, "hero")) {
        const next = LEVEL_XP[levelOf(a)];
        if (next === undefined) continue;
        a.xp = Math.max(next, a.xp);
        a.points += POINTS_PER_LEVEL;
        r.changes.push({ k: "level", who: a.name });
      }
      break;
    case "die":
      for (const a of people(g, p, "hero")) {
        g.roster = g.roster.filter((x) => x !== a);
        const kept = buryWith(a);
        g.stash.push(...Object.values(a.gear).filter((i): i is Item => !!i));
        g.fallen.push({ who: { ...a, gear: kept }, day: g.day, cause: "battle", region: "road" });
        for (const b of others(g)) if (bondOf(g, a.id, b.id) >= BOND_FRIEND) b.loyalty = clamp(b.loyalty - 8);
        r.changes.push({ k: "died", who: a.name });
        log(g, "fell", { name: a.name, region: "road" });
      }
      break;
    case "gift": {
      const item = makeItem(g, "legendary", { base: e.base });
      g.stash.push(item);
      r.changes.push({ k: "item", item });
      break;
    }
    case "lose": {
      g.stash = g.stash.filter((i) => i.base !== e.base);
      for (const a of g.roster) for (const slot of SLOTS) if (a.gear[slot]?.base === e.base) delete a.gear[slot];
      r.changes.push({ k: "lost", id: e.base });
      break;
    }
    case "bury": {
      const i = theirs(g, p);
      if (i) g.stash = g.stash.filter((x) => x !== i);
      break;
    }
    case "inherit": {
      const i = theirs(g, p);
      const to = people(g, p, "other")[0];
      if (!i || !to || !equip(g, to.id, i.uid)) break;
      if (!to.traits.includes("vengeful")) to.traits.push("vengeful");
      r.changes.push({ k: "item", item: i }, { k: "trait", who: to.name, id: "vengeful" });
      break;
    }
    case "forge": {
      // The three you would miss least, and something better than the best of them.
      const three = g.stash.filter((i) => i.rarity !== "legendary" && !i.named).sort((a, b) => RARITY[a.rarity].price * a.tier - RARITY[b.rarity].price * b.tier).slice(0, 3);
      g.stash = g.stash.filter((i) => !three.includes(i));
      const item = makeItem(g, three.some((i) => i.rarity !== "common") ? "rare" : "uncommon", { tier: Math.min(4, Math.max(1, ...three.map((i) => i.tier)) + 1) });
      g.stash.push(item);
      r.changes.push({ k: "item", item });
      break;
    }
    case "promise":
      if (promise(g, e.id)) r.changes.push({ k: "promise", id: e.id });
      break;
    case "mood":
      g.mood = { id: e.id, until: g.day + MOODS[e.id] - 1 };
      r.changes.push({ k: "mood", id: e.id, n: MOODS[e.id] });
      break;
    case "leave":
      for (const a of people(g, p, "hero")) {
        g.roster = g.roster.filter((x) => x !== a);
        g.fallen.push({ who: { ...a, gear: {} }, day: g.day, cause: "left" });
        g.stash.push(...Object.values(a.gear).filter((i): i is Item => !!i));
        r.changes.push({ k: "left", who: a.name });
        log(g, pleaOf(p.event) ? "dismissed" : "left", { name: a.name });
      }
      break;
    case "poach":
      // They take their gear with them. You will see it again in the ring.
      for (const a of people(g, p, "hero")) {
        g.roster = g.roster.filter((x) => x !== a);
        g.fallen.push({ who: a, day: g.day, cause: "left" });
        g.flags[`wolf:${a.id}`] = 1;
        g.rivals.wolf += 12;
        r.changes.push({ k: "poached", who: a.name });
        log(g, "poached", { name: a.name });
      }
      break;
    case "word": r.changes.push({ k: "word", who: e.name }); break;
    case "favor":
      please(g, e.who, e.n);
      r.changes.push({ k: "favor", n: e.n, id: e.who });
      break;
    case "turn":
      for (const a of people(g, p, "hero")) {
        turnHollow(g, a);
        r.changes.push({ k: "turned", who: a.name });
      }
      break;
    case "hold":
      for (const a of people(g, p, "hero")) {
        a.corruption = 55;
        if (!a.traits.includes("hearthsworn")) a.traits.push("hearthsworn");
        a.loyalty = clamp(a.loyalty + 30);
        r.changes.push({ k: "trait", id: "hearthsworn", who: a.name });
        log(g, "held", { name: a.name });
      }
      break;
    case "redeem": {
      const f = g.fallen.findLast((x) => x.who.id === p.hero);
      if (!f) break;
      const a: Adventurer = { ...f.who, corruption: 35, loyalty: 90, wounds: Math.round(maxHp(f.who) * 0.6), questId: undefined, gear: { ...f.who.gear } };
      a.traits = [...a.traits.filter((t) => t !== "touched"), "hearthsworn"].filter((t, i, l) => l.indexOf(t) === i);
      g.fallen = g.fallen.filter((x) => x !== f);
      g.roster.push(a);
      r.changes.push({ k: "returned", who: a.name });
      log(g, "returned", { name: a.name });
      break;
    }
    case "raid": {
      // You are behind the door, and they are in front of it. With nobody in front there is no fight, only a bill.
      const here = home(g);
      if (!here.length) {
        r.changes.push({ k: "gold", n: -robbed(g) });
        break;
      }
      const able = here.filter((a) => a.wounds < maxHp(a) * 0.75).sort((a, b) => levelOf(b) - levelOf(a)).slice(0, 5);
      const party = able.length ? able : here.slice(0, 5);
      const q = e.house ? houseQuest(g, party.map((a) => a.id)) : e.band ? bandQuest(g, party.map((a) => a.id)) : raidQuest(g, worstRegion(g), party.map((a) => a.id));
      for (const a of party) a.questId = q.id;
      g.active.push(q);
      g.pending.unshift({ t: "battle", questId: q.id });
      break;
    }
    case "wish":
      if (e.id === "quiet") {
        const id = worstRegion(g);
        g.regions[id].threat = Math.max(0, g.regions[id].threat - 15);
        g.flags[`quiet:${id}`] = g.day + 8;
        g.board = g.board.filter((q) => q.region !== id || q.kind !== "hunt");
        r.changes.push({ k: "quiet", id });
      } else if (e.id === "raise") r.changes.push({ k: "raised", who: g.fallen.findLast((f) => f.who.id === p.hero)?.who.name });
      else if (e.id === "lighten") r.changes.push({ k: "lightened" });
      wish(g, e.id, p.hero);
      r.changes.push({ k: "flame" });
      log(g, "wish");
      break;
    // It was late last night. What it costs is this evening.
    case "hand": r.changes.push({ k: "embers", n: 1 }, { k: "flame" }, { k: "abed" }); takeEmber(g, g.day); break;
    case "refuses":
      for (const a of people(g, p, "hero")) {
        a.refuses = true;
        r.changes.push({ k: "refuses", who: a.name });
      }
      break;
    case "unheard":
      g.flags.word = (g.flags.word ?? 0) - e.n;
      r.changes.push({ k: "unheard" });
      break;
    case "flame":
      g.flags.flame = (g.flags.flame ?? 0) + 1;
      r.changes.push({ k: "flame" });
      break;
    case "walk": g.board.unshift(makeQuest(g, "wood", "hunt", { guest: true, days: 1, expires: g.day + 3, loot: "rare" })); break;
    case "tale": g.board.unshift(taleQuest(g, e.tale, p.hero!)); break;
    case "ending":
      g.over = { win: true, reason: "siege", day: g.day, ending: e.ending };
      log(g, `won_${e.ending}`, { guild: g.guild });
      break;
    case "follow": g.flags[`follow:${e.event}`] = g.day + e.days; break;
    case "flag":
      g.flags[e.flag] = 1;
      if (e.flag === "beacons") raiseHills(g);
      break;
    case "unflag": delete g.flags[e.flag]; break;
  }
}
const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));
const nameFor = (g: Game, p: EventPending | DelvePending, who: Who) => (who === "hero" || who === "other" ? people(g, p, who)[0]?.name : who === "all" ? "@all" : "@party");
