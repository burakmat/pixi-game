import { describe, expect, it } from "vitest";
import { EVENTS, type EventDef } from "../src/content/events";
import { CLUES, CLUES_NEEDED, DOORS, OLD_CAPTAIN_DAY } from "../src/content/story";
import { KITS, moreOf, MOVES, ORIGIN_KIT } from "../src/content/moves";
import { at, dist, TILES, xOf } from "../src/rules/field";
import { afflict, alive, autoTurn, bandage, begun, bottlesLeft, callUp, canStand, drink, ember, endTurn, finish, forecast, heroes, leave, lying, mayWalk as mayStep, odds, ordersLeft, plan, preview, reach, ready, recall, set, settled, startBattle, startLate, stayers, targets, unit, unitAt, use, walk, worth, type Battle } from "../src/rules/battle";
import { noAim, noStrike, noWalk, prey, rush, scope } from "../src/rules/can";
import { ORIGINS, unpackFace } from "../src/pixel/face";
import { anyKeeper, canSit, firstNight, friendsIn, keeperOf, makeKeeper, mayGo, originOf, others, roadTaken, setKeeper, walksBehind } from "../src/rules/keeper";
import { LEVEL_XP, KEEPER } from "../src/rules/people";
import { habits, playDay, playGame } from "../src/rules/bot";
import { guess, OLD, promote, seek, staffCost, veterans } from "../src/rules/company";
import { handing, handOver, please, powersCall, ringQuest, ringTeam, yourPlace } from "../src/rules/outside";
import { chilled, cold, drawIn, lapse, nextDrawn, tended, wouldGo } from "../src/rules/drawn";
import { turn } from "../src/rules/rooms";
import { prizeFor } from "../src/content/powers";
import { fame, heardOf } from "../src/rules/heard";
import { PLEA_IDS, PLEA, pleaEvent, type PleaId } from "../src/content/pleas";
import { petition } from "../src/rules/pleas";
import { became } from "../src/rules/became";
import { grown, withThem } from "../src/rules/passed";
import { STAFF_IDS, TAPROOM } from "../src/content/staff";
import { BEACONS, monthOf, night, REP_LEVELS, TRAINING, TROPHY } from "../src/content/guild";
import { agentBack, atFire, beacons, bright, callDown, DOWN, drill, grow, hillOf, hillsCall, kindle, mount, nightsOf, places, spy, stayBy, train, treePoints } from "../src/rules/lodge";
import { promise, settle } from "../src/rules/promises";
import { answer, isOpen, legOf, light } from "../src/rules/story";
import { canEndDay, endDay, finishBattle, newGame, payroll, send, sitWith, threatPerDay } from "../src/rules/days";
import { askCost, asks, castEvent, choiceOpen, opener, partyOf, resolveEvent } from "../src/rules/events";
import { askingPrice, build, canTemper, cleanse, cleanseBy, emberMax, saleValue, shopPrice, dismiss, equip, hire, spendPoint, tidy, turnHollow, unequip } from "../src/rules/guild";
import { addBond, makeAdventurer, derive, giveXp, hireCost, levelOf, maxHp, ownMods, partyMods, POINTS_IN_ONE, POINTS_PER_LEVEL, raise, wageOf } from "../src/rules/people";
import { bossQuest, boxOf, insideEmbers, makeItem, makeQuest, partyLimit, raiseHills, refillBoard, setupFor, siegeQuest, siegeStrength } from "../src/rules/quests";
import { decode, encode } from "../src/rules/save";
import { deepen, learn, takePath, turnRound, TURN_LEVEL } from "../src/rules/guild";
import { ENDS, type EndId } from "../src/content/ends";
import { pairsOf } from "../src/rules/pairs";
import type { PathId } from "../src/content/paths";
import { growing, kitOf, openDeep, turnsOf } from "../src/rules/kit";
import { DEEP_LEVELS, PLAIN } from "../src/content/deep";
import { KNACK_AT, knacksFor, knacksIn } from "../src/content/knacks";
import { WORK } from "../src/content/items";
import { takeSpoil } from "../src/rules/guild";
import { ROLLED_BAD, ROLLED_GOOD, SKILL_TREE, SKILLS, TRAITS } from "../src/content/people";
import { known, seenOf } from "../src/rules/deeds";
import type { EntryId } from "../src/content/entries";
import { enterBy, waysIn } from "../src/rules/entry";
import { ITEMS } from "../src/content/items";
import { STATS, type DayReport, type Game, type Item, type Outcome } from "../src/rules/types";
import { CAST } from "../src/content/cast";
import { LEADS } from "../src/content/lantern";
import { HOLD } from "../src/content/goals";
import { GREAT } from "../src/content/great";
import { LONG_NIGHT, BOSSES, REGION_IDS, ROOM_IDS, ROOMS } from "../src/content/world";
import { carrier, wayOf } from "../src/rules/lantern";

/** A guild with every door open and three people in it, as it is a few days in. */
const fresh = (seed = 7) => {
  const g = newGame(seed, "Test");
  for (const d of DOORS) g.flags[`open:${d}`] = 1;
  g.flags.lit = 1;
  g.pending = [];
  g.roster.push(g.candidates.pop()!);
  return g;
};
const fight = (g: Game, level = 1) => startBattle(setupFor(g, makeQuest(g, "marsh", "hunt", { level }), others(g)));

