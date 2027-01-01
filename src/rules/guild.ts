import { BANNERS, ITEMS } from "../content/items";
import { PATHS } from "../content/paths";
import { SKILL_TREE } from "../content/people";
import { ROOMS } from "../content/world";
import { AGENT, NODE, REP_LEVELS } from "../content/guild";
import { PAST } from "../content/keeper";
import { originOf, others } from "./keeper";
import { gave, keptBy } from "./pleas";
import { guildLevel, has } from "./lodge";
import { SCOUT, TEACHER, TRADER } from "../content/staff";
import { rankOf } from "./company";
import { openDeep, turnsOf } from "./kit";
import { log } from "./log";
import { standsBy } from "./outside";
import { autoSpend, hireCost, levelOf, maxHp, openPath, openSkillTier, POINTS_PER_LEVEL, raise } from "./people";
import { hollowQuest, makeItem, priceOf, SCARCE, sellPrice } from "./quests";
import { third } from "./rooms";
import { chance } from "./rng";
import { isOpen } from "./story";
import { kindOf, type Adventurer, type Game, type Item, type RegionId, type RoomId, type Slot, type StatKey } from "./types";

export { REP_LEVELS };
export { guildLevel };
/** Beds, for everybody but you. The same sum is in content/events.ts, under `room`. */
export const rosterCap = (g: Pick<Game, "rep" | "tree">) => 5 + Math.min(6, guildLevel(g)) + (has(g, "rest") ? NODE.rest.beds : 0);
export const bannerSlots = (g: Game) => 1 + Math.floor(Math.min(6, guildLevel(g)) / 2);
export { log };
export const emberMax = (g: Pick<Game, "rooms" | "flags" | "favor" | "tree">) => 3 + g.rooms.hearth + (has(g, "coals") ? NODE.coals : 0) + (standsBy(g, "college") ? 1 : 0) + (g.flags["origin:lamplighter"] ? PAST.lamplighter.embers : 0);

export function turnHollow(g: Game, a: Adventurer, region: RegionId = "deep") {
  g.roster = g.roster.filter((x) => x !== a);
  const who = { ...a, questId: undefined, wounds: 0, corruption: 100 };
  g.hollows.push(who);
  g.fallen.push({ who: { ...who, gear: {} }, day: g.day, cause: "hollow", region });
  g.flags[`hollow:${a.id}`] = g.day + 3;
  log(g, "turned", { name: a.name });
}
export function hollowsStir(g: Game) {
  for (const h of g.hollows) {
    if ((g.flags[`hollow:${h.id}`] ?? 0) > g.day || g.board.some((q) => q.hollowId === h.id) || g.active.some((q) => q.hollowId === h.id)) continue;
    const region = g.fallen.findLast((f) => f.who.id === h.id)?.region ?? "deep";
    g.board.unshift(hollowQuest(g, h, region));
  }
}

/** Whoever this is about. Never you: there is nothing about you to be fitted out, taught or mended. */
const find = (g: Game, id: string) => others(g).find((a) => a.id === id);

/** Aeris stands the first one a drink. After that Kirel does the talking. */
export const askingPrice = (g: Game, a: Adventurer) => (isOpen(g, "board") && !g.flags.freeBed ? Math.round(hireCost(a) * (a.from ? AGENT.fee : 1) * (1 - SCOUT.haggle[rankOf(g, "kirel")] / 100)) : 0);
/** Mavren stands at the counter for you, both ways. */
export const shopPrice = (g: Game, i: Item) => Math.round(priceOf(i) * (1 - TRADER.off[rankOf(g, "mavren")] / 100));
export const saleValue = (g: Game, i: Item) => Math.round(sellPrice(i) * (1 + TRADER.sells[rankOf(g, "mavren")] / 100));
export function hire(g: Game, id: string): boolean {
  const a = g.candidates.find((c) => c.id === id);
  if (!a || !isOpen(g, "bar") || g.gold < askingPrice(g, a) || others(g).length >= rosterCap(g)) return false;
  g.gold -= askingPrice(g, a);
  delete g.flags.freeBed;
  if (!isOpen(g, "board")) g.pending.push({ t: "event", event: "theBoard" });
  g.candidates = g.candidates.filter((c) => c !== a);
  a.joined = g.day;
  if (a.from) {
    g.flags[`took:${a.name}`] = 1;
    g.rivals[a.from] = Math.max(0, g.rivals[a.from] - 10);
    delete a.from;
    delete a.back;
  }
  g.roster.push(a);
  log(g, "joined", { name: a.name });
  return true;
}

