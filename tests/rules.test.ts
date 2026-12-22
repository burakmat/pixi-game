import { describe, expect, it } from "vitest";
import { EVENTS, type EventDef } from "../src/content/events";
import { CLUES, CLUES_NEEDED, DOORS } from "../src/content/story";
import { finish, odds, order, ordersLeft, recall, startBattle, step } from "../src/rules/battle";
import { playDay, playGame } from "../src/rules/bot";
import { answer, isOpen, light } from "../src/rules/story";
import { canEndDay, endDay, finishBattle, newGame, payroll, send } from "../src/rules/days";
import { castEvent, partyOf, resolveEvent } from "../src/rules/events";
import { cleanse, dismiss, equip, hire, turnHollow } from "../src/rules/guild";
import { giveXp, hireCost, maxHp, wageOf } from "../src/rules/people";
import { makeQuest, setupFor, siegeQuest } from "../src/rules/quests";
import { decode, encode } from "../src/rules/save";
import type { Game } from "../src/rules/types";

/** A guild with every door open and three people in it, as it is a few days in. */
const fresh = (seed = 7) => {
  const g = newGame(seed, "Test");
  for (const d of DOORS) g.flags[`open:${d}`] = 1;
  g.flags.lit = 1;
  g.pending = [];
  g.roster.push(g.candidates.pop()!);
  return g;
};
const fight = (g: Game, level = 1) => startBattle(setupFor(g, makeQuest(g, "marsh", "hunt", { level }), g.roster));

describe("battle", () => {
  it("replays exactly from the same seed and orders", () => {
    const run = () => {
      const b = fight(fresh());
      const log: unknown[] = [];
      while (!b.over) {
        log.push(...step(b));
        if (b.tick === 30) log.push(...order(b, "smite"));
      }
      return JSON.stringify([log, b]);
    };
    expect(run()).toBe(run());
  });
  it("spends an ember per order and refuses when there are none", () => {
    const b = fight(fresh());
    const had = ordersLeft(b);
    for (let i = 0; i < had; i++) expect(order(b, "ward").length).toBeGreaterThan(0);
    expect(ordersLeft(b)).toBe(0);
    expect(order(b, "ward")).toEqual([]);
  });
  it("recall ends the fight without a win", () => {
    const b = fight(fresh(), 1);
    recall(b);
    expect(finish(b).over).toBe("recalled");
  });
  it("always ends", () => {
    for (let s = 1; s < 60; s++) expect(finish(fight(fresh(s), 1 + (s % 12))).over).toBeTruthy();
  });
  it("gets harder with level", () => {
    const g = fresh();
    const at = (level: number) => odds(setupFor(g, makeQuest(g, "wood", "hunt", { level, enemies: ["wolf", "boar"] }), g.roster));
    expect(at(1)).toBeGreaterThan(at(6));
  });
  it("brings the lost back with their own gear in the last siege", () => {
    const g = fresh();
    const lost = g.roster[0];
    turnHollow(g, lost);
    const b = startBattle(setupFor(g, makeQuest(g, "deep", "siege", { enemies: ["hollow"] }), g.roster));
    expect(b.units.some((u) => u.side === 1 && u.who === lost.id)).toBe(true);
    expect(b.waves.length).toBe(2);
  });
});

describe("story", () => {
  it("opens the house one step at a time", () => {
    const g = newGame(5, "Test");
    expect(g.roster.length).toBe(2);
    g.pending.shift();
    expect([canEndDay(g), hire(g, g.candidates[0].id), light(g), light(g)]).toEqual([false, false, true, false]);
    resolveEvent(g, 0);
    const had = g.gold;
    expect(hire(g, g.candidates[0].id)).toBe(true);
    expect(g.gold).toBe(had);
    expect(isOpen(g, "board")).toBe(false);
    resolveEvent(g, 0);
    expect(send(g, g.board[0].id, g.roster.map((a) => a.id))).toBe(true);
    expect(canEndDay(g)).toBe(true);
  });
  it("opens every door by the day the last of them is due", () => {
    const g = playGame(11, "gentle", 1, 24);
    if (!g.over) for (const d of DOORS) expect(isOpen(g, d), d).toBe(true);
  });
  it("never puts the same named person in two places", () => {
    for (let s = 0; s < 12; s++) {
      const g = playGame(s * 7 + 1, "true", 1, 30);
      const all = [...g.roster, ...g.candidates, ...g.fallen.map((f) => f.who)].map((a) => a.cast).filter(Boolean);
      expect(new Set(all).size, `seed ${s}`).toBe(all.length);
    }
  });
  it("never leaves you without a choice you can make", () => {
    // A roll is always possible where somebody is sure to be there to make it.
    const free = (e: EventDef) => e.choices.some((c) => !c.gold && !c.embers && !c.cls && (!c.check || e.hero || ["road", "delve"].includes(e.at)) && !c.needs && !c.unless);
    expect(Object.keys(EVENTS).filter((k) => !free(EVENTS[k]))).toEqual([]);
  });
  it("survives a keeper who says anything to anyone", () => {
    for (let s = 0; s < 25; s++) expect(playGame(5090 + s, "gentle", -1).over).toBeDefined();
  });
  it("takes one answer a day, and knows the right one", () => {
    const g = fresh();
    expect(answer(g, "keepers")).toBe(false);
    for (const c of CLUES.slice(0, CLUES_NEEDED)) g.flags[`clue:${c}`] = 1;
    expect([answer(g, "greed"), answer(g, "keepers")]).toEqual([true, false]);
    g.pending = [];
    g.day++;
    expect(answer(g, "keepers")).toBe(true);
    expect(g.pending[0]).toMatchObject({ event: "answerRight" });
  });
});