describe("one of them leads", () => {
  const led = (lead: "hunt" | "close" | "blood") => startBattle({ ...setupFor(fresh(), makeQuest(fresh(), "marsh", "hunt", { level: 3, title: 0, enemies: ["goblin", "goblin", "goblinShield", "slinger"] }), others(fresh())), lead });
  it("and when it falls the others do nothing for a round", () => {
    const b = led("hunt");
    const lead = alive(b, 1).find((u) => u.lead)!;
    lead.hp = 1;
    const by = heroes(b)[0];
    lead.tile = at(5, 2);
    by.tile = at(4, 2);
    for (const u of alive(b, 1)) if (u !== lead) u.tile = at(8, u.id % 5);
    for (const k of by.kit) if (lead.hp > 0 && targets(b, by, k).includes(lead.tile)) use(b, by.id, k, lead.tile);
    expect(lead.hp).toBe(0);
    expect(b.order).toBeUndefined();
    expect(alive(b, 1).length).toBeGreaterThan(1);
    expect(alive(b, 1).every((u) => !u.intent)).toBe(true);
    expect(forecast(b).by.size).toBe(0);
    endTurn(b);
    expect(alive(b, 1).every((u) => u.intent)).toBe(true);
  });
  it("and until then they all go for whoever it goes for", () => {
    const b = led("hunt");
    expect(new Set(alive(b, 1).filter((u) => u.intent && !u.intent.tiles).map((u) => u.intent!.to)).size).toBe(1);
  });
});
describe("what one begins and another ends", () => {
  /** Two of yours beside one of theirs, with another of theirs behind it. The second of yours went the way that ends it. */
  const two = (path: PathId, id: string, by = 0) => {
    const g = fresh();
    const b = startBattle({ ...setupFor(g, makeQuest(g, "marsh", "hunt", { level: 9, title: 0, enemies: ["brute", "brute"] }), others(g)), lantern: undefined });
    b.tiles.forEach((t) => Object.assign(t, { k: "open", trap: undefined, fire: undefined }));
    const [one, u, ...rest] = heroes(b);
    const [v, w] = alive(b, 1);
    for (const x of rest) { x.hp = 0; x.tile = -1; }
    [one.tile, u.tile, v.tile, w.tile] = [at(3, 2), at(4, 3), at(4, 2), at(5, 2)];
    Object.assign(u, { path, kit: ["strike"], acted: false, sworn: [], mods: {} });
    const s = ENDS[path]!.of[0];
    v.st[s] = 2;
    v.whose = { [s]: by ? u.id : one.id };
    plan(b);
    return { b, one, u, v, w, s, out: preview(b, u.id, id, v.tile), e: use(b, u.id, id, v.tile) };
  };
  it("happens as it was shown, once on each of them, and takes off what was there", () => {
    for (const path of Object.keys(ENDS) as PathId[]) {
      const { b, u, v, s, out, e } = two(path, "strike");
      expect(e.some((x) => x.k === "ended" && x.how === ENDS[path]!.k)).toBe(true);
      expect(out.get(v.id)).toMatchObject({ ended: ENDS[path]!.k, hp: v.hp });
      expect(v.st[s]).toBeFalsy();
      v.st[s] = 2;
      u.acted = false;
      expect(use(b, u.id, "strike", v.tile).some((x) => x.k === "ended")).toBe(false);
    }
  });
  it("costs the one a turn, or reaches the one beside it", () => {
    const fell = two("berserker", "strike");
    expect(fell.v.intent).toBeUndefined();
    expect(forecast(fell.b).by.has(fell.v.id)).toBe(false);
    const fan = two("trickster", "strike");
    expect(fan.w.hp).toBeLessThan(fan.w.maxHp);
    const burst = two("stormcaller", "strike");
    expect(burst.w.hp).toBe(burst.w.maxHp);
  });
  it("needs somebody else to have begun it", () => {
    expect(two("berserker", "strike", 1).e.some((x) => x.k === "ended")).toBe(false);
    // A great one is only slowed by what holds the others, and it is still the same one's work.
    const { b, u, v } = two("berserker", "strike", 1);
    [v.boss, v.used, v.st] = [true, [], {}];
    afflict(b, v, "root", 1, [], u);
    expect([v.st.slow, begun(b, u)]).toEqual([1, []]);
  });
  it("is said on the board for whoever goes, and only if both of them do", () => {
    const g = fresh();
    const [a, b] = ["mage", "warrior"].map((cls) => makeAdventurer(g, { cls: cls as "mage", level: 5 }));
    a.skills = ["frost"];
    a.path = "firebrand";
    b.path = "berserker";
    expect(pairsOf([a, b]).map((x) => [x.k, x.a.id, x.b.id])).toEqual([["fell" satisfies EndId, a.id, b.id]]);
    expect(pairsOf([b])).toEqual([]);
    b.path = "warden";
    expect(pairsOf([a, b])).toEqual([]);
  });
});
describe("the other way, from level ten", () => {
  it("is one choice a night in the whole house, can be turned back, and is not for whoever is away", () => {
    const g = fresh();
    const [a, c] = [makeAdventurer(g, { cls: "warrior", level: TURN_LEVEL }), makeAdventurer(g, { cls: "warrior", level: TURN_LEVEL - 1 })];
    g.roster.push(a, c);
    for (const x of [a, c]) { x.skills = ["shieldbreak", "rage", "laststand"]; expect(takePath(g, x.id, "warden")).toBe(true); }
    expect(turnRound(g, c.id, "berserker")).toBe(false);
    a.wounds = maxHp(a) - 1;
    expect(turnRound(g, a.id, "cleave")).toBe(true);
    expect(a.skills).toEqual(["shieldbreak", "rage", "cleave"]);
    expect(a.wounds).toBeLessThan(maxHp(a));
    expect(turnRound(g, a.id, "berserker")).toBe(false);
    expect(turnRound(g, a.id, "laststand")).toBe(true);
    g.day++;
    a.questId = "q";
    expect(turnRound(g, a.id, "berserker")).toBe(false);
    a.questId = undefined;
    expect(turnRound(g, a.id, "berserker")).toBe(true);
    expect(a.path).toBe("berserker");
    expect(turnRound(g, a.id, "stormcaller")).toBe(false);
    expect(learn(g, a.id, "bulwark")).toBe(false);
  });
});
describe("the lantern", () => {
  const with1 = (kit: string[], me: number, foe: number) => {
    const g = fresh();
    const b = startBattle(setupFor(g, makeQuest(g, "marsh", "hunt", { level: 1, title: 0, enemies: ["goblin"] }), others(g)));
    b.tiles.forEach((t) => { t.k = "open"; });
    const [a, e, l] = [heroes(b)[0], alive(b, 1)[0], b.units.find((u) => u.lantern)!];
    for (const u of heroes(b)) if (u !== a) { u.hp = 0; u.tile = -1; }
    [a.tile, e.tile, l.tile] = [me, foe, at(3, 2)];
    a.shield = 0;
    e.kit = kit;
    plan(b);
    return { b, a, e, l };
  };
  it("is gone for by whoever cannot get to one of yours, and not by whoever can", () => {
    const far = with1(["bite"], at(0, 4), at(5, 2));
    const had = far.a.hp;
    expect([...forecast(far.b).lost]).toEqual([[far.l.id, 1]]);
    endTurn(far.b);
    expect([far.l.hp, far.a.hp]).toEqual([2, had]);
    const near = with1(["bite"], at(4, 1), at(5, 2));
    endTurn(near.b);
    expect(near.l.hp).toBe(3);
    expect(near.a.hp).toBeLessThan(near.a.maxHp);
  });
  it("goes out at the third blow, however hard, and takes the embers with it and one more home", () => {
    const { b, l } = with1(["bite"], at(0, 4), at(4, 2));
    b.embers = 2;
    expect(ordersLeft(b)).toBe(2);
    for (let i = 0; i < 3; i++) { expect(b.out).toBeUndefined(); heroes(b)[0].tile = at(0, 4); endTurn(b); }
    expect([l.hp, b.out, b.dark, b.over]).toEqual([0, true, true, undefined]);
    expect(ordersLeft(b)).toBe(0);
    const g = fresh();
    g.embers = 2;
    const q = g.board[0] ?? makeQuest(g, "marsh", "hunt", { level: 1, title: 0 });
    g.board = [q];
    send(g, q.id, others(g).map((x) => x.id));
    g.pending = [{ t: "battle", questId: q.id }];
    const c = startBattle(setupFor(g, q, partyOf(g, q)));
    for (const u of alive(c, 1)) u.hp = 0;
    Object.assign(c, { over: "win", out: true });
    finishBattle(g, q.id, c);
    expect(g.embers).toBe(1);
    const o = g.pending.find((p) => p.t === "outcome") as { outcome: Outcome };
    expect([o.outcome.out, o.outcome.grade]).toEqual([true, undefined]);
  });
  it("is not brought where there is a door, a ring, or somebody else to look after", () => {
    const g = fresh();
    const has = (q: Parameters<typeof setupFor>[1]) => startBattle(setupFor(g, q, others(g))).units.some((u) => u.lantern);
    expect([has(makeQuest(g, "marsh", "hunt", { title: 0 })), has(makeQuest(g, "wood", "hunt", { title: 1 })), has(siegeQuest(g))]).toEqual([true, false, false]);
    delete g.flags["open:lantern"];
    expect(has(makeQuest(g, "marsh", "hunt", { title: 0 }))).toBe(false);
  });
});
describe("whoever has not taken a step", () => {
  const field = (kits: string[][], foes: number[], me = at(4, 2)) => {
    const g = fresh();
    const b = startBattle({ ...setupFor(g, makeQuest(g, "marsh", "hunt", { level: 1, title: 0, enemies: kits.map(() => "goblin") }), others(g)), lantern: undefined });
    b.tiles.forEach((t) => { t.k = "open"; delete t.fire; });
    const a = heroes(b)[0];
    for (const u of heroes(b)) if (u !== a) { u.hp = 0; u.tile = -1; }
    a.tile = me;
    a.hp = a.maxHp = 400;
    a.mods = {};
    const es = alive(b, 1);
    es.forEach((e, i) => { e.tile = foes[i]; e.kit = kits[i]; e.hp = e.maxHp = 200; e.mods = {}; });
    plan(b);
    return { b, a, es };
  };
  const lost = (es: { hp: number }[]) => es.map((e) => 200 - e.hp);
  it("strikes back at the first of those who come, once, for what was foretold", () => {
    const { b, a, es } = field([["bite"], ["bite"]], [at(5, 2), at(3, 2)]);
    expect(set(b, a)).toBe(true);
    const told = forecast(b).lost;
    endTurn(b);
    expect(lost(es).filter((n) => n > 0)).toHaveLength(1);
    expect(lost(es)).toEqual(es.map((e) => told.get(e.id) ?? 0));
  });
  it("and nobody who has walked does", () => {
    const { b, a, es } = field([["bite"]], [at(6, 2)]);
    walk(b, a.id, at(4, 1));
    expect(set(b, a)).toBe(false);
    endTurn(b);
    expect(lost(es)).toEqual([0]);
  });
  it("is taken instead by whoever cannot get to the one they want", () => {
    const { b, a, es } = field([["bite"]], [at(5, 2)], at(0, 0));
    const other = heroes(b)[1];
    Object.assign(other, { hp: 300, maxHp: 300, shield: 0, ward: false, tile: at(4, 2), mods: {} });
    es[0].intent = { move: "bite", to: a.id };
    endTurn(b);
    expect([a.hp, other.hp < 300]).toEqual([400, true]);
  });
  it("finds the light as it was brought, if they come late", () => {
    const g = fresh();
    for (let seed = 1; seed < 12; seed++) {
      const b = startLate({ ...setupFor(g, makeQuest(g, "marsh", "hunt", { level: 3, title: 0 }), others(g)), seed });
      if (b.over) continue;
      expect([b.units.find((u) => u.lantern)!.hp, b.out, b.dark]).toEqual([3, undefined, undefined]);
    }
  });
});
describe("whom nobody goes to", () => {
  const report = () => ({ day: 0, wages: 0, tithe: 0, unpaid: false, healed: [], lost: [] }) as DayReport;
  const later = () => {
    const g = fresh();
    g.day = 17;
    g.bosses = ["grukthak"];
    g.board = [bossQuest(g, "barrowKing")];
    return g;
  };
  const hunt = (g: Game, ...enemies: string[]) => makeQuest(g, "marsh", "hunt", { title: 0, enemies });
  it("goes over to the great one, the worst of them, and three find room", () => {
    const g = later();
    const [host] = g.board;
    const was = [...BOSSES.barrowKing.guard];
    const q = hunt(g, "wolf", "yeti", "goblin");
    expect(wouldGo(g, q)).toEqual({ enemy: "yeti", to: "barrowKing", room: true });
    for (const e of ["yeti", "wolf", "ghoul"]) lapse(g, hunt(g, e), report());
    expect([host.drawn, host.enemies.length]).toEqual([["yeti", "wolf", "ghoul"], 7]);
    expect(wouldGo(g, hunt(g, "goblin"))!.room).toBe(false);
    lapse(g, hunt(g, "brute"), report());
    expect([host.drawn, host.enemies.length]).toEqual([["yeti", "ghoul", "brute"], 7]);
    expect(BOSSES.barrowKing.guard).toEqual(was);
  });
  it("waits for the next one if there is none, and is there when it comes", () => {
    const g = later();
    g.board = [];
    lapse(g, hunt(g, "yeti"), report());
    expect(g.drawn).toEqual(["yeti"]);
    expect(bossQuest(g, "lucan").drawn).toBeUndefined();
    const next = bossQuest(g, "digger");
    expect([next.drawn, next.enemies.at(-1), g.drawn]).toEqual([["yeti"], "yeti", undefined]);
  });
  it("comes to it every third night, as it was said", () => {
    const g = later();
    const [host] = g.board;
    const said = nextDrawn(g, host)!;
    expect(said.nights).toBe(3);
    for (let i = 0; i < 3; i++) { expect(host.drawn).toBeUndefined(); g.day++; drawIn(g, report()); }
    expect(host.drawn).toEqual([said.enemy]);
  });
  it("can be left to another house, for more every time", () => {
    const g = later();
    g.gold = 9999;
    const [a, b] = [hunt(g, "yeti"), hunt(g, "yeti")];
    g.board.push(a, b);
    b.gold = a.gold;
    const first = handing(g, a)!;
    const had = g.rivals[first.to];
    expect(handOver(g, a.id)).toBe(true);
    expect([g.gold, g.rivals[first.to] - had, g.board.includes(a)]).toEqual([9999 - first.n, a.rep * 3, false]);
    expect(handing(g, b)!.n).toBeGreaterThan(first.n);
    g.gold = 0;
    expect([handOver(g, b.id), handOver(g, g.board[0].id)]).toEqual([false, false]);
  });
  it("and from the fourth month the road takes its share of everybody, unless it was done beautifully", () => {
    expect([cold(night(3, 6)), cold(night(4, 1)), cold(night(13, 1))].map((n) => Math.round(n * 100))).toEqual([0, 4, 22]);
    const home = (day: number, left = 1) => {
      const g = fresh();
      g.day = day;
      const q = makeQuest(g, "marsh", "hunt", { level: 1, title: 0, days: 0 });
      g.board = [q];
      send(g, q.id, others(g).map((x) => x.id));
      g.pending = [{ t: "battle", questId: q.id }];
      const b = startBattle(setupFor(g, q, partyOf(g, q)));
      for (const u of alive(b, 1)) u.hp = 0;
      for (const u of heroes(b)) u.hp = u.maxHp * left;
      b.over = "win";
      finishBattle(g, q.id, b);
      return others(g).map((a) => a.wounds / maxHp(a));
    };
    expect(Math.max(...home(night(3, 2)))).toBe(0);
    for (const w of home(night(9, 2), 0.6)) expect(w).toBeCloseTo(0.54, 1);
    expect(Math.max(...home(night(9, 2)))).toBe(0);
  });
});
describe("what somebody left there", () => {
  const field = () => {
    const g = fresh();
    g.bosses = ["grukthak"];
    const q = makeQuest(g, "marsh", "hunt", { level: 1, title: 0, days: 1, seed: 4, enemies: ["goblin"] });
    const b = startBattle(setupFor(g, q, others(g)));
    b.tiles.forEach((t) => { t.k = "open"; delete t.fire; delete t.trap; });
    const [a, e] = [heroes(b)[0], alive(b, 1)[0]];
    e.hp = e.maxHp = 500;
    e.tile = at(8, 0);
    b.left!.tile = at(6, 4);
    plan(b);
    return { g, q, b, a, e };
  };
  it("is there from the start, behind them, on open ground", () => {
    for (let seed = 1; seed < 30; seed++) {
      const g = fresh();
      const b = startBattle(setupFor(g, makeQuest(g, "barrows", "hunt", { level: 4, title: 0, seed: seed * 2 }), others(g)));
      expect([6, 7]).toContain(b.left!.tile % 9);
      expect(b.tiles[b.left!.tile].k).toBe("open");
      expect(unitAt(b, b.left!.tile)).toBeUndefined();
    }
  });
  it("goes to whoever stood on it and did nothing else, as foretold", () => {
    const { b, a } = field();
    expect(forecast(b).taken).toBeUndefined();
    a.tile = b.left!.tile;
    expect(forecast(b).taken).toBe(true);
    a.did = b.round;
    expect(forecast(b).taken).toBeUndefined();
    delete a.did;
    endTurn(b);
    expect(b.left!.got).toBe(true);
  });
  it("cannot be found after the third round, and is found by whoever wins before that", () => {
    const { b } = field();
    for (let i = 0; i < 3; i++) { expect(b.left).toBeDefined(); for (const u of heroes(b)) u.hp = u.maxHp; endTurn(b); }
    expect(b.left).toBeUndefined();
    const quick = field();
    quick.e.hp = 1;
    quick.a.tile = at(7, 0);
    use(quick.b, quick.a.id, quick.a.kit[0], quick.e.tile);
    expect([quick.b.over, quick.b.left!.got]).toEqual(["win", true]);
  });
  it("only comes home with a win", () => {
    for (const [over, more] of [["win", true], ["recalled", false]] as const) {
      const { g, q, b } = field();
      g.board = [q];
      send(g, q.id, others(g).map((x) => x.id));
      g.pending = [{ t: "battle", questId: q.id }];
      Object.assign(b, { over, left: { ...b.left!, what: "chest", got: true } });
      const had = g.gold;
      finishBattle(g, q.id, b);
      const { outcome } = g.pending.find((p) => p.t === "outcome") as { outcome: Outcome };
      expect(outcome.left).toEqual(more ? { what: "chest", n: boxOf(q) } : undefined);
      expect(g.gold - had).toBe(outcome.gold + (more ? boxOf(q) : 0));
    }
  });
});
describe("whoever is heard first", () => {
  const field = (foe = at(8, 0), mark = at(5, 2)) => {
    const g = fresh();
    g.day = 15;
    const b = startBattle({ ...setupFor(g, makeQuest(g, "marsh", "hunt", { level: 1, title: 0, days: 1, seed: 5, enemies: ["goblin", "goblin", "goblin"] }), others(g)), lantern: undefined, left: undefined });
    b.tiles.forEach((t) => { t.k = "open"; delete t.fire; delete t.trap; });
    const [a] = heroes(b);
    for (const u of heroes(b)) if (u !== a) { u.hp = 0; u.tile = -1; }
    const [e, ...rest] = alive(b, 1);
    for (const x of rest) { x.hp = 0; x.tile = -1; }
    Object.assign(a, { hp: 300, maxHp: 300, tile: at(0, 4), mods: {}, dodge: 0, shield: 0 });
    Object.assign(e, { hp: 400, maxHp: 400, tile: foe, mods: {}, move: 0 });
    const [c] = b.coming!;
    c.tile = mark;
    plan(b);
    return { b, a, e, c };
  };
  it("is there at the end of the second round, where the snow was moving", () => {
    const { b, c } = field();
    expect([b.coming!.length, c.at]).toEqual([1, 2]);
    endTurn(b);
    expect(alive(b, 1)).toHaveLength(1);
    endTurn(b);
    expect([b.coming!.length, unitAt(b, at(5, 2))?.id]).toEqual([0, c.u.id]);
  });
  it("is held back once by whoever stands there, for the blow that was foretold", () => {
    const { b, a, c } = field();
    endTurn(b);
    a.tile = c.tile;
    const told = forecast(b).lost.get(a.id)!;
    expect(told).toBeGreaterThan(0);
    endTurn(b);
    expect([a.maxHp - a.hp, alive(b, 1).length, b.coming!.length]).toEqual([told, 1, 1]);
    a.tile = c.tile;
    endTurn(b);
    expect([alive(b, 1).length, b.coming!.length]).toEqual([2, 0]);
    expect(unit(b, c.u.id).tile).not.toBe(a.tile);
  });
  it("comes in on whatever has been left there, and that is foretold too", () => {
    for (const lay of ["pit", "trap", "one of theirs"] as const) {
      const { b, e, c } = field();
      endTurn(b);
      if (lay === "pit") b.tiles[c.tile].k = "pit";
      else if (lay === "trap") b.tiles[c.tile].trap = true;
      else e.tile = c.tile;
      const told = forecast(b).met.get(c.u.id)!;
      expect(told, lay).toBeGreaterThan(0);
      endTurn(b);
      expect(c.u.maxHp - c.u.hp, lay).toBe(told);
    }
  });
  it("only hurries when the others are down, and the fight is not over without them", () => {
    const { b, e, c } = field();
    e.hp = 0;
    endTurn(b);
    expect([b.over, alive(b, 1).map((u) => u.id)]).toEqual([undefined, [c.u.id]]);
    c.u.hp = 0;
    endTurn(b);
    expect(b.over).toBe("win");
  });
  it("does not come to somebody who has gone down", () => {
    const g = fresh();
    g.day = 16;
    const b = startBattle(setupFor(g, bossQuest(g, "barrowKing"), others(g)));
    expect(b.coming).toEqual([]);
    const king = alive(b, 1).find((u) => u.boss)!;
    for (const u of alive(b, 1)) if (u !== king) { u.hp = 0; u.bones = undefined; }
    king.intent = { move: "raiseDead", to: king.id };
    endTurn(b);
    expect(b.coming!.map((c) => [c.by, c.at])).toEqual([[king.id, 2], [king.id, 2]]);
    king.hp = 0;
    king.phases = [];
    endTurn(b);
    expect([b.over, b.coming]).toEqual(["win", []]);
  });
});
describe("what is tied up out there", () => {
  it("comes home by half, and an ember's work whole", () => {
    const home = (tie: (b: Battle) => void) => {
      const g = fresh();
      const q = makeQuest(g, "marsh", "hunt", { level: 1, title: 0, days: 1, seed: 4 });
      g.board = [q];
      g.day = night(4, 1);
      send(g, q.id, others(g).map((x) => x.id));
      g.pending = [{ t: "battle", questId: q.id }];
      const b = startBattle(setupFor(g, q, partyOf(g, q)));
      b.embers = 3;
      const a = heroes(b).at(-1)!;
      a.hp = 1;
      tie(b);
      const { hp } = a;
      const soft = bandage(a);
      b.over = "win";
      finishBattle(g, q.id, b);
      const who = g.roster.find((x) => x.id === a.who)!;
      return { gained: hp - 1, soft, home: 1 - who.wounds / maxHp(who), out: hp / a.maxHp };
    };
    const cold4 = cold(night(4, 1));
    const ember1 = home((b) => { const a = heroes(b).at(-1)!; a.acted = true; ember(b, "mend", a.id); });
    expect(ember1.soft).toBe(0);
    expect(ember1.home).toBeCloseTo(ember1.out - cold4, 1);
    const tied = home((b) => { const a = heroes(b).at(-1)!; a.hp += 30; a.patched = 30; });
    expect([tied.gained, tied.soft]).toEqual([30, 15]);
    expect(tied.out - tied.home).toBeGreaterThan(cold4 + 0.1);
  });
  it("counts whoever is mended by somebody, and never leaves them with nothing", () => {
    const g = fresh();
    const b = fight(g);
    const a = heroes(b)[0];
    a.patched = 9999;
    a.hp = 5;
    expect(bandage(a)).toBe(4);
  });
});
describe("one thing more to think of", () => {
  it("is never two, and none where the fight is about something already", () => {
    const g = fresh();
    Object.assign(g, { day: 20, embers: 0, potions: 0 });
    g.staff.braneth = 1;
    const kinds = new Set<string>();
    for (let seed = 1; seed < 60; seed++) {
      const s = setupFor(g, makeQuest(g, "barrows", "hunt", { level: 5, title: 0, seed, enemies: ["skeleton", "wraith", "ghoul"] }), others(g));
      expect(!!s.more && !!s.left).toBe(false);
      kinds.add(s.more ? "more" : s.left ?? "none");
    }
    expect([...kinds].sort()).toEqual(["bottle", "chest", "ember", "more"]);
    const goal = setupFor(g, makeQuest(g, "wood", "hunt", { title: 0 }), others(g));
    expect([goal.more, goal.left]).toEqual([undefined, undefined]);
  });
});
describe("what a great one does to everybody", () => {
  const wound = () => {
    const g = fresh();
    g.day = 20;
    const b = startBattle(setupFor(g, bossQuest(g, "barrowKing"), others(g)));
    b.tiles.forEach((t) => { t.k = "open"; delete t.fire; });
    const e = alive(b, 1).find((u) => u.boss)!;
    for (const u of alive(b, 1)) if (u !== e) { u.hp = 0; u.tile = -1; }
    b.units.find((u) => u.lantern)!.tile = at(4, 2);
    e.tile = at(8, 2);
    heroes(b).forEach((u, i) => { u.tile = at(1 + (i >> 2), i % 4); u.hp = u.maxHp = 900; u.kit = ["strike"]; });
    b.round = 2;
    plan(b);
    return { b, e };
  };
  it("is said a round before, with fewer places than people, and lands on whoever is in none of them", () => {
    const { b, e } = wound();
    const safe = [...e.great!.safe];
    expect(safe.length).toBe(Math.max(1, heroes(b).length - 2));
    expect(e.intent?.tiles).toBeUndefined();
    endTurn(b);
    expect(e.great!.safe).toEqual(safe);
    expect(e.intent!.move).toBe(GREAT.barrowKing.move);
    const [a, ...rest] = heroes(b);
    for (const u of rest) if (safe.includes(u.tile)) u.tile = at(3, 3);
    a.tile = safe[0];
    const said = forecast(b);
    expect([said.lost.has(a.id), rest.every((u) => said.lost.has(u.id))]).toEqual([false, true]);
    const struck = endTurn(b).flatMap((x) => (x.k === "hit" && x.from === e.id && rest.some((u) => u.id === x.to) ? [[x.to, x.n]] : []));
    expect(struck).toEqual(rest.map((u) => [u.id, said.lost.get(u.id)]).sort((p, q) => rest.find((u) => u.id === p[0])!.tile - rest.find((u) => u.id === q[0])!.tile));
    expect(e.great).toBeUndefined();
  });
  it("never comes if it is hurt badly enough first, and waits a round if it is stunned", () => {
    const { b, e } = wound();
    endTurn(b);
    const [a] = heroes(b);
    a.tile = at(xOf(e.tile) - 1, 2);
    if (unitAt(b, e.tile) !== e) throw new Error("somebody is in the way");
    const late = structuredClone(b);
    e.great!.left = 1;
    expect(use(b, a.id, "strike", e.tile).some((x) => x.k === "broken" && !x.late)).toBe(true);
    expect([e.great, e.intent]).toEqual([undefined, undefined]);
    const x = unit(late, e.id);
    x.intent = undefined;
    x.st.stun = 1;
    const at0 = x.great!.at;
    endTurn(late);
    expect([x.great!.at, x.intent!.move]).toEqual([at0 + 1, GREAT.barrowKing.move]);
  });
});
describe("what somebody can choose to become", () => {
  it("is never nothing: every skill changes something in a seasoned fighter", () => {
    const g = fresh();
    for (const cls of ["warrior", "mage", "cleric", "rogue"] as const) for (const two of SKILL_TREE[cls]) for (const k of two) {
      const a = makeAdventurer(g, { cls, level: 12 });
      Object.assign(a.stats, { dex: 40 });
      a.skills = [];
      a.gear = { armor: makeItem(g, "rare", { base: Object.keys(ITEMS).find((i) => ITEMS[i].slot === "armor" && ITEMS[i].classes?.includes(cls))!, tier: 4 }) };
      const before = partyMods(a, [a], g);
      a.skills = [k];
      const after = partyMods(a, [a], g);
      const only = Object.keys(SKILLS[k]).filter((m) => !["armor", "dodge"].includes(m));
      expect([derive(a, after), only.map((m) => after[m as "armor"])], k).not.toEqual([derive(a, before), only.map((m) => before[m as "armor"])]);
    }
  });
  it("does in a fight what it says", () => {
    const g = fresh();
    const b = startBattle(setupFor(g, makeQuest(g, "marsh", "hunt", { level: 1, title: 0, enemies: ["goblin"] }), others(g)));
    b.tiles.forEach((t) => { t.k = "open"; delete t.fire; });
    const [a, e] = [heroes(b)[0], alive(b, 1)[0]];
    [a.tile, e.tile] = [at(2, 0), at(8, 4)];
    for (const u of heroes(b).slice(1)) u.tile = at(0, u.id % 5);
    const still = worth(b, e, a, "bite", 10).n;
    a.mods = { ...a.mods, nimble: 25, quick: 1 };
    expect(worth(b, e, a, "bite", 10).n).toBe(still);
    b.left = { what: "chest", tile: at(3, 0), till: 3 };
    const out = walk(b, a.id, at(3, 0));
    expect([out.some((x) => x.k === "taken"), b.left.got, a.acted]).toEqual([true, true, false]);
    expect(worth(b, e, a, "bite", 10).n).toBeCloseTo(still * 0.75, -0.5);
  });
});
describe("the last step of a room", () => {
  const house = (day = 40) => {
    const g = fresh();
    for (const d of DOORS) g.flags[`open:${d}`] = 1;
    // Somebody whose past changes nothing about a room.
    setKeeper(g, { ...anyKeeper(1), origin: "sexton" });
    Object.assign(g, { day, gold: 20000 });
    for (const r of ROOM_IDS) g.rooms[r] = 2;
    return g;
  };
  it("is one of two, and can be turned round for half of what it cost", () => {
    const g = house();
    expect(build(g, "beds", 1)).toBe(true);
    expect([chilled(g), tended(g)]).toEqual([cold(40) / 2, 0.5]);
    const had = g.gold;
    expect(turn(g, "beds", 1)).toBe(false);
    expect(turn(g, "beds", 0)).toBe(true);
    expect(had - g.gold).toBe(ROOMS.beds.costs[2] / 2);
    expect([chilled(g), tended(g)]).toEqual([cold(40), 1]);
  });
  it("costs nothing to choose in a house that was finished before there was a choice", () => {
    const g = house();
    g.rooms.hearth = 3;
    const had = g.gold;
    expect(turn(g, "hearth", 1)).toBe(true);
    expect(g.gold).toBe(had);
    const b = startBattle(setupFor(g, makeQuest(g, "marsh", "hunt", { title: 0 }), others(g)));
    expect(ordersLeft(b)).toBe(g.embers + 1);
  });
  it("does what it says in every room", () => {
    const g = house();
    build(g, "yard", 0);
    build(g, "forge", 0);
    const item = makeItem(g, "rare", { tier: 4 });
    expect([places(g), nightsOf(g), canTemper(g, item)]).toEqual([5, 4, true]);
    turn(g, "yard", 1);
    turn(g, "forge", 1);
    expect([places(g), nightsOf(g), canTemper(g, item)]).toEqual([3, 2, false]);
    expect((partyMods(others(g)[0], others(g), g).armor ?? 0) - (partyMods(others(g)[0], others(g), { ...g, third: {} }).armor ?? 0)).toBe(6);
    build(g, "bar", 1);
    const three = others(g).slice(0, 3);
    while (three.length < 3) { const a = makeAdventurer(g, { level: 3 }); g.roster.push(a); three.push(a); }
    expect(three.map((a) => sitWith(g, a.id))).toEqual([true, true, false]);
    g.bosses = ["grukthak"];
    const q = bossQuest(g, "barrowKing");
    g.board = [q];
    expect(nextDrawn(g, q)).toBeDefined();
    build(g, "tower", 1);
    expect(nextDrawn(g, q)).toBeUndefined();
  });
});
describe("a debt", () => {
  it("is posted some nights later, and gives back what was taken", () => {
    const g = fresh();
    const a = g.roster.at(-1)!;
    const item = makeItem(g, "rare", { base: "sword" in ITEMS ? "sword" : Object.keys(ITEMS).find((k) => ITEMS[k].slot === "weapon")! });
    g.day = 4;
    g.debt = { who: "x", name: "Halla Dorn", enemy: "goblin", region: "marsh", item, day: 5 };
    endDay(g);
    const q = g.board.find((x) => x.owed)!;
    expect(q.kind).toBe("owed");
    expect(g.debt).toBeUndefined();
    g.pending = [];
    expect(send(g, q.id, [a.id])).toBe(true);
    g.active[0].arrives = g.day;
    g.pending = [{ t: "battle", questId: q.id }];
    const b = startBattle(setupFor(g, q, [a]));
    for (const u of alive(b, 1)) u.hp = 0;
    b.over = "win";
    finishBattle(g, q.id, b);
    expect(g.stash.some((i) => i.uid === item.uid)).toBe(true);
  });
});
describe("battle", () => {
  it("replays exactly from the same seed and orders", () => {
    const run = () => {
      const b = fight(fresh());
      const log: unknown[] = [];
      while (!b.over) log.push(...autoTurn(b), ...endTurn(b));
      return JSON.stringify([log, b]);
    };
    expect(run()).toBe(run());
  });
  it("does what it said it would do, if nobody gets out of the way", () => {
    for (let s = 1; s < 40; s++) {
      const b = fight(fresh(s), 3);
      const soon = forecast(b);
      const before = new Map(heroes(b).map((u) => [u.id, u.hp]));
      endTurn(b);
      // What burns and bleeds comes on top, and nothing is ever worse than it looked by more than that.
      for (const u of heroes(b)) if (u.hp > 0) expect(u.hp, `seed ${s}`).toBeLessThanOrEqual(before.get(u.id)!);
      expect(soon.hp.size).toBeGreaterThan(0);
    }
  });
  it("shows the same number that the blow then does", () => {
    const b = fight(fresh(3), 2);
    for (const u of heroes(b)) {
      const id = u.kit.find((k) => MOVES[k].aim === "foe" && MOVES[k].does.length === 1 && MOVES[k].does[0].e === "hit")!;
      const r = reach(b, u);
      const spot = [...r.values()].find((x) => canStand(r, x.tile) && targets(b, u, id, x.tile).length);
      if (!spot) continue;
      if (spot.tile !== u.tile) walk(b, u.id, spot.tile);
      const to = targets(b, u, id)[0];
      const foe = unitAt(b, to)!;
      const said = preview(b, u.id, id, to).get(foe.id)!;
      const had = foe.hp + foe.shield;
      use(b, u.id, id, to);
      expect(had - foe.hp - foe.shield).toBe(said.n);
      return;
    }
    throw new Error("nobody could reach anybody");
  });
  it("lets what takes no turn be done only once in one", () => {
    for (const k of Object.keys(MOVES).filter((k) => MOVES[k].free && !MOVES[k].low)) {
      const b = fight(fresh(), 3);
      const u = heroes(b)[0];
      u.kit = [k]; u.cds = {};
      for (const v of heroes(b)) v.hp = Math.ceil(v.maxHp / 2);
      const to = targets(b, u, k)[0];
      if (to === undefined) continue;
      use(b, u.id, k, to);
      expect(ready(b, u, k), k).toBe(false);
    }
  });
  it("lets everyone walk once and act once a round", () => {
    const b = fight(fresh());
    const u = heroes(b)[0];
    const to = [...reach(b, u).values()].find((x) => x.tile !== u.tile && canStand(reach(b, u), x.tile))!.tile;
    expect(walk(b, u.id, to).length).toBeGreaterThan(0);
    expect(u.tile).toBe(to);
    const free = Array.from({ length: TILES }, (_, i) => i).find((i) => !unitAt(b, i) && i !== to)!;
    expect(walk(b, u.id, free)).toEqual([]);
    endTurn(b);
    if (!b.over) expect(unit(b, u.id).steps).toBeGreaterThan(0);
  });
  it("hurts people who are pushed into a wall", () => {
    const g = fresh();
    setKeeper(g, { ...anyKeeper(1), origin: "deserter" });
    const b = startBattle({ ...setupFor(g, makeQuest(g, "road", "hunt", { level: 1, enemies: ["boar"] }), others(g)) });
    const [me, foe] = [heroes(b)[0], alive(b, 1)[0]];
    b.tiles.forEach((k) => (k.k = "open"));
    for (const u of heroes(b).slice(1)) u.tile = at(0, 4);
    [me.tile, foe.tile] = [at(5, 1), at(6, 1)];
    b.tiles[at(7, 1)].k = "rock";
    const had = foe.hp;
    const out = use(b, me.id, "shove", foe.tile);
    expect(out.some((e) => e.k === "shoved" && e.crash)).toBe(true);
    expect(foe.hp).toBeLessThan(had);
  });
  it("spends an ember per order and refuses when there are none", () => {
    const b = fight(fresh());
    const u = heroes(b)[0];
    for (let i = ordersLeft(b); i > 0; i--) {
      u.hp = 1;
      expect(ember(b, "mend", u.id).length).toBeGreaterThan(0);
    }
    u.hp = 1;
    expect(ordersLeft(b)).toBe(0);
    expect(ember(b, "mend", u.id)).toEqual([]);
  });
  it("takes a round to get away, and does not count as a win", () => {
    const b: Battle = fight(fresh(), 1);
    expect(recall(b)).toBe(true);
    if (!b.over) endTurn(b);
    expect(["recalled", "loss"]).toContain(b.over);
  });
  it("is over when the one you came for falls, or when the one you came to keep does", () => {
    const g = fresh();
    const about = (region: "marsh" | "wood", title: number) => startBattle(setupFor(g, makeQuest(g, region, "hunt", { level: 1, title }), others(g)));
    const named = about("marsh", 1);
    const one = named.units.find((u) => u.mark)!;
    one.hp = 0;
    endTurn(named);
    expect(named.over).toBe("win");
    const kept = about("wood", 1);
    kept.units.find((u) => u.kept)!.hp = 0;
    endTurn(kept);
    expect(kept.over).toBe("loss");
  });
  it("lets nobody off the road for nothing once the months are bad", () => {
    const g = fresh();
    g.day = 40;
    const b = fight(g);
    expect(recall(b)).toBe(false);
    const last = stayers(b)[0];
    expect(last.who).not.toBe(KEEPER);
    leave(b, last.id);
    expect([b.over, b.stays]).toEqual(["recalled", last.who]);
  });
  it("starts nobody on top of anybody", () => {
    for (let s = 1; s < 40; s++) {
      const tiles = fight(fresh(s), 5).units.map((u) => u.tile);
      expect(new Set(tiles).size).toBe(tiles.length);
      expect(Math.min(...tiles)).toBeGreaterThanOrEqual(0);
    }
    expect(dist(at(0, 0), at(2, 1))).toBe(3);
  });
  it("always ends", () => {
    for (let s = 1; s < 60; s++) expect(finish(fight(fresh(s), 1 + (s % 12))).over).toBeTruthy();
  });
  it("gets harder with level", () => {
    const g = fresh();
    const at = (level: number) => odds(setupFor(g, makeQuest(g, "wood", "hunt", { level }), others(g)));
    expect(at(1)).toBeGreaterThan(at(14));
  });
  it("brings the lost back with their own gear in the last siege", () => {
    const g = fresh();
    const lost = others(g)[0];
    turnHollow(g, lost);
    const b = startBattle(setupFor(g, makeQuest(g, "deep", "siege", { enemies: ["hollow"] }), others(g)));
    expect(b.units.some((u) => u.side === 1 && u.who === lost.id)).toBe(true);
    expect(b.waves.length).toBe(2);
  });
});