/** They came to the door, and there was nobody in front of it. */
export function robbed(g: Game): number {
  const taken = Math.round(g.gold * 0.25);
  g.gold -= taken;
  log(g, "robbed");
  return taken;
}

export function dismiss(g: Game, id: string): boolean {
  const a = find(g, id);
  if (!a || a.questId) return false;
  // Whatever was agreed on, it was agreed on with one of yours.
  for (const i of Object.values(a.gear)) if (i) g.stash.push(i);
  g.roster = g.roster.filter((x) => x !== a);
  g.fallen.push({ who: { ...a, gear: {} }, day: g.day, cause: "left" });
  log(g, "dismissed", { name: a.name });
  return true;
}

export const canWear = (a: Adventurer, i: Item) => !ITEMS[i.base].classes || ITEMS[i.base].classes!.includes(a.cls);

export function equip(g: Game, id: string, uid: string, into?: Slot): boolean {
  const a = find(g, id);
  const item = g.stash.find((i) => i.uid === uid);
  if (!a || !item || a.questId || !canWear(a, item)) return false;
  const kind = ITEMS[item.base].slot;
  if (into && kindOf(into) !== kind) return false;
  const slot: Slot = into ?? (kind === "trinket" && a.gear.trinket && !a.gear.trinket2 ? "trinket2" : kind);
  if (keptBy(a, slot)) return false;
  unequip(g, id, slot);
  g.stash = g.stash.filter((i) => i !== item);
  a.gear[slot] = item;
  return true;
}
export function unequip(g: Game, id: string, slot: Slot): boolean {
  const a = find(g, id);
  const item = a?.gear[slot];
  if (!a || !item || a.questId || keptBy(a, slot)) return false;
  delete a.gear[slot];
  g.stash.push(item);
  return true;
}
export function sell(g: Game, uid: string): boolean {
  const item = g.stash.find((i) => i.uid === uid);
  if (!item || ITEMS[item.base].keep) return false;
  g.stash = g.stash.filter((i) => i !== item);
  g.gold += saleValue(g, item);
  return true;
}
export function buy(g: Game, uid: string): boolean {
  const item = g.shop.find((i) => i.uid === uid);
  if (!item || g.gold < shopPrice(g, item)) return false;
  g.gold -= shopPrice(g, item);
  g.shop = g.shop.filter((i) => i !== item);
  g.stash.push(item);
  return true;
}
export const temperCost = (i: Item) => Math.round(40 * i.tier * (i.rarity === "rare" ? 1.6 : i.rarity === "uncommon" ? 1.25 : 1));
export const canTemper = (g: Game, i: Item) => i.rarity !== "legendary" && i.tier < Math.min(4, 1 + g.rooms.forge) + (third(g, "forge", 0) ? 1 : 0);
export function temper(g: Game, uid: string): boolean {
  const item = [...g.stash, ...g.roster.flatMap((a) => Object.values(a.gear))].find((i) => i?.uid === uid);
  if (!item || !canTemper(g, item) || g.gold < temperCost(item)) return false;
  g.gold -= temperCost(item);
  item.tier++;
  return true;
}

