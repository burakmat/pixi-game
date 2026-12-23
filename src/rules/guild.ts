import { BANNERS, ITEMS } from "../content/items";
import { SKILL_TREE } from "../content/people";
import { ROOMS } from "../content/world";
import { AGENT, NODE, REP_LEVELS } from "../content/guild";
import { originOf, others } from "./keeper";
import { guildLevel, has } from "./lodge";
import { SCOUT, TEACHER, TRADER } from "../content/staff";
import { rankOf } from "./company";
import { log } from "./log";
import { standsBy } from "./outside";
import { cleanest, hireCost, isKeeper, openPath, openSkillTier, raise } from "./people";
import { hollowQuest, makeItem, priceOf, sellPrice } from "./quests";
import { chance } from "./rng";
import { isOpen } from "./story";
import { kindOf, type Adventurer, type Game, type Item, type RegionId, type RoomId, type Slot, type StatKey } from "./types";

export { REP_LEVELS };
export { guildLevel };
export const rosterCap = (g: Pick<Game, "rep" | "tree">) => 4 + Math.min(6, guildLevel(g)) + (has(g, "rest") ? NODE.rest.beds : 0);
export const bannerSlots = (g: Game) => 1 + Math.floor(Math.min(6, guildLevel(g)) / 2);
export { log };
export const emberMax = (g: Pick<Game, "rooms" | "flags" | "favor" | "tree">) => 3 + g.rooms.hearth + (has(g, "coals") ? NODE.coals : 0) + (standsBy(g, "college") ? 1 : 0) + (g.flags["origin:lamplighter"] ? 1 : 0) - (g.flags.lostCoal ?? 0);

export function turnHollow(g: Game, a: Adventurer, region: RegionId = "deep") {
  g.roster = g.roster.filter((x) => x !== a);
  const who = { ...a, questId: undefined, wounds: 0, corruption: 100 };
  g.hollows.push(who);
  g.fallen.push({ who, day: g.day, cause: "hollow", region });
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

const find = (g: Game, id: string) => g.roster.find((a) => a.id === id);

/** Marra pays for the first one. After that Kirel does the talking. */
export const askingPrice = (g: Game, a: Adventurer) => (isOpen(g, "board") ? Math.round(hireCost(a) * (a.from ? AGENT.fee : 1) * (1 - SCOUT.haggle[rankOf(g, "kirel")] / 100)) : 0);
/** Mavren stands at the counter for you, both ways. */
export const shopPrice = (g: Game, i: Item) => Math.round(priceOf(i) * (1 - TRADER.off[rankOf(g, "mavren")] / 100));
export const saleValue = (g: Game, i: Item) => Math.round(sellPrice(i) * (1 + TRADER.sells[rankOf(g, "mavren")] / 100));
export function hire(g: Game, id: string): boolean {
  const a = g.candidates.find((c) => c.id === id);
  if (!a || !isOpen(g, "bar") || g.gold < askingPrice(g, a) || others(g).length >= rosterCap(g)) return false;
  g.gold -= askingPrice(g, a);
  if (!isOpen(g, "board")) g.pending.push({ t: "event", event: "marraBoard" });
  g.candidates = g.candidates.filter((c) => c !== a);
  a.joined = g.day;
  if (a.from) {
    g.flags[`took:${a.name}`] = 1;
    g.rivals[a.from] = Math.max(0, g.rivals[a.from] - 10);
    delete a.from;
  }
  g.roster.push(a);
  log(g, "joined", { name: a.name });
  return true;
}

export function dismiss(g: Game, id: string): boolean {
  const a = find(g, id);
  if (!a || a.questId || isKeeper(a)) return false;
  for (const slot of Object.keys(a.gear) as Slot[]) unequip(g, id, slot);
  g.roster = g.roster.filter((x) => x !== a);
  g.fallen.push({ who: a, day: g.day, cause: "left" });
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
  unequip(g, id, slot);
  g.stash = g.stash.filter((i) => i !== item);
  a.gear[slot] = item;
  return true;
}
export function unequip(g: Game, id: string, slot: Slot): boolean {
  const a = find(g, id);
  const item = a?.gear[slot];
  if (!a || !item || a.questId) return false;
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
export const canTemper = (g: Game, i: Item) => i.rarity !== "legendary" && i.tier < Math.min(4, 1 + g.rooms.forge);
export function temper(g: Game, uid: string): boolean {
  const item = [...g.stash, ...g.roster.flatMap((a) => Object.values(a.gear))].find((i) => i?.uid === uid);
  if (!item || !canTemper(g, item) || g.gold < temperCost(item)) return false;
  g.gold -= temperCost(item);
  item.tier++;
  return true;
}

export function spendPoint(g: Game, id: string, stat: StatKey): boolean {
  const a = find(g, id);
  return !!a && raise(a, stat);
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
export function setPay(g: Game, id: string, pay: Adventurer["pay"]): boolean {
  const a = find(g, id);
  if (!a) return false;
  a.pay = pay;
  return true;
}
export const cleanseBy = (g: Game) => (originOf(g) === "witch" ? 34 : 22) + TEACHER.cleanse[rankOf(g, "solira")] + (standsBy(g, "temple") ? 10 : 0);
/** An ember burned over someone eats into what the Whisper has of them. */
export function cleanse(g: Game, id: string): boolean {
  const a = find(g, id);
  if (!a || !isOpen(g, "cleanse") || a.questId || g.embers < 1 || a.corruption <= cleanest(a)) return false;
  g.embers--;
  a.corruption = Math.max(cleanest(a), a.corruption - cleanseBy(g));
  return true;
}

export const roomCost = (g: Game, room: RoomId): number | undefined => ROOMS[room].costs[g.rooms[room]];
export function refreshShop(g: Game) {
  g.shop = Array.from({ length: 3 + g.rooms.forge + TRADER.goods[rankOf(g, "mavren")] }, () => makeItem(g, chance(g, 6 + g.rooms.forge * 7 + TRADER.rare[rankOf(g, "mavren")]) ? "rare" : chance(g, 45) ? "uncommon" : "common"));
}
export function build(g: Game, room: RoomId): boolean {
  const cost = roomCost(g, room);
  if (cost === undefined || g.gold < cost || !isOpen(g, `room-${room}`)) return false;
  g.gold -= cost;
  g.rooms[room]++;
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
