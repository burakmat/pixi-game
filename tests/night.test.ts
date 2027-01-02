import { describe, expect, it } from "vitest";
import { COMES_OUT, GIFT_ORDER, GIFTS, giftMove, type Gift, type Strength } from "../src/content/gifts";
import { MOVES, ORIGIN_KIT } from "../src/content/moves";
import { WORD } from "../src/content/keeper";
import { alive, autoTurn, drink, ember, endTurn, forecast, guess, heroes, mayWalk, plan, ready, rising, startBattle, use, walk, type Battle, type BattleEvent } from "../src/rules/battle";
import { noAim, noStrike, noWalk } from "../src/rules/can";
import { finishBattle, newGame, send } from "../src/rules/days";
import { partyOf } from "../src/rules/events";
import { at } from "../src/rules/field";
import { giftsOf } from "../src/rules/gifts";
import { others } from "../src/rules/keeper";
import { FIRE } from "../src/rules/lodge";
import { addBond, giveXp, KEEPER, makeAdventurer } from "../src/rules/people";
import { harder, setupFor, siegeQuest } from "../src/rules/quests";
import { keepFight, keptFight } from "../src/rules/save";
import type { Game } from "../src/rules/types";

const all = (s: Strength): Gift[] => GIFT_ORDER.map((k) => ({ k, s, n: s ? GIFTS[k].full : 0, names: ["Ada"] }));
/** The last evening of a house with `n` people in it. */
const house = (n = 6, seed = 9): Game => {
  const g = newGame(seed, "Test");
  for (const a of others(g)) g.roster.splice(g.roster.indexOf(a), 1);
  while (others(g).length < n) g.roster.push(makeAdventurer(g));
  for (const a of others(g)) { giveXp(a, 6000); a.cast = undefined; }
  Object.assign(g, { day: 78, pending: [], embers: 3, potions: 3 });
  Object.assign(g.staff, { braneth: 1, solira: 1, mavren: 1 });
  Object.assign(g.flags, { lit: 1, "open:board": 1 });
  return g;
};
const night = (gifts = all(2), n = 6) => {
  const g = house(n);
  const q = siegeQuest(g);
  g.board = [q];
  expect(send(g, q.id, others(g).map((a) => a.id))).toBe(true);
  const b = startBattle({ ...setupFor(g, q, partyOf(g, q)), gifts });
  return { g, q, b };
};
const him = (b: Battle) => b.units.find((u) => u.divine)!;
const thing = (b: Battle) => b.units.find((u) => u.enemy === "you")!;
const has = (out: BattleEvent[], k: BattleEvent["k"]) => out.some((e) => e.k === k);
/** Nobody is left standing, whatever round it is. */
const out = (gifts?: Gift[], n?: number) => {
  const x = night(gifts, n);
  for (const u of heroes(x.b)) u.hp = 0;
  return { ...x, out: endTurn(x.b) };
};
const strike = (b: Battle) => use(b, him(b).id, "oneBlow", him(b).tile);
/** The blow, and then as many rounds as it takes for so many things to have come back, with nobody the worse for it. */
const until = (b: Battle, gifts: number) => {
  strike(b);
  const said: BattleEvent[] = [];
  while ((b.back ?? 0) < gifts) {
    for (const u of heroes(b)) u.ward = true;
    for (const e of alive(b, 1)) e.intent = undefined;
    said.push(...endTurn(b));
  }
  return said;
};
/** Only the two of them and one of yours, and it is about to strike that one. */
const duel = (b: Battle, pow = 20) => {
  const it = thing(b);
  const [a, ...rest] = heroes(b).filter((u) => !u.divine);
  b.units = b.units.filter((u) => !rest.includes(u) && (u.side === 0 || u === it));
  for (const t of b.tiles) Object.assign(t, { k: "open", fire: undefined, trap: undefined });
  Object.assign(it, { atk: pow, tile: at(5, 2), intent: { move: "touch", tiles: [at(4, 2)] }, kit: ["touch"] });
  Object.assign(a, { tile: at(4, 2), armor: 0, dodge: 0, shield: 0, ward: false, hp: a.maxHp, mods: {}, sworn: [] });
  Object.assign(him(b), { tile: at(0, 2), ward: false, shield: 0, mods: {} });
  return { it, a, you: him(b) };
};

