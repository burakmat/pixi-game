import { describe, expect, it } from "vitest";
import { EVENTS } from "../src/content/events";
import { BEATS, DOORS, type Door } from "../src/content/story";
import { t } from "../src/locale";
import { entryAt } from "../src/content/entries";
import { heroes, ordersLeft, recall, startBattle, stayers, type Battle } from "../src/rules/battle";
import { endDay, finishBattle, mayGoThrough, mayOrder, mayTell, mending, newGame, plain, send, sitWith } from "../src/rules/days";
import { waysIn } from "../src/rules/entry";
import { partyOf, resolveEvent } from "../src/rules/events";
import { emberMax } from "../src/rules/guild";
import { believed, canSit, eveningLeft, others } from "../src/rules/keeper";
import { drill } from "../src/rules/lodge";
import { addBond, giveXp, makeAdventurer, maxHp } from "../src/rules/people";
import { canSend, makeQuest, setupFor, shutFor, siegeQuest } from "../src/rules/quests";
import { decode, encode } from "../src/rules/save";
import { flame, tellStory, wish } from "../src/rules/story";
import { handIn, mayHandIn, theyAsk } from "../src/rules/work";
import { LONG_NIGHT } from "../src/content/world";
import type { Adventurer, Game, Order, Outcome, Quest, QuestKind } from "../src/rules/types";
import { ledText, sitNote } from "../src/screens/say";

/** A house in the middle of a year: every door open, every scene told, nothing waiting, and five people in it. */
const at = (day = 20, seed = 7): Game => {
  const g = newGame(seed, "Test");
  for (const d of DOORS) g.flags[`open:${d}`] = 1;
  Object.assign(g.flags, { lit: 1, "origin:sexton": 1, calledUp: -1 });
  g.seen = BEATS.map((b) => b.event).concat("firstGrave", "grandmother", "carriedHome", "lender");
  g.pending = [];
  g.totals.quests = 9;
  while (others(g).length < 5) g.roster.push(makeAdventurer(g));
  for (const a of others(g)) Object.assign(a, { loyalty: 60, cast: undefined });
  g.day = day;
  g.gold = 5000;
  g.board = [];
  return g;
};
const post = (g: Game, kind: QuestKind, over: Partial<Quest> = {}) => {
  const q = makeQuest(g, "marsh", kind, { level: 14, days: 1, expires: 999, rep: 20, loot: undefined, enemies: ["goblin", "goblin", "slinger"], ...over });
  g.board.push(q);
  return q;
};
const boss = (g: Game) => post(g, "boss", { boss: "grukthak", enemies: ["grukthak", "goblin"] });
const go = (g: Game, q: Quest, say: { order?: Order; through?: boolean } = {}, who = others(g).slice(0, 3), lead?: string) => send(g, q.id, who.map((a) => a.id), false, lead, say);
/** The fight, ended as it is told to. Whoever `stays` is dead, and with a sexton in the house they are in the ground. */
const end = (g: Game, q: Quest, over: Battle["over"], more: { down?: Adventurer[]; stays?: Adventurer; round?: number; hp?: number } = {}): Outcome => {
  g.pending = [{ t: "battle", questId: q.id }];
  const b = startBattle(setupFor(g, q, partyOf(g, q)));
  for (const u of heroes(b)) u.hp = more.down?.some((a) => a.id === u.who) ? 0 : Math.round(u.maxHp * (more.hp ?? 1));
  Object.assign(b, { over, round: more.round ?? 1, stays: more.stays?.id });
  expect(finishBattle(g, q.id, b)).toBe(true);
  const p = g.pending[0];
  if (p.t !== "outcome") throw new Error(p.t);
  return p.outcome;
};
const word = (g: Game) => g.flags.word ?? 0;