describe("a fight that is won", () => {
  it("is only called that when it is, and then goes the way it was said", () => {
    let said = 0;
    for (let seed = 1; seed < 40; seed++) {
      const g = fresh(seed);
      for (const a of g.roster) giveXp(a, LEVEL_XP[seed % 6]);
      const b = startBattle(setupFor(g, makeQuest(g, "marsh", "hunt", { level: 1 + (seed % 5) }), others(g)));
      const n = settled(b);
      if (n === undefined) continue;
      said++;
      finish(b);
      expect([b.over, b.spent, b.drunk, heroes(b).filter((u) => u.hp <= 0).length]).toEqual(["win", 0, 0, 0]);
      expect(heroes(b).reduce((x, u) => x + (u.hp - bandage(u)) / u.maxHp, 0) / heroes(b).length).toBeCloseTo(n);
    }
    expect(said).toBeGreaterThan(3);
    expect(said).toBeLessThan(39);
  });
});

describe("what they carry", () => {
  const won = (kills = 0) => {
    const g = fresh();
    const q = bossQuest(g, "grukthak");
    g.active.push(q); q.party = others(g).map((a) => a.id);
    for (const a of others(g)) { a.questId = q.id; a.gear.weapon = makeItem(g, "common", { base: "sword", tier: 1 }); }
    g.pending = [{ t: "battle", questId: q.id }];
    const b = startBattle(setupFor(g, q, others(g)));
    heroes(b)[0].kills = kills;
    b.over = "win";
    finishBattle(g, q.id, b);
    return { g, a: others(g)[0], o: (g.pending.find((p) => p.t === "outcome") as { outcome: Outcome }).outcome };
  };
  it("is one of three, and the other two are sold", () => {
    const { g, o } = won();
    expect(o.offer!.map((i) => i.rarity)).toEqual(["legendary", "rare", "rare"]);
    expect(new Set(o.offer!.map((i) => ITEMS[i.base].slot)).size).toBe(3);
    const [gold, take, had] = [g.gold, o.offer![1], g.stash.length];
    expect(takeSpoil(g, "nothing")).toBe(false);
    expect(takeSpoil(g, take.uid)).toBe(true);
    expect([o.item, o.offer, g.stash.length]).toEqual([take, undefined, had + 1]);
    expect(g.gold).toBeGreaterThan(gold);
    expect(takeSpoil(g, take.uid)).toBe(false);
  });
  it("gets a name when it has been through enough, and then through a great one", () => {
    expect(won(WORK - 1).a.gear.weapon!.named).toBeUndefined();
    const { a, o } = won(WORK);
    expect(a.gear.weapon!.named).toEqual({ boss: "grukthak", who: a.name, affix: "thirsty" });
    expect(o.named!.who).toBe(a.name);
    expect(ownMods(a).lifesteal).toBeGreaterThan(0);
  });
  it("does what only it does", () => {
    const g = fresh();
    const b = fight(g, 3);
    const [u, v] = heroes(b);
    const foe = alive(b, 1)[0];
    foe.atk = 100;
    u.tile = at(2, 2); foe.tile = at(3, 2); v.tile = at(0, 0);
    const n = worth(b, foe, u, "bite", 1).n;
    v.tile = at(2, 1); v.mods = { oath: 1 }; v.st.brace = 1;
    expect(worth(b, foe, u, "bite", 1).n).toBeLessThan(n * 0.6);
    u.mods = { paid: 1 }; u.hp = 1; u.ward = false; u.shield = 0; u.sworn = []; v.tile = u.tile - 1; v.mods = {};
    b.fee = undefined;
    foe.atk = 500; foe.kit = ["bite"]; foe.intent = { move: "bite", to: u.id };
    for (const x of alive(b, 1)) if (x !== foe) x.hp = 0;
    endTurn(b);
    expect([b.fee, u.used.includes("paid")]).toEqual([60, true]);
  });
});
describe("what they are known for", () => {
  const seen = (over: Partial<ReturnType<typeof heroes>[number]> = {}) => {
    const g = fresh();
    g.roster.push(makeAdventurer(g), makeAdventurer(g));
    const b = fight(g, 3);
    Object.assign(heroes(b)[1], over);
    return { g, b, id: others(g)[1].id };
  };
  it("is what was seen of them", () => {
    const at = (over: Parameters<typeof seen>[0]) => { const { b, id } = seen(over); return seenOf(b, id); };
    expect(at({})).toEqual({});
    expect(at({ slew: true })).toEqual({ giantFeller: true });
    expect(at({ kills: 4 })).toEqual({ notAMark: true });
    expect(at({ kills: 4, took: 9999 })).toEqual({ held: true });
    expect(at({ slew: true, hp: 0 })).toEqual({});
    const { b, id } = seen();
    for (const u of heroes(b)) if (u.who !== id) u.hp = 0;
    expect(seenOf(b, id)).toEqual({ lastUp: true });
  });
  it("is one thing at a time, two in a life, and not every night", () => {
    const { g } = seen();
    const a = g.roster[1];
    const say = (k: string) => known(g, [{ a, down: false, seen: { [k]: true } }], true);
    expect(say("held")).toEqual({ who: a.name, trait: "held" });
    expect(say("giantFeller")).toBeUndefined();
    g.day += 3;
    expect(say("held")).toBeUndefined();
    expect(say("giantFeller")!.trait).toBe("giantFeller");
    g.day += 3;
    expect(say("notAMark")).toBeUndefined();
  });
  it("leaves one scar, now and then", () => {
    const { g } = seen();
    for (let i = 0; i < 200; i++) known(g, others(g).map((a) => ({ a, down: true })), false);
    for (const a of others(g)) expect(a.traits.filter((t) => TRAITS[t].earned === "scar").length).toBe(1);
  });
  it("is never what somebody comes through the door with", () => {
    for (const t of [...ROLLED_GOOD, ...ROLLED_BAD]) expect(TRAITS[t].earned, t).toBeUndefined();
    for (const k in CAST) expect(TRAITS[`${k}Own`].earned).toBe("own");
  });
});
describe("the way in", () => {
  const at8 = (region: "marsh" | "wood" | "pass" | "barrows", kind: "tale" | "hill" | "hollow" = "tale") => {
    const g = fresh();
    for (const a of g.roster) for (const s of STATS) a.stats[s] = Math.max(a.stats[s], 10);
    const q = makeQuest(g, region, kind, { level: 4, title: 0, enemies: ["goblin", "goblinShield", "slinger", "goblin"] });
    return { g, q, b: startBattle(setupFor(g, q, others(g))) };
  };
  it("is one of two that the country has, and is shut to those who have not enough", () => {
    const { g, q, b } = at8("marsh");
    expect(waysIn(b, q, others(g)).map((w) => [w.k, w.open])).toEqual([["talk", true], ["break", true]]);
    for (const a of g.roster) a.stats.cha = 3;
    expect(waysIn(b, q, others(g))[0].open).toBe(false);
    expect(waysIn(b, { ...q, kind: "hunt" }, others(g))).toEqual([]);
    expect(waysIn(b, { ...q, kind: "siege" }, others(g))).toEqual([]);
  });
  it("does what it says, before the first round, and takes what it says", () => {
    const go = (region: Parameters<typeof at8>[0], k: EntryId) => { const { g, b } = at8(region); const who = others(g)[0].id; const was = structuredClone(b); const out = enterBy(b, k, who); expect(out.length, k).toBeGreaterThan(0); expect([b.round, b.over], k).toEqual([1, undefined]); return { b, was, you: heroes(b).find((u) => u.who === who)! }; };
    const talk = go("marsh", "talk");
    expect(alive(talk.b, 1).length).toBe(3);
    expect(alive(talk.b, 1).every((u) => u.st.roused === 3)).toBe(true);
    const brk = go("marsh", "break");
    expect([brk.you.st.mark, brk.you.st.taunt, brk.you.st.roused]).toEqual([2, 1, 1]);
    const quiet = go("wood", "quiet");
    expect(alive(quiet.b, 1).filter((u) => u.st.stun).length).toBe(2);
    expect(quiet.you.tile).not.toBe(quiet.was.units.find((u) => u.id === quiet.you.id)!.tile);
    const read = go("wood", "read");
    expect(read.b.tiles.filter((x) => x.trap).length).toBe(2);
    expect(reach(read.b, read.you).size).toBeLessThanOrEqual(read.was.tiles.length);
    expect(walk(read.b, read.you.id, read.you.tile + 1)).toEqual([]);
    const pray = go("barrows", "pray");
    expect(heroes(pray.b).filter((u) => u.ward).length).toBe(2);
    expect(pray.you.acted).toBe(true);
  });
  it("sends nobody home whom the fight is about", () => {
    const { g, q, b } = at8("marsh");
    for (const u of alive(b, 1)) u.mark = true;
    expect(waysIn(b, q, others(g)).map((w) => w.k)).toEqual(["break"]);
  });
});
describe("the first fight, for somebody who has never played", () => {
  const school = (origin: (typeof ORIGINS)[number]) => startBattle(firstNight(makeKeeper({ ...anyKeeper(3), origin }), true));
  it("is won by somebody who only ever clicks the first enemy that lights up", () => {
    for (const origin of ORIGINS) {
      const b = school(origin);
      while (!b.over && b.round < 20) {
        for (const u of heroes(b)) {
          const foe = !b.over && u.hp > 0 && prey(b, u)[0];
          if (!foe) continue;
          const how = rush(b, u, foe)!;
          if (how.tile !== u.tile) walk(b, u.id, how.tile);
          use(b, u.id, how.id, foe.tile);
        }
        if (!b.over) endTurn(b);
      }
      expect([origin, b.over]).toEqual([origin, "win"]);
    }
  });
  it("opens one thing after another, and never takes one back", () => {
    const b = school("sellsword");
    const you = heroes(b)[0];
    const open = (round: number) => { b.round = round; return you.kit.filter((k) => ready(b, you, k)).length; };
    const seen = [1, 2, 3, 4, 5, 6].map(open);
    expect(seen.slice(0, 3)).toEqual([1, 1, 2]);
    expect(seen).toEqual([...seen].sort((p, q) => p - q));
    b.round = 3;
    expect(ordersLeft(b)).toBe(0);
    b.round = 4;
    expect(ordersLeft(b)).toBe(3);
  });
});
describe("why it cannot be done", () => {
  it("has a reason for every tile that does nothing, and for no tile that does something", () => {
    for (const seed of [1, 2, 3, 4]) {
      const b = startBattle({ ...firstNight(makeKeeper(anyKeeper(seed))), seed });
      for (let round = 0; round < 3 && !b.over; round++) {
        for (const u of heroes(b).filter((v) => v.hp > 0)) {
          const r = reach(b, u);
          for (let k = 0; k < TILES; k++) {
            const on = unitAt(b, k);
            if (on?.side === 1) expect([k, !noStrike(b, u, on)]).toEqual([k, !!rush(b, u, on)]);
            else if (!on) expect([k, !noWalk(b, u, k)]).toEqual([k, mayStep(b, u) && canStand(r, k)]);
            for (const id of u.kit) expect([id, k, !noAim(b, u, id, k)]).toEqual([id, k, targets(b, u, id).includes(k)]);
          }
        }
        autoTurn(b);
        if (!b.over) endTurn(b);
      }
    }
  });
  it("shows a move's reach as every tile it could be aimed at", () => {
    const b = startBattle(firstNight(makeKeeper(anyKeeper(1))));
    for (const u of heroes(b)) for (const id of u.kit) if (MOVES[id].aim !== "self") for (const k of targets(b, u, id)) if (k !== u.tile) expect(scope(b, u, id)).toContain(k);
  });
});
describe("the keeper", () => {
  it("can be anyone, and the first night can be lost or won", () => {
    for (const origin of ORIGINS) {
      const k = makeKeeper({ ...anyKeeper(3), origin });
      expect(unpackFace(k.look).origin).toBe(origin);
      const b = finish(startBattle(firstNight(k)), true);
      expect(b.over, origin).toBe("win");
      expect(ORIGIN_KIT[origin].kit.every((m) => MOVES[m]), origin).toBe(true);
    }
  });
  it("writes the first night down", () => {
    const g = fresh();
    const n = g.roster.length;
    setKeeper(g, { ...anyKeeper(2), name: "Ash", origin: "witch" });
    expect([g.roster.length, keeperOf(g).name, originOf(g), g.flags["origin:witch"]]).toEqual([n, "Ash", "witch", 1]);
    expect(payroll(g)).toBe(others(g).reduce((s, a) => s + wageOf(a), 0));
  });
  it("sits with one of them a night", () => {
    const g = fresh();
    const [a, b] = others(g);
    const before = a.loyalty;
    expect(sitWith(g, a.id)).toBe(true);
    expect(a.loyalty).toBeGreaterThan(before);
    expect([canSit(g, a), canSit(g, b)]).toEqual([false, false]);
  });
  it("is worth something to the house, whatever they were", () => {
    const as = (origin: (typeof ORIGINS)[number]) => { const g = fresh(); setKeeper(g, { ...anyKeeper(2), origin }); return g; };
    const [none, sword, runs, songs, digs, hunts, herbs] = (["sexton", "sellsword", "deserter", "lamplighter", "sexton", "poacher", "witch"] as const).map(as);
    expect(payroll(sword)).toBe(Math.round(payroll(none) * 0.9));
    expect([nightsOf(none), nightsOf(runs)]).toEqual([4, 3]);
    expect(emberMax(songs)).toBe(emberMax(none) + 1);
    expect(digs.flags["origin:sexton"]).toBe(1);
    expect(cleanseBy(herbs)).toBeGreaterThan(cleanseBy(none) * 1.3);
    const purse = (g: Game) => {
      const q = makeQuest(g, "marsh", "hunt", { id: "x", level: 1, gold: 1000, enemies: ["goblin"], party: others(g).map((a) => a.id) });
      Object.assign(g, { active: [q], pending: [{ t: "battle", questId: "x" }] });
      for (const a of others(g)) a.traits = [];
      const f = startBattle(setupFor(g, q, partyOf(g, q)));
      f.over = "win";
      finishBattle(g, "x", f);
      const p = g.pending[0];
      return p.t === "outcome" ? p.outcome.gold : 0;
    };
    expect(purse(hunts) / purse(none)).toBeCloseTo(1.1, 1);
  });
});

