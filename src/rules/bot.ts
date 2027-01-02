import { EVENTS } from "../content/events";
import { KNACK_AT, knacksFor } from "../content/knacks";
import { SKILL_TREE } from "../content/people";
import { ANSWERS, RIGHT_ANSWER } from "../content/story";
import { autoTurn, endTurn, finish, heroes, odds, recall, startBattle, startLate, type Battle, type BattleSetup } from "./battle";
import { enterBy, waysIn } from "./entry";
import type { EntryId } from "../content/entries";
import { canEndDay, delveDeeper, delveLeave, endDay, FINE, finishBattle, LOST, mayGoThrough, mayOrder, mayTell, newGame, payroll, send, sitWith } from "./days";
import { checkBonus, checkDc, checker, checkOdds, choiceOpen, partyOf, resolveEvent } from "./events";
import { askingPrice, bannerSlots, build, buy, canTemper, cleanse, deepen, hang, hire, learn, roomCost, sellSpare, takePath, takeSpoil, temper, temperCost, tidy, rosterCap, shopPrice } from "./guild";
import { BEACONS } from "../content/guild";
import { openDeep } from "./kit";
import { mayGo, others, roadTaken } from "./keeper";
import { levelOf, maxHp, openPath, openSkillTier, POINTS_PER_LEVEL, raise } from "./people";
import { canSend, DIFFICULTY, partyLimit, setupFor } from "./quests";
import { agentCost, agentIn, atFire, grow, inYard, places, nextNodes, spy, stayBy, train, treePoints } from "./lodge";
import { CLASS } from "../content/people";
import { here, promote, staffCost } from "./company";
import { pick } from "./rng";
import { answer, isOpen, light } from "./story";
import { wouldGo } from "./drawn";
import { handing, handOver } from "./outside";
import { LYING, WORD } from "../content/keeper";
import { ASKED, handIn, mayHandIn } from "./work";
import { STATS, type Adventurer, type Difficulty, type Game, type Order, type Quest, type RoomId } from "./types";

/** What kind of landlord the careful one is: whom the evening goes to, what is said at the gate, and what is said when somebody asks. */
export const habits: { evening: "mix" | "people" | "party" | "fire"; order: "best" | "none" | Order; answer: "mix" | "yes" | "no" } = { evening: "mix", order: "best", answer: "mix" };

