import { BitmapText, Container, Graphics, Sprite, Texture } from "pixi.js";
import { play } from "../audio/audio";
import { ENEMIES } from "../content/world";
import { adventurerFigure, DOLL_H, DOLL_W, enemyFigure, hollowed, type Figure } from "../pixel/doll";
import { icon } from "../pixel/icons";
import { backdrop, GROUND_TOP, VIEW_H, VIEW_W } from "../pixel/scenery";
import { focus, heroic, heroicReady, order, PERFECT_TICKS, recall, setRow, step, TICKS, type Battle, type BattleEvent, type Fighter, type OrderId } from "../rules/battle";
import type { Px } from "../pixel/px";
import type { Adventurer, RegionId } from "../rules/types";
import { t } from "../locale";
import type { Fx } from "../content/cast";
import { Flourish } from "./flourish";
import { Motes } from "./motes";
import { glow, silhouette, tex } from "./pix";
import { calm, clamp01, rand, W, type Scene } from "./stage";

const SCALE = W / VIEW_W;
/** A little slower than the rules count, so there is time to see it and answer. */
const TICK_MS = 1200 / TICKS;

interface Look {
  key: string;
  make: () => Figure;
  size: number;
}

const topOf = (p: Px) => {
  for (let i = 3; i < p.data.length; i += 4) if (p.data[i]) return Math.floor(i / 4 / p.w);
  return 0;
};

class Body {
  readonly root = new Container();
  readonly lean = new Container();
  private body: Sprite;
  private flash: Sprite;
  private arm?: Sprite;
  private armFlash?: Sprite;
  private bar = new Graphics();
  /** Before the first blow nobody is keeping count. */
  calm = true;
  private shadow: Graphics;
  private marks = new Container();
  private stars: Sprite[] = [];
  private still: Texture;
  private stepping: Texture;
  readonly dir: 1 | -1;
  readonly height: number;
  /** Where the head ends, for bars and stars. */
  private top: number;
  home: [number, number] = [0, 0];
  private shown = 1;
  private shownShield = 0;
  private hurtAt = 1;
  private act = 0;
  private actLen = 1;
  private reach = 0;
  private flashFor = 0;
  private knock = 0;
  private breath = Math.random() * 7;
  private stride = 0;
  private fall = 0;
  private hop = 0;
  dead = false;
  gone = false;
  /** Health to go on showing until the blow that changed it has been seen. */
  lag?: number;
  /** Something is about to land on them. */
  threat = false;
  /** Ready to do what they are known for. */
  ready = false;
  private aura: Graphics;
  ring: Graphics;
  /** The pointer is on them. */
  over = false;
  /** Walking on or off: where from here the body still has to go. */
  offX = 0;
  leaving = false;