describe("story", () => {
  it("opens the house one step at a time", () => {
    const g = newGame(5, "Test");
    expect(g.roster.length).toBe(3);
    g.pending.shift();
    expect([canEndDay(g), hire(g, g.candidates[0].id), light(g), light(g)]).toEqual([false, false, true, false]);
    resolveEvent(g, 0);
    const had = g.gold;
    expect(hire(g, g.candidates[0].id)).toBe(true);
    expect(g.gold).toBe(had);
    expect(isOpen(g, "board")).toBe(false);
    resolveEvent(g, 0);
    expect(send(g, g.board[0].id, others(g).map((a) => a.id))).toBe(true);
    expect(canEndDay(g)).toBe(true);
  });
  it("opens every door by the day the last of them is due", () => {
    const g = playGame(11, "gentle", 1, 34);
    // Your own hand is only thought of by somebody who has run short.
    if (!g.over) for (const d of DOORS) if (d !== "hand") expect(isOpen(g, d), d).toBe(true);
  });
  it("never puts the same named person in two places", () => {
    for (let s = 0; s < 6; s++) {
      const g = playGame(s * 7 + 1, "true", 1, 30);
      const all = [...g.roster, ...g.candidates, ...g.fallen.map((f) => f.who)].map((a) => a.cast).filter(Boolean);
      expect(new Set(all).size, `seed ${s}`).toBe(all.length);
    }
  }, 60_000);
  it("never leaves you without a choice you can make", () => {
    // A roll is always possible where somebody is sure to be there to make it.
    const free = (e: EventDef) => e.choices.some((c) => !c.gold && !c.embers && !c.cls && (!c.check || e.hero || ["road", "delve"].includes(e.at)) && !c.needs && !c.unless && !asks(c));
    expect(Object.keys(EVENTS).filter((k) => !free(EVENTS[k]))).toEqual([]);
  });
  it("survives a keeper who says anything to anyone", () => {
    for (let s = 0; s < 6; s++) expect(playGame(5090 + s, "gentle", -1).over).toBeDefined();
  }, 120_000);
  it("finds a bed for the boy from the Crown, however full the house is", () => {
    const g = fresh();
    while (g.roster.length < 30) g.roster.push(makeAdventurer(g));
    g.pending = [{ t: "event", event: "candidate" }];
    expect(resolveEvent(g, 0)?.changes[0]).toMatchObject({ k: "recruit", who: "Orrin" });
    expect(g.roster.at(-1)).toMatchObject({ race: "human", cls: "warrior" });
  });
  it("takes one answer a day, and knows the right one", () => {
    const g = fresh();
    expect(answer(g, "god")).toBe(false);
    for (const c of CLUES.slice(0, CLUES_NEEDED)) g.flags[`clue:${c}`] = 1;
    expect([answer(g, "faces"), answer(g, "god")]).toEqual([true, false]);
    g.pending = [];
    g.day++;
    expect(answer(g, "god")).toBe(true);
    expect(g.pending[0]).toMatchObject({ event: "answerRight" });
  });
});