describe("his word", () => {
  it("is asked for where somebody may not come home, and from the third month on", () => {
    const g = at();
    const all = others(g).slice(0, 3);
    expect(mayOrder(g, boss(g), all)).toBe(true);
    expect(mayOrder(g, post(g, "hunt"), all)).toBe(true);
    for (const kind of ["raid", "siege", "tourney", "delve"] as const) expect(mayOrder(g, { ...post(g, "hunt"), kind, rival: "wolf" }, all), kind).toBe(false);
    expect(mayOrder({ ...g, day: 12 }, boss(g), all)).toBe(false);
    expect(mayOrder({ ...g, flags: { ...g.flags, "open:gate": 0 } }, boss(g), all)).toBe(false);
    for (const a of all) giveXp(a, 9000);
    const easy = post(g, "hunt", { level: 1, enemies: ["goblin"] });
    expect(mayOrder(g, easy, all)).toBe(false);
    expect(mayOrder(g, { ...boss(g), level: 1 }, all)).toBe(true);
    // And what the sheet does not offer cannot be sent.
    expect(go(g, easy, { order: "home" })).toBe(false);
    expect(g.board).toContain(easy);
  });
  it("lets all of them get away, or none", () => {
    const g = at();
    const q = boss(g);
    const all = others(g).slice(0, 3);
    const fight = (order?: Order) => startBattle(setupFor(g, { ...q, order }, all));
    expect([stayers(fight()).length, recall(fight())]).toEqual([3, false]);
    expect([stayers(fight("home")).length, recall(fight("home"))]).toEqual([0, true]);
    expect([stayers(fight("done")).length, recall(fight("done"))]).toEqual([0, false]);
  });
  it("fires them up for as long as it has been true", () => {
    const g = at();
    const q = boss(g);
    const all = others(g).slice(0, 3);
    const lasts = (n: number, order?: Order) => { g.flags.word = n; return [believed(g), ...new Set(heroes(startBattle(setupFor(g, { ...q, order }, all))).map((u) => u.st.roused ?? 0))]; };
    expect([-4, 0, 7, 8, 19, 20, 60].map((n) => lasts(n, "done"))).toEqual([[0, 1], [0, 1], [0, 1], [1, 2], [1, 2], [2, 3], [2, 3]]);
    expect(lasts(20, "home")).toEqual([2, 0]);
    expect(lasts(20)).toEqual([2, 0]);
  });
  it("is true if they were told to come home and did, and a job done beautifully is worth nothing more for it", () => {
    const g = at();
    const q = boss(g);
    expect(go(g, q, { order: "home" })).toBe(true);
    const o = end(g, q, "win");
    expect([o.grade, o.word, word(g), o.rep]).toEqual([undefined, { k: "home", kept: true }, 1, 20]);
    const h = at();
    const p = boss(h);
    expect(go(h, p, { order: "home" })).toBe(true);
    const x = end(h, p, "win", { stays: others(h)[0] });
    expect([x.word, word(h), h.unasked]).toEqual([{ k: "home", kept: false }, -3, undefined]);
    // Nothing was said, and it is as it always was.
    const s = at();
    const r = boss(s);
    expect(go(s, r)).toBe(true);
    const y = end(s, r, "win");
    expect([y.grade, y.word, word(s), y.rep]).toEqual(["great", undefined, 0, 28]);
  });
  it("is not kept by turning round at the gate, and costs the country and three nights", () => {
    const g = at();
    g.regions.marsh.threat = 40;
    const q = boss(g);
    go(g, q, { order: "home" });
    const o = end(g, q, "recalled");
    expect([o.word, word(g), g.regions.marsh.threat]).toEqual([{ k: "home" }, 0, 58]);
    const again = g.board.find((x) => x.boss === "grukthak")!;
    expect([again.order, again.through, again.party]).toEqual([undefined, undefined, []]);
    const open = (day: number) => { g.day = day; return [shutFor(g, again), canSend(g, again)]; };
    expect([20, 21, 22, 23].map(open)).toEqual([[3, false], [2, false], [1, false], [0, true]]);
    g.day = 22;
    expect(go(g, again)).toBe(false);
    g.day = 23;
    expect(go(g, again)).toBe(true);
    // A plain job that was lost costs what it did.
    const h = at();
    h.regions.marsh.threat = 40;
    const p = boss(h);
    go(h, p);
    end(h, p, "recalled");
    expect([h.regions.marsh.threat, shutFor(h, p)]).toEqual([46, 0]);
  });
  it("is kept if it had gone badly first", () => {
    const turned = (more: Parameters<typeof end>[3]) => { const g = at(); const q = boss(g); go(g, q, { order: "home" }); const o = end(g, q, "recalled", more); return o.people.some((p) => p.died) ? undefined : word(g); };
    expect(turned({ round: 2 })).toBe(0);
    expect(turned({ round: 3 })).toBe(1);
    const g = at();
    const q = boss(g);
    go(g, q, { order: "home" });
    const o = end(g, q, "recalled", { down: [others(g)[0]] });
    expect(word(g)).toBe(o.people.some((p) => p.died) ? -3 : 1);
  });
  it("shuts whatever is posted again, and not only what stays up", () => {
    for (const [kind, over] of [["hill", { title: 0 }], ["reclaim", {}], ["hollow", { hollowId: "h9" }]] as const) {
      const g = at();
      const q = post(g, kind, over);
      go(g, q, { order: "home" });
      end(g, q, "recalled");
      expect(shutFor(g, { ...makeQuest(g, "marsh", kind, over) }), kind).toBe(3);
      expect(shutFor(g, { ...makeQuest(g, "wood", "hunt") }), kind).toBe(0);
    }
  });
  it("and somebody's own story does not run out meanwhile", () => {
    const g = at();
    const a = others(g)[0];
    const q = post(g, "tale", { tale: "halla", hero: a.id, expires: 21 });
    go(g, q, { order: "home" });
    end(g, q, "recalled");
    const again = g.board.find((x) => x.tale)!;
    g.day = 23;
    expect([again.expires >= 24, canSend(g, again)]).toEqual([true, true]);
  });
  it("is worth half as much again when it has to be done, and true if it was", () => {
    const g = at();
    const q = boss(g);
    go(g, q, { order: "done" });
    const o = end(g, q, "win", { hp: 0.5 });
    expect([o.rep, o.word, word(g)]).toEqual([30, { k: "done", kept: true }, 1]);
    const h = at();
    const p = boss(h);
    go(h, p, { order: "done" });
    const x = end(h, p, "loss", { down: others(h).slice(0, 3) });
    expect([x.word, word(h)]).toEqual([{ k: "done", kept: false }, -3]);
  });
  it("leaves nobody lying where a job was done, or stops for nobody", () => {
    const dead = (over: Battle["over"], order?: Order) => {
      let n = 0;
      for (let s = 1; s <= 300; s++) {
        const g = at(20, s);
        const q = boss(g);
        go(g, q, { order }, others(g).slice(0, 2));
        n += end(g, q, over, { down: [others(g)[1]] }).people.filter((x) => x.died).length;
      }
      return n / 300;
    };
    expect(dead("win", "home")).toBe(0);
    for (const [order, over] of [["done", "win"], ["done", "loss"], ["home", "loss"]] as const) expect(Math.abs(dead(over, order) - 0.35), `${order} ${over}`).toBeLessThan(0.08);
    expect(Math.abs(dead("win") - 0.105)).toBeLessThan(0.05);
  });
  it("leaves nobody to bring them home on that order, whoever goes in front", () => {
    const worst = (order?: Order) => {
      let most = 0;
      for (let s = 1; s <= 200; s++) {
        const g = at(20, s);
        others(g)[0].cast = "halla";
        const q = boss(g);
        go(g, q, { order }, others(g).slice(0, 2), others(g)[0].id);
        most = Math.max(most, end(g, q, "loss", { down: [others(g)[1]] }).people.filter((x) => x.died).length);
      }
      return most;
    };
    expect([worst(), worst("done")]).toEqual([0, 1]);
  });
  it("does not say that everybody is here when somebody is not, whoever brought them", () => {
    const told = (win: boolean, died: boolean) => ledText({ led: { name: "Halla Dorn", way: "home" }, win, people: [{ died }, { died: false }] } as unknown as Outcome);
    const lines = [told(true, false), told(false, false), told(true, true), told(false, true)];
    expect(new Set(lines).size).toBe(4);
    expect(lines.join(" ")).not.toContain("led.");
    expect(lines[2]).not.toMatch(/everybody|nobody/i);
    expect(lines[3]).not.toMatch(/everybody|nobody/i);
    // And nobody who died of it is said to have brought them.
    for (let s = 1; s <= 60; s++) {
      const g = at(20, s);
      others(g)[0].cast = "halla";
      const q = boss(g);
      go(g, q, { order: "done" }, others(g).slice(0, 2), others(g)[0].id);
      const o = end(g, q, "win", { down: [others(g)[0]] });
      expect(!!o.led).toBe(!o.people[0].died);
    }
  });
  it("says on the sheet that they will all be back, if that is what it does", () => {
    const g = at(20, 3);
    const all = others(g).slice(0, 3);
    g.flags["been:marsh"] = 1;
    let q: Quest | undefined;
    for (let level = 1; level < 40 && !q; level++) for (let seed = 1; seed < 9 && !q; seed++) { const x = post(g, "hunt", { level, seed }); if (plain(g, x, all) === "won") q = x; }
    expect(q).toBeDefined();
    expect([plain(g, { ...q!, order: "home" }, all), mayOrder(g, { ...q!, order: "home" }, all)]).toEqual(["home", true]);
  });
  it("is asked about by whoever was closest, and once for each time", () => {
    const g = at();
    const [a, b, c, d] = others(g);
    addBond(g, a.id, d.id, 80);
    addBond(g, b.id, c.id, 30);
    const q = boss(g);
    go(g, q, { order: "done" }, [a, b, c]);
    end(g, q, "win", { stays: a });
    expect(g.unasked).toEqual([{ who: a.id, day: 20 }]);
    g.pending = [];
    // Not in a full house, and not while somebody is clearing their place.
    expect(theyAsk(g, 2)).toBe(false);
    g.pending = [{ t: "event", event: "emptyPlace", hero: a.id }];
    expect(theyAsk(g, 0)).toBe(false);
    g.pending = [];
    expect(theyAsk(g, 1)).toBe(true);
    expect(g.pending).toEqual([{ t: "event", event: "didYouKnow", hero: d.id, other: a.id }]);
    // It is owed until it has been answered.
    expect(g.unasked!.length).toBe(1);
    expect(theyAsk(g, 0)).toBe(false);
    const was = d.loyalty;
    resolveEvent(g, 1);
    expect([g.unasked, word(g), d.refuses, d.loyalty - was]).toEqual([[], 1 - 3, undefined, 8]);
  });
  it("is asked by the one beside them first, and by somebody else if that one is out", () => {
    const g = at();
    const [a, b, c, d] = others(g);
    addBond(g, a.id, d.id, 80);
    a.beside = b.id;
    b.beside = a.id;
    const q = boss(g);
    go(g, q, { order: "done" }, [a, c]);
    end(g, q, "win", { stays: a });
    g.pending = [];
    const asks = () => { g.pending = []; theyAsk(g, 0); const p = g.pending[0]; return p?.t === "event" ? p.hero : undefined; };
    expect(asks()).toBe(b.id);
    b.questId = "x";
    expect(asks()).toBe(d.id);
    for (const x of others(g)) x.questId = "x";
    expect([asks(), g.unasked!.length]).toEqual([undefined, 1]);
    // And if the dead one is in the house again there is nothing to ask.
    for (const x of others(g)) delete x.questId;
    g.fallen = [];
    g.roster.push(a);
    expect([asks(), g.unasked!.length]).toEqual([undefined, 0]);
  });
  it("is never asked by somebody who came after it, and by nobody if nobody is left who was here", () => {
    const g = at();
    const [a, b, ...rest] = others(g);
    const q = boss(g);
    go(g, q, { order: "done" }, [a, b]);
    end(g, q, "win", { stays: a });
    g.day += 2;
    for (const x of rest) x.joined = g.day - 1;
    addBond(g, a.id, rest[0].id, 90);
    const asks = () => { g.pending = []; theyAsk(g, 0); const p = g.pending[0]; return p?.t === "event" ? p.hero : undefined; };
    expect(asks()).toBe(b.id);
    b.questId = "x";
    expect([asks(), g.unasked!.length]).toEqual([undefined, 1]);
    g.roster = g.roster.filter((x) => x !== b);
    expect([asks(), g.unasked!.length]).toEqual([undefined, 0]);
  });
  it("is asked in another way about somebody who walks", () => {
    const g = at();
    delete g.flags["origin:sexton"];
    const [a] = others(g);
    const q = boss(g);
    go(g, q, { order: "done" });
    end(g, q, "win", { stays: a });
    expect(g.hollows.map((h) => h.id)).toContain(a.id);
    g.pending = [];
    theyAsk(g, 0);
    expect(g.pending[0]).toMatchObject({ event: "didYouKnowUp", other: a.id });
  });
  it("costs somebody if the answer is yes", () => {
    const g = at();
    const [a, b] = others(g);
    addBond(g, a.id, b.id, 50);
    const q = boss(g);
    go(g, q, { order: "done" });
    end(g, q, "win", { stays: a });
    g.pending = [];
    for (const x of others(g)) x.loyalty = 60;
    theyAsk(g, 0);
    resolveEvent(g, 0);
    expect([b.refuses, word(g), ...others(g).map((x) => x.loyalty)]).toEqual([true, 1, ...others(g).map(() => 54)]);
    const p = boss(g);
    const with3 = others(g).slice(0, 3);
    expect(with3).toContain(b);
    expect([mayTell(g, p, with3, "done"), mayTell(g, p, with3, "home")]).toEqual([false, true]);
    expect([go(g, p, { order: "done" }), go(g, p, { order: "home" })]).toEqual([false, true]);
  });
  it("comes in its own time, in a house where things go on happening", () => {
    const g = at(20, 11);
    const [a] = others(g);
    const q = boss(g);
    go(g, q, { order: "done" });
    end(g, q, "win", { stays: a });
    g.bosses = ["grukthak"];
    let came = 0;
    for (let i = 0; i < 14 && !came; i++) {
      g.pending = [];
      endDay(g);
      expect(g.pending.length, `day ${g.day}`).toBeLessThanOrEqual(4);
      if (g.pending.some((p) => p.t === "event" && p.event === "didYouKnow")) { came = g.day; expect(g.pending.length).toBeLessThanOrEqual(3); }
    }
    expect(came).toBeGreaterThan(20);
  });
  it("is not asked about anybody who died before there was anything to ask", () => {
    const g = at(50);
    g.fallen.push({ who: { ...others(g)[0], id: "old" }, day: 20, cause: "battle", region: "marsh" });
    for (const d of ["through", "gate", "hand"] as Door[]) delete g.flags[`open:${d}`];
    g.seen = g.seen.filter((e) => !["overTheTable", "atTheGate", "handInFire"].includes(e));
    g.embers = 0;
    const h = decode(encode(g))!;
    const told: string[][] = [];
    for (let i = 0; i < 3; i++) { h.pending = []; h.embers = 0; endDay(h); told.push(h.pending.flatMap((p) => (p.t === "event" && ["overTheTable", "atTheGate", "handInFire", "didYouKnow"].includes(p.event) ? [p.event] : []))); }
    expect(told.flat().sort()).toEqual(["atTheGate", "handInFire", "overTheTable"]);
    expect(Math.max(...told.map((x) => x.length))).toBe(1);
  });
});