export function spendPoint(g: Game, id: string, stat: StatKey): boolean {
  const a = find(g, id);
  if (!a || !raise(a, stat)) return false;
  a.way = [...(a.way ?? []), stat].slice(-POINTS_PER_LEVEL);
  return true;
}
export function learn(g: Game, id: string, skill: string): boolean {
  const a = find(g, id);
  const tier = a && openSkillTier(a);
  if (!a || tier === undefined || !SKILL_TREE[a.cls][tier].includes(skill)) return false;
  a.skills.push(skill);
  return true;
}
export function takePath(g: Game, id: string, path: string): boolean {
  const a = find(g, id);
  const way = a && openPath(a)?.find((p) => p === path);
  if (!way) return false;
  a.path = way;
  return true;
}
/** They have done it a thousand times, and now it is theirs. */
export function deepen(g: Game, id: string, move: string): boolean {
  const a = find(g, id);
  if (!a || !openDeep(a)?.includes(move)) return false;
  (a.deep ??= []).push(move);
  return true;
}
/** From here on there is nothing new to take, and what was taken can be tried the other way: one thing a night in the whole house, for nothing. */
export const TURN_LEVEL = 10;
/** Which of their choices that would be, and what it would put in its place. */
function otherWay(a: Adventurer, to: string): { what: string; put(): void } | undefined {
  const skill = SKILL_TREE[a.cls].findIndex((two, i) => a.skills[i] && a.skills[i] !== to && two.includes(to));
  if (skill >= 0) return { what: `skill${skill}`, put: () => { a.skills[skill] = to; } };
  const path = a.path && a.path !== to && PATHS[a.cls].find((p) => p === to);
  if (path) return { what: "path", put: () => { a.path = path; } };
  const deep = (a.deep ?? []).findIndex((d, i) => d !== to && turnsOf(a, i).includes(to));
  return deep >= 0 ? { what: `deep${deep}`, put: () => { a.deep![deep] = to; } } : undefined;
}
/** Whoever did it tonight. The same choice can still be turned back until morning. */
export const turnedTonight = (g: Pick<Game, "roster" | "day">) => g.roster.find((a) => a.turned?.day === g.day);
export function mayTurn(g: Game, a: Adventurer, to: string): boolean {
  const way = levelOf(a) >= TURN_LEVEL && !a.questId ? otherWay(a, to) : undefined;
  const done = turnedTonight(g);
  return !!way && (!done || (done === a && a.turned!.what === way.what));
}
export function turnRound(g: Game, id: string, to: string): boolean {
  const a = find(g, id);
  if (!a || !mayTurn(g, a, to)) return false;
  const way = otherWay(a, to)!;
  way.put();
  a.turned = { what: way.what, day: g.day };
  // Some of it was health they do not have any more.
  a.wounds = Math.min(a.wounds, maxHp(a) - 1);
  return true;
}
/** Worth more than what they have on. That is all anybody asks who has to choose for ten others. */
const better = (a: Adventurer, i: Item): Slot | undefined => {
  const kind = ITEMS[i.base].slot;
  if (a.questId || ITEMS[i.base].hand || !canWear(a, i)) return undefined;
  const slots: Slot[] = kind === "trinket" ? ["trinket", "trinket2"] : [kind as Slot];
  const slot = slots.find((k) => !a.gear[k]) ?? slots.reduce((x, y) => (priceOf(a.gear[y]!) < priceOf(a.gear[x]!) ? y : x));
  if (keptBy(a, slot)) return undefined;
  return !a.gear[slot] || priceOf(i) > priceOf(a.gear[slot]!) ? slot : undefined;
};
/** Whether there is anything lying about that somebody could be using. */
export const untidy = (g: Game) => others(g).some((a) => a.points > 0 || g.stash.some((i) => better(a, i)));
/** As you last did it for them, if you have ever given them a whole level by hand. What their calling does not live by is only ever reached like that. */
function goOn(a: Adventurer) {
  if (a.way?.length === POINTS_PER_LEVEL) while (a.points > 0 && raise(a, a.way[(POINTS_PER_LEVEL - (a.points % POINTS_PER_LEVEL)) % POINTS_PER_LEVEL]));
  autoSpend(a);
}
/** They see to themselves: every point where their trade needs it, or where you last told them, and the best of what is in the chest. */
export function tidy(g: Game): boolean {
  if (!untidy(g)) return false;
  const all = others(g).sort((a, b) => b.xp - a.xp);
  for (const a of all) goOn(a);
  // What one of them puts down, somebody else picks up.
  for (let n = 0; n < 4; n++) for (const a of all) for (const i of [...g.stash].sort((x, y) => priceOf(y) - priceOf(x))) {
    const slot = better(a, i);
    if (slot) equip(g, a.id, i.uid, slot);
  }
  return true;
}
/** One of the three goes home with you. The others go to Mavren, who had been hoping you would say so. */
export function takeSpoil(g: Game, uid: string): boolean {
  const p = g.pending[0];
  const o = p?.t === "outcome" ? p.outcome : undefined;
  const item = o?.offer?.find((i) => i.uid === uid);
  if (!o || !item) return false;
  for (const i of o.offer!) if (i !== item) g.gold += saleValue(g, i);
  g.stash.push(item);
  o.item = item;
  delete o.offer;
  return true;
}
/** What nobody in the house would put on. */
export const spare = (g: Game) => g.stash.filter((i) => i.rarity !== "legendary" && !i.named && !ITEMS[i.base].keep && !others(g).some((a) => better({ ...a, questId: undefined }, i)));
export function sellSpare(g: Game): boolean {
  const all = spare(g);
  for (const i of all) sell(g, i.uid);
  return all.length > 0;
}
export const cleanseBy = (g: Game) => 22 + (originOf(g) === "witch" ? PAST.witch.cleanse : 0) + TEACHER.cleanse[rankOf(g, "solira")] + (standsBy(g, "temple") ? 10 : 0);
/** An ember burned over someone eats into what the dark has of them. */
export function cleanse(g: Game, id: string): boolean {
  const a = find(g, id);
  if (!a || gave(a, "cold") || !isOpen(g, "cleanse") || a.questId || g.embers < 1 || !a.corruption) return false;
  g.embers--;
  a.corruption = Math.max(0, a.corruption - cleanseBy(g));
  return true;
}