describe("days", () => {
  it("tells you who died, and what is done with what they carried", () => {
    const g = playGame(5000, "true", 1, 21);
    const others = g.roster.filter((a) => a.id !== KEEPER);
    const [dead, friend] = [others.find((a) => a.cast)!, others.find((a) => a.id !== others.find((x) => x.cast)!.id)!];
    dead.cls = friend.cls;
    g.pending = [];
    g.active = [];
    for (const a of g.roster) delete a.questId;

    const sword = { ...g.stash[0], uid: "theirs", base: { warrior: "sword", mage: "staff", cleric: "censer", rogue: "dagger" }[friend.cls] } as Item;
    g.stash.push(sword);
    g.roster = g.roster.filter((a) => a !== dead);
    g.fallen = [{ who: dead, day: g.day, cause: "battle", weapon: "theirs" }];
    g.bonds = { [[dead.id, friend.id].sort().join("|")]: 80 };
    endDay(g);
    const at = g.pending.findIndex((p) => p.t === "event" && p.event === "emptyPlace");
    expect(at).toBeGreaterThanOrEqual(0);
    g.pending = [g.pending[at]];
    expect(g.pending[0]).toMatchObject({ hero: dead.id });
    resolveEvent(g, 0);
    expect(g.stash.some((i) => i.uid === "theirs")).toBe(false);
  });
  it("brings everybody home behind somebody who does", () => {
    const lead = (cast: string) => ({ ...makeAdventurer(fresh()), id: cast, cast });
    const party = [lead("krusk"), lead("halla"), lead("norri")];
    expect(party.map(wayOf)).toEqual(["on", "home", "alone"]);
    expect(carrier({ kind: "hunt", lead: "halla" }, party)?.id).toBe("halla");
    expect(carrier({ kind: "siege" }, party)).toBeUndefined();
    expect(Object.values(LEADS).flat().sort()).toEqual(Object.keys(CAST).sort());
  });
  it("takes wages and folds the guild after three unpaid days", () => {
    const g = fresh();
    const due = payroll(g);
    const had = g.gold;
    expect(endDay(g)).toBe(true);
    // What the taproom takes comes in after the wages have gone out.
    expect(g.gold).toBe(had - due + TAPROOM.gold[g.staff.aeris]);
    for (let i = 0; i < 3; i++) {
      g.pending = [];
      g.gold = 0;
      endDay(g);
    }
    expect(g.over?.reason).toBe("ruin");
  });
  it("a sent party fights on arrival, comes home and is paid", () => {
    const g = fresh();
    const q = g.board.find((x) => x.kind === "hunt")!;
    q.enemies = ["goblin"];
    q.gold = 100;
    expect(send(g, q.id, others(g).map((a) => a.id))).toBe(true);
    expect(send(g, q.id, [others(g)[0].id])).toBe(false);
    for (let i = 0; i < 6 && g.pending[0]?.t !== "battle"; i++) {
      while (g.pending[0]?.t === "event") resolveEvent(g, EVENTS[g.pending[0].event].choices.length - 1);
      if (!g.pending.length) endDay(g);
    }
    expect(canEndDay(g)).toBe(false);
    const before = g.gold;
    finishBattle(g, q.id, finish(startBattle(setupFor(g, q, partyOf(g, q)))));
    const out = g.pending[0];
    const paid = out.t === "outcome" ? out.outcome.gold + (out.outcome.left?.what === "chest" ? out.outcome.left.n : 0) : 0;
    expect(paid).toBeGreaterThanOrEqual(100);
    expect(g.gold).toBe(before + paid);
    expect(g.roster.every((a) => !a.questId)).toBe(true);
    expect(g.pending[0].t).toBe("outcome");
  });
  it("hears of a plain hunt in the morning, unless you asked to be there", () => {
    const morning = (own: boolean) => {
      const g = fresh(21);
      g.totals.quests = 4;
      g.flags["been:marsh"] = 1;
      for (const a of g.roster) giveXp(a, 4000);
      const q = makeQuest(g, "marsh", "hunt", { level: 1 });
      q.days = 1;
      g.board = [q];
      expect(send(g, q.id, others(g).map((a) => a.id), own)).toBe(true);
      endDay(g);
      return g;
    };
    const told = morning(false);
    expect(told.report!.back?.map((o) => o.win)).toEqual([true]);
    expect(told.pending.some((p) => p.t === "battle")).toBe(false);
    expect(told.active).toHaveLength(0);
    expect(morning(true).pending[0].t).toBe("battle");
  });
  it("lets you say it once, and does not let you forget it", () => {
    const g = fresh(5);
    g.day = 20;
    const q = makeQuest(g, "marsh", "hunt", { level: 1 });
    q.party = others(g).map((a) => a.id);
    g.active = [q];
    g.pending = [{ t: "battle", questId: q.id }];
    const b = startBattle(setupFor(g, q, others(g)));
    const friend = heroes(b).find((u) => u.who !== KEEPER)!;
    expect(lying(b)).toBeUndefined();
    friend.hp = 0;
    expect(lying(b)?.id).toBe(friend.id);
    callUp(b, friend.id);
    expect(friend.hp).toBeGreaterThan(0);
    friend.hp = 0;
    expect(lying(b)).toBeUndefined();
    friend.hp = 5;
    for (const u of b.units) if (u.side) u.hp = 1;
    finishBattle(g, q.id, finish(b));
    expect(g.roster.find((a) => a.id === friend.who)?.traits).toContain("raised");
    expect(setupFor(g, q, others(g)).voice).toBeUndefined();
  });
  it("survives a save in the middle of anything", () => {
    const a = fresh(31);
    let b = decode(encode(a))!;
    for (let i = 0; i < 20 && !a.over; i++) {
      for (const g of [a, b]) {
        playDay(g);
        if (canEndDay(g)) endDay(g);
      }
      b = decode(encode(b))!;
    }
    expect(b).toEqual(JSON.parse(JSON.stringify(a)));
  });
  it("goes on with the last night from the middle of it", () => {
    const g = playGame(1077, "true", 1, 78);
    const q = g.board.find((x) => x.kind === "siege")!;
    const a = startBattle(setupFor(g, q, others(g).slice(0, 6)));
    for (let i = 0; i < 30 && !a.over; i++) {
      const b = JSON.parse(JSON.stringify(a)) as Battle;
      for (const x of [a, b]) { autoTurn(x); if (!x.over) endTurn(x); }
      expect(JSON.parse(JSON.stringify(b)), `round ${a.round}`).toEqual(JSON.parse(JSON.stringify(a)));
    }
    expect(a.awake).toBeTruthy();
  }, 30_000);
  it("plays whole campaigns to an ending", () => {
    for (let s = 0; s < 4; s++) expect(playGame(s * 101 + 3).over, `seed ${s}`).toBeTruthy();
  }, 300_000);
  it("lets a busy guild hear its people's own stories", () => {
    // It says nothing at the gate here: weighing every order doubles what a game takes, and this is not about that.
    const was = habits.order;
    habits.order = "none";
    const games = Array.from({ length: 12 }, (_, s) => playGame(s * 77 + 1000));
    habits.order = was;
    const heard = (end: string) => games.reduce((n, g) => n + g.seen.filter((e) => e.endsWith(end)).length, 0) / games.length;
    expect(heard("Confide")).toBeGreaterThan(4);
    expect(heard("Ask")).toBeGreaterThan(2.5);
  }, 300_000);
});

describe("guild", () => {
  it("hires for a price, and dismissing returns gear", () => {
    const g = fresh();
    const c = g.candidates[0];
    const had = g.gold;
    expect(hire(g, c.id)).toBe(true);
    expect(g.gold).toBe(had - hireCost(c));
    const w = others(g).find((a) => a.cls === "warrior")!;
    expect(equip(g, w.id, g.stash[0].uid)).toBe(true);
    expect(g.stash.length).toBe(0);
    dismiss(g, w.id);
    expect(g.stash.length).toBe(1);
  });
  it("cleansing costs an ember", () => {
    const g = fresh();
    const a = others(g)[0];
    a.corruption = 50;
    expect(cleanse(g, a.id)).toBe(true);
    expect([g.embers, a.corruption]).toEqual([2, 28]);
    expect(cleanse(g, KEEPER)).toBe(false);
  });
  it("lets two of their moves grow into something, once each, and in the same place", () => {
    const g = fresh();
    const looks = [...Object.keys(CAST).map((k) => ({ ...makeAdventurer(g), cast: k, cls: CAST[k].cls, look: 0 })), ...Array.from({ length: 60 }, (_, i) => makeAdventurer(newGame(i + 1, "T")))];
    for (const a of [...looks, ...ORIGINS.map((_, i) => makeKeeper(anyKeeper(i)))]) {
      expect(turnsOf(a, 0).length, a.name).toBe(3);
      expect(turnsOf(a, 1).length, a.name).toBe(2);
      expect(growing(a, 0)).not.toBe(growing(a, 1));
      for (const k of [...turnsOf(a, 0), ...turnsOf(a, 1)]) expect(MOVES[k], k).toBeDefined();
    }
    // The plain one is there when nothing else is: it never has to be waited for.
    for (const k in PLAIN) for (const turn in PLAIN[k]) expect([MOVES[`${k}~${turn}`].cd, MOVES[`${k}~${turn}`].once, MOVES[`${k}~${turn}`].aim], `${k}~${turn}`).toEqual([undefined, undefined, "foe"]);
    const a = g.roster[1];
    const before = kitOf(a);
    expect(openDeep(a)).toBeUndefined();
    while (levelOf(a) < DEEP_LEVELS[1]) giveXp(a, 50);
    const [plain, own] = [turnsOf(a, 0)[1], turnsOf(a, 1)[0]];
    expect(deepen(g, a.id, own)).toBe(false);
    expect(deepen(g, a.id, plain) && deepen(g, a.id, own)).toBe(true);
    expect(deepen(g, a.id, own) || openDeep(a)).toBeFalsy();
    expect(kitOf(a).map((k) => k.split("~")[0])).toEqual(before);
    expect(kitOf(a)).toContain(plain);
  });
  it("finds something in them that their calling never asked for, if it is theirs", () => {
    const g = fresh();
    const a = { ...makeAdventurer(g, { cls: "cleric", race: "human" }), traits: [] };
    for (const [n, is] of [[7, 0], [8, 1], [13, 1], [14, 2]]) { a.stats.dex = n; expect(knacksIn(a, "dex")).toBe(is); }
    expect(derive(a, ownMods(a)).move).toBe(derive({ ...a, stats: { ...a.stats, dex: 7 } }).move + 1);
    expect(ownMods(a).light).toBe(1);
    // Not what they live by, and not what is on their finger.
    a.stats.fai = 20;
    expect(ownMods(a).warded).toBeUndefined();
    a.stats.dex = 7;
    a.gear.trinket = { uid: "x", base: "ring", rarity: "rare", tier: 4, affix: "swift" };
    expect(knacksIn(a, "dex")).toBe(0);
    // Left to themselves they learn what they were going to learn.
    const left = makeAdventurer(g, { cls: "warrior", level: 15 });
    expect(STATS.filter((s) => knacksFor("warrior", s) && left.stats[s] >= KNACK_AT[1])).toEqual([]);
    const m = { ...makeAdventurer(g, { cls: "warrior" }) };
    m.stats.fai = 14;
    const b = startBattle({ ...setupFor(g, makeQuest(g, "marsh", "hunt", { level: 1 }), [m]) });
    expect(heroes(b)[0].ward).toBe(true);
  });
  it("levels bring points, health and a bigger wage", () => {
    const g = fresh();
    const a = others(g)[0];
    const [hp, wage] = [maxHp(a), wageOf(a)];
    giveXp(a, 300);
    expect(a.points).toBe(10);
    expect(maxHp(a)).toBeGreaterThan(hp);
    expect(wageOf(a)).toBeGreaterThan(wage);
  });
});

describe("letting them see to it", () => {
  it("goes on with what they were last told to work on", () => {
    const g = fresh();
    const [a, b] = others(g);
    for (const x of [a, b]) giveXp(x, LEVEL_XP[1]);
    const to = STATS.filter((s) => knacksFor(a.cls, s))[0];
    for (const s of [to, to, "con", "con", to] as const) expect(spendPoint(g, a.id, s)).toBe(true);
    const was = { ...a.stats };
    for (const x of [a, b]) giveXp(x, LEVEL_XP[2] - LEVEL_XP[1]);
    expect(tidy(g)).toBe(true);
    expect([a.stats[to] - was[to], a.stats.con - was.con, a.points, b.points]).toEqual([3, 2, 0, 0]);
  });
});

describe("the rules of the house", () => {
  it("lets three of a level's five points go into one thing, and no more", () => {
    const g = fresh();
    const a = others(g)[0];
    a.points = 0;
    a.put = undefined;
    giveXp(a, 100);
    const gained = levelOf(a) - 1;
    expect(a.points).toBe(gained * POINTS_PER_LEVEL);
    let n = 0;
    while (raise(a, "str")) n++;
    expect(n).toBe(gained * POINTS_IN_ONE);
    expect(a.points).toBe(gained * (POINTS_PER_LEVEL - POINTS_IN_ONE));
    expect(raise(a, "con")).toBe(true);
  });
  it("makes the dark worth something, and takes it out of their health", () => {
    const a = others(fresh())[0];
    a.corruption = 0;
    const clean = derive(a);
    a.corruption = 80;
    const dark = derive(a);
    expect(dark.hp).toBeLessThan(clean.hp);
    expect(dark.atk).toBeGreaterThan(clean.atk);
  });
  it("is cheaper to be liked, and they will not go out for somebody they are done with", () => {
    const g = fresh();
    const a = others(g)[0];
    const at = (n: number) => (a.loyalty = n, wageOf(a));
    expect(at(90)).toBeLessThanOrEqual(at(60));
    expect(at(60)).toBeLessThanOrEqual(at(30));
    a.loyalty = 10;
    expect(mayGo(a, g.board[0])).toBe(false);
  });
  it("trains three at a time, one thing each, only at home and in one piece", () => {
    const g = fresh();
    g.rooms.yard = 1;
    while (g.roster.length < 5) g.roster.push(g.candidates.pop()!);
    const [a, b, c, d] = others(g);
    expect([a, b, c, d].map((x) => train(g, x.id, "con"))).toEqual([true, true, true, false]);
    const had = [a, b, c].map((x) => x.stats.con);
    b.wounds = 5;
    c.questId = "elsewhere";
    for (let i = 0; i < TRAINING.nights; i++) drill(g);
    const more = TRAINING.gain[g.staff.solira];
    expect([a, b, c].map((x) => x.stats.con)).toEqual([had[0] + more, had[1], had[2]]);
  });
  it("gives a bottle to whoever needs it, one a round, and takes no turn for it", () => {
    const g = fresh();
    g.staff.braneth = 1;
    g.potions = 2;
    const b = startBattle(setupFor(g, makeQuest(g, "marsh", "hunt", { level: 1 }), others(g)));
    const u = heroes(b)[0];
    u.hp = 1;
    expect(drink(b, u.id).length).toBeGreaterThan(0);
    expect(u.hp).toBeGreaterThan(1);
    expect(u.acted).toBe(false);
    u.hp = 1;
    expect(drink(b, u.id)).toEqual([]);
    expect(bottlesLeft(b)).toBe(1);
  });
  it("chooses one thing a level, from the top of a branch down", () => {
    const g = fresh();
    expect(grow(g, "table")).toBe(false);
    g.rep = REP_LEVELS[2];
    expect(grow(g, "coals")).toBe(false);
    const before = payroll(g);
    expect(grow(g, "table")).toBe(true);
    expect(payroll(g)).toBeLessThan(before);
    expect(grow(g, "coals")).toBe(true);
    expect(grow(g, "maps")).toBe(false);
    g.rep = REP_LEVELS.at(-1)!;
    expect(treePoints(g)).toBe(REP_LEVELS.length - 3);
    const q = g.board[0];
    expect(partyLimit(g, q)).toBe(4);
    for (const id of ["maps", "horses", "five"] as const) expect(grow(g, id)).toBe(true);
    expect(partyLimit(g, q)).toBe(5);
  });
  it("sends somebody to another house, and hears of it once", () => {
    const seen = new Set<string>();
    for (let s = 1; s < 30; s++) {
      const g = fresh(s);
      g.staff.kirel = 3;
      g.gold = 500;
      const was = g.rivals.wolf;
      expect(spy(g, "wolf", "spoil")).toBe(true);
      expect(spy(g, "wolf", "look")).toBe(false);
      const back = agentBack(g)!;
      seen.add(back.event);
      if (back.event === "agentSpoiled") expect(g.rivals.wolf).toBeLessThan(was);
      expect(agentBack(g)).toBeUndefined();
    }
    expect([...seen].sort()).toEqual(["agentCaught", "agentSpoiled"]);
  });
  it("hangs a thing over the fire once, and it counts for everybody", () => {
    const g = fresh();
    const a = others(g)[0];
    const plain = partyMods(a, [a], g).dmgPct ?? 0;
    expect([mount(g, "wolf"), mount(g, "wolf")]).toEqual([true, false]);
    expect((partyMods(a, [a], g).dmgPct ?? 0) - plain).toBe(TROPHY.wolf.mods.dmgPct);
  });
  it("keeps count of what was promised", () => {
    const g = fresh();
    expect([promise(g, "beds"), promise(g, "beds")]).toEqual([true, false]);
    g.roster.push(g.candidates.pop()!, g.candidates.pop()!);
    settle(g, false);
    expect(g.pending.at(-1)).toMatchObject({ event: "bedsKept" });
    expect(g.vows).toEqual([]);
    promise(g, "crown");
    g.day = g.vows![0].until;
    settle(g, false);
    expect(g.pending.at(-1)).toMatchObject({ event: "crownBroken" });
  });
  it("asks for a hill for every star that goes, the worst country first, and lights them two by two", () => {
    const g = fresh();
    g.day = night(10, 2);
    g.regions.wood.threat = 80;
    g.regions.pass.threat = 60;
    expect([raiseHills(g), raiseHills(g)]).toEqual([["wood", "pass"], []]);
    g.day = night(13, 2);
    raiseHills(g);
    expect(g.board.filter((q) => q.kind === "hill").map((q) => q.region).sort()).toEqual([...REGION_IDS].sort());
    g.flags.beacons = 1;
    const before = siegeStrength(g);
    const hill = g.board.find((q) => q.kind === "hill" && q.region === "wood")!;
    expect(setupFor(g, hill, others(g))).toMatchObject({ dark: true, hold: HOLD.rounds });
    kindle(g, "wood");
    expect([threatPerDay(g, "wood") > 0, bright(g, "wood")]).toEqual([true, false]);
    kindle(g, "wood");
    kindle(g, "wood");
    expect([threatPerDay(g, "wood"), bright(g, "wood"), beacons(g), setupFor(g, hill, others(g)).dark]).toEqual([0, true, BEACONS.each, undefined]);
    // Every fire on a hill is something that does not get as far as your door.
    expect(siegeStrength(g)).toBeLessThan(before);
    for (const r of REGION_IDS) for (let i = 0; i < 3; i++) kindle(g, r);
    expect([beacons(g), hillsCall(g)]).toEqual([BEACONS.all, false]);
  });
  it("lets one of those who lit a hill stay by it, and has them nowhere else until the end", () => {
    const g = fresh();
    g.day = night(12, 2);
    g.pending = [];
    kindle(g, "wood");
    const [k, a, b] = g.roster;
    const alone = siegeStrength(g);
    const ask = () => g.pending.unshift({ t: "fire", region: "wood", hill: 0, who: [a.id] });
    ask();
    expect([stayBy(g, k.id), stayBy(g, b.id), g.pending.length]).toEqual([false, false, 1]);
    expect([stayBy(g), g.pending.length, atFire(a)]).toEqual([true, 0, false]);
    ask();
    a.xp = LEVEL_XP[9];
    a.loyalty = 90;
    a.wounds = 5;
    expect([stayBy(g, a.id), hillOf(a)]).toEqual([true, { region: "wood", hill: 0 }]);
    // It reaches as far as whoever sits there has come.
    expect(siegeStrength(g)).toBeCloseTo((alone * (1 - 10 * BEACONS.weakens)) / (1 - BEACONS.alone * BEACONS.weakens));
    const inside = insideEmbers(g, 1);
    // Nor do they ask for anything.
    const paid = payroll(g);
    a.questId = undefined;
    expect(payroll(g)).toBeGreaterThan(paid);
    a.questId = "fire:wood:0";
    g.day = LONG_NIGHT - 1;
    expect(endDay(g)).toBe(true);
    expect([atFire(a), a.loyalty, a.wounds, insideEmbers(g, 1)]).toEqual([true, 90, 5, inside]);
    const s = setupFor(g, g.board.find((q) => q.kind === "siege")!, [k, b]);
    expect(s.reserve!.some((x) => x.id === a.id)).toBe(false);
    // Nobody is cold on the way to where somebody has a fire.
    expect([chilled(g, night(12, 2), "wood"), chilled(g, night(12, 2), "pass") > 0]).toEqual([0, true]);
    // By then it is too late to walk.
    expect(callDown(g, a.id)).toBe(false);
  });
  it("finds something smaller for a house that has fallen behind, one at a time", () => {
    const smaller = (xp: number) => {
      const g = fresh();
      g.day = 30;
      g.board = [];
      for (const a of g.roster) a.xp = xp;
      for (let i = 0; i < 4; i++) refillBoard(g);
      return g.board.filter((q) => q.kind === "hunt" && q.level <= 6).length;
    };
    expect([smaller(LEVEL_XP[4]), smaller(LEVEL_XP[8])]).toEqual([1, 0]);
  });
  it("gets them home a night after they are called, and leaves the fire to itself", () => {
    const g = fresh();
    g.day = night(11, 2);
    g.pending = [];
    kindle(g, "wood");
    const a = g.roster[1];
    const alone = siegeStrength(g);
    a.xp = LEVEL_XP[9];
    a.questId = "fire:wood:0";
    expect([callDown(g, a.id), callDown(g, a.id), a.questId]).toEqual([true, false, DOWN]);
    expect(siegeStrength(g)).toBeCloseTo(alone);
    endDay(g);
    expect(a.questId).toBeUndefined();
  });
  it("lets the yard teach only so much to somebody who has not been anywhere", () => {
    const g = fresh();
    g.rooms.yard = 1;
    const a = others(g)[0];
    train(g, a.id, "con");
    for (let i = 0; i < 99; i++) drill(g);
    expect(a.train).toBeUndefined();
    expect(train(g, a.id, "con")).toBe(false);
  });
});