  constructor(readonly u: Fighter, look: Look) {
    const f = look.make();
    this.dir = u.side === 0 ? 1 : -1;
    this.still = tex(`f:${look.key}`, () => f.body);
    this.stepping = tex(`fs:${look.key}`, () => f.step);
    this.shadow = new Graphics().ellipse(0, 0, 13 * look.size, 4 * look.size).fill({ color: 0x05030a, alpha: 0.42 });
    this.ring = new Graphics().ellipse(0, 0, 17 * look.size, 6 * look.size).stroke({ color: 0xffb040, width: 1.5 });
    this.ring.visible = false;
    this.aura = new Graphics().ellipse(0, 0, 20 * look.size, 7 * look.size).fill({ color: 0xffb040, alpha: 0.5 });
    this.aura.blendMode = "add";
    this.aura.visible = false;
    const foot = f.body.h;
    this.height = foot * look.size;
    this.top = (foot - topOf(f.body)) * look.size;
    this.body = new Sprite(this.still);
    this.body.anchor.set(0.5, 1);
    this.flash = new Sprite(silhouette(`f:${look.key}`, () => f.body));
    this.flash.anchor.set(0.5, 1);
    this.flash.alpha = 0;
    this.lean.scale.set(this.dir * look.size, look.size);
    this.lean.addChild(this.body);
    if (f.weapon) {
      const place = (s: Sprite) => {
        s.anchor.set(f.grip[0] / f.weapon!.w, f.grip[1] / f.weapon!.h);
        s.position.set(f.hand[0] - f.body.w / 2, f.hand[1] - foot);
        return s;
      };
      this.arm = place(new Sprite(tex(`w:${look.key}`, () => f.weapon!)));
      this.armFlash = place(new Sprite(silhouette(`w:${look.key}`, () => f.weapon!)));
      this.armFlash.alpha = 0;
      this.lean.addChild(this.arm, this.flash, this.armFlash);
    } else this.lean.addChild(this.flash);
    this.root.addChild(this.shadow, this.aura, this.ring, this.lean, this.marks, this.bar);
    this.shown = u.hp / u.maxHp;
    this.hurtAt = this.shown;
    for (let i = 0; i < 3; i++) {
      const s = new Sprite(Texture.WHITE);
      s.width = s.height = 2;
      s.tint = 0xffe27a;
      s.visible = false;
      this.stars.push(s);
      this.marks.addChild(s);
    }
  }
  get chest(): [number, number] {
    return [this.root.x + this.lean.x, this.root.y - this.height * 0.45];
  }
  attack(reach: number, ms: number) {
    this.act = this.actLen = ms;
    this.reach = reach;
  }
  struck(heavy: boolean) {
    this.flashFor = heavy ? 130 : 80;
    this.knock = Math.max(this.knock, heavy ? 6 : 3);
  }
  lit() {
    this.flashFor = 200;
  }
  cheer() {
    this.hop = 1;
  }
  die() {
    this.dead = true;
    this.fall = 0.001;
  }
  /** Back on their feet. */
  rise() {
    this.dead = this.gone = false;
    this.fall = 0;
    this.lean.rotation = 0;
    this.bar.visible = true;
    this.root.alpha = this.shadow.alpha = 1;
    this.lit();
  }
  update(dt: number, clock: number) {
    const { u } = this;
    if (this.offX) {
      const go = (dt / 1000) * 150;
      this.offX = Math.abs(this.offX) <= go ? 0 : this.offX - Math.sign(this.offX) * go;
    }
    if (this.leaving) this.offX += (dt / 1000) * -130 * this.dir;
    const walking = this.leaving || this.offX !== 0;
    this.root.position.set(this.home[0] + this.offX, this.home[1]);
    this.breath += dt / 1000;
    this.act = Math.max(0, this.act - dt);
    const p = this.act ? 1 - this.act / this.actLen : 0;
    // Wind up, snap forward, drift back.
    const push = !this.act ? 0 : p < 0.28 ? -0.14 * (p / 0.28) : p < 0.45 ? -0.14 + 1.14 * ((p - 0.28) / 0.17) : 1 - (p - 0.45) / 0.55;
    this.knock *= Math.exp(-dt / 70);
    this.lean.x = Math.round(push * this.reach - this.knock * this.dir);
    const frozen = u.stun > 0 || this.dead;
    if (walking) {
      this.stride += dt;
      const up = Math.floor(this.stride / 110) % 2;
      this.body.texture = up ? this.stepping : this.still;
      this.lean.y = up ? -2 : 0;
      this.lean.scale.x = Math.abs(this.lean.scale.x) * (this.leaving ? -this.dir : this.dir);
    } else {
      this.body.texture = push > 0.2 && this.reach ? this.stepping : this.still;
      this.lean.y = this.hop ? -Math.abs(Math.sin(clock / 130 + this.breath)) * 6 : frozen ? 0 : Math.round(Math.sin(this.breath * (u.haste > 0 ? 5 : 2.4)) * 0.7);
    }
    if (this.arm) {
      const swing = !this.act ? Math.sin(this.breath * 2.4) * 0.05 : p < 0.28 ? -1.1 * (p / 0.28) : p < 0.45 ? -1.1 + 2.5 * ((p - 0.28) / 0.17) : 1.4 * (1 - (p - 0.45) / 0.55);
      this.arm.rotation = this.armFlash!.rotation = this.hop ? -0.9 : swing;
    }
    this.flashFor = Math.max(0, this.flashFor - dt);
    this.flash.alpha = this.flashFor > 0 ? 0.85 : 0;
    if (this.armFlash) this.armFlash.alpha = this.flash.alpha;
    this.body.tint = u.slow > 0 ? 0x9cc4f0 : u.poison > 0 ? 0xb4e08c : u.weak > 0 ? 0xc0a4e0 : 0xffffff;

    if (this.fall) {
      this.fall = Math.min(1, this.fall + dt / 380);
      const f = this.fall ** 2;
      this.lean.rotation = -this.dir * f * (Math.PI / 2) * 0.96;
      this.lean.y = -f * 5;
      this.bar.visible = false;
      this.shadow.alpha = 1 - f * 0.5;
      if (u.side === 1 && this.fall === 1) {
        this.root.alpha -= dt / 900;
        if (this.root.alpha <= 0) this.gone = true;
      } else if (u.side === 0) this.body.tint = 0x9c8ca0;
    }
    this.aura.visible = this.ready && !this.dead;
    if (this.ready) this.aura.alpha = 0.55 + Math.sin(clock / 150) * 0.35;
    this.stars.forEach((s, i) => {
      s.visible = u.stun > 0 && !this.dead;
      const a = clock / 160 + (i * Math.PI * 2) / 3;
      s.position.set(Math.cos(a) * 9 - 1, -this.top + 1 + Math.sin(a) * 3);
    });
    this.bar.visible = !this.calm && !this.dead;
    this.drawBar(dt);
  }
  private drawBar(dt: number) {
    if (this.dead) return;
    const { u } = this;
    const now = clamp01((this.lag ?? u.hp) / u.maxHp);
    this.shown += (now - this.shown) * Math.min(1, dt / 60);
    this.hurtAt = this.hurtAt > this.shown ? Math.max(this.shown, this.hurtAt - dt / 1500) : this.shown;
    this.shownShield += (clamp01(u.shield / u.maxHp) - this.shownShield) * Math.min(1, dt / 60);
    const w = u.boss ? 40 : 24;
    const x = -w / 2;
    const y = -this.top - 7;
    const g = this.bar.clear();
    g.rect(x - 1, y - 1, w + 2, 5).fill(0x140a18);
    g.rect(x, y, w, 3).fill(0x3a2630);
    if (this.hurtAt > this.shown) g.rect(x, y, w * this.hurtAt, 3).fill(0xf0e0c0);
    g.rect(x, y, w * this.shown, 3).fill(u.side === 0 ? (now < 0.3 ? 0xe0503c : 0x7cbc5c) : 0xc8443c);
    if (this.shownShield > 0.01) g.rect(x, y - 2, w * this.shownShield, 2).fill(0x8cc4f0);
    if (u.windup) {
      // Fills as the blow comes. The bright end is where a ward turns it.
      const p = 1 - u.windup.left / u.windup.total;
      const mark = 1 - PERFECT_TICKS / u.windup.total;
      g.rect(x - 1, y - 9, w + 2, 6).fill(0x140a18).rect(x, y - 8, w, 4).fill(0x4a1c14).rect(x + w * mark, y - 8, w * (1 - mark), 4).fill(0x8c5a1c);
      g.rect(x, y - 8, w * p, 4).fill(p >= mark ? 0xffe27a : 0xff6a28);
      g.poly([-3, y - 20, 3, y - 20, 1.5, y - 13, -1.5, y - 13]).fill(0xffd050).rect(-1.5, y - 12, 3, 2).fill(0xffd050);
    }
  }
}

interface Shot {
  s: Sprite;
  from: [number, number];
  to: () => [number, number];
  t: number;
  ms: number;
  arc: number;
  trail: number;
  done: () => void;
}

const SHOT: Record<string, number> = { mage: 0xff9a3c, cleric: 0xffe6a0, goblin: 0x9cc850, undead: 0x9ca8f0, frost: 0xb8e4ff, whisper: 0x7fe0cc, human: 0xd8d0c0, beast: 0xc8c8c8 };