describe("what the year was worth", () => {
  const sit = (g: Game, n: number) => others(g).slice(0, n).forEach((a) => { a.questId = `${FIRE}marsh`; });
  it("is faint when there was none of it, and never nothing", () => {
    const g = house(2);
    g.flags.word = -4;
    expect(giftsOf(g).map((x) => [x.k, x.s, x.n])).toEqual([["hills", 0, 0], ["told", 0, 0], ["word", 0, 0], ["leg", 0, 0]]);
    for (const x of giftsOf(g)) { expect(MOVES[giftMove(x)], x.k).toBeDefined(); expect(x.names?.every(Boolean) ?? true).toBe(true); }
  });
  it("is steady and full from the marks on", () => {
    const marks: [keyof typeof GIFTS, (g: Game, n: number) => void][] = [["hills", sit], ["told", (g, n) => { g.flags.evenings = n; }], ["word", (g, n) => { g.flags.word = n; }], ["leg", (g, n) => { g.flags.flame = n; }]];
    expect([GIFTS.word.steady, GIFTS.word.full]).toEqual([WORD.steady, WORD.full]);
    for (const [k, set] of marks) for (const [n, s] of [[GIFTS[k].steady - 1, 0], [GIFTS[k].steady, 1], [GIFTS[k].full - 1, 1], [GIFTS[k].full, 2]]) {
      const g = house(8);
      set(g, n);
      expect(giftsOf(g).find((x) => x.k === k), `${k} ${n}`).toMatchObject({ s, n });
    }
  });
  it("names who is up there, and the one he sat with who is nearest to him, though they are dead", () => {
    const g = house(5);
    sit(g, 2);
    const [a, b, c, d] = others(g);
    for (const x of [c, d]) x.evening = 40;
    addBond(g, KEEPER, c.id, 10);
    addBond(g, KEEPER, d.id, 30);
    expect(giftsOf(g)[0].names).toEqual([a.name, b.name]);
    expect(giftsOf(g)[1].names).toEqual([d.name]);
    g.roster = g.roster.filter((x) => x !== d);
    g.fallen.push({ who: d, day: 60, cause: "battle" });
    expect(giftsOf(g)[1].names).toEqual([d.name]);
    g.fallen[g.fallen.length - 1].cause = "left";
    expect(giftsOf(g)[1].names).toEqual([c.name]);
  });
  it("is written down for afterwards, with what the leg did for the other side", () => {
    const { g, q, b } = night();
    g.flags.flame = 6;
    expect(g.came).toBeUndefined();
    b.over = "loss";
    finishBattle(g, q.id, b);
    expect(g.came).toMatchObject({ gifts: b.gifts, harder: harder(g) });
    expect(harder(g)).toBeGreaterThan(15);
    g.flags.flame = 0;
    expect(harder(g)).toBe(0);
  });
});

