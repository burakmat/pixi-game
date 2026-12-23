import { EVENTS } from "../content/events";
import { ITEMS } from "../content/items";
import { SKILL_TREE } from "../content/people";
import { ANSWERS } from "../content/story";
import { finish, odds, startBattle } from "./battle";
import { canEndDay, delveDeeper, delveLeave, endDay, finishBattle, newGame, payroll, send } from "./days";
import { checkBonus, checkDc, checker, checkOdds, choiceOpen, partyOf, resolveEvent } from "./events";
import { askingPrice, bannerSlots, build, buy, canWear, cleanse, equip, hang, hire, learn, roomCost, takePath, rosterCap, shopPrice } from "./guild";
import { mayGo, others } from "./keeper";
import { autoSpend, isKeeper, itemMods, levelOf, maxHp, openPath, openSkillTier } from "./people";
import { canSend, setupFor } from "./quests";
import { here, promote, staffCost } from "./company";
import { pick } from "./rng";
import { answer, isOpen, light } from "./story";
import type { Adventurer, Difficulty, Game, Quest, RoomId } from "./types";

/** A sensible but unremarkable player, used to measure balance and to prove a run can be finished. Below skill 0 it says anything to anyone, to see what breaks. */
export function playDay(g: Game, skill = 1) {
  let guard = 0;
  while (g.pending.length && !g.over && guard++ < 60) resolve(g, skill);
  if (g.over) return;
  if (light(g)) return playDay(g, skill);
  if (!isOpen(g, "board")) {
    hire(g, (g.candidates.find((c) => c.cls === "mage") ?? g.candidates[0]).id);
    return playDay(g, skill);
  }
  for (const a of g.roster) {
    autoSpend(a);
    const tier = openSkillTier(a);
    if (tier !== undefined) learn(g, a.id, SKILL_TREE[a.cls][tier][Math.abs(a.look + tier) % 2]);
    const ways = openPath(a);
    if (ways) takePath(g, a.id, ways[Math.abs(a.look) % 2]);
    a.pay = a.loyalty < 35 ? 1 : 0;
    if (a.corruption > 55 && g.embers > 1) cleanse(g, a.id);
  }
  if (skill < 0 && answer(g, pick(g, [...ANSWERS]))) return playDay(g, skill);
  outfit(g);
  while (isOpen(g, "banners") && g.hung.length < bannerSlots(g) && g.banners.some((b) => !g.hung.includes(b))) hang(g, g.banners.find((b) => !g.hung.includes(b))!);

  const reserve = payroll(g) * 3;
  const want: ("mage" | "cleric" | "warrior" | "rogue")[] = ["mage", "cleric", "warrior", "rogue"];
  if (others(g).length < Math.min(rosterCap(g), 4 + Math.floor(g.day / 7))) {
    const count = (c: string) => g.roster.filter((a) => a.cls === c).length;
    const best = [...g.candidates].sort((a, b) => count(a.cls) - count(b.cls) || want.indexOf(a.cls) - want.indexOf(b.cls) || levelOf(b) - levelOf(a))[0];
    if (best && g.gold - askingPrice(g, best) > reserve * 0.6) hire(g, best.id);
  }
  const plan: RoomId[] = ["beds", "yard", "hearth", "bar", "shrine", "forge", "tower"];
  for (const room of [...plan].sort((a, b) => g.rooms[a] - g.rooms[b])) {
    const cost = isOpen(g, `room-${room}`) ? roomCost(g, room) : undefined;
    if (cost !== undefined && g.gold - cost > reserve) {
      build(g, room);
      break;
    }
  }
  const friend = here(g).sort((a, b) => g.staff[a] - g.staff[b])[0];
  const cost = friend && staffCost(g, friend);
  if (cost !== undefined && g.gold - cost > reserve * 1.2) promote(g, friend);
  for (const i of g.shop) if (i.rarity !== "common" && g.gold - shopPrice(g, i) > reserve * 1.5) buy(g, i.uid);

  const siege = g.board.find((q) => q.kind === "siege");
  if (siege) {
    send(g, siege.id, [...g.roster].sort((a, b) => Number(isKeeper(b)) - Number(isKeeper(a)) || levelOf(b) - levelOf(a)).slice(0, 6).map((a) => a.id));
    while (g.pending.length && !g.over) resolve(g, skill);
    return;
  }
  const rank = (q: Quest) => (q.kind === "boss" ? 500 : q.kind === "hollow" ? 260 : q.kind === "reclaim" ? 200 : q.kind === "truth" ? 400 : q.kind === "tale" ? 300 : q.kind === "tourney" ? 180 : 0) + q.gold / q.days + g.regions[q.region].threat + (q.kind === "delve" ? 70 : 0);
  for (const q of [...g.board].sort((a, b) => rank(b) - rank(a))) {
    const party = pickParty(g, q);
    if (q.hero && !party.some((a) => a.id === q.hero)) continue;
    if (party.length < 3 || !canSend(g, q)) continue;
    const risk = q.kind === "delve" ? 1 : odds(setupFor(g, q, party), 4);
    if (risk >= (q.kind === "boss" ? 0.45 : 0.75)) send(g, q.id, party.map((a) => a.id));
  }
}