export const roomCost = (g: Game, room: RoomId): number | undefined => ROOMS[room].costs[g.rooms[room]];
export function refreshShop(g: Game) {
  g.shop = Array.from({ length: (g.day > SCARCE ? 2 : 3) + TRADER.goods[rankOf(g, "mavren")] }, () => makeItem(g, chance(g, (6 + g.rooms.forge * 7 + TRADER.rare[rankOf(g, "mavren")]) * (g.day > SCARCE ? 1.7 : 1)) ? "rare" : g.day > SCARCE || chance(g, 45) ? "uncommon" : "common"));
}
/** `way`: which of the two, for the last step. */
export function build(g: Game, room: RoomId, way: 0 | 1 = 0): boolean {
  const cost = roomCost(g, room);
  if (cost === undefined || g.gold < cost || !isOpen(g, `room-${room}`)) return false;
  g.gold -= cost;
  g.rooms[room]++;
  if (g.rooms[room] === 3) (g.third ??= {})[room] = way;
  if (room === "hearth") g.embers = Math.min(emberMax(g), g.embers + 1);
  if (room === "forge") refreshShop(g);
  log(g, "built", { room, level: g.rooms[room] });
  return true;
}
export function hang(g: Game, banner: string): boolean {
  if (!isOpen(g, "banners") || !BANNERS[banner] || !g.banners.includes(banner)) return false;
  if (g.hung.includes(banner)) g.hung = g.hung.filter((b) => b !== banner);
  else if (g.hung.length < bannerSlots(g)) g.hung.push(banner);
  else return false;
  return true;
}