describe("he comes out", () => {
  it("stands in his own door with one thing to do, and everybody else waits", () => {
    const { b } = out();
    const you = him(b);
    expect([b.over, rising(b), you.tile, you.kit, b.units.some((u) => u.door)]).toEqual([undefined, true, at(0, 2), ["oneBlow"], false]);
    expect(alive(b, 1).every((e) => !e.intent)).toBe(true);
    for (const u of heroes(b)) {
      expect([u.hp > 0, mayWalk(b, u)]).toEqual([true, false]);
      if (u !== you) expect(u.kit.some((k) => ready(b, u, k))).toBe(false);
      u.hp = Math.ceil(u.maxHp / 2);
      expect([ember(b, "mend", u.id), ember(b, "again", u.id), drink(b, u.id)]).toEqual([[], [], []]);
    }
    const [other] = heroes(b).filter((u) => u !== you);
    for (const why of [noWalk(b, other, at(3, 4)), noWalk(b, you, at(1, 2)), noStrike(b, other, thing(b)), noAim(b, other, other.kit[0], thing(b).tile)]) expect(why?.k).toBe("rising");
    // Nothing happens to anybody in that round, and it does not pass without the blow.
    const hp = heroes(b).map((u) => u.hp);
    endTurn(b);
    expect([rising(b), b.back, heroes(b).every((u) => !mayWalk(b, u))]).toEqual([true, undefined, true]);
    expect(heroes(b).every((u, i) => u.hp >= hp[i])).toBe(true);
  });
  it("leaves a mark, whatever is in the way", () => {
    const { b } = out();
    const it = thing(b);
    Object.assign(it, { armor: 90, dodge: 90, ward: true, shield: 50 });
    const said = strike(b);
    expect([has(said, "mark"), it.hp < it.maxHp, rising(b), ready(b, him(b), "oneBlow"), mayWalk(b, him(b))]).toEqual([true, true, false, false, false]);
  });
  it("gets one thing back a round, as strong as it was", () => {
    for (const s of [0, 1, 2] as Strength[]) {
      const { b, g } = out(all(s));
      const you = him(b);
      const man = { hp: you.maxHp, atk: you.atk };
      const own = ORIGIN_KIT[Object.keys(ORIGIN_KIT).find((o) => g.flags[`origin:${o}`]) as keyof typeof ORIGIN_KIT ?? "sellsword"].kit;
      const moves = all(s).map(giftMove);
      const grown: [number, number][] = [];
      for (let n = 1; n <= 4; n++) {
        const said = n === 1 ? until(b, 1) : (() => { for (const u of heroes(b)) u.ward = true; for (const e of alive(b, 1)) e.intent = undefined; return endTurn(b); })();
        expect(said.filter((e) => e.k === "gift").map((e) => (e.k === "gift" ? [e.of, e.s, e.move] : []))).toEqual([[GIFT_ORDER[n - 1], s, moves[n - 1]]]);
        expect(you.kit.slice(1)).toEqual([expect.any(String), ...moves.slice(0, Math.min(n, 3)), "giveYourself"]);
        expect(you.kit[0]).toBe(n === 4 ? moves[3] : you.kit[0]);
        grown.push([you.maxHp, you.atk]);
      }
      expect(own).toBeDefined();
      for (let n = 1; n < 4; n++) expect(grown[n][0]).toBeGreaterThan(grown[n - 1][0]);
      if (s === 2) expect([you.maxHp / man.hp - COMES_OUT.hp[1] / COMES_OUT.hp[0], you.atk / man.atk - COMES_OUT.atk[1] / COMES_OUT.atk[0]].every((x) => Math.abs(x) < 0.1)).toBe(true);
      // And then there is nothing more to get.
      for (const u of heroes(b)) u.ward = true;
      for (const e of alive(b, 1)) e.intent = undefined;
      expect(has(endTurn(b), "gift")).toBe(false);
    }
  });
  it("says what the last one is for only when it can be used", () => {
    const { b } = out();
    until(b, 1);
    expect(ready(b, him(b), "giveYourself")).toBe(false);
    thing(b).hp = Math.floor(thing(b).maxHp * 0.4);
    expect(ready(b, him(b), "giveYourself")).toBe(true);
  });
  it("carries three quarters of what was meant for one of his, and it cannot be mended", () => {
    for (const s of [0, 1, 2] as Strength[]) {
      const { b } = out(all(s));
      until(b, 2);
      const { a, you } = duel(b, 40);
      const [hp, maxHp] = [you.hp, you.maxHp];
      const told = forecast(b);
      const said = endTurn(b);
      const n = a.maxHp - (said.find((e) => e.k === "hit" && e.to === a.id) as { hp: number }).hp;
      const his = said.find((e) => e.k === "hit" && e.to === you.id) as { n: number; hp: number; cause: string };
      const whole = n / (1 - COMES_OUT.carries);
      expect(his.cause).toBe("carried");
      expect(Math.abs(his.n - whole * COMES_OUT.carries * COMES_OUT.feels[s])).toBeLessThan(2.5);
      expect([his.hp, you.carried]).toEqual([hp - his.n, his.n]);
      if (s === 0) expect(you.maxHp).toBeLessThanOrEqual(maxHp + 999);
      expect([told.lost.get(a.id), told.lost.get(you.id), told.why.get(you.id)]).toEqual([n, his.n, [{ n: his.n, from: undefined, cause: "carried" }]]);
    }
  });
  it("leaves fire, and what it is not yet time for, where they are", () => {
    const { b } = out();
    until(b, 1);
    const { a, you } = duel(b, 40);
    a.st.burn = 1;
    const first = endTurn(b).filter((e) => e.k === "hit");
    expect(first.some((e) => e.k === "hit" && e.cause === "carried")).toBe(false);
    // From now on he does, and still not that.
    const two = duel(b, 40);
    two.it.intent = undefined;
    two.a.st.burn = 1;
    const second = endTurn(b).filter((e) => e.k === "hit");
    expect(second.map((e) => e.k === "hit" && [e.to, e.cause])).toEqual([[a.id, "fire"]]);
    expect(you.carried ?? 0).toBe(0);
  });
  it("is over when what he carries is too much, and a forecast says so", () => {
    const { b } = out();
    until(b, 2);
    const { a, you } = duel(b, 60);
    Object.assign(you, { hp: 5, used: ["laststand", "notyet", "sworn", "paid"] });
    b.lost = [];
    expect(forecast(b).ends).toBe("loss");
    endTurn(b);
    expect([b.over, a.hp > 0]).toEqual(["loss", true]);
  });
  it("has all of it taken off him by one of the dead, who has come for that, and by nobody twice", () => {
    const { b } = out();
    until(b, 2);
    const { a, you } = duel(b, 60);
    const whole = you.maxHp;
    Object.assign(you, { hp: 5, maxHp: whole - 50, carried: 50, used: ["laststand", "notyet", "sworn", "paid"] });
    b.lost = [{ id: "x", name: "X" }];
    const said = endTurn(b);
    expect(said.find((e) => e.k === "save")).toMatchObject({ to: you.id, how: "dead", ghost: "x" });
    expect([b.over, you.carried, b.lost.length]).toEqual([undefined, undefined, 0]);
    expect(you.maxHp).toBeGreaterThanOrEqual(whole);
    expect(you.hp).toBeGreaterThanOrEqual(Math.round(whole * COMES_OUT.stands));
    Object.assign(you, { hp: 5 });
    Object.assign(thing(b), { atk: 60, intent: { move: "touch", tiles: [a.tile] } });
    endTurn(b);
    expect(b.over).toBe("loss");
  });
  it("is given back no more than he had, however much too heavy it was", () => {
    const { b } = out();
    until(b, 4);
    const { a, you } = duel(b, 4000);
    Object.assign(a, { hp: 5000, maxHp: 5000 });
    Object.assign(you, { used: ["laststand", "notyet", "sworn", "paid"] });
    b.lost = [{ id: "x", name: "X" }];
    const whole = you.maxHp + (you.carried ?? 0);
    const said = endTurn(b);
    expect(said.find((e) => e.k === "save")).toMatchObject({ to: you.id, how: "dead" });
    expect(you.maxHp + (you.carried ?? 0)).toBe(whole);
  });
  it("carries a blow that falls on several of them once, and never more than they had to lose", () => {
    const { b } = out();
    until(b, 2);
    const c = heroes(b).filter((u) => !u.divine)[1];
    const { it, a, you } = duel(b, 30);
    b.units.push(c);
    Object.assign(c, { tile: at(4, 3), armor: 0, dodge: 0, shield: 0, ward: false, mods: {}, sworn: [] });
    for (const u of [a, c]) Object.assign(u, { hp: 200, maxHp: 200 });
    const slam = () => { Object.assign(it, { kit: ["slam"], cds: {}, intent: { move: "slam", tiles: [at(4, 2), at(4, 3)] } }); return endTurn(b).filter((e) => e.k === "hit" && e.cause === "carried"); };
    const one = slam();
    expect(one.length).toBe(1);
    // And from somebody with next to nothing left there is next to nothing to take.
    const was = you.carried!;
    for (const u of [a, c]) Object.assign(u, { tile: u === a ? at(4, 2) : at(4, 3), hp: 2 });
    Object.assign(it, { tile: at(5, 2) });
    slam();
    expect(you.carried! - was).toBeLessThanOrEqual(2);
  });
  it("is what the thing goes for, whoever shouts, and nothing holds it but the light, and that once", () => {
    const { b } = out();
    until(b, 1);
    const it = thing(b);
    const you = him(b);
    const [a, c] = heroes(b).filter((u) => u !== you);
    for (const t of b.tiles) Object.assign(t, { k: "open", fire: undefined, trap: undefined });
    Object.assign(a, { tile: at(5, 1), mods: { ...a.mods, taunt: 1 } });
    a.st.taunt = 3;
    Object.assign(it, { tile: at(5, 2), kit: ["touch"] });
    for (const u of heroes(b)) Object.assign(u, { hp: u === a || u === c || u === you ? 999 : 0, maxHp: 999, ward: false, shield: 0 });
    Object.assign(c, { tile: at(7, 4) });
    Object.assign(you, { tile: at(2, 2) });
    plan(b);
    const said = endTurn(b);
    expect(said.find((e) => e.k === "hit" && e.from === it.id)).toMatchObject({ to: you.id });
    for (const k of ["sandInTheEyes", "pin", "frost"]) {
      Object.assign(c, { tile: at(k === "pin" ? 7 : 6, 2), kit: [k], acted: false, cds: {} });
      Object.assign(it, { tile: at(5, 2) });
      expect(use(b, c.id, k, it.tile).length, k).toBeGreaterThan(0);
    }
    expect([it.st.stun, it.st.root, it.st.slow]).toEqual([undefined, undefined, undefined]);
    const light = you.kit.find((k) => k.startsWith("letThereBe"))!;
    you.cds = {};
    use(b, you.id, light, you.tile);
    expect(it.st.stun).toBe(1);
    endTurn(b);
    Object.assign(you, { cds: {}, acted: false });
    use(b, you.id, light, you.tile);
    expect(it.st.stun).toBeFalsy();
  });
  it("is not the only one that grows", () => {
    const { b } = out();
    const atk = thing(b).atk;
    until(b, 4);
    expect(thing(b).atk).toBe(atk + 3 * Math.round(atk * COMES_OUT.it.gains));
  });
});

