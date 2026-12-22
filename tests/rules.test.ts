import { describe, expect, it } from "vitest";
import { EVENTS } from "../src/content/events";
import { finish, odds, order, ordersLeft, recall, startBattle, step } from "../src/rules/battle";
import { playDay, playGame } from "../src/rules/bot";
import { canEndDay, endDay, finishBattle, newGame, payroll, send } from "../src/rules/days";
import { castEvent, partyOf, resolveEvent } from "../src/rules/events";
import { cleanse, dismiss, equip, hire, turnHollow } from "../src/rules/guild";
import { giveXp, hireCost, maxHp, wageOf } from "../src/rules/people";
import { makeQuest, setupFor, siegeQuest } from "../src/rules/quests";
import { decode, encode } from "../src/rules/save";
import type { Game } from "../src/rules/types";

const fresh = (seed = 7) => newGame(seed, "Test");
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
    expect(send(g, g.board[0].id, [g.roster[0].id])).toBe(false);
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
  });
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
        const r = resolveEvent(g, i);
        expect(r, `${id} choice ${i}`).toBeTruthy();
        if (def.at !== "delve") expect(g.pending.length).toBe(0);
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