/** Plays back what the rules decide, ten steps a second, and makes it look like it hurts. */
export class BattleScene implements Scene {
  readonly root = new Container();
  private world = new Container();
  private field = new Container();
  private over = new Container();
  private motes = new Motes(420);
  private air = new Motes(90);
  private bodies = new Map<number, Body>();
  private shots: Shot[] = [];
  private texts: { t: BitmapText; life: number; vy: number }[] = [];
  private later: { at: number; f: () => void }[] = [];
  private night: Graphics;
  private clock = 0;
  private bank = 0;
  private shake = 0;
  private freeze = 0;
  private dim = 0;
  private marked?: Sprite;
  private flourish = new Flourish();
  private cross = new Graphics();
  private threats = new Graphics();
  /** The fight itself waits while something worth watching happens. */
  private hold = 0;
  private cam = { x: VIEW_W / 2, y: VIEW_H / 2, z: 1 };
  private look2 = { x: VIEW_W / 2, y: VIEW_H / 2, z: 1, left: 0 };
  private beatIn = 0;
  paused = false;
  private quiet = calm();
  running = false;
  private begun = false;
  speed = 1;
  /** While the player is choosing a target the fight all but stops. */
  aiming?: OrderId;
  private ended = false;

  constructor(readonly battle: Battle, private region: RegionId | "siege", private people: Adventurer[], private on: { tick(): void; over(): void; pick(id: number): void; heroic(id: number): void; phase(id: number, left: number): void; cry(id: number, kind: "start" | "fall", at: { x: number; y: number }): void }) {
    this.root.scale.set(SCALE);
    const back = new Sprite(tex(`bg:${region}`, () => backdrop(region)));
    this.night = new Graphics().rect(-20, -20, VIEW_W + 40, VIEW_H + 40).fill(0x0a0616);
    this.night.alpha = 0;
    this.field.sortableChildren = true;
    this.cross.poly([-9, -3, -4, -1.6, -4, 1.6, -9, 3]).poly([9, -3, 4, -1.6, 4, 1.6, 9, 3]).fill(0xff5a3a);
    this.cross.visible = false;
    this.world.addChild(back, this.air.root, this.night, this.threats, this.field, this.flourish.root, this.motes.root, this.cross, this.over);
    if (region === "siege") {
      for (const [x, y, s] of [[132, 144, 0.9], [30, 192, 1.1], [40, 96, 0.7]]) {
        const l = new Sprite(glow());
        l.anchor.set(0.5);
        l.position.set(x, y);
        l.tint = 0xff8a34;
        l.scale.set(s * 0.5);
        l.alpha = 0.5;
        l.blendMode = "add";
        this.world.addChildAt(l, 2);
      }
    }
    this.root.addChild(this.world);
    for (const u of battle.units) this.enter(u, u.side === 0 ? -170 : 170);
    this.place(true);
  }

  private look(u: Fighter): Look {
    if (u.who) {
      const a = this.people.find((p) => p.id === u.who)!;
      const w = a.gear.weapon;
      const key = `${a.look}:${a.race}:${a.cls}:${w?.base ?? ""}:${w?.tier ?? 0}:${w?.rarity ?? ""}`;
      if (u.side === 0) return { key, size: 1, make: () => adventurerFigure(a) };
      return { key: `h:${key}`, size: 1.25, make: () => {
        const f = adventurerFigure(a);
        return { ...f, body: hollowed(f.body), step: hollowed(f.step), weapon: f.weapon && hollowed(f.weapon) };
      } };
    }
    const boss = ENEMIES[u.enemy!].boss;
    return { key: `e:${u.enemy}`, size: boss ? 1.5 : 1, make: () => enemyFigure(u.enemy!) };
  }
  private enter(u: Fighter, offX: number) {
    const b = new Body(u, this.look(u));
    b.calm = !this.begun;
    b.offX = offX;
    b.root.eventMode = "static";
    b.root.hitArea = { contains: (x, y) => Math.abs(x) < 16 && y < 6 && y > -b.height - 8 };
    b.root.on("pointertap", () => this.on.pick(u.id));
    b.root.cursor = "pointer";
    b.root.on("pointerover", () => { if (this.canAim(u) || !this.aiming) b.ring.visible = b.over = true; });
    b.root.on("pointerout", () => (b.ring.visible = b.over = false));
    this.bodies.set(u.id, b);
    this.field.addChild(b.root);
  }
  canAim(u: Fighter) {
    return u.hp > 0 && ((this.aiming === "mend" && u.side === 0) || (this.aiming === "smite" && u.side === 1));
  }
  /** Everyone gets a spot by side and row; the dead keep theirs until they fade. */
  private place(all: boolean) {
    for (const side of [0, 1] as const)
      for (const row of ["front", "back"] as const) {
        const line = [...this.bodies.values()].filter((b) => b.u.side === side && b.u.row === row && !b.gone && (all || !b.dead || side === 0));
        const n = line.length;
        line.forEach((b, i) => {
          const y = GROUND_TOP + 10 + (n === 1 ? 20 : (i * 36) / (n - 1)) + (row === "back" && n === 1 ? -9 : 0);
          const depth = (y - GROUND_TOP - 10) * 0.35;
          const x = side === 0 ? (row === "front" ? 150 : 88) - depth : (row === "front" ? 236 : 300) + depth;
          const spread = n > 2 ? (i % 2) * 22 : 0;
          const goal: [number, number] = [Math.round(x + (side === 0 ? -spread : spread)), Math.round(y)];
          if (b.home[0] || b.home[1]) {
            // Newcomers shift the line; keep walkers walking from where they stand.
            b.offX += b.home[0] - goal[0];
            if (Math.abs(b.offX) < 3) b.offX = 0;
          }
          b.home = goal;
          b.root.zIndex = goal[1];
          b.root.position.set(goal[0] + b.offX, goal[1]);
        });
      }
  }
  private at(id: number) {
    return this.bodies.get(id);
  }
  private wait(ms: number, f: () => void) {
    this.later.push({ at: this.clock + ms, f });
  }