describe("the last night", () => {
  /** The yard, with everything that came first already beaten, and only the thing itself left. */
  const yard = (dead = 0) => {
    const g = fresh(9);
    for (let i = 0; i < dead; i++) g.fallen.push({ who: makeAdventurer(g), day: 5 + i, cause: "battle" });
    g.day = 78;
    while (g.roster.length < 6 && g.candidates.length) g.roster.push(g.candidates.pop()!);
    for (const a of g.roster) giveXp(a, 6000);
    const q = siegeQuest(g);
    g.board = [q];
    expect(send(g, q.id, others(g).map((a) => a.id))).toBe(true);
    const b = startBattle(setupFor(g, q, partyOf(g, q)));
    while (b.waves.length) {
      for (const u of alive(b, 1)) Object.assign(u, { hp: 0, bones: undefined });
      for (const u of heroes(b)) u.hp = 9999;
      b.units.find((u) => u.door)!.hp = 9999;
      endTurn(b);
    }
    for (const u of heroes(b)) u.hp = u.maxHp;
    for (const u of alive(b, 1)) if (u.enemy !== "fear") Object.assign(u, { hp: 0, bones: undefined });
    return { g, q, b, it: alive(b, 1).find((u) => u.enemy === "fear")! };
  };
  /** The first blow of his is his alone, and everybody waits for it. */
  const strike = (b: Battle) => {
    const you = heroes(b).find((u) => u.divine)!;
    expect(use(b, you.id, "oneBlow", you.tile).length).toBeGreaterThan(0);
    return you;
  };
  it("cannot be won by anybody who can die", () => {
    const { b, it } = yard();
    it.phases = it.phases.slice(-1);
    it.hp = Math.ceil(it.maxHp * 0.13);
    const seen: string[] = [];
    for (let i = 0; i < 30 && !b.over && !b.awake; i++) {
      for (const u of heroes(b)) u.hp = 9999;
      b.units.find((u) => u.door)!.hp = 9999;
      seen.push(...[...autoTurn(b), ...endTurn(b)].map((e) => e.k));
    }
    expect(seen.filter((k) => k === "despair").length).toBe(3);
    expect([!!b.awake, b.over, it.enemy, it.deathless]).toEqual([true, undefined, "you", undefined]);
  });
  it("is over, as far as anybody can tell, and then you say it", () => {
    const { b, it } = yard();
    for (const u of heroes(b)) u.hp = u.who === KEEPER ? 1 : 0;
    b.units.find((u) => u.door)!.hp = 0;
    // The numbers over their heads do not know either.
    expect(forecast(b).ends).toBe("loss");
    expect(endTurn(b).some((e) => e.k === "awaken")).toBe(true);
    const you = heroes(b).find((u) => u.who === KEEPER)!;
    expect(b.over).toBeUndefined();
    expect(heroes(b).every((u) => u.hp > 0)).toBe(true);
    expect([you.divine, you.kit, it.enemy, it.hp]).toEqual([true, ["oneBlow"], "you", it.maxHp]);
    // Once, and never again.
    you.hp = 0;
    endTurn(b);
    expect(b.over).toBe("loss");
  });
  it("lets four people be looked at before anybody has to strike them", () => {
    const b = startBattle(firstNight(makeKeeper(anyKeeper(1))));
    const foes = alive(b, 1);
    for (const u of heroes(b)) Object.assign(u, { acted: true, steps: 0 });
    const by = heroes(b)[0];
    Object.assign(by, { acted: false, tile: at(3, 2) });
    for (const u of foes.slice(1)) u.hp = 0;
    Object.assign(foes[0], { hp: 1, tile: at(4, 2) });
    const said = by.kit.flatMap((k) => (targets(b, by, k).includes(at(4, 2)) && !b.over && foes[0].hp > 0 ? use(b, by.id, k, at(4, 2)) : []));
    expect(said.some((e) => e.k === "spawn" && e.why === "faces")).toBe(true);
    for (const u of heroes(b)) expect([u.acted, u.steps > 0]).toEqual([false, true]);
    expect(alive(b, 1).map((u) => u.who).sort()).toEqual(heroes(b).map((u) => `shade:${u.who}`).sort());
  });
  it("never says what will happen to somebody who is not there yet", () => {
    // It calls more of them up in the middle of a round, and the others do not look where they swing.
    const { b, it } = yard();
    for (const u of heroes(b)) u.hp = 0;
    endTurn(b);
    expect(b.awake).toBeTruthy();
    strike(b);
    // Until there are two of them out, and more are coming.
    for (let i = 0; i < 20 && !(it.intent?.move === "riseForMe" && alive(b, 1).length > 1); i++) {
      for (const u of b.units) if (u !== it && u.hp > 0) u.hp = 9999;
      endTurn(b);
    }
    const after = structuredClone(b);
    const here = new Set(b.units.map((u) => u.id));
    endTurn(after);
    const come = after.units.filter((u) => !here.has(u.id));
    expect(come.length).toBeGreaterThan(0);
    for (const u of alive(b, 1)) if (u !== it) u.intent = { move: "slam", tiles: Array.from({ length: TILES }, (_, i) => i) };
    const told = forecast(b);
    expect([...told.by.values()].flat().filter((h) => !here.has(h.to))).toEqual([]);
  });
  it("lets everybody you lost take one blow for somebody", () => {
    const { b } = yard(2);
    for (const u of heroes(b)) u.hp = 0;
    const out = endTurn(b);
    expect(out.flatMap((e) => (e.k === "lost" ? e.ids : [])).length).toBe(2);
    strike(b);
    const saved: string[] = [];
    for (let i = 0; i < 12 && !b.over; i++) {
      for (const u of heroes(b)) Object.assign(u, { hp: u.divine || u.door ? 9999 : u.hp > 0 ? 1 : 0, ward: false, shield: 0, used: ["laststand", "sworn", "notyet"] });
      saved.push(...endTurn(b).flatMap((e) => (e.k === "save" && e.how === "dead" ? [e.ghost!] : [])));
    }
    expect([new Set(saved).size, saved.length, b.lost]).toEqual([2, 2, []]);
  });
  it("takes you with it, if you let it", () => {
    const { g, q, b, it } = yard();
    for (const u of heroes(b)) u.hp = 0;
    endTurn(b);
    const you = strike(b);
    expect(you.kit).not.toContain("giveYourself");
    endTurn(b);
    expect(use(b, you.id, "giveYourself", you.tile)).toEqual([]);
    it.hp = Math.floor(it.maxHp * 0.4);
    expect(use(b, you.id, "giveYourself", you.tile).some((e) => e.k === "given")).toBe(true);
    if (!b.over) endTurn(b);
    expect([b.over, b.given]).toEqual(["win", true]);
    finishBattle(g, q.id, b);
    expect(g.over).toMatchObject({ win: true, ending: "given" });
  });
  it("asks what you are going to be, and only offers it to all of them if they know what it is", () => {
    for (const told of [0, 1]) {
      const { g, q, b } = yard();
      g.flags.told = told;
      while (g.roster.length < 8) g.roster.push({ ...structuredClone(g.roster[1]), id: `more${g.roster.length}` });
      for (const a of g.roster) a.loyalty = 100;
      Object.assign(b, { over: "win" });
      finishBattle(g, q.id, b);
      expect(g.pending[0]).toMatchObject({ event: "reckoning" });
      expect(!!g.flags.hands).toBe(!!told);
      resolveEvent(g, told ? 1 : 0);
      expect(g.over).toMatchObject({ win: true, ending: told ? "shared" : "risen" });
    }
  });
});

describe("events", () => {
  it("every choice of every event can be taken", () => {
    for (const [id, def] of Object.entries(EVENTS)) {
      def.choices.forEach((_, i) => {
        const g = fresh(id.length * 13 + i);
        g.gold = 2000;
        g.embers = 3;
        while (g.candidates.length) g.roster.push(g.candidates.pop()!);
        const hero = g.roster.find((a) => a.cls === def.hero) ?? g.roster[0];
        const q = g.board[0];
        q.party = others(g).slice(0, 4).map((a) => a.id);
        q.started = 1;
        q.arrives = 2;
        if (def.at === "road" || def.at === "delve") {
          g.board = g.board.slice(1);
          g.active = [q];
        }
        const questId = def.at === "road" ? q.id : undefined;
        g.pending =
          def.at === "delve"
            ? [{ t: "delve", questId: q.id, depth: 1, gold: 0, xp: 0, items: [], event: id, hero: hero.id, seen: [] }]
            : [{ t: "event", event: id, hero: hero.id, other: g.roster.find((a) => a !== hero)!.id, questId }];
        // The endings and the hard answers are only there for those who earned them.
        const { needs } = def.choices[i];
        if (needs) g.flags[needs] = 1;
        for (const o of ORIGINS) g.flags[`origin:${o}`] = 1;
        if (id === "wishRaise") g.fallen.push({ who: g.roster.splice(g.roster.indexOf(hero), 1)[0], day: 3, cause: "battle" });
        const c = def.choices[i];
        const one = g.roster[1];
        if (c.race) one.race = c.race;
        if (c.trait) one.traits.push(c.trait[0]);
        if (c.deed) one.traits.push(Object.keys(TRAITS).find((k) => TRAITS[k].earned === c.deed)!);
        if (c.stat) one.stats[c.stat[0]] = 30;
        const r = resolveEvent(g, i);
        expect(r, `${id} choice ${i}`).toBeTruthy();
        const raids = [...def.choices[i].win, ...(def.choices[i].lose ?? [])].some((e) => e.k === "raid");
        if (def.at !== "delve") expect(g.pending.length, `${id} choice ${i}`).toBe(raids ? 1 : 0);
      });
    }
  });
  it("asks for somebody in particular only when they are there, and never for nothing", () => {
    let n = 0;
    for (const [id, def] of Object.entries(EVENTS)) def.choices.forEach((c, i) => {
      if (!asks(c)) return;
      n++;
      for (const x of c.trait ?? []) expect(TRAITS[x], x).toBeDefined();
      expect(c.check, id).toBeUndefined();
      const g = fresh(3);
      const q = g.board[0];
      g.active = [q];
      q.party = others(g).slice(0, 2).map((a) => a.id);
      const [a, b] = partyOf(g, q);
      for (const x of [a, b]) Object.assign(x, { race: "human", traits: [], stats: { ...x.stats, con: 1, fai: 1, dex: 1 } });
      Object.assign(q, { started: 1, arrives: 2 });
      const p = (g.pending[0] = def.at === "delve" ? { t: "delve", questId: q.id, depth: 1, gold: 0, xp: 0, items: [], event: id, hero: a.id, seen: [] } : { t: "event", event: id, hero: a.id, questId: q.id });
      const fit = (x: typeof a) => { if (c.race) x.race = c.race; if (c.trait) x.traits.push(c.trait[0]); if (c.deed) x.traits.push(c.deed === "deed" ? "held" : "limp"); if (c.stat) x.stats[c.stat[0]] = c.stat[1]; };
      expect([choiceOpen(g, p, c), resolveEvent(g, i)], id).toEqual([false, undefined]);
      fit(b);
      expect(opener(g, p, c)!.who.id).toBe(b.id);
      const cost = askCost(g, p, c, b);
      expect(cost.length, id).toBeGreaterThan(0);
      b.wounds = a.wounds = 5;
      const was = [a.wounds, b.wounds, b.corruption];
      expect(resolveEvent(g, i)!.hero).toBe(b.id);
      const dark = cost.find((x) => x.k === "corruption");
      if (dark) expect(b.corruption - was[2], id).toBe(dark.n);
      if (cost.some((x) => x.k === "wound")) expect(b.wounds, id).toBeGreaterThan(a.wounds);
    });
    expect(n).toBe(14);
  });
  it("remembers how somebody's own story ended in the last thing they can do", () => {
    const g = fresh(5);
    const a = others(g).find((x) => x.cast)!;
    const last = kitOf(a).at(-1)!;
    const pow = (id: string) => MOVES[id].does.reduce((n, e) => n + ("pow" in e ? e.pow : "pct" in e && e.e !== "pay" ? e.pct : 0), 0);
    for (const i of [0, 1]) {
      const h = structuredClone(g);
      h.pending = [{ t: "event", event: `${a.cast}End`, hero: a.id }];
      resolveEvent(h, i);
      const now = kitOf(h.roster.find((x) => x.id === a.id)!);
      expect([now.length, now.at(-1)]).toEqual([kitOf(a).length, `${last}~${["theirs", "alone"][i]}`]);
      delete h.roster.find((x) => x.id === a.id)!.ended;
      expect(decode(encode(h))!.roster.find((x) => x.id === a.id)!.ended).toBe(i + 1);
    }
    for (const id in KITS) { const k = KITS[id].at(-1)!; expect(pow(`${k}~theirs`), k).toBeCloseTo(pow(k) + 0.1); expect(pow(`${k}~alone`), k).toBeCloseTo(pow(k) * (1 + (moreOf(k) ?? 0) / 100)); }
  });
  it("finds nobody to be about when nobody fits", () => {
    expect(castEvent(fresh(), "wedding", others(fresh()))).toBeUndefined();
  });
});