describe("his evening", () => {
  it("mends twice, and counts twice in the yard", () => {
    const g = at();
    const [a, b] = others(g);
    for (const x of [a, b]) x.wounds = maxHp(x) - 1;
    const was = a.wounds;
    const all = b.wounds;
    sitWith(g, a.id);
    g.pending = [];
    endDay(g);
    const night = (x: Adventurer) => Math.ceil(maxHp(x) * mending(g));
    expect([was - a.wounds, all - b.wounds]).toEqual([Math.min(was, 2 * night(a)), Math.min(all, night(b))]);
    const h = at();
    h.rooms.yard = 1;
    const [c, d] = others(h);
    for (const x of [c, d]) x.train = { stat: "str", nights: 0 };
    sitWith(h, c.id);
    h.day++;
    drill(h);
    expect([c.train!.nights, d.train!.nights]).toEqual([2, 1]);
  });
  it("promises two nights in the yard only to somebody who can stand in it", () => {
    const g = at();
    g.rooms.yard = 1;
    const [a] = others(g);
    a.train = { stat: "str", nights: 0 };
    expect(sitNote(g, a)).toContain(t("chat.sitYard"));
    a.wounds = 30;
    expect(sitNote(g, a)).toContain(t("chat.sitHurt"));
    expect(sitNote(g, a)).not.toContain(t("chat.sitYard"));
  });
  it("can go to a party that is leaving", () => {
    const g = at();
    const q = boss(g);
    const all = others(g).slice(0, 3);
    expect(mayGoThrough(g, q, all)).toBe(true);
    const fight = (through?: true) => startBattle(setupFor(g, { ...q, through }, all));
    expect(ordersLeft(fight(true)) - ordersLeft(fight())).toBe(1);
    const plain = waysIn(fight(), q, all);
    expect(plain.length).toBeGreaterThan(0);
    expect(waysIn(fight(true), { ...q, through: true }, all).map((w) => plain.find((x) => x.k === w.k)!.at - w.at)).toEqual(plain.map(() => 3));
    expect(plain[0].at).toBe(entryAt(q.level));
    g.hung = ["flame"];
    expect(fight(true).units[0].maxHp).toBeGreaterThan(fight().units[0].maxHp);
    expect(go(g, q, { order: "home", through: true })).toBe(true);
    expect([eveningLeft(g), canSit(g, others(g)[4])]).toEqual([false, false]);
    end(g, q, "win");
    expect(word(g)).toBe(2);
    // A second one has nobody left to go through it with.
    const p = boss(g);
    expect([mayGoThrough(g, p, all), go(g, p, { through: true }), g.board.includes(p)]).toEqual([false, false, true]);
  });
  it("and is worth no more than another if what was said was not so", () => {
    const g = at();
    const q = boss(g);
    go(g, q, { order: "done", through: true });
    end(g, q, "loss", { down: others(g).slice(0, 3) });
    expect(word(g)).toBe(-3);
  });
  it("is not for what comes home as news, unless he leads it himself, and then it never is news", () => {
    const g = at();
    const all = others(g).slice(0, 3);
    for (const a of all) giveXp(a, 9000);
    g.flags["been:marsh"] = 1;
    const q = post(g, "hunt", { level: 1, enemies: ["goblin"] });
    expect([mayGoThrough(g, q, all), mayGoThrough(g, q, all, true)]).toEqual([false, true]);
    for (const kind of ["raid", "siege", "delve"] as const) expect(mayGoThrough(g, { ...q, kind }, all, true), kind).toBe(false);
    expect(send(g, q.id, all.map((a) => a.id), true, undefined, { through: true })).toBe(true);
    q.own = false;
    endDay(g);
    expect(g.pending.some((p) => p.t === "battle" && p.questId === q.id)).toBe(true);
  });
  it("is two with a second chair, and the fire takes the next night with it", () => {
    const g = at();
    Object.assign(g.rooms, { bar: 3 });
    g.third = { bar: 1 };
    g.embers = 0;
    const q = boss(g);
    go(g, q, { through: true });
    expect([eveningLeft(g), canSit(g, others(g)[4])]).toEqual([true, true]);
    expect(handIn(g)).toBe(true);
    expect([g.embers, eveningLeft(g), flame(g)]).toEqual([1, false, 1 / 3]);
    g.day++;
    expect([eveningLeft(g), canSit(g, others(g)[4]), mayHandIn(g)]).toEqual([false, false, false]);
    g.day++;
    expect([eveningLeft(g), mayHandIn(g)]).toEqual([true, true]);
  });
  it("can be taken out of the fire, if there is room for it", () => {
    const g = at();
    g.embers = emberMax(g);
    expect([mayHandIn(g), handIn(g)]).toEqual([false, false]);
    g.embers = 0;
    expect(mayHandIn({ ...g, flags: { ...g.flags, "open:hand": 0 } })).toBe(false);
    expect([mayHandIn({ ...g, day: LONG_NIGHT - 2 }), mayHandIn({ ...g, day: LONG_NIGHT - 1 })]).toEqual([true, false]);
    // Not twice in one night, even with two chairs.
    Object.assign(g.rooms, { bar: 3 });
    g.third = { bar: 1 };
    expect([handIn(g), handIn(g), g.embers]).toEqual([true, false, 1]);
    for (let i = 0; i < 2; i++) { g.day += 2; expect(handIn(g)).toBe(true); }
    expect(flame(g)).toBe(1);
    g.flags.flame = 4;
    expect(flame(g)).toBe(5);
  });
  it("and what is said in that voice still costs one", () => {
    const g = at();
    g.embers = 0;
    handIn(g);
    wish(g, "lighten");
    expect(flame(g)).toBeCloseTo(4 / 3);
    expect(g.flags.flame).toBe(1);
  });
  it("is learned at the fire once, and that is the first time", () => {
    const g = at();
    g.embers = 0;
    g.pending = [{ t: "event", event: "handInFire" }];
    const r = resolveEvent(g, 0)!;
    expect(r.changes.map((c) => c.k)).toEqual(expect.arrayContaining(["embers", "abed"]));
    // It was late last night. This evening is the one that it costs, and only this one.
    expect([g.embers, flame(g), eveningLeft(g), mayHandIn(g)]).toEqual([1, 1 / 3, false, false]);
    g.day++;
    expect(eveningLeft(g)).toBe(true);
    for (const e of ["overTheTable", "atTheGate", "handInFire"]) expect(EVENTS[e].opens?.length, e).toBe(1);
  });
  it("is not learned at a full hearth", () => {
    const comes = (embers: number, hearth: number, day = 40) => { const g = at(day); g.rooms.hearth = hearth; g.embers = embers; g.seen = g.seen.filter((e) => e !== "handInFire"); return tellStory(g); };
    expect([comes(3, 0), comes(2, 0), comes(3, 1), comes(4, 1), comes(2, 1, 20), comes(1, 1, 20)]).toEqual([false, true, true, false, false, true]);
  });
  it("opens its doors in an old house without pushing the last evenings out of it", () => {
    for (const day of [66, 70, 74, 75, 76]) {
      const g = at(day);
      g.seen = g.seen.filter((e) => !["overTheTable", "atTheGate", "handInFire", "fears", "lastEvening"].includes(e));
      for (; g.day < LONG_NIGHT; g.day++) tellStory(g);
      expect(g.seen, `from day ${day}`).toEqual(expect.arrayContaining(["fears", "lastEvening"]));
    }
  });
  it("does not change the last night but by what it was before", () => {
    const g = at(LONG_NIGHT);
    g.flags.flame = 2;
    g.flags.byHand = 3;
    const s = setupFor(g, siegeQuest(g), others(g));
    expect([s.flame, s.fired, s.through, s.toll]).toEqual([4, undefined, undefined, undefined]);
  });
});