  private say(text: string, x: number, y: number, color: number, size = 10, life = 750) {
    const s = new BitmapText({ text, style: { fontFamily: "hit", fontSize: size }, anchor: 0.5 });
    s.tint = color;
    s.position.set(Math.max(20, Math.min(VIEW_W - 20, x)), Math.max(30, y));
    this.over.addChild(s);
    this.texts.push({ t: s, life, vy: -34 });
  }
  /** For the whole field. It stays put while the camera moves. */
  private announce(text: string, color: number, size: number, life: number) {
    const s = new BitmapText({ text, style: { fontFamily: "hit", fontSize: size }, anchor: 0.5 });
    s.tint = color;
    s.position.set(VIEW_W / 2, 74);
    this.root.addChild(s);
    this.texts.push({ t: s, life, vy: -3 });
  }

  order(id: OrderId, target?: number) {
    this.aiming = undefined;
    this.handle(order(this.battle, id, target));
    this.on.tick();
  }
  heroic(id: number) {
    const before = this.health();
    this.handle(heroic(this.battle, id), before);
    this.on.tick();
  }
  focus(id: number) {
    play("click");
    focus(this.battle, id);
    this.on.tick();
  }
  /** Before the first blow, people can be moved about. */
  setRow(id: number, row: "front" | "back") {
    setRow(this.battle, id, row);
    play("step");
    this.place(true);
  }
  private health = () => new Map(this.battle.units.map((u) => [u.id, u.hp]));
  /** Lean in on someone for a while. `aside` leaves room for words beside them. */
  watch(id: number, z: number, ms: number, aside = 0) {
    const b = this.at(id);
    if (b && !this.quiet) this.look2 = { x: b.home[0] + (Math.abs(b.offX) > 60 ? 0 : b.offX) - (aside * VIEW_W) / z, y: b.home[1] - b.height * 0.5, z, left: ms };
  }
  recall() {
    this.aiming = undefined;
    this.handle(recall(this.battle));
    this.on.tick();
  }

  private handle(events: BattleEvent[], before?: Map<number, number>) {
    let from: Body | undefined;
    let delay = 0;
    let gap = 0;
    for (const e of events) {
      if (e.k === "heroic") {
        // A breath to see who it is, and then the blows one after another.
        if (before) for (const [id, b] of this.bodies) b.lag = before.get(id);
        this.on.heroic(e.from);
        this.show(e);
        delay = 620;
        const hits = events.filter((x) => x.k === "hit").length;
        gap = Math.min(85, 760 / Math.max(1, hits));
        this.hold = delay + hits * gap + 260;
        this.wait(delay - 60, () => this.unleash(e.from, e.fx));
        continue;
      }
      if (e.k === "phase") {
        this.hold = Math.max(this.hold, delay + 1100);
      }
      if (gap && e.k === "hit") delay += gap;
      if (e.k === "attack") {
        from = this.at(e.from);
        const to = this.at(e.to);
        if (!from || !to) continue;
        delay = this.launch(from, to, e.range);
        continue;
      }
      if ((e.k === "cast" || e.k === "order") && !gap) delay = 0;
      const d = delay;
      this.wait(d, () => this.show(e));
    }
  }
  /** Start the motion of an attack and say how long until it lands. */
  private launch(from: Body, to: Body, range: Fighter["range"]): number {
    if (range === "melee") {
      const gap = to.home[0] - from.home[0];
      from.attack(gap - Math.sign(gap) * 20, 360);
      this.wait(70, () => play("swing"));
      return 145;
    }
    from.attack(4 * from.dir, 320);
    const kind = from.u.who ? this.people.find((p) => p.id === from.u.who)!.cls : from.u.faction!;
    const [x, y] = from.chest;
    this.wait(80, () => {
      play(range === "magic" ? "magic" : "arrow");
      const s = new Sprite(Texture.WHITE);
      s.anchor.set(0.5);
      s.tint = SHOT[kind] ?? 0xffffff;
      s.width = range === "magic" ? 5 : 8;
      s.height = range === "magic" ? 5 : 2;
      this.over.addChild(s);
      this.shots.push({ s, from: [x + from.dir * 14, y - 4], to: () => to.chest, t: 0, ms: 170, arc: range === "magic" ? 6 : 14, trail: range === "magic" ? (SHOT[kind] ?? 0xffffff) : 0, done: () => undefined });
    });
    return 250;
  }