describe("the old party", () => {
  it("costs gold to make better, and the shop, the bar and the wounded feel it", () => {
    const g = fresh();
    Object.assign(g.staff, { braneth: 1, mavren: 1, solira: 1 });
    g.gold = 0;
    expect(promote(g, "mavren")).toBe(false);
    g.gold = 99999;
    const [thing, face] = [makeItem(g, "rare"), g.candidates[0]];
    const before = [shopPrice(g, thing), -saleValue(g, thing), askingPrice(g, face)];
    for (const id of STAFF_IDS) while (staffCost(g, id) !== undefined) expect(promote(g, id)).toBe(true);
    // Two of them can be the best at it, and which two is the question.
    expect(STAFF_IDS.map((id) => g.staff[id])).toEqual([5, 5, 3, 3, 3]);
    [shopPrice(g, thing), -saleValue(g, thing), askingPrice(g, face)].forEach((n, i) => expect(n).toBeLessThan(before[i]));
  });
  it("sees strangers more clearly the better the scout is, and is never wrong about where the number is", () => {
    const g = fresh();
    const wide = [1, 2, 3, 4, 5].map((n) => {
      g.staff.kirel = n;
      const [lo, hi] = guess(g, g.candidates[0], "hp", 40);
      expect([lo <= 40, hi >= 40]).toEqual([true, true]);
      return hi - lo;
    });
    expect(wide).toEqual([...wide].sort((a, b) => b - a));
    expect(wide[4]).toBe(0);
  });
  it("brings whom you asked for", () => {
    const g = fresh();
    g.staff.kirel = 2;
    g.day = 3;
    expect(seek(g, "cleric")).toBe(true);
    g.pending = [];
    endDay(g);
    expect(g.candidates.filter((c) => c.cls === "cleric").length).toBe(2);
    expect(g.flags.seek).toBeUndefined();
  });
  it("comes out on the last night, before anybody else", () => {
    const g = fresh();
    Object.assign(g.staff, { braneth: 3, solira: 2 });
    const s = setupFor(g, siegeQuest(g), [keeperOf(g)]);
    expect(s.reserve!.slice(0, 3).map((a) => a.id)).toEqual(["braneth", "kirel", "solira"]);
    expect(finish(startBattle(s)).over).toBeTruthy();
  });
});

describe("outside the door", () => {
  it("counts the guilds, and pays by place on the first night of every month", () => {
    const g = fresh();
    g.rep = 9999;
    g.day = 17;
    g.pending = [];
    endDay(g);
    expect(yourPlace(g)).toBe(1);
    expect(g.report!.prize).toEqual({ place: 1, n: prizeFor(1, monthOf(g.day)) });
  });
  it("puts nobody in the ground in the ring, and moves the name from one house to the other", () => {
    for (let s = 1; s < 25; s++) {
      const g = fresh(s);
      g.flags.lucan = 1;
      const q = ringQuest(g, s % 3);
      g.board.unshift(q);
      const [party, rep, theirs] = [others(g).map((a) => a.id), g.rep, g.rivals[q.rival!]];
      expect(send(g, q.id, party)).toBe(true);
      g.pending = [{ t: "battle", questId: q.id }];
      const b = finish(startBattle(setupFor(g, q, partyOf(g, q))));
      finishBattle(g, q.id, b);
      expect(others(g).map((a) => a.id)).toEqual(party);
      if (b.over === "win") expect([g.rep > rep, g.rivals[q.rival!] < theirs]).toEqual([true, true]);
      else expect(g.rivals[q.rival!]).toBeGreaterThan(theirs);
    }
  });
  it("lets the Red Wolf have the people you did not keep, and shows them to you again", () => {
    const g = fresh();
    g.flags.lucan = 1;
    const a = others(g)[0];
    a.quests = 4;
    g.pending = [{ t: "event", event: "wolfsLetter", hero: a.id }];
    resolveEvent(g, 2);
    expect(g.roster.includes(a)).toBe(false);
    expect(ringTeam(g, ringQuest(g, 2)).map((x) => x.name)).toContain(a.name);
  });
  it("remembers who asked, and sends somebody when it is pleased enough", () => {
    const g = fresh();
    please(g, "temple", 100);
    expect(powersCall(g)).toBe(true);
    expect(g.pending.at(-1)).toMatchObject({ event: "templeSends" });
    expect(powersCall(g)).toBe(false);
  });
});

describe("who has heard of them, and who was turned away", () => {
  const known = (how: "after" | "round") => {
    const g = fresh(8);
    g.day = 28;
    const [a, b] = others(g);
    a.ended = 1;
    if (how === "round") a.traits.push("held");
    for (const x of g.roster) giveXp(x, 1200);
    const q = bossQuest(g, "lampwright");
    return { g, q, a, b, party: [keeperOf(g), a, b] };
  };
  it("is nobody until there is something to have heard", () => {
    const { g, q, a, party } = known("after");
    expect(heardOf(g, q, party)).toMatchObject({ who: a.id, how: "after", line: "lampwright" });
    delete a.ended;
    a.traits = a.traits.filter((t) => !TRAITS[t].earned);
    expect(heardOf(g, q, party)).toBeUndefined();
    expect(heardOf(g, bossQuest(g, "digger"), party)).toBeUndefined();
  });
  it("changes whom the one in charge goes for, and nobody else, and Loud still wins", () => {
    for (const how of ["after", "round"] as const) {
      const { g, q, party } = known(how);
      const b = startBattle(setupFor(g, q, party));
      const { by, to } = b.heard!;
      expect([unit(b, by).enemy, unit(b, to).st.roused]).toEqual(["lampwright", 1]);
      const kit = MOVES.bite;
      expect(kit.aim).toBe("foe");
      const aims = () => { const c = structuredClone(b); for (const u of alive(c, 1)) if (u.id !== by) u.hp = 0; const e = unit(c, by); e.kit = ["bite"]; e.move = 20; return { c, to: () => { plan(c); return e.intent?.to; } }; };
      const one = aims();
      expect(one.to() === to).toBe(how === "after");
      const loud = heroes(one.c).find((u) => u.id !== to)!;
      const other = how === "after" ? loud : unit(one.c, to);
      other.st.taunt = 2;
      const e = unit(one.c, by);
      other.tile = [e.tile - 1, e.tile + 1].find((t) => !unitAt(one.c, t))!;
      expect(one.to()).toBe(other.id);
      delete b.heard;
      expect(() => endTurn(structuredClone(b))).not.toThrow();
    }
  });
  it("keeps a few of those who were left at the bar, and one of them turns up in the ring and asks again", () => {
    const g = fresh(9);
    for (const d of DOORS) g.flags[`open:${d}`] = 1;
    while (g.day < 25 && !g.over) { g.gold = 9999; for (const a of g.roster) a.loyalty = 90; g.pending = []; g.board = g.board.filter((x) => x.kind !== "siege"); endDay(g); }
    expect(g.passed!.length).toBeGreaterThan(0);
    expect(g.passed!.length).toBeLessThanOrEqual(4);
    const here = new Set([...g.candidates, ...g.roster].map((a) => a.id));
    expect(g.passed!.filter((p) => here.has(p.who.id))).toEqual([]);
    g.passed = g.passed!.filter((p) => p.ring === undefined);
    const q = ringQuest(g, 1);
    const them = withThem(g, q)!;
    const team = ringTeam(g, q).map((a) => a.name);
    expect(team).toContain(them.name);
    expect(team.length).toBe(4);
    g.pending = [];
    endDay(g);
    expect(ringTeam(g, q).map((a) => a.name)).toEqual(team);
    g.board.unshift(q);
    g.pending = [];
    for (const a of g.roster) Object.assign(a, { questId: undefined, loyalty: 90 });
    expect(send(g, q.id, others(g).slice(0, 3).map((a) => a.id))).toBe(true);
    const b = startBattle(setupFor(g, q, partyOf(g, q)));
    b.over = "win";
    g.pending = [{ t: "battle", questId: q.id }];
    finishBattle(g, q.id, b);
    expect(g.pending[0]).toMatchObject({ outcome: { asks: them.name } });
    expect(g.candidates[0]).toMatchObject({ id: them.id, from: "bell" });
    expect(g.passed!.some((p) => p.who.id === them.id)).toBe(false);
    delete g.passed;
    expect(decode(encode(g))).toBeDefined();
  });
});

describe("whoever they walk beside", () => {
  const two = () => {
    const g = fresh(4);
    const [a, b] = others(g);
    g.bonds = { [[a.id, b.id].sort().join("|")]: 90 };
    g.pending = [];
    endDay(g);
    return { g, a: g.roster.find((x) => x.id === a.id)!, b: g.roster.find((x) => x.id === b.id)! };
  };
  it("is one person, said once, and waited for when they are dead and not when they have left", () => {
    const { g, a, b } = two();
    expect([a.beside, b.beside, g.report!.beside!.length]).toEqual([b.id, a.id, 2]);
    g.roster = g.roster.filter((x) => x !== b);
    g.fallen.push({ who: b, day: g.day, cause: "battle" });
    g.pending = [];
    endDay(g);
    expect(g.roster.find((x) => x.id === a.id)!.beside).toBe(b.id);
    g.fallen.at(-1)!.cause = "left";
    g.pending = [];
    endDay(g);
    expect(g.roster.find((x) => x.id === a.id)!.beside).toBeUndefined();
  });
  it("ends what the other began, once, and the number on the board says so", () => {
    const { g, a, b } = two();
    const fight = startBattle({ party: [a, b], enemies: ["wolf", "wolf"], level: 1, region: "barrows", seed: 4, guild: g } as never);
    const [u, p] = [a, b].map((x) => fight.units.find((v) => v.who === x.id)!);
    const [v, w] = alive(fight, 1);
    fight.tiles = fight.tiles.map(() => ({ k: "open", v: 0 }));
    u.tile = at(3, 2); p.tile = at(3, 1); v.tile = at(4, 2); w.tile = at(8, 0);
    Object.assign(v, { ward: false, shield: 0, armor: 0, dodge: 0, maxHp: 400, mods: {} });
    const move = u.kit[0];
    const n = worth(fight, u, v, move, 1).n;
    v.hp = 400;
    const alone = preview(fight, u.id, move, v.tile).get(v.id)!;
    expect(alone.with).toBeUndefined();
    v.hp = alone.n + 1;
    const seen = preview(fight, u.id, move, v.tile).get(v.id)!;
    expect([seen.hp, seen.with, n > 0]).toEqual([0, p.name, true]);
    use(fight, u.id, move, v.tile);
    expect(v.hp).toBe(0);
    expect([u, p].every((x) => x.used.includes("together"))).toBe(true);
  });
});

describe("what your people ask of you", () => {
  /** Somebody who could ask for anything at all, on a night when it may be asked. */
  const asking = (k: PleaId) => {
    const g = fresh(4);
    Object.assign(g, { day: 50, gold: 999, embers: 3 });
    g.flags["open:cleanse"] = 1;
    while (others(g).length < 7) g.roster.push(makeAdventurer(g, { level: 4 }));
    for (const x of g.roster) Object.assign(x, { quests: 1, race: "human", cls: x.cls === "cleric" || x.cls === "rogue" || x.cls === "warrior" ? "mage" : x.cls });
    const [a, b] = others(g);
    Object.assign(a, { quests: 5, loyalty: 70, cast: undefined });
    ({
      scar: () => a.traits.push(Object.keys(TRAITS).find((t) => TRAITS[t].earned === "scar")!), song: () => a.traits.push("giantFeller"),
      cold: () => (a.corruption = 60), beside: () => Object.assign((a.beside = b.id) && b, { beside: a.id }), stone: () => (a.race = "dwarf"),
      hearth: () => (a.cls = "cleric"), dead: () => (a.cls = "rogue"), road: () => (a.cls = "warrior"),
      blade: () => (a.gear.weapon = { ...makeItem(g, "rare", { base: "sword" }), named: { boss: "grukthak", who: a.name, affix: "keen" } }),
      home: () => (a.ended = 1),
    })[k]();
    const p = petition(g);
    expect([k, p?.event, p?.hero]).toEqual([k, pleaEvent(k), a.id]);
    g.pending = [p!];
    return { g, a };
  };
  it("is asked once, by one of them, and not again for some nights", () => {
    for (const k of PLEA_IDS) {
      const { g, a } = asking(k);
      expect(petition(g)).toBeUndefined();
      expect(resolveEvent(g, 1)!.changes.some((c) => c.k === "heed")).toBe(true);
      expect(a.word).toEqual({ k, yes: false, day: 50 });
      expect(a.wounds).toBeLessThan(maxHp(a));
      g.day += PLEA.every;
      g.seen = [];
      expect(petition(g)?.hero).not.toBe(a.id);
    }
  });
  it("and what you gave your word on is so", () => {
    const yes = (k: PleaId) => { const x = asking(k); expect(resolveEvent(x.g, 0)!.win).toBe(true); return x; };
    const cold = yes("cold");
    expect([cleanse(cold.g, cold.a.id), cold.g.embers]).toEqual([false, 3]);
    const song = yes("song");
    expect(fame(song.a)).toBe(0);
    song.a.word!.yes = false;
    expect(fame(song.a)).toBeGreaterThan(3);
    const home = yes("home");
    expect(home.g.roster.includes(home.a)).toBe(false);
    const later = setupFor(home.g, siegeQuest(home.g), others(home.g).slice(0, 3)).reserve!;
    expect(later.map((x) => x.id)).toContain(`home:${home.a.id}`);
    for (const [k, seed] of [["road", 1], ["blade", 2]] as const) {
      const { g, a } = yes(k);
      const q = makeQuest(g, "deep", "hunt");
      Object.assign(q, { party: [a.id], arrives: g.day });
      a.corruption = 99;
      const named = a.gear.weapon?.uid;
      g.active = [q];
      g.pending = [{ t: "battle", questId: q.id }];
      const b = startBattle(setupFor(g, q, [a]));
      Object.assign(b, { over: "loss", stays: k === "road" ? a.id : undefined });
      g.rng = seed;
      for (const u of b.units) if (u.side === 0) u.hp = 0;
      g.totals.quests = 9;
      if (k === "blade") { b.stays = a.id; g.flags["origin:sexton"] = 1; }
      finishBattle(g, q.id, b);
      expect(g.hollows.some((h) => h.id === a.id), k).toBe(false);
      expect(g.fallen.some((f) => f.who.id === a.id && f.cause === "battle"), k).toBe(true);
      if (named) expect(g.stash.some((i) => i.uid === named)).toBe(false);
    }
  });
  it("and is not theirs to be parted from, whatever becomes of them", () => {
    const { g, a } = asking("blade");
    resolveEvent(g, 0);
    const uid = a.gear.weapon!.uid;
    expect([unequip(g, a.id, "weapon"), a.gear.weapon!.uid]).toEqual([false, uid]);
    turnHollow(g, a);
    const q = makeQuest(g, "wood", "hollow", { hollowId: a.id });
    q.party = [others(g)[0].id];
    g.active = [q];
    g.pending = [{ t: "battle", questId: q.id }];
    const b = startBattle(setupFor(g, q, partyOf(g, q)));
    b.over = "win";
    expect(became(g, a, false)).toEqual([]);
    finishBattle(g, q.id, b);
    expect([g.hollows.length, g.stash.some((i) => i.uid === uid)]).toEqual([0, false]);
    expect(became(g, a, false).map((x) => x.k)).toEqual(["grave.blade0"]);
    expect(g.fallen.find((f) => f.who.id === a.id)!.who.gear.weapon!.uid).toBe(uid);
  });
  it("and comes back with them, if they are called back", () => {
    const { g, a } = asking("blade");
    resolveEvent(g, 0);
    const uid = a.gear.weapon!.uid;
    turnHollow(g, a);
    const f = g.fallen.find((x) => x.who.id === a.id)!;
    f.who.gear = { weapon: g.hollows.pop()!.gear.weapon };
    let back = 0;
    for (let seed = 1; seed < 12; seed++) {
      const x = structuredClone(g);
      Object.assign(x, { rng: seed, embers: 3, pending: [{ t: "event", event: "laidToRest", hero: a.id }] });
      const won = resolveEvent(x, 1)!.win;
      const them = x.roster.find((y) => y.id === a.id);
      expect([!!them, x.fallen.some((y) => y.who.id === a.id)]).toEqual([won, !won]);
      if (won) back++;
      if (them) expect(them.gear.weapon!.uid).toBe(uid);
    }
    expect(back).toBeGreaterThan(0);
  });
  it("is what is said of them afterwards, and never more than two things", () => {
    const g = fresh(4);
    const [a, b] = others(g);
    [a.beside, b.beside] = [b.id, a.id];
    a.word = { k: "beside", yes: true, day: 20 };
    a.traits.push("limp", "held");
    a.learned = "strike";
    expect(became(g, a, true).map((x) => x.k)).toEqual(["word.beside.0", "handed"]);
    expect(became(g, b, true).map((x) => x.k)).toEqual([]);
    g.roster = g.roster.filter((x) => x !== a);
    g.fallen.push({ who: a, day: 30, cause: "battle" });
    expect(became(g, a, false)).toEqual([{ k: "grave.beside0", other: b.name }]);
    expect(became(g, b, true)[0].k).toBe("left");
    g.over = { win: false, reason: "siege", day: 78 };
    expect(became(g, a, false)).toEqual([]);
  });
  it("and nobody who was sent on has learned everything twice", () => {
    const g = fresh();
    const sum = (a: { stats: object }) => Object.values(a.stats).reduce((x: number, y) => x + (y as number), 0);
    const a = makeAdventurer(g, { cls: "mage", level: 5 });
    const b = grown(a, 12, "x");
    expect([levelOf(b), b.skills.length >= a.skills.length, sum(b) - sum(a)]).toEqual([12, true, 7 * POINTS_PER_LEVEL]);
  });
});