describe("nobody loses that night without having seen it", () => {
  const seen = (b: Battle, said: BattleEvent[]) => {
    expect([b.over, !!b.awake, rising(b), b.waves.length, alive(b, 1).map((u) => u.enemy)]).toEqual([undefined, true, true, 0, ["you"]]);
    const order = said.map((e) => e.k).filter((k) => ["into", "despair", "awaken"].includes(k));
    expect(order).toEqual(["into", "despair", "awaken"]);
    // Somebody struck it, and there was not a mark on it.
    const into = said.findIndex((e) => e.k === "into");
    expect(said.slice(into).some((e) => e.k === "hit" && e.to === thing(b).id)).toBe(true);
    expect(thing(b).hp).toBe(thing(b).maxHp);
  };
  it("when none of them is standing", () => { const x = out(); seen(x.b, x.out); });
  it("when the door is about to go, in the middle of their turn, and the forecast does not know", () => {
    const { b } = night();
    const door = b.units.find((u) => u.door)!;
    door.hp = 1;
    const e = alive(b, 1)[0];
    Object.assign(e, { tile: at(1, 2), intent: { move: "slam", tiles: [door.tile] } });
    expect(forecast(b).ends).toBe("loss");
    const now = b.round;
    const said = endTurn(b);
    seen(b, said);
    expect(b.round).toBe(now);
  });
  it("when the last of them walks into a fire on his own turn", () => {
    const { b } = night();
    const [a, ...rest] = heroes(b);
    for (const u of rest) u.hp = 0;
    Object.assign(a, { hp: 1, ward: false, mods: {}, steps: 3, tile: at(1, 1), sworn: [], shield: 0 });
    Object.assign(b.tiles[at(2, 1)], { k: "open", fire: 3 });
    for (const u of b.units) if (u.tile === at(2, 1)) u.tile = at(7, 4);
    seen(b, walk(b, a.id, at(2, 1)));
  });
  it("when there was nobody to send", () => {
    const { b, out: said } = out(undefined, 0);
    seen(b, said);
    expect(heroes(b).map((u) => u.who).filter((w) => w !== KEEPER).sort()).toEqual(["braneth", "kirel", "solira"]);
  });
  it("and it is never the short way", () => {
    const early = out().b;
    const late = night();
    while (late.b.waves.length) { for (const u of alive(late.b, 1)) Object.assign(u, { hp: 0, bones: undefined }); for (const u of late.b.units) if (u.side === 0) u.hp = 9999; endTurn(late.b); }
    const fear = late.b.units.find((u) => u.enemy === "fear")!;
    fear.phases = fear.phases.slice(-1);
    for (let i = 0; i < 20 && !late.b.awake; i++) {
      for (const u of late.b.units) if (u.side === 0) u.hp = 9999;
      for (const e of alive(late.b, 1)) if (e !== fear) Object.assign(e, { hp: 0, bones: undefined }); else if (!e.deathless) e.hp = Math.ceil(e.maxHp * 0.12) + 1;
      autoTurn(late.b);
      endTurn(late.b);
    }
    expect([early.into! > 5, late.b.into]).toEqual([true, undefined]);
    expect(thing(early).maxHp).toBeGreaterThan(thing(late.b).maxHp * 1.4);
  });
  it("and a guess at what a step would do does not say so", () => {
    const { b } = night();
    const [last, ...rest] = heroes(b);
    for (const u of rest) u.hp = 0;
    const ghost = guess(b);
    Object.assign(ghost.units.find((u) => u.id === last.id)!, { hp: 0 });
    endTurn(ghost);
    expect([ghost.awake, ghost.over, ghost.units.some((u) => u.divine)]).toEqual([undefined, "loss", false]);
    expect(b.blind).toBeUndefined();
  });
  it("is not over while he stands, however long it takes", () => {
    const { b } = out();
    until(b, 1);
    b.clock = b.round - 40;
    for (const e of alive(b, 1)) e.intent = undefined;
    endTurn(b);
    expect([b.over, him(b).hp > 0]).toEqual([undefined, true]);
  });
  it("cannot be lost at the door any more, and is over when he is down", () => {
    const { b } = out();
    until(b, 1);
    for (const u of heroes(b)) if (!u.divine) u.hp = 0;
    endTurn(b);
    expect(b.over).toBeUndefined();
    Object.assign(him(b), { hp: 0 });
    endTurn(b);
    expect(b.over).toBe("loss");
  });
  it("plays itself to an end, and goes on from a page that was closed", () => {
    for (const n of [0, 2, 6]) {
      const { b } = night(all(1), n);
      let calls = 0;
      while (!b.over && calls++ < 90) {
        autoTurn(b);
        const copy = JSON.parse(JSON.stringify(b)) as Battle;
        expect(endTurn(copy).map((e) => e.k)).toEqual(endTurn(b).map((e) => e.k));
      }
      expect([!!b.over, !!b.awake || b.over === "win"]).toEqual([true, true]);
    }
  });
  it("starts again where it was begun before any of this", () => {
    const store: Record<string, string> = {};
    Object.assign(globalThis, { localStorage: { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; }, removeItem: (k: string) => { delete store[k]; } } });
    const { q, b } = night();
    keepFight(q, b);
    expect(keptFight(q)?.gifts).toEqual(b.gifts);
    keepFight(q, { ...b, gifts: undefined });
    expect(keptFight(q)).toBeUndefined();
    Reflect.deleteProperty(globalThis, "localStorage");
  });
});