function pickParty(g: Game, q: Quest): Adventurer[] {
  const free = g.roster.filter((a) => mayGo(a, q) && a.wounds < maxHp(a) * 0.4).sort((a, b) => levelOf(b) - levelOf(a));
  const out: Adventurer[] = free.filter((a) => a.id === q.hero || isKeeper(a));
  for (const cls of ["warrior", "cleric", "mage", "rogue"]) {
    const a = free.find((x) => x.cls === cls && !out.includes(x));
    if (a && out.length < 4 && !out.some((x) => x.cls === cls)) out.push(a);
  }
  for (const a of free) if (out.length < 4 && !out.includes(a)) out.push(a);
  return out;
}

const worth = (a: Adventurer, uid: string, g: Game) => {
  const i = g.stash.find((x) => x.uid === uid) ?? Object.values(a.gear).find((x) => x?.uid === uid);
  return i ? Object.values(itemMods(i)).reduce((s, n) => s + Math.abs(n), 0) : 0;
};
function outfit(g: Game) {
  for (const a of g.roster) {
    if (a.questId) continue;
    for (const i of [...g.stash]) {
      const now = a.gear[ITEMS[i.base].slot];
      if (canWear(a, i) && (!now || worth(a, i.uid, g) > worth(a, now.uid, g))) equip(g, a.id, i.uid);
    }
  }
}

function resolve(g: Game, skill: number) {
  const p = g.pending[0];
  if (p.t === "outcome" || p.t === "omen" || p.t === "chapter" || p.t === "opening") return void g.pending.shift();
  if (p.t === "battle") {
    const q = g.active.find((x) => x.id === p.questId)!;
    const last = q.kind === "boss" || q.kind === "siege" || q.kind === "truth";
    const b = finish(startBattle(setupFor(g, q, partyOf(g, q))), skill > 0, last ? 0 : 1);
    return void finishBattle(g, q.id, b);
  }
  if (p.t === "delve" && !p.event) {
    const party = partyOf(g, g.active.find((x) => x.id === p.questId)!);
    if (p.depth < 3 && party.every((a) => a.wounds < maxHp(a) * 0.5) && delveDeeper(g)) return;
    return void delveLeave(g);
  }
  const def = EVENTS[p.event];
  if (skill < 0) {
    const open = def.choices.map((_, i) => i).filter((i) => choiceOpen(g, p, def.choices[i]));
    if (!open.length || !resolveEvent(g, pick(g, open))) throw new Error(`stuck on event ${p.event}`);
    return;
  }
  let best = -1;
  let score = -Infinity;
  def.choices.forEach((c, i) => {
    if (!choiceOpen(g, p, c)) return;
    let s = -(c.gold ?? 0) / 40 - (c.embers ?? 0) * 0.7;
    if (c.check) {
      const who = checker(g, p, c.check.stat);
      if (!who) return;
      s += (checkOdds(checkBonus(who, c.check.stat), checkDc(g, p, c)) - 45) / 25;
    }
    s += c.win.reduce((x, e) => x + ("n" in e ? (["wound", "corruption", "threat", "days"].includes(e.k) ? -e.n / 15 : e.n / 25) : e.k === "turn" || e.k === "leave" || e.k === "bargain" || e.k === "die" || (e.k === "promise" && e.id === "lose") || (e.k === "mood" && e.id !== "pride") ? -4 : 1.5), 0);
    if (s > score) [score, best] = [s, i];
  });
  if (!resolveEvent(g, best)) throw new Error(`stuck on event ${p.event}`);
}

/** `until` stops early, which gives later screens a lived-in guild to show. */
export function playGame(seed: number, difficulty: Difficulty = "true", skill = 1, until = 99): Game {
  const g = newGame(seed, "Bot", difficulty);
  for (let i = 0; i < 60 && !g.over && g.day < until; i++) {
    playDay(g, skill);
    if (g.over) break;
    if (canEndDay(g)) endDay(g);
  }
  return g;
}