describe("across guilds", () => {
  it("sends the last guild's best back as the fallen keeper", () => {
    const old = { ...others(fresh(3))[0], name: "Hild" };
    let g = newGame(12, "Next", "true", { who: old, guild: "Before" });
    for (const d of DOORS) g.flags[`open:${d}`] = 1;
    for (let i = 0; i < 40 && g.day < OLD_CAPTAIN_DAY && !g.over; i++) {
      g.gold = 999;
      while (g.pending.length) g.pending.shift();
      g = structuredClone(g);
      endDay(g);
    }
    expect(g.hollows.map((h) => h.name)).toContain("Hild");
    expect(g.pending.some((p) => p.t === "event" && p.event === "captainYours")).toBe(true);
  });
  it("gives the siege an ember for every two who stay inside", () => {
    const g = fresh();
    const q = siegeQuest(g);
    const all = startBattle(setupFor(g, q, others(g)));
    const one = startBattle(setupFor(g, q, others(g).slice(0, 1)));
    expect(ordersLeft(one) - ordersLeft(all)).toBe(1);
  });
});

describe("he stays", () => {
  /** A house on a quiet evening, with nothing waiting. */
  const at = (day: number, seed = 7) => {
    const g = fresh(seed);
    g.day = day;
    g.board = [];
    return g;
  };
  const post = (g: Game, kind: "hunt" | "boss" | "tale" | "hollow" | "owed" | "hill", id: string, over = {}) => {
    const q = makeQuest(g, "marsh", kind, { id, level: 1, days: 1, expires: 999, enemies: ["goblin"], ...over });
    g.board.push(q);
    return q;
  };
  it("is never in a party, whatever it is", () => {
    const g = at(20);
    for (const kind of ["hunt", "boss", "tale", "hollow", "owed", "hill"] as const) {
      const q = post(g, kind, kind);
      expect(mayGo(keeperOf(g), q), kind).toBe(false);
      expect(send(g, q.id, [KEEPER]), kind).toBe(false);
      expect(send(g, q.id, [others(g)[0].id, KEEPER]), kind).toBe(false);
    }
    expect(mayGo(others(g)[0], g.board[0])).toBe(true);
  });
  it("has nothing of a fighter about him, however long the year has been", () => {
    const k = keeperOf(playGame(1077, "true", 1, 40));
    expect([k.xp, k.points, k.wounds, k.corruption, k.quests, k.kills, k.gear, k.skills, k.questId]).toEqual([0, 0, 0, 0, 0, 0, {}, [], undefined]);
  }, 60_000);
  it("comes out as strong as the best of them, with nothing on, and only when it is over", () => {
    const g = at(78);
    giveXp(others(g)[1], 6000);
    g.board = [siegeQuest(g)];
    const q = g.board[0];
    expect(q.hero).toBeUndefined();
    expect(send(g, q.id, others(g).map((a) => a.id))).toBe(true);
    const s = setupFor(g, q, partyOf(g, q));
    expect([...s.party, ...s.reserve!].some((a) => a.id === KEEPER)).toBe(false);
    expect([s.you!.xp, s.you!.gear, s.you!.corruption]).toEqual([LEVEL_XP[levelOf(others(g)[1]) - 1], {}, 0]);
    const b = startBattle(s);
    const you = () => b.units.filter((u) => u.who === KEEPER);
    for (let i = 0; i < 60 && !b.over && !b.awake; i++) {
      expect(you(), `round ${b.round}`).toEqual([]);
      for (const u of heroes(b)) if (u.hp > 0) u.hp = 9999;
      b.units.find((u) => u.door)!.hp = 9999;
      for (const u of alive(b, 1)) u.hp = u.deathless ? u.hp : 1;
      autoTurn(b);
      if (!b.over) endTurn(b);
    }
    expect(b.awake).toBeTruthy();
    expect(you().map((u) => [u.divine, u.side, u.hp > 0])).toEqual([[true, 0, true]]);
    expect(new Set(b.units.filter((u) => u.hp > 0).map((u) => u.tile)).size).toBe(b.units.filter((u) => u.hp > 0).length);
  });
  it("has the old friends come round, if there is nobody left to send", () => {
    const g = at(78);
    g.roster = [keeperOf(g)];
    g.board = [siegeQuest(g)];
    const q = g.board[0];
    expect(send(g, q.id, [])).toBe(true);
    const s = setupFor(g, q, partyOf(g, q));
    expect(s.party).toEqual([]);
    const b = startBattle(s);
    endTurn(b);
    expect([!!b.awake, heroes(b).filter((u) => !u.divine).every((u) => (OLD as readonly string[]).includes(u.who!))]).toEqual([true, true]);
    expect(heroes(b).length).toBe(1 + veterans(g).length);
    finish(b);
    expect(b.over).toBeTruthy();
    expect(finishBattle(g, q.id, b)).toBe(true);
    // Nor can anything else be begun with nobody.
    const h = at(20);
    expect(send(h, post(h, "hunt", "x").id, [])).toBe(false);
  });
  it("walks behind one of them at a time, and a hunt can still go", () => {
    const g = at(20);
    while (g.roster.length < 7) g.roster.push(makeAdventurer(g));
    const [a, b, c] = others(g);
    expect(([["hunt"], ["hill"], ["owed"], ["delve"], ["reclaim"], ["raid"], ["siege"], ["boss"], ["tale"], ["hollow"], ["tourney"], ["hunt", true]] as const).map(([kind, guest]) => walksBehind({ kind, guest }))).toEqual([false, false, false, false, false, false, false, true, true, true, true, true]);
    post(g, "boss", "one", { boss: "grukthak" });
    post(g, "hollow", "two");
    post(g, "hunt", "three");
    expect(roadTaken(g, g.board[1])).toBe(false);
    expect(send(g, "one", [a.id])).toBe(true);
    expect([roadTaken(g, g.board[0]), send(g, "two", [b.id]), send(g, "three", [c.id])]).toEqual([true, false, true]);
    // And the evening is his as always.
    expect(keeperOf(g).questId).toBeUndefined();
    expect(canSit(g, b)).toBe(true);
  });
  it("has nobody at home to open the door: they take what they came for", () => {
    const g = at(12);
    for (const r of REGION_IDS) g.regions[r].threat = 80;
    const q = post(g, "hunt", "far", { days: 5 });
    expect(send(g, q.id, others(g).map((a) => a.id))).toBe(true);
    g.gold = 1000;
    endDay(g);
    expect(g.day).toBe(13);
    expect(g.gold).toBeLessThan(800);
    expect(g.chronicle.some((c) => c.k === "robbed")).toBe(true);
    // And in the morning it says so, and how much.
    expect(g.report!.robbed).toBeGreaterThan(200);
    expect(g.active.some((x) => x.kind === "raid")).toBe(false);
  });
  it("is not one of the friends they talk about, and swears to avenge nobody", () => {
    const g = at(30);
    const [a, b] = others(g);
    for (const x of [KEEPER, b.id]) addBond(g, a.id, x, 70);
    expect(friendsIn(g, a).map((x) => x.id)).toEqual([b.id]);
    const q = post(g, "hunt", "bad");
    Object.assign(q, { party: [a.id], arrives: g.day });
    g.board = [];
    g.active = [q];
    g.pending = [{ t: "battle", questId: q.id }];
    g.flags["origin:sexton"] = 1;
    const lost = startBattle(setupFor(g, q, [a]));
    Object.assign(lost, { over: "loss", stays: a.id });
    for (const u of heroes(lost)) u.hp = 0;
    expect(finishBattle(g, q.id, lost)).toBe(true);
    expect(g.fallen.some((f) => f.who.id === a.id)).toBe(true);
    expect(b.traits).toContain("vengeful");
    expect(keeperOf(g).traits).toEqual([]);
  });
  it("is not the mage that the cold spring is for", () => {
    const g = newGame(5, "Test", "true", undefined, { ...anyKeeper(5), origin: "witch" });
    for (const a of others(g)) a.cls = "warrior";
    expect(keeperOf(g).cls).toBe("mage");
    expect(EVENTS.coldSpring.when!(g)).toBe(false);
    others(g)[0].cls = "mage";
    expect(EVENTS.coldSpring.when!(g)).toBe(true);
  });
  it("is not raided on the morning he is behind them on the road, but on the next", () => {
    const g = at(12);
    while (g.roster.length < 7) g.roster.push(makeAdventurer(g));
    const raids = () => g.pending.filter((p) => p.t === "event" && p.event === "raid").length;
    const calm = () => { for (const r of REGION_IDS) g.regions[r].threat = 80; g.gold = 1000; };
    post(g, "hollow", "one");
    expect(send(g, "one", [others(g)[0].id])).toBe(true);
    calm();
    endDay(g);
    expect([g.day, raids()]).toEqual([13, 0]);
    g.pending = [];
    g.active = [];
    for (const a of g.roster) delete a.questId;
    calm();
    endDay(g);
    expect([g.day, raids()]).toEqual([14, 1]);
    g.pending = [];
    calm();
    endDay(g);
    expect([g.day, raids()]).toEqual([15, 0]);
  });
  it("puts others in the door when they come, and never himself", () => {
    const g = at(13);
    g.pending = [castEvent(g, "raid", g.roster)!];
    expect(resolveEvent(g, 0)).toBeTruthy();
    const q = g.active.find((x) => x.kind === "raid")!;
    expect(q.party.length).toBe(3);
    expect(q.party).not.toContain(KEEPER);
  });
  it("gets the first of them home, whoever goes in front, and not the second", () => {
    let one = 0;
    for (let s = 1; s <= 300; s++) {
      const g = at(20, s);
      const [a, b, c] = others(g);
      Object.assign(a, { cast: "halla" });
      g.totals.quests = 5;
      const q = post(g, "hunt", "x");
      expect(send(g, "x", [a.id, b.id, c.id], false, a.id)).toBe(true);
      const f = startBattle(setupFor(g, q, partyOf(g, q)));
      for (const u of heroes(f)) if (u.who !== a.id) u.hp = 0;
      f.over = "loss";
      g.pending = [{ t: "battle", questId: "x" }];
      finishBattle(g, "x", f);
      const p = g.pending[0];
      const dead = p.t === "outcome" ? p.outcome.people.filter((x) => x.died).length : 9;
      expect(dead).toBeLessThan(2);
      one += dead;
    }
    expect(one).toBeGreaterThan(5);
  });
  it("looks at what is under his own shirt once, after they came to the door, and never after a job", () => {
    const night = (day: number, kind: "raid" | "hunt", win: boolean) => {
      const g = at(day);
      g.totals.quests = 5;
      const q = makeQuest(g, "marsh", kind, { id: "x", level: 1, enemies: ["goblin"], party: others(g).map((a) => a.id) });
      g.active = [q];
      g.pending = [{ t: "battle", questId: "x" }];
      const b = startBattle(setupFor(g, q, partyOf(g, q)));
      if (!win) for (const u of heroes(b)) u.hp = 0;
      b.over = win ? "win" : "loss";
      finishBattle(g, "x", b);
      return g;
    };
    const told = (g: Game) => g.pending.filter((p) => p.t === "event" && p.event === "carriedHome").length;
    expect([night(13, "raid", true), night(13, "raid", false), night(52, "raid", true), night(20, "hunt", false)].map(told)).toEqual([1, 1, 0, 0]);
    const g = night(13, "raid", true);
    expect(g.seen).toContain("carriedHome");
  });
  it("has a leg that says how late in the year it is", () => {
    const g = at(3);
    const said = [legOf(g)];
    g.day = 44;
    said.push(legOf(g));
    g.flags.flame = 5;
    said.push(legOf(g));
    expect(said).toEqual([0, 1, 2]);
  });
  it("comes home from a game that was saved while he still went out", () => {
    const g = at(20);
    const [a, b] = others(g);
    const k = keeperOf(g);
    const sword = { uid: "his", base: "sword", rarity: "rare", tier: 2 } as Item;
    Object.assign(k, { xp: 5000, points: 5, wounds: 9, corruption: 40, quests: 12, kills: 8, skills: ["x"], gear: { weapon: sword }, still: ["way", "tell"], deep: ["strike~on"], learned: "bolt", path: "berserker", train: { stat: "str", nights: 1 }, questId: "alone" });
    const quest = (id: string, party: string[]) => ({ ...makeQuest(g, "marsh", "hunt", { level: 1 }), id, party, started: 19, arrives: 21, days: 2 });
    g.active = [quest("alone", [KEEPER]), quest("three", [KEEPER, a.id, b.id])];
    a.questId = b.questId = "three";
    g.pending = [{ t: "battle", questId: "alone" }];
    const h = decode(encode(g))!;
    const now = keeperOf(h);
    expect(h.stash.map((i) => i.uid)).toContain("his");
    expect(now).toEqual({ ...makeKeeper({ name: k.name, race: k.race, origin: originOf(g), face: unpackFace(k.look).bits }), loyalty: now.loyalty, joined: now.joined });
    expect(h.active.map((q) => [q.id, q.party])).toEqual([["three", [a.id, b.id]]]);
    expect(h.board.find((q) => q.id === "alone")).toMatchObject({ party: [] });
    expect(h.board.find((q) => q.id === "alone")!.arrives).toBeUndefined();
    expect(h.pending).toEqual([]);
    expect(decode(encode(h))).toEqual(h);
  });
});