  private show(e: BattleEvent) {
    switch (e.k) {
      case "hit": {
        const b = this.at(e.to);
        if (!b) return;
        b.lag = undefined;
        const [x, y] = b.chest;
        const ours = b.u.side === 0;
        if (e.dot) {
          this.say(String(e.amount), x + rand(-6, 6), y - 12, e.dot === "burn" ? 0xff9a3c : 0x9cd45c, 8, 550);
          return;
        }
        b.struck(!!e.crit);
        const by = this.at(e.from);
        if (by && by.u.range === "melee" && !e.blocked) this.flourish.slash(x - by.dir * 5, y, by.dir, e.crit ? 0xffe0a0 : by.u.side === 0 ? 0xf4ecdc : 0xffb4a0, e.crit ? 1.35 : 0.9, rand(-0.5, 0.5));
        play(e.blocked ? "block" : e.crit ? "crit" : "hit");
        const c = e.blocked ? 0x9cd0ff : ours ? 0xff7a64 : e.crit ? 0xffd050 : 0xffffff;
        this.say(String(e.amount), x + rand(-7, 7), y - 14, c, e.crit ? 16 : 11, e.crit ? 950 : 750);
        this.motes.burst(e.crit ? 14 : 6, () => ({ x, y, vx: rand(-70, 70) - b.dir * 30, vy: rand(-80, 10), gravity: 260, life: rand(200, 480), size: rand(1, 2.6), color: e.blocked ? 0xa8d4ff : e.crit ? 0xffd888 : 0xf0c8a0 }));
        if (e.crit) {
          this.shake = Math.max(this.shake, 4);
          this.freeze = 55;
        }
        break;
      }
      case "miss": {
        const b = this.at(e.to);
        if (b) this.say(t("fight.miss"), b.chest[0], b.chest[1] - 16, 0xc8c0d0, 8);
        break;
      }
      case "heal": {
        const b = this.at(e.to);
        if (!b) return;
        b.lag = undefined;
        const [x, y] = b.chest;
        play("heal");
        this.say(`+${e.amount}`, x, y - 16, 0x9cf08c, 10);
        this.motes.burst(7, () => ({ x: x + rand(-10, 10), y: y + rand(-4, 18), vy: rand(-46, -18), life: rand(400, 800), size: 2, color: 0x9cf08c, add: true }));
        break;
      }
      case "shield": {
        const b = this.at(e.to);
        if (!b) return;
        play("shield");
        this.ringAt(b, 0x8cc8ff);
        break;
      }
      case "status": {
        const b = this.at(e.to);
        if (!b) return;
        if (e.status === "stun") {
          play("stun");
          this.say(t("fight.stun"), b.chest[0], b.chest[1] - 22, 0xffe27a, 9);
        }
        break;
      }
      case "cast": {
        const b = this.at(e.from);
        if (!b) return;
        play("cast");
        b.lit();
        b.attack(8 * b.dir, 420);
        const [x, y] = b.chest;
        this.say(t(`ability.${e.ability}`), x, y - b.height * 0.75, b.u.side === 0 ? 0xffd890 : 0xe8a0c0, 10, 1100);
        if (e.ability === "slam" || e.ability === "warcry") this.flourish.ring(b.root.x + b.dir * 14, b.root.y, 0xffc890, b.u.boss ? 90 : 54);
        if (["fireball", "blizzard", "longNight", "hex"].includes(e.ability)) this.storm(b.u.side === 0 ? 1 : 0, e.ability);
        if (["slam", "warcry", "longNight"].includes(e.ability)) this.shake = Math.max(this.shake, b.u.boss ? 7 : 3);
        if (e.ability === "longNight" || e.ability === "raiseDead") {
          play("whisper");
          this.dim = 1;
        }
        break;
      }
      case "order": {
        play("ember");
        this.dim = 1;
        this.freeze = 120;
        if (e.order === "ward") {
          for (const b of this.bodies.values()) if (b.u.side === 0 && !b.dead) this.pillar(b, 0xffb060);
        } else {
          const b = this.at(e.to!);
          if (!b) return;
          this.pillar(b, e.order === "mend" ? 0xffc070 : 0xff6a28);
          if (e.order === "smite") {
            this.shake = 10;
            const [x, y] = b.chest;
            this.motes.burst(46, () => ({ x: x + rand(-6, 6), y: y + rand(-6, 18), vx: rand(-130, 130), vy: rand(-150, 10), gravity: 240, life: rand(350, 900), size: rand(1.5, 3.5), color: Math.random() > 0.5 ? 0xffc050 : 0xff6a28, add: true }));
          }
        }
        break;
      }
      case "save": {
        const b = this.at(e.to);
        if (!b) return;
        play("save");
        b.lit();
        this.freeze = 160;
        this.dim = 0.7;
        const by = e.by === undefined ? undefined : this.at(e.by);
        this.say(t(`fight.${e.how}`, { name: by?.u.name.split(" ")[0] ?? "" }), b.chest[0], b.chest[1] - 28, 0xffe6a0, 11, 1700);
        if (by) {
          const [x1, y1] = by.chest;
          const [x2, y2] = b.chest;
          this.motes.burst(24, (i) => ({ x: x1 + ((x2 - x1) * i) / 24, y: y1 + ((y2 - y1) * i) / 24, vy: rand(-14, 4), life: 500 + i * 16, size: 2, color: 0xffd890, add: true }));
        }
        break;
      }
      case "down": {
        const b = this.at(e.to);
        if (!b || b.dead) return;
        play("down");
        b.die();
        const [x, y] = b.chest;
        const cold = b.u.faction === "whisper" || b.u.faction === "undead";
        this.motes.burst(b.u.boss ? 60 : 16, () => ({ x: x + rand(-8, 8), y: y + rand(-10, 16), vx: rand(-50, 50), vy: rand(-70, -6), gravity: cold ? -30 : 160, life: rand(400, 1100), size: rand(1.5, 3), color: cold ? 0x7fe0cc : 0xc8a888, add: cold }));
        this.shake = Math.max(this.shake, b.u.boss ? 12 : b.u.side === 0 ? 6 : 3);
        this.freeze = b.u.boss ? 380 : b.u.side === 0 ? 170 : 45;
        if (b.u.side === 0) {
          this.dim = 0.8;
          const friend = this.battle.units.find((u) => u.side === 0 && u.hp > 0);
          if (friend) this.cry(friend.id, "fall");
        } else if (!this.battle.units.some((u) => u.side === 1 && u.hp > 0) && !this.battle.waves.length) {
          // The last one falls slowly.
          this.freeze = 620;
          this.watch(e.to, 1.25, 1100);
        }
        break;
      }
      case "spawn":
      case "wave": {
        const ids = e.k === "wave" ? e.ids : [e.id];
        for (const id of ids) {
          const u = this.battle.units.find((x) => x.id === id)!;
          this.enter(u, 150);
        }
        this.place(false);
        if (e.k === "wave") {
          play("horn");
          this.shake = 6;
          this.announce(t("fight.wave"), 0x9cffe8, 18, 2200);
        }
        break;
      }
      case "windup": {
        const b = this.at(e.from);
        if (!b) return;
        play("windup");
        b.lit();
        const [x, y] = b.chest;
        this.say(t(`ability.${e.ability}`), x, y - b.height * 0.85, 0xffb060, 9, 900);
        break;
      }
      case "interrupt": {
        const b = this.at(e.to);
        if (!b) return;
        play("interrupt");
        this.shake = Math.max(this.shake, 5);
        this.freeze = Math.max(this.freeze, 90);
        this.say(t("fight.broken"), b.chest[0], b.chest[1] - 30, 0xfff0b0, 13, 1300);
        this.motes.burst(22, () => ({ x: b.chest[0], y: b.chest[1] - 16, vx: rand(-110, 110), vy: rand(-110, 40), gravity: 260, life: rand(300, 700), size: rand(1.5, 3), color: 0xffd860, add: true }));
        break;
      }
      case "perfect":
        play("perfect");
        this.freeze = 200;
        this.dim = 1;
        this.announce(t("fight.perfect"), 0xbfe4ff, 17, 1700);
        for (const b of this.bodies.values()) if (b.u.side === 0 && !b.dead) this.flourish.ring(b.root.x, b.root.y, 0xa8dcff, 34);
        break;
      case "heroic":
        play("heroic");
        this.dim = 1.6;
        this.at(e.from)?.lit();
        this.watch(e.from, 1.22, 620);
        break;
      case "rise": {
        const b = this.at(e.id);
        if (!b) return;
        play("rise");
        b.lag = undefined;
        b.rise();
        this.flourish.column(b.root.x, b.root.y, 0xffe6a0, 22, 900);
        this.say(t("fight.rise"), b.chest[0], b.chest[1] - 28, 0xffe6a0, 12, 1500);
        break;
      }
      case "phase": {
        const b = this.at(e.id);
        if (!b) return;
        play("phase");
        this.shake = 11;
        this.dim = 1.8;
        b.lag = undefined;
        this.watch(e.id, 1.25, 1100);
        this.flourish.ring(b.root.x, b.root.y, b.u.faction === "whisper" ? 0x7fe0cc : 0xff6a48, 130, 900);
        const [x, y] = b.chest;
        this.motes.burst(50, () => ({ x, y, vx: rand(-160, 160), vy: rand(-130, 40), life: rand(400, 1200), size: rand(1.5, 3.5), color: b.u.faction === "whisper" ? 0x7fe0cc : 0xff7a4c, add: true }));
        this.on.phase(e.id, e.left);
        break;
      }
      case "rally":
        play("horn");
        for (const id of e.ids) this.enter(this.battle.units.find((x) => x.id === id)!, -170);
        this.place(false);
        this.shake = 6;
        this.announce(t("story.rally"), 0xffd890, 13, 2800);
        break;
      case "recall":
        play("horn");
        this.announce(t("fight.recall"), 0xffe6a0, 14, 1500);
        for (const b of this.bodies.values()) if (b.u.side === 0 && !b.dead) b.leaving = true;
        break;
      case "over":
        this.running = false;
        this.ended = true;
        if (e.result === "win") for (const b of this.bodies.values()) if (b.u.side === 0 && !b.dead) b.cheer();
        play(e.result === "win" ? "good" : e.result === "loss" ? "bad" : "horn");
        this.wait(e.result === "win" ? 1500 : 1300, () => this.on.over());
        break;
    }
  }
  private cry(id: number, kind: "start" | "fall") {
    const b = this.at(id);
    if (b && !b.dead) this.on.cry(id, kind, { x: b.home[0], y: b.home[1] - b.height - 6 });
  }
  /** Someone says something as it starts. */
  opening() {
    this.begun = true;
    for (const b of this.bodies.values()) b.calm = false;
    const ours = this.battle.units.filter((u) => u.side === 0 && u.cast);
    if (ours.length) this.cry(ours[Math.floor(Math.random() * ours.length)].id, "start");
  }
  private unleash(id: number, fx: Fx) {
    const from = this.at(id);
    if (!from) return;
    const foes = [...this.bodies.values()].filter((b) => b.u.side === 1 && !b.dead);
    const ours = [...this.bodies.values()].filter((b) => b.u.side === 0 && !b.dead);
    const f = this.flourish;
    const [x0, y0] = [from.root.x, from.root.y];
    this.look2 = { x: 236, y: 128, z: 1.16, left: 900 };
    from.attack(fx === "blades" || fx === "shadow" || fx === "blood" ? 70 : 14 * from.dir, 520);
    const spray = (b: Body, colors: number[], up: number) => this.motes.burst(20, () => ({ x: b.chest[0] + rand(-12, 12), y: b.chest[1] + rand(-8, 20), vx: rand(-50, 50), vy: rand(-up, -10), life: rand(400, 1000), size: rand(1.5, 3.5), color: colors[Math.floor(Math.random() * colors.length)], add: true }));
    this.shake = Math.max(this.shake, 9);
    switch (fx) {
      case "quake":
        [80, 130, 190].forEach((r, i) => this.wait(i * 90, () => f.ring(x0 + 20, y0, 0xffd0a0, r, 700)));
        for (const b of foes) this.wait(120, () => f.spikes(b.root.x, b.root.y, 0x8c7058, 4));
        break;
      case "fire": foes.forEach((b, i) => this.wait(i * 70, () => { f.column(b.root.x, b.root.y, 0xff7a28, 26, 760); spray(b, [0xffc050, 0xff8a34, 0xff5a28], 170); })); break;
      case "ice": foes.forEach((b, i) => this.wait(i * 60, () => { f.spikes(b.root.x, b.root.y, 0x9cdcff, 6); spray(b, [0xdcf4ff, 0x9cdcff], 60); })); break;
      case "roots": foes.forEach((b, i) => this.wait(i * 60, () => { f.spikes(b.root.x, b.root.y, 0x54743c, 7); spray(b, [0x9cd45c, 0x54743c], 50); })); break;
      case "storm": Array.from({ length: 7 }, (_, i) => this.wait(i * 85, () => { const b = foes[Math.floor(Math.random() * foes.length)]; if (b) f.bolt(b.root.x, b.root.y, 0x9cb4ff); })); break;
      case "bell":
        [70, 130, 200].forEach((r, i) => this.wait(i * 160, () => f.ring(x0, y0 - 20, 0xffe6a0, r, 900)));
        for (const b of ours) f.column(b.root.x, b.root.y, 0xffe0a0, 12, 800);
        break;
      case "light": for (const b of ours) { f.column(b.root.x, b.root.y, 0xffe6b0, 20, 900); spray(b, [0xfff0c0, 0xffd890], 90); } break;
      case "blades":
      case "shadow":
      case "blood": {
        const c = { blades: 0xf4f0ff, shadow: 0xb48cf0, blood: 0xff5a4c }[fx];
        for (let i = 0; i < 8; i++) this.wait(i * 70, () => {
          const b = foes.filter((x) => !x.dead)[i % Math.max(1, foes.length)];
          if (b) f.slash(b.chest[0] + rand(-6, 6), b.chest[1] + rand(-8, 8), i % 2 ? 1 : -1, c, rand(1.2, 1.9), rand(-1.4, 1.4));
        });
      }
    }
  }
  private ringAt(b: Body, color: number) {
    const [x, y] = b.chest;
    this.motes.burst(12, (i) => {
      const a = (i / 12) * Math.PI * 2;
      return { x: x + Math.cos(a) * 15, y: y + Math.sin(a) * 19, vx: Math.cos(a) * 7, vy: Math.sin(a) * 7, life: 420, size: 2, color, add: true };
    });
  }
  private pillar(b: Body, color: number) {
    const g = new Graphics().rect(-9, -200, 18, 200).fill({ color, alpha: 0.32 }).rect(-4, -200, 8, 200).fill({ color: 0xfff0c0, alpha: 0.4 });
    g.position.set(b.root.x, b.root.y);
    g.blendMode = "add";
    this.over.addChild(g);
    b.lit();
    const grow = (n: number) => () => {
      g.scale.x = n;
      g.alpha = n;
    };
    [0.9, 1, 0.8, 0.55, 0.3, 0.12].forEach((n, i) => this.wait(i * 55, grow(n)));
    this.wait(340, () => g.destroy());
    const [x, y] = b.chest;
    this.motes.burst(18, () => ({ x: x + rand(-12, 12), y: y + rand(0, 22), vy: rand(-90, -26), life: rand(500, 1100), size: 2, color, add: true }));
  }
  private storm(side: 0 | 1, ability: string) {
    const color = { fireball: 0xff8a34, blizzard: 0xc8ecff, longNight: 0x7fe0cc, hex: 0xa878e0 }[ability]!;
    for (const b of this.bodies.values()) {
      if (b.u.side !== side || b.dead) continue;
      const [x, y] = b.chest;
      this.motes.burst(ability === "fireball" ? 16 : 11, () => ({ x: x + rand(-14, 14), y: y - (ability === "blizzard" ? rand(20, 60) : rand(-16, 10)), vx: rand(-30, 30), vy: ability === "blizzard" ? rand(60, 120) : rand(-90, -10), life: rand(300, 700), size: rand(2, 3.4), color, add: true }));
    }
  }
  private weather(dt: number) {
    if (this.quiet) return;
    const often = (ms: number) => Math.random() < dt / ms;
    const x = rand(0, VIEW_W);
    const snow = (ms: number) => { if (often(ms)) this.air.add({ x: x + 30, y: -3, vy: rand(16, 34), vx: rand(-16, -4), wave: 9, life: 12000, size: Math.random() > 0.75 ? 2 : 1, color: 0xe4ecf4, alpha: 0.85 }); };
    switch (this.region) {
      case "marsh": snow(150); if (often(420)) this.air.add({ x, y: rand(120, 200), vy: rand(-6, 4), wave: 10, life: rand(1500, 3500), size: 2, color: 0xd8e870, add: true, alpha: 0.8 }); break;
      case "wood": snow(90); break;
      case "road": snow(120); if (often(280)) this.air.add({ x: -4, y: rand(130, 210), vx: rand(20, 50), vy: rand(-3, 3), life: 8000, size: 1.5, color: 0xf0d8a0, alpha: 0.5 }); break;
      case "barrows": snow(170); if (often(240)) this.air.add({ x, y: rand(140, 210), vx: rand(3, 9), vy: rand(-5, -1), life: 5000, size: 2, color: 0x9cc4c0, alpha: 0.4, wave: 6 }); break;
      case "pass": if (often(34)) this.air.add({ x: x + 50, y: -3, vy: rand(34, 62), vx: rand(-34, -14), wave: 8, life: 6000, size: Math.random() > 0.7 ? 2 : 1, color: 0xffffff }); break;
      case "deep": if (often(160)) this.air.add({ x, y: VIEW_H, vy: rand(-22, -8), wave: 9, life: 8000, size: 2, color: 0x7fe0cc, add: true, alpha: 0.6 }); break;
      case "siege":
        if (often(55)) this.air.add({ x: x + 40, y: -3, vy: rand(22, 44), vx: rand(-18, -6), wave: 8, life: 9000, size: 1, color: 0xb8c4d8, alpha: 0.7 });
        if (often(170)) this.air.add({ x: rand(120, 144), y: 146, vy: rand(-46, -20), wave: 12, life: 1800, size: 2, color: 0xffa040, add: true });
        break;
    }
  }