describe("days", () => {
  it("takes wages and folds the guild after three unpaid days", () => {
    const g = fresh();
    const due = payroll(g);
    const had = g.gold;
    expect(endDay(g)).toBe(true);
    expect(g.gold).toBe(had - due);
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
    expect(send(g, q.id, g.roster.map((a) => a.id))).toBe(true);
    expect(send(g, q.id, [g.roster[0].id])).toBe(false);
    for (let i = 0; i < 6 && g.pending[0]?.t !== "battle"; i++) {
      while (g.pending[0]?.t === "event") resolveEvent(g, EVENTS[g.pending[0].event].choices.length - 1);
      if (!g.pending.length) endDay(g);
    }
    expect(canEndDay(g)).toBe(false);
    const before = g.gold;
    finishBattle(g, q.id, finish(startBattle(setupFor(g, q, partyOf(g, q)))));
    expect(g.gold).toBe(before + 100);
    expect(g.roster.every((a) => !a.questId)).toBe(true);
    expect(g.pending[0].t).toBe("outcome");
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
  it("plays whole campaigns to an ending", () => {
    for (let s = 0; s < 25; s++) expect(playGame(s * 101 + 3).over, `seed ${s}`).toBeTruthy();
  }, 30_000);
  it("lets a busy guild hear its people's own stories", () => {
    const games = Array.from({ length: 12 }, (_, s) => playGame(s * 77 + 1000));
    const heard = (end: string) => games.reduce((n, g) => n + g.seen.filter((e) => e.endsWith(end)).length, 0) / games.length;
    expect(heard("Confide")).toBeGreaterThan(4);
    expect(heard("Ask")).toBeGreaterThan(2.5);
  }, 30_000);
});

describe("guild", () => {
  it("hires for a price, and dismissing returns gear", () => {
    const g = fresh();
    const c = g.candidates[0];
    const had = g.gold;
    expect(hire(g, c.id)).toBe(true);
    expect(g.gold).toBe(had - hireCost(c));
    const w = g.roster.find((a) => a.cls === "warrior")!;
    expect(equip(g, w.id, g.stash[0].uid)).toBe(true);
    expect(g.stash.length).toBe(0);
    dismiss(g, w.id);
    expect(g.stash.length).toBe(1);
  });
  it("cleansing costs an ember", () => {
    const g = fresh();
    g.roster[0].corruption = 50;
    expect(cleanse(g, g.roster[0].id)).toBe(true);
    expect([g.embers, g.roster[0].corruption]).toEqual([2, 28]);
  });
  it("levels bring points, health and a bigger wage", () => {
    const g = fresh();
    const a = g.roster[0];
    const [hp, wage] = [maxHp(a), wageOf(a)];
    giveXp(g, a, 300);
    expect(a.points).toBe(6);
    expect(maxHp(a)).toBeGreaterThan(hp);
    expect(wageOf(a)).toBeGreaterThan(wage);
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
        q.party = g.roster.slice(0, 4).map((a) => a.id);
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
        g.flags.truth = 1;
        if (id === "bargainBorrowed") g.fallen.push({ who: g.roster.splice(g.roster.indexOf(hero), 1)[0], day: 3, cause: "battle" });
        const r = resolveEvent(g, i);
        expect(r, `${id} choice ${i}`).toBeTruthy();
        const raids = [...def.choices[i].win, ...(def.choices[i].lose ?? [])].some((e) => e.k === "raid");
        if (def.at !== "delve") expect(g.pending.length, `${id} choice ${i}`).toBe(raids ? 1 : 0);
      });
    }
  });
  it("finds nobody to be about when nobody fits", () => {
    expect(castEvent(fresh(), "wedding", fresh().roster)).toBeUndefined();
  });
});

describe("across guilds", () => {
  it("sends the last guild's best back as the fallen keeper", () => {
    const old = { ...fresh(3).roster[0], name: "Hild" };
    let g = newGame(12, "Next", "true", { who: old, guild: "Before" });
    for (const d of DOORS) g.flags[`open:${d}`] = 1;
    for (let i = 0; i < 40 && g.day < 12 && !g.over; i++) {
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
    const all = startBattle(setupFor(g, q, g.roster));
    const one = startBattle(setupFor(g, q, g.roster.slice(0, 1)));
    expect(ordersLeft(one) - ordersLeft(all)).toBe(1);
  });
});