/** A sensible but unremarkable player, used to measure balance and to prove a run can be finished. At skill 0 it uses neither embers nor bottles nor the yard nor the smith, leaves what nobody wants in the chest, does not look, one turn in three, at where the enemy has said that it will strike, never answers the question in the book, and sends people out on an even chance. Below that it says anything to anyone, to see what breaks. */
export function playDay(g: Game, skill = 1) {
  let guard = 0;
  while (g.pending.length && !g.over && guard++ < 60) resolve(g, skill);
  if (g.over) return;
  if (light(g)) return playDay(g, skill);
  if (!isOpen(g, "board")) {
    hire(g, (g.candidates.find((c) => c.cls === "mage") ?? g.candidates[0]).id);
    return playDay(g, skill);
  }
  for (const a of others(g)) {
    const tier = openSkillTier(a);
    if (tier !== undefined) learn(g, a.id, SKILL_TREE[a.cls][tier][Math.abs(a.look + tier) % 2]);
    const ways = openPath(a);
    if (ways) takePath(g, a.id, ways[Math.abs(a.look) % 2]);
    const more = openDeep(a);
    if (more) deepen(g, a.id, more[(Math.abs(a.look) >> 3) % more.length]);
    if (a.corruption > 55 && g.embers > 1) cleanse(g, a.id);
  }
  if (treePoints(g) > 0) for (const n of nextNodes(g)) grow(g, n);
  if (skill > 0 && g.rooms.yard) for (const a of [...others(g)].sort((x, y) => levelOf(y) - levelOf(x))) if (!a.train && inYard(g).length < places(g)) train(g, a.id, CLASS[a.cls].main);
  if (skill > 0 && g.gold > payroll(g) * 4 && !agentIn(g) && g.gold > agentCost(g)) spy(g, "wolf", g.day % 8 < 4 ? "spoil" : "look");
  if (skill < 0 && answer(g, pick(g, [...ANSWERS]))) return playDay(g, skill);
  if (skill > 0 && answer(g, RIGHT_ANSWER)) return playDay(g, skill);
  // Three of five where their calling needs it, and the other two into one thing it never asked for.
  if (skill > 0) for (const a of others(g)) {
    const all = STATS.filter((s) => knacksFor(a.cls, s));
    const other = all[(Math.abs(a.look) >> 5) % all.length];
    while (a.points >= POINTS_PER_LEVEL && a.stats[other] < KNACK_AT[1]) {
      const left = a.points;
      for (const s of [CLASS[a.cls].main, CLASS[a.cls].main, CLASS[a.cls].main, other, other]) raise(a, s);
      if (a.points === left) break;
    }
  }
  tidy(g);
  // The evening. To the fire if there is nothing in it, to a great one if there is one to go to, and otherwise to whoever likes it here least.
  const over = skill > 0 && (habits.evening === "party" || (habits.evening === "mix" && g.board.some((q) => GREAT.includes(q.kind))));
  const sitting = () => others(g).filter((a) => !a.questId).sort((x, y) => x.loyalty - y.loyalty).slice(0, 2).some((low) => sitWith(g, low.id) && g.pending.length);
  if (skill > 0 && (habits.evening === "fire" || (habits.evening === "mix" && g.embers < 1)) && mayHandIn(g)) handIn(g);
  if (skill > 0 && !over && sitting()) return playDay(g, skill);
  while (isOpen(g, "banners") && g.hung.length < bannerSlots(g) && g.banners.some((b) => !g.hung.includes(b))) hang(g, g.banners.find((b) => !g.hung.includes(b))!);

  const reserve = payroll(g) * 3;
  const want: ("mage" | "cleric" | "warrior" | "rogue")[] = ["mage", "cleric", "warrior", "rogue"];
  if (others(g).length < Math.min(rosterCap(g), 4 + Math.floor(g.day / 7))) {
    const count = (c: string) => others(g).filter((a) => a.cls === c).length;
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

  // What nobody wants goes, and what the best of them carry goes to the smith.
  if (skill > 0) sellSpare(g);
  if (skill > 0) for (const slot of ["weapon", "armor"] as const) for (const a of others(g).sort((x, y) => levelOf(y) - levelOf(x))) {
    const i = a.gear[slot];
    if (i && canTemper(g, i) && g.gold - temperCost(i) > reserve * 1.2) temper(g, i.uid);
  }

  const siege = g.board.find((q) => q.kind === "siege");
  if (siege) {
    send(g, siege.id, others(g).filter((a) => !a.questId).sort((a, b) => levelOf(b) - levelOf(a)).slice(0, 6).map((a) => a.id));
    while (g.pending.length && !g.over) resolve(g, skill);
    return;
  }
  const rank = (q: Quest) => (q.kind === "boss" ? 500 : q.kind === "hollow" ? 260 : q.kind === "reclaim" ? 200 : q.kind === "tale" ? 300 : q.kind === "owed" ? 220 : q.kind === "tourney" ? 180 : q.kind === "hill" ? 150 : 0) + q.gold / q.days + g.regions[q.region].threat + (q.kind === "delve" ? 70 : 0);
  for (const q of [...g.board].sort((a, b) => rank(b) - rank(a))) {
    const party = pickParty(g, q);
    if (q.hero && !party.some((a) => a.id === q.hero)) continue;
    if (party.length < 3 || !canSend(g, q) || roadTaken(g, q)) continue;
    const risk = q.kind === "delve" ? 1 : odds(setupFor(g, q, party), 4);
    if (risk < (q.kind === "boss" ? 0.45 : skill > 0 ? 0.75 : 0.5)) continue;
    const through = over && (habits.evening === "party" || GREAT.includes(q.kind)) && mayGoThrough(g, q, party);
    send(g, q.id, party.map((a) => a.id), false, undefined, { through, order: skill > 0 ? atTheGate(g, q, party, through) : undefined });
  }
  // Nobody went who was worth it.
  if (over && sitting()) return playDay(g, skill);
  // What nobody here can go to tonight goes to somebody else, if that is cheaper than meeting it later.
  if (skill > 0) for (const q of g.board.filter((x) => x.expires <= g.day && wouldGo(g, x))) if (g.gold - (handing(g, q)?.n ?? Infinity) > payroll(g) * 4) handOver(g, q.id);
}

/** What is worth an evening with everybody who goes. */
const GREAT: Quest["kind"][] = ["boss", "tale", "hollow", "reclaim"];
/** What the careful one thinks a thing is worth, in gold. Nobody can say what somebody is worth, and he has to. */
export const PRICE = { rep: 6, threat: 5, level: 80, nights: 60, word: 15 };
/** What a fight came to, by those. */
export function worth(g: Game, q: Quest, b: Battle, price = PRICE): number {
  const us = heroes(b).filter((u) => !u.guest);
  const down = us.filter((u) => u.hp <= 0);
  const win = b.over === "win";
  const fled = b.over === "recalled";
  const great = win && q.order !== "home" && !b.out && !down.length && us.reduce((n, u) => n + u.hp / u.maxHp, 0) / us.length >= FINE;
  const rep = win ? q.rep * (great ? 1.4 : 1) * (q.order === "done" ? WORD.rep : 1) : down.length === us.length ? -q.rep / 2 : 0;
  const dead = (DIFFICULTY[g.difficulty].death / 100) * (win ? LYING[q.order ?? "nothing"] : 1) * down.reduce((n, u) => n + levelOf(g.roster.find((a) => a.id === u.who)!) * price.level, 0);
  const country = win ? 0 : LOST * (fled ? WORD.worse : 1) * price.threat + (fled && q.kind !== "hunt" ? price.nights : 0);
  const kept = !q.order || (fled && !down.length) ? 0 : (q.order === "done" ? win : !down.length || fled || win) ? price.word : -price.word * WORD.untrue;
  return (win ? q.gold * (great ? 1.15 : 1) : 0) + rep * price.rep - dead - country + kept;
}
/** To its end, by somebody who does what was said at the gate. Told to come home, they turn round once one of them is down and it would be lost two times in three from there. */
export function asTold(b: Battle, q: Quest, careful = false, keep = 0, heedless = false): Battle {
  while (q.order === "home" && !b.over) {
    autoTurn(b, careful, keep, heedless);
    if (!b.over && !b.leaving && heroes(b).some((u) => u.hp <= 0) && [1, 2, 3].filter((i) => { const c = structuredClone(b); c.rng += i * 7919; endTurn(c); return finish(c, careful, keep).over !== "win"; }).length > 1) recall(b);
    endTurn(b);
  }
  return finish(b, careful, keep, heedless);
}
/** What each of the three would come to, for this party, over so many fights like it. Only those that can be said. */
export function weigh(g: Game, q: Quest, party: Adventurer[], runs: number, through = false): { order?: Order; fights: Battle[]; job: Quest }[] {
  return ([undefined, "home", "done"] as const).filter((order) => !order || mayTell(g, q, party, order, true)).map((order) => {
    const job = { ...q, order, through: through || undefined, party: party.map((a) => a.id) };
    const s = setupFor(g, job, party);
    return { order, job, fights: Array.from({ length: runs }, (_, i) => asTold(startBattle({ ...s, seed: s.seed + 7919 * (i + 1) }), job, true, q.kind === "boss" ? 0 : 1)) };
  });
}
function atTheGate(g: Game, q: Quest, party: Adventurer[], through: boolean): Order | undefined {
  if (habits.order === "none" || !mayOrder(g, q, party)) return undefined;
  watching.gate?.(g, q, party);
  if (habits.order !== "best") return mayTell(g, q, party, habits.order, true) ? habits.order : undefined;
  return weigh(g, q, party, 3, through).map(({ order, job, fights }) => ({ order, n: fights.reduce((n, b) => n + worth(g, job, b), 0) })).sort((x, y) => y.n - x.n)[0].order;
}

/** The best who can still stand up straight. */
const fit = (a: Adventurer) => levelOf(a) * (1 - a.wounds / maxHp(a));
function pickParty(g: Game, q: Quest): Adventurer[] {
  const free = others(g).filter((a) => mayGo(a, q) && a.wounds < maxHp(a) * 0.4).sort((a, b) => fit(b) - fit(a));
  const most = partyLimit(g, q);
  const out: Adventurer[] = free.filter((a) => a.id === q.hero);
  for (const cls of ["warrior", "cleric", "mage", "rogue"]) {
    const a = free.find((x) => x.cls === cls && !out.includes(x));
    if (a && out.length < most && !out.some((x) => x.cls === cls)) out.push(a);
  }
  for (const a of free) if (out.length < most && !out.includes(a)) out.push(a);
  return out;
}

/** How many of its people it leaves on the hills. */
const SITTERS = 6;
/** Somebody who would like to see every fight that is shown on a screen, before it is fought. */
export const watching: { fight?(g: Game, q: Quest, setup: BattleSetup): void; /** And every party that can be told something on its way out. */ gate?(g: Game, q: Quest, party: Adventurer[]): void } = {};
function resolve(g: Game, skill: number) {
  const p = g.pending[0];
  if (p.t === "outcome" && p.outcome.offer) takeSpoil(g, p.outcome.offer[0].uid);
  if (p.t === "fire") {
    // The least of them, and not so many that there is nobody at the door. Or whoever is named last, on every other hill.
    if (skill <= 0) return void stayBy(g, p.hill ? undefined : p.who.at(-1));
    const low = p.who.map((id) => g.roster.find((a) => a.id === id)!).sort((a, b) => levelOf(a) - levelOf(b))[0];
    return void stayBy(g, g.roster.filter(atFire).length < SITTERS && levelOf(low) > BEACONS.alone ? low.id : undefined);
  }
  if (p.t === "outcome" || p.t === "omen" || p.t === "chapter" || p.t === "opening") return void g.pending.shift();
  if (p.t === "battle") {
    const q = g.active.find((x) => x.id === p.questId)!;
    const last = q.kind === "boss" || q.kind === "siege";
    watching.fight?.(g, q, setupFor(g, q, partyOf(g, q)));
    const first = (q.late ? startLate : startBattle)(setupFor(g, q, partyOf(g, q)));
    // Somebody who looks at the ground first. Not at this fight as it will go, but at three like it.
    const like = (k?: EntryId, who = "") => [1, 2, 3].reduce((n, i) => {
      const b = structuredClone(first);
      if (k) enterBy(b, k, who);
      b.rng += i * 7919;
      finish(b);
      return n + (b.over === "win" ? 1 : 0) + heroes(b).reduce((m, u) => m + Math.max(0, u.hp) / u.maxHp, 0) / heroes(b).length;
    }, 0);
    const ways = skill > 0 ? waysIn(first, q, partyOf(g, q)).filter((w) => w.open) : [];
    const way = ways.length ? ways.map((w) => ({ w, n: like(w.k, w.who.id) })).sort((x, y) => y.n - x.n)[0] : undefined;
    if (way && way.n > like()) enterBy(first, way.w.k, way.w.who.id);
    const b = asTold(first, q, skill > 0, last ? 0 : 1, skill === 0);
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
  // Neither answer is the better one, so it goes by who asks.
  if (ASKED.includes(p.event)) return void resolveEvent(g, habits.answer === "mix" ? g.day % 2 : habits.answer === "yes" ? 0 : 1);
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
    s += c.win.reduce((x, e) => x + ("n" in e ? (["wound", "corruption", "threat", "days"].includes(e.k) ? -e.n / 15 : e.n / 25) : e.k === "turn" || e.k === "leave" || e.k === "wish" || e.k === "die" || (e.k === "promise" && e.id === "lose") || (e.k === "mood" && e.id !== "pride") ? -4 : 1.5), 0);
    if (s > score) [score, best] = [s, i];
  });
  if (!resolveEvent(g, best)) throw new Error(`stuck on event ${p.event}`);
}

/** `until` stops early, which gives later screens a lived-in guild to show. */
export function playGame(seed: number, difficulty: Difficulty = "true", skill = 1, until = 999): Game {
  const g = newGame(seed, "Bot", difficulty);
  for (let i = 0; i < 200 && !g.over && g.day < until; i++) {
    playDay(g, skill);
    if (g.over) break;
    if (canEndDay(g)) endDay(g);
  }
  return g;
}