  update(raw: number) {
    if (this.freeze > 0) {
      this.freeze -= raw;
      raw *= 0.12;
    }
    const dt = this.paused ? 0 : raw * (this.ended ? 1 : this.speed) * (this.aiming ? 0.08 : 1);
    this.clock += dt;
    this.weather(raw);
    if (this.hold > 0) this.hold -= dt;
    if (this.running && !this.paused && this.hold <= 0 && ![...this.bodies.values()].some((b) => Math.abs(b.offX) > 90 && !b.leaving)) {
      this.bank += dt;
      while (this.bank >= TICK_MS && this.running) {
        this.bank -= TICK_MS;
        const before = this.battle.auto || this.battle.units.some((u) => u.side === 0 && u.valor >= 100) ? this.health() : undefined;
        const events = step(this.battle);
        this.handle(events, before);
        this.on.tick();
        if (this.battle.over) this.running = false;
        if (this.hold > 0) break;
      }
    }
    const due = this.later.filter((l) => l.at <= this.clock);
    if (due.length) {
      this.later = this.later.filter((l) => l.at > this.clock);
      due.forEach((l) => l.f());
    }
    for (const [id, b] of this.bodies) {
      b.update(dt, this.clock);
      if (b.u.burn > 0 && !b.dead && Math.random() < dt / 60) this.motes.add({ x: b.chest[0] + rand(-9, 9), y: b.chest[1] + rand(0, 20), vy: rand(-50, -22), life: 480, size: 2, color: 0xff9a3c, add: true });
      if (b.u.poison > 0 && !b.dead && Math.random() < dt / 130) this.motes.add({ x: b.chest[0] + rand(-9, 9), y: b.chest[1] + rand(-6, 14), vy: rand(-24, -8), life: 620, size: 2, color: 0x9cd45c });
      if (this.aiming && this.canAim(b.u)) b.ring.alpha = 0.6 + Math.sin(performance.now() / 160) * 0.4;
      if (b.gone) {
        b.root.destroy({ children: true });
        this.bodies.delete(id);
      }
    }
    for (const b of this.bodies.values()) if (this.aiming) b.ring.visible = this.canAim(b.u);
    else [b.ring.visible, b.ring.alpha] = [b.over && !b.dead, 0.8];
    this.aim();
    this.warn();
    this.flourish.update(dt);

    this.shots = this.shots.filter((s) => {
      s.t += dt / s.ms;
      const [tx, ty] = s.to();
      const p = clamp01(s.t);
      const x = s.from[0] + (tx - s.from[0]) * p;
      const y = s.from[1] + (ty - s.from[1]) * p - Math.sin(p * Math.PI) * s.arc;
      s.s.rotation = Math.atan2(y - s.s.y, x - s.s.x);
      s.s.position.set(x, y);
      if (s.trail) this.motes.add({ x, y, vx: rand(-8, 8), vy: rand(-8, 8), life: 240, size: 2, color: s.trail, add: true });
      if (p < 1) return true;
      s.s.destroy();
      return false;
    });
    this.texts = this.texts.filter((x) => {
      x.life -= dt;
      x.t.y += (x.vy * dt) / 1000;
      x.vy *= Math.exp(-dt / 260);
      x.t.alpha = clamp01(x.life / 220);
      if (x.life > 0) return true;
      x.t.destroy();
      return false;
    });
    this.motes.update(dt);
    this.air.update(raw);
    this.dim = Math.max(0, this.dim - raw / 700);
    this.night.alpha = Math.max(this.dim * 0.55, this.aiming ? 0.45 : 0);
    this.shake *= Math.exp(-raw / 90);
    this.look2.left -= raw;
    const goal = this.look2.left > 0 ? this.look2 : { x: VIEW_W / 2, y: VIEW_H / 2, z: 1 };
    const ease = Math.min(1, raw / (this.look2.left > 0 ? 110 : 220));
    for (const k of ["x", "y", "z"] as const) this.cam[k] += (goal[k] - this.cam[k]) * ease;
    const z = this.cam.z < 1.004 ? 1 : this.cam.z;
    // Never past the edge of the picture.
    const pan = (c: number, size: number) => Math.min(0, Math.max(size * (1 - z), size / 2 - c * z));
    const jolt = this.shake < 0.3 || this.quiet ? 0 : this.shake;
    this.world.scale.set(z);
    this.world.position.set(pan(this.cam.x, VIEW_W) + rand(-1, 1) * jolt, pan(this.cam.y, VIEW_H) + rand(-1, 1) * jolt * 0.6);
  }
  /** Who is about to be hit, who is ready, whom everyone is going for. */
  private warn() {
    const aimed = new Set<number>();
    let all = false;
    for (const u of this.battle.units) {
      if (!u.windup || u.hp <= 0) continue;
      if (u.windup.to === undefined) all ||= !["warcry", "raiseDead"].includes(u.windup.ability);
      else aimed.add(u.windup.to);
    }
    const g = this.threats.clear();
    const beat = 0.45 + Math.sin(performance.now() / 90) * 0.3;
    let low = false;
    for (const [id, b] of this.bodies) {
      b.ready = heroicReady(this.battle, b.u);
      b.threat = b.u.side === 0 && !b.dead && (all || aimed.has(id));
      if (b.threat) g.ellipse(b.root.x, b.root.y, 19, 7).fill({ color: 0xff3a1c, alpha: beat * 0.6 }).ellipse(b.root.x, b.root.y, 19, 7).stroke({ color: 0xff6a48, width: 1.5, alpha: beat + 0.25 });
      low ||= b.u.side === 0 && b.u.hp > 0 && b.u.hp < b.u.maxHp * 0.25;
    }
    const f = this.battle.focus === undefined ? undefined : this.at(this.battle.focus);
    this.cross.visible = !!f && !f.dead;
    if (f) {
      this.cross.position.set(f.root.x, f.root.y - f.height * 0.45);
      this.cross.scale.x = 1.5 + Math.sin(performance.now() / 150) * 0.15;
    }
    if (low && this.running && !this.paused && performance.now() > this.beatIn) {
      this.beatIn = performance.now() + 1050;
      play("heartbeat");
    }
  }
  /** A flame over whoever Smite has marked. */
  private aim() {
    const b = this.battle.smiteTarget === undefined ? undefined : this.at(this.battle.smiteTarget);
    if (!b || b.dead) return void (this.marked && (this.marked.visible = false));
    if (!this.marked) {
      this.marked = new Sprite(tex("i:ember", () => icon("ember")));
      this.marked.anchor.set(0.5, 1);
      this.marked.scale.set(0.5);
      this.over.addChild(this.marked);
    }
    this.marked.visible = true;
    this.marked.position.set(b.root.x, b.root.y - b.height - 8 + Math.sin(this.clock / 140) * 1.5);
  }
  destroy() {
    this.later = [];
    this.root.destroy({ children: true });
  }
}
export { DOLL_H, DOLL_W };
