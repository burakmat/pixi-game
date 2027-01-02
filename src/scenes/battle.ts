import { BitmapText, Container, Graphics, Sprite, Texture } from "pixi.js";
import { music, play } from "../audio/audio";
import type { GiftId, Strength } from "../content/gifts";
import { MOVES, type Fx } from "../content/moves";
import { ENEMIES, LAST } from "../content/world";
import { t } from "../locale";
import { adventurerFigure, DOLL_H, DOLL_W, door, enemyFigure, gilded, hollowed, shaded, unarmed, withSword, type Figure } from "../pixel/doll";
import { BURNS, burnt } from "../pixel/tints";
import { keptFigure, lanternFigure, leftFigure, WICK_AT } from "../pixel/kept";
import type { Px } from "../pixel/px";
import { pyreAt } from "../pixel/landmarks";
import { arena, ARENA_H, ARENA_W, groundPiece, SLIP_H } from "../pixel/scenery";
import { bandage, litAt, unit, type Battle, type BattleEvent, type Unit } from "../rules/battle";
import { COLS, ROWS, TILES, xOf, yOf } from "../rules/field";
import { isKeeper } from "../rules/people";
import type { Adventurer, RegionId } from "../rules/types";
import { Flourish } from "./flourish";
import { Motes } from "./motes";
import { glow, shades, silhouette, tex } from "./pix";
import { Shine } from "./shine";
import { calm, clamp01, rand, W, type Scene } from "./stage";

export const TW = 48;
export const TH = 28;
export const BOARD_X = 40;
export const BOARD_Y = 78;
const SCALE = W / ARENA_W;
/** Where feet go on a tile. */
const foot = (tile: number): [number, number] => [BOARD_X + xOf(tile) * TW + TW / 2, BOARD_Y + yOf(tile) * TH + 21];
const tileAt = ([x, y]: [number, number]) => Math.max(0, Math.min(ROWS - 1, Math.floor((y - BOARD_Y) / TH))) * COLS + Math.max(0, Math.min(COLS - 1, Math.floor((x - BOARD_X) / TW)));
/** A box around a tile, as shares of the picture. The menus lay their buttons over it. */
export const tileBox = (tile: number) => ({ left: ((BOARD_X + xOf(tile) * TW) / ARENA_W) * 100, top: ((BOARD_Y + yOf(tile) * TH) / ARENA_H) * 100, width: (TW / ARENA_W) * 100, height: (TH / ARENA_H) * 100 });

/** A lantern on the way they came. */
const FAR_LIGHT: [number, number] = [8, 73];
/** The hills behind the yard, on the last night. */
const HILL = (i: number): [number, number] => [62 + i * 38, 53 - ((i * 7) % 5) * 2];
const first = (name: string) => name.split(" ")[0];
/** How long somebody is only a white shape, in milliseconds. */
const FLASH = 45;
/** What was meant for one of his, and is on him. */
const CARRIED = 0xb48cf0;
/** How long the door takes, and how far round it goes. */
const OPENS = { ms: 3000, calm: 700, leaf: 0.84 };
/** The size of the door on the board. */
const HUNG = 0.7;
/** People are drawn two tiles tall. On the board they are a little less, so whoever stands behind can be seen. */
const SIZE = 0.8;

interface Look {
  key: string;
  make: () => Figure;
  size: number;
}
const topOf = (p: Px) => {
  for (let i = 3; i < p.data.length; i += 4) if (p.data[i]) return Math.floor(i / 4 / p.w);
  return 0;
};

/** One of yours going down, a boss turning, somebody's one great move: never hurried past. */
const weighty = (e: BattleEvent, b: Battle) => ["phase", "despair", "into", "awaken", "lost", "mark", "gift", "given", "save", "rise", "leaderless", "winds"].includes(e.k) || (e.k === "spawn" && e.why === "faces") || (e.k === "down" && unit(b, e.id)?.side === 0) || (e.k === "use" && (!!MOVES[e.move].once || e.move === "oneBlow" || !!unit(b, e.id)?.boss));
/** Someone on the board. It shows what has been played so far, which may be a little behind the rules. */
class Body {
  readonly root = new Container();
  readonly lean = new Container();
  private body: Sprite;
  private flash: Sprite;
  private arm?: Sprite;
  private armFlash?: Sprite;
  /** Drawn on top of everything, so a rock in front of someone does not hide how they are. */
  readonly bar = new Graphics();
  private shadow: Graphics;
  private marks = new Container();
  private stars: Sprite[] = [];
  private bubble: Graphics;
  private still: Texture;
  private stepping: Texture;
  dir: 1 | -1;
  readonly height: number;
  private readonly tall: number;
  /** Two of them get larger as the last night goes on. */
  swell = 1;
  private size = 1;
  /** Yours, and gone on what was meant for somebody else. */
  carried: number;
  pos: [number, number];
  private way: { pts: [number, number][]; t: number; ms: number; hop: number; slide: boolean }[] = [];
  hp: number;
  maxHp: number;
  shield: number;
  ward: boolean;
  /** Health the end of this round will leave, when that is worth showing. */
  soon?: number;
  st: Unit["st"];
  private shown = 1;
  private hurtAt = 1;
  private act = 0;
  private actLen = 1;
  private reach: [number, number] = [0, 0];
  private flashFor = 0;
  /** How far a blow has pushed them, and which way. */
  private knock = 0;
  private away: [number, number] = [0, 0];
  private breath = Math.random() * 7;
  private stride = 0;
  private fall = 0;
  hop = 0;
  /** How much more light there is round this one than there should be. */
  flame = 0;
  /** How much of it has come back to you, from nothing to all of it. */
  glory = 0;
  dead = false;
  fade = false;
  faded = false;
  /** Burning up: for how long, and how many of the five pictures have gone by. */
  private ash = 0;
  burnt = 0;
  /** What it looks like when a flame has somebody in it. */
  halo?: Sprite;
  divine = false;
  /** Has nothing left to do this round. */
  spent = false;
  chosen = false;
  /** So much of their health is bandages. */
  soft = 0;
  /** It is a lantern, and these are its flames. */
  wicks?: Graphics;
  /** Your own front door, shut, with somebody behind it. */
  readonly sill: boolean;
  /** What comes out from under it, on the snow. */
  under?: Sprite;
  /** Stands where nothing shines. */
  unseen = false;
  /** Stands in front of somebody who is being looked at. */
  veiled = false;
  private veil = 1;
  private figure: Figure;
  get cold() {
    return this.faction === "dark" || this.faction === "undead";
  }

  constructor(readonly id: number, readonly side: 0 | 1, readonly faction: string | undefined, readonly boss: boolean, u: Unit, private look: Look) {
    const f = (this.figure = look.make());
    this.sill = !!u.door && !u.kept && !u.lantern;
    this.dir = side === 0 ? 1 : -1;
    this.pos = foot(u.tile);
    [this.hp, this.maxHp, this.shield, this.ward, this.st] = [u.hp, u.maxHp, u.shield, u.ward, { ...u.st }];
    this.carried = u.carried ?? 0;
    this.still = tex(`f:${look.key}`, () => f.body);
    this.stepping = tex(`fs:${look.key}`, () => f.step);
    this.shadow = new Graphics().ellipse(0, 0, 19 * look.size, 6 * look.size).fill({ color: 0x05030a, alpha: 0.42 });
    const h = f.body.h;
    this.height = h * look.size;
    this.tall = (h - topOf(f.body)) * look.size;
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
        s.position.set(f.hand[0] - f.body.w / 2, f.hand[1] - h);
        return s;
      };
      this.arm = place(new Sprite(tex(`w:${look.key}`, () => f.weapon!)));
      this.armFlash = place(new Sprite(silhouette(`w:${look.key}`, () => f.weapon!)));
      this.armFlash.alpha = 0;
      this.lean.addChild(this.arm, this.flash, this.armFlash);
    } else this.lean.addChild(this.flash);
    this.bubble = new Graphics().ellipse(0, -this.top * 0.48, 19 * look.size, this.top * 0.6).fill({ color: 0xffe6a0, alpha: 0.12 }).ellipse(0, -this.top * 0.48, 19 * look.size, this.top * 0.6).stroke({ color: 0xffe6a0, width: 1.5, alpha: 0.7 });
    this.bubble.visible = false;
    // The one that all of this is about.
    if (u.mark || u.kept || u.lead) this.shadow.ellipse(0, 0, 23 * look.size, 8.5 * look.size).stroke({ color: u.kept ? 0xffd070 : 0xff5a3c, width: 2, alpha: 0.9 });
    this.root.addChild(this.shadow, this.lean, this.bubble, this.marks);
    if (u.lantern) this.root.addChild((this.wicks = new Graphics()));
    if (this.sill) {
      const s = new Sprite(glow());
      s.anchor.set(0.5);
      s.position.set(3, 1);
      s.scale.set(0.32, 0.07);
      Object.assign(s, { tint: 0xffa840, blendMode: "add" });
      this.root.addChild((this.under = s));
    }
    this.shown = this.hurtAt = this.hp / (this.maxHp + this.carried);
    for (let i = 0; i < 3; i++) {
      const s = new Sprite(Texture.WHITE);
      s.width = s.height = 2;
      s.tint = 0xffe27a;
      s.visible = false;
      this.stars.push(s);
      this.marks.addChild(s);
    }
  }
  get top() {
    return this.tall * this.size;
  }
  /** The one thing that has ever left one on it. It goes where it goes. */
  scar() {
    const g = new Graphics();
    const at = (k: number): [number, number] => [-11 + k * 2, -58 + k * 2.6 + (k % 3 === 1 ? 1.4 : 0)];
    for (let k = 0; k < 12; k++) { const [x, y] = at(k); g.rect(x - 1, y - 1, 4, 4.6); }
    g.fill(0x180a10);
    for (let k = 0; k < 12; k++) { const [x, y] = at(k); g.rect(x, y, 2, 2.6); }
    this.lean.addChild(g.fill(0xfff0b0));
  }
  get chest(): [number, number] {
    return [this.root.x + this.lean.x, this.root.y - this.top * 0.5];
  }
  get moving() {
    return this.way.length > 0;
  }
  go(tiles: number[], ms: number, hop = 0, slide = false) {
    this.way.push({ pts: tiles.map(foot), t: 0, ms: Math.max(1, ms), hop, slide });
  }
  /** Straight there, for taking a step back. */
  put(tile: number) {
    this.way = [];
    this.pos = foot(tile);
  }
  attack(dx: number, dy: number, ms: number) {
    this.act = this.actLen = ms;
    this.reach = [dx, dy];
    if (Math.abs(dx) > 1) this.dir = dx > 0 ? 1 : -1;
  }
  face(x: number) {
    if (Math.abs(x - this.pos[0]) > 4) this.dir = x > this.pos[0] ? 1 : -1;
  }
  /** White for an instant, and then warm. They go the way the blow was going. */
  struck(heavy: boolean, from?: [number, number]) {
    this.flashFor = FLASH + 90;
    this.knock = Math.max(this.knock, heavy ? 9 : 3);
    const [dx, dy] = from ? [this.pos[0] - from[0], this.pos[1] - from[1]] : [-this.dir, 0];
    const far = Math.hypot(dx, dy) || 1;
    this.away = [dx / far, dy / far];
  }
  lit() {
    this.flashFor = 200;
  }
  get aglow() {
    return this.flashFor > 0;
  }
  die() {
    this.dead = true;
    this.fall = 0.001;
  }
  rise() {
    this.dead = this.fade = this.faded = false;
    this.fall = this.ash = this.burnt = 0;
    this.lean.rotation = 0;
    this.root.alpha = this.shadow.alpha = 1;
    this.lit();
  }
  update(dt: number, clock: number, real: number) {
    let hop = 0;
    let sliding = false;
    const w = this.way[0];
    if (w) {
      w.t = Math.min(1, w.t + dt / w.ms);
      const n = w.pts.length - 1;
      // Before nothing they are still waiting their turn.
      const k = Math.max(0, Math.min(n - 1e-4, (w.slide ? 1 - (1 - w.t) ** 2 : w.t) * n));
      const i = Math.max(0, Math.floor(k));
      const [a, b] = [w.pts[i], w.pts[Math.min(n, i + 1)]];
      const f = k - i;
      if (!w.slide && b[0] !== a[0]) this.dir = b[0] > a[0] ? 1 : -1;
      this.pos = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      hop = Math.sin(w.t * Math.PI) * w.hop;
      sliding = w.slide;
      if (w.t >= 1) {
        this.pos = w.pts[n];
        this.way.shift();
      }
    }
    this.root.position.set(Math.round(this.pos[0]), Math.round(this.pos[1]));
    this.root.zIndex = this.pos[1] * 10 + (this.dead ? -9 : 0);
    this.bar.position.set(this.root.x, this.root.y);
    this.breath += dt / 1000;
    this.act = Math.max(0, this.act - dt);
    const p = this.act ? 1 - this.act / this.actLen : 0;
    // Wind up, snap forward, drift back.
    const push = !this.act ? 0 : p < 0.28 ? -0.14 * (p / 0.28) : p < 0.45 ? -0.14 + 1.14 * ((p - 0.28) / 0.17) : 1 - (p - 0.45) / 0.55;
    this.knock *= Math.exp(-dt / 70);
    this.lean.x = Math.round(push * this.reach[0] + this.knock * this.away[0]);
    const frozen = (this.st.stun ?? 0) > 0 || this.dead;
    const walking = !!w && !w.hop && !sliding;
    let y = push * this.reach[1] + this.knock * this.away[1] - hop;
    if (walking) {
      this.stride += dt;
      const up = Math.floor(this.stride / 90) % 2;
      this.body.texture = up ? this.stepping : this.still;
      y -= up ? 2 : 0;
    } else {
      this.body.texture = (push > 0.2 && (this.reach[0] || this.reach[1])) || sliding ? this.stepping : this.still;
      y -= this.hop ? Math.abs(Math.sin(clock / 130 + this.breath)) * 6 : frozen || w ? 0 : Math.round(Math.sin(this.breath * 2.4) * 0.7);
    }
    this.lean.y = Math.round(y);
    this.size += (this.swell - this.size) * Math.min(1, dt / 420);
    this.lean.scale.set(this.look.size * this.size * this.dir, this.look.size * this.size);
    if (this.arm) {
      const swing = !this.act ? Math.sin(this.breath * 2.4) * 0.05 : p < 0.28 ? -1.1 * (p / 0.28) : p < 0.45 ? -1.1 + 2.5 * ((p - 0.28) / 0.17) : 1.4 * (1 - (p - 0.45) / 0.55);
      this.arm.rotation = this.armFlash!.rotation = this.hop ? -0.9 : swing;
    }
    // By the clock on the wall, so it still ends while everything is held.
    this.flashFor = Math.max(0, this.flashFor - real);
    this.flash.alpha = this.flashFor > 90 ? 0.95 : 0;
    if (this.armFlash) this.armFlash.alpha = this.flash.alpha;
    const s = this.st;
    this.body.tint = s.slow || s.root ? 0x9cc4f0 : s.poison ? 0xb4e08c : s.weak ? 0xc0a4e0 : this.unseen ? 0x7c80a4 : this.spent ? 0xa49cb0 : 0xffffff;
    if (this.flashFor > 0) this.body.tint = 0xffb090;
    if (this.arm) this.arm.tint = this.unseen ? 0x7c80a4 : this.spent ? 0xa49cb0 : 0xffffff;
    this.veil += ((this.veiled && !this.dead ? 0.32 : 1) - this.veil) * Math.min(1, dt / 70);
    this.lean.alpha = (s.hidden ? 0.45 : 1) * this.veil;
    this.bubble.visible = this.ward && !this.dead;
    if (this.ward) this.bubble.alpha = 0.75 + Math.sin(clock / 260) * 0.25;
    if (this.dead && this.fade) this.burn(dt, real);
    else if (this.fall) {
      this.fall = Math.min(1, this.fall + dt / 380);
      const f = this.fall ** 2;
      this.lean.rotation = -this.dir * f * (Math.PI / 2) * 0.96;
      this.lean.y = -f * 5;
      this.shadow.alpha = 1 - f * 0.5;
      if (this.side === 0) this.body.tint = 0x9c8ca0;
    }
    this.stars.forEach((x, i) => {
      x.visible = (s.stun ?? 0) > 0 && !this.dead;
      const a = clock / 160 + (i * Math.PI * 2) / 3;
      x.position.set(Math.cos(a) * 9 - 1, -this.top + 1 + Math.sin(a) * 3);
    });
    this.drawBar(dt, clock);
  }
  /** What the dark sends does not lie down. It goes, from the head to the feet, with its edges alight. */
  private burn(dt: number, real: number) {
    // The white of it is by the clock on the wall, however long everything else is held.
    this.ash += this.ash < 60 ? real : dt;
    const step = Math.floor((this.ash - 60) / (this.boss ? 150 : 70));
    this.lean.rotation = 0;
    this.shadow.alpha = 1 - clamp01(this.ash / 420);
    this.flash.alpha = step < 0 ? 1 : 0;
    if (this.armFlash) this.armFlash.alpha = this.flash.alpha;
    if (step < 0) return;
    this.burnt = step + 1;
    this.faded = step >= BURNS;
    if (this.faded) return;
    const edge = this.cold ? ([127, 224, 204] as const) : ([255, 138, 52] as const);
    const gone = (k: string, p: Px) => tex(`burn:${this.cold}:${step}:${k}`, () => burnt(p, step, [...edge]));
    this.body.texture = gone(`f:${this.look.key}`, this.figure.body);
    this.body.tint = 0xffffff;
    if (this.arm) this.arm.texture = gone(`w:${this.look.key}`, this.figure.weapon!);
  }
  /** As many flames as there are wicks left, and none of them holds still. */
  private burnOn(clock: number) {
    const g = this.wicks!.clear();
    for (let i = 0; i < this.hp; i++) {
      const [x, y] = [WICK_AT[i][0] * this.look.size, -WICK_AT[i][1] * this.look.size];
      const up = (i >= (this.soon ?? this.hp) ? 0.45 + Math.abs(Math.sin(clock / 60 + i)) * 0.5 : 1) * (6 + Math.sin(clock / 110 + i * 2.3) * 1.2);
      g.poly([x - 2.5, y, x, y - up, x + 2.5, y]).fill(0xff8a34).poly([x - 1.3, y, x, y - up * 0.55, x + 1.3, y]).fill(0xfff0b0);
    }
  }
  /** At their feet, so nobody's face is behind somebody else's health. */
  private drawBar(dt: number, clock: number) {
    const g = this.bar.clear();
    if (this.wicks) this.burnOn(clock);
    if (this.dead) return;
    if (this.wicks) {
      // Not health. Three small lights, and whichever is about to go gutters.
      for (let i = 0; i < this.maxHp; i++) {
        const [x, on, going] = [(i - 1) * 9 - 3, i < this.hp, i >= (this.soon ?? this.hp)];
        g.rect(x - 1, 2, 8, 6).fill(0x140a18).rect(x, 3, 6, 4).fill(!on ? 0x3a2630 : 0xffb040);
        if (on && going) g.rect(x, 3, 6, 4).fill({ color: 0xff3a28, alpha: 0.5 + Math.sin(clock / 140) * 0.5 });
      }
      return;
    }
    const full = this.maxHp + this.carried;
    const now = clamp01(this.hp / full);
    this.shown += (now - this.shown) * Math.min(1, dt / 60);
    this.hurtAt = this.hurtAt > this.shown ? Math.max(this.shown, this.hurtAt - dt / 1500) : this.shown;
    const w = this.boss ? 44 : 34;
    const x = -w / 2;
    const y = 2;
    g.rect(x - 1, y - 1, w + 2, 6).fill(0x140a18).rect(x, y, w, 4).fill(0x3a2630);
    if (this.hurtAt > this.shown) g.rect(x, y, w * this.hurtAt, 4).fill(0xf0e0c0);
    const ink = this.side === 0 ? (now < 0.3 ? 0xe0a03c : 0x7cbc5c) : 0xc8443c;
    g.rect(x, y, w * this.shown, 4).fill(ink);
    // What is only tied up.
    if (this.soft > 0) { const s = Math.min(this.shown, this.soft / full); g.rect(x + w * (this.shown - s), y, w * s, 4).fill({ color: 0xd8dcb8, alpha: 0.75 }); }
    if (this.soon !== undefined && this.soon < this.hp) {
      const left = clamp01(this.soon / full);
      g.rect(x + w * left, y, w * (this.shown - left), 4).fill({ color: this.side === 0 ? 0xff5a3c : 0xfff0d0, alpha: 0.55 + Math.sin(clock / 140) * 0.4 });
    }
    // A notch every ten points, or fifty, so a bar can be read and not only seen.
    const notch = full > 120 ? 50 : 10;
    for (let n = notch; n < full; n += notch) g.rect(x + (w * n) / full, y, 0.5, n % (notch * 5) ? 2 : 4).fill({ color: 0x140a18, alpha: 0.7 });
    if (this.shield > 0) g.rect(x, y - 2, w * clamp01(this.shield / full), 2).fill(0x8cc4f0);
    // What you carry for them is not health any more, and nobody can mend it.
    if (this.carried > 0) { const c = (w * this.carried) / full; g.rect(x + w - c, y, c, 4).fill(0x0c0812).rect(x + w - c, y, c, 1).fill(CARRIED).rect(x + w - c, y, 1, 4).fill(CARRIED); }
  }
}

/** Your own front door, open. */
interface Doorway {
  at: [number, number];
  leaf: Sprite;
  /** The dark in it, once every lamp behind it has gone out. */
  hole: Graphics;
  beam: Graphics;
  /** You, against the light. */
  you?: Container;
}
interface Shot {
  s: Sprite;
  from: [number, number];
  to: [number, number];
  t: number;
  ms: number;
  arc: number;
  trail: number;
}
const TINT: Record<Fx, number> = { quake: 0xffc890, fire: 0xff8a34, ice: 0x9cdcff, light: 0xffe6a0, shadow: 0xb48cf0, blood: 0xff5a4c, blades: 0xf4f0ff, bell: 0xffe6a0, roots: 0x9cd45c, storm: 0x9cb4ff };

/** What the menus want lit up on the board. */
export interface Lights {
  chosen?: number;
  walk?: Iterable<number>;
  aim?: Iterable<number>;
  /** Whom they could walk up to and strike. */
  prey?: Iterable<number>;
  /** How far the move in their hand gets, whoever is there. */
  scope?: Iterable<number>;
  /** What the thing being pointed at would touch. */
  area?: Iterable<number>;
  kind?: "harm" | "help";
  path?: number[];
  /** Ground they have marked. */
  marked?: Iterable<number>;
  /** The few places something will not reach, and whether everywhere else is struck at the end of this very round. */
  rings?: { safe: number[]; now: boolean };
  /** From whom, to whom. */
  lines?: { from: number; to: number; loud: boolean }[];
  soon?: Map<number, number>;
  spent?: Set<number>;
  /** Have not taken a step, and will strike back. */
  set?: number[];
  hover?: number;
}
export interface SceneWatcher {
  /** Everything that was asked for has been seen. */
  still(): void;
  signature(id: number, move: string): void;
  phase(id: number, left: number, as?: string): void;
  /** One of the great ones has begun on something. */
  winds(id: number): void;
  /** It gets up again. */
  despair(n: number): void;
  /** Whatever was loose has gone into it. */
  into(): void;
  /** Everything stops, and waits for `open`. Then there is light in the yard, and it waits for `wake`. */
  awaken(): void;
  opened(): void;
  /** You have struck, and it has left something. */
  mark(): void;
  gift(of: GiftId, s: Strength): void;
  /** How many of the dead have come to the fence. */
  lost(n: number): void;
  given(): void;
  /** She gets up, and nobody has said anything to her. */
  herself(): void;
  /** Nobody is telling them what to do. */
  leaderless(): void;
  /** The light they brought has gone out. */
  snuffed(): void;
  /** Four of them, and you know the way they walk. */
  faces(): void;
  round(n: number): void;
  over(): void;
}

/** Plays back what the rules have decided, one thing after another, and makes it look like it hurts. */
export class BattleScene implements Scene {
  readonly root = new Container();
  private world = new Container();
  private floor = new Container();
  private grid = new Graphics();
  private lines = new Graphics();
  /** Where something has burned, for as long as the round lasts. */
  private scorch = new Graphics();
  private field = new Container();
  private bars = new Container();
  private over = new Container();
  private motes = new Motes(420);
  private air = new Motes(90);
  private pieces = new Map<number, { k: string; s: Sprite; light?: Sprite }>();
  private bodies = new Map<number, Body>();
  private shots: Shot[] = [];
  private texts: { t: BitmapText; life: number; vy: number; of?: number }[] = [];
  private later: { at: number; f: () => void }[] = [];
  private queue: { e: BattleEvent; b: Battle }[] = [];
  private busyFor = 0;
  private night: Graphics;
  /** Where no light falls, if there is any such place. */
  private gloom = new Sprite();
  private unlit = false;
  private lamps = "";
  private clock = 0;
  private shake = 0;
  /** Which way the last heavy blow was going. */
  private kick?: [number, number];
  private shine: Shine;
  /** In real time, since the board was first seen. */
  private age = 0;
  private freeze = 0;
  private dim = 0;
  private flourish = new Flourish();
  /** Along the fence, at the very end. */
  private ghosts: { id: string; root: Container; going: boolean }[] = [];
  private fence = new Container();
  private cam = { x: ARENA_W / 2, y: ARENA_H / 2, z: 1 };
  private look2 = { x: ARENA_W / 2, y: ARENA_H / 2, z: 1, left: 0 };
  private beatIn = 0;
  private get quiet() { return calm(); }
  private lights: Lights = {};
  private lastUse = "";
  private lastFrom?: number;
  private lastHit?: number;
  private using = 0;
  private stack = 0;
  private stackAt = -999;
  private playing = false;
  speed = 1;
  /** Asked to get on with it, until it is your turn again. */
  hurried = false;
  /** What is on now is worth watching at its own pace. */
  private grave = false;
  private region: Battle["region"];

  constructor(public battle: Battle, private people: Adventurer[], private on: SceneWatcher, private about?: string, private day = 1, fires = 0, behind = false) {
    this.region = battle.region;
    this.unlit = !!battle.dark;
    this.root.scale.set(SCALE);
    const back = new Sprite(tex(`arena:${this.region}:${about ?? ""}`, () => arena(this.region, about)));
    this.night = new Graphics().rect(-20, -20, ARENA_W + 40, ARENA_H + 40).fill(0x0a0616);
    this.night.alpha = 0;
    this.shine = new Shine(this.region, day, !!battle.dark);
    this.field.sortableChildren = true;
    // The board is a little darker than the country round it, and every other tile a little darker again.
    const plate = new Graphics();
    for (let i = 0; i < TILES; i++) plate.rect(BOARD_X + xOf(i) * TW, BOARD_Y + yOf(i) * TH, TW, TH).fill({ color: 0x0c0a1c, alpha: (xOf(i) + yOf(i)) % 2 ? 0.34 : 0.24 });
    for (let x = 0; x <= COLS; x++) plate.rect(BOARD_X + x * TW - 0.5, BOARD_Y, 1, 5 * TH).fill({ color: 0x080614, alpha: 0.28 });
    for (let y = 0; y <= 5; y++) plate.rect(BOARD_X, BOARD_Y + y * TH - 0.5, COLS * TW, 1).fill({ color: 0x080614, alpha: 0.28 });
    // It has had to walk past every one of these.
    const hills = new Container();
    this.world.addChild(back, plate, this.scorch, this.floor, this.gloom, this.grid, this.air.root, this.night, this.fence, this.field, this.shine.root, hills, this.lines, this.bars, this.flourish.root, this.motes.root, this.over);
    this.root.addChild(this.world);
    this.fires = fires;
    for (let i = 0; i < fires; i++) {
      const [x, y] = HILL(i);
      const s = new Sprite(glow());
      s.anchor.set(0.5);
      s.position.set(x, y);
      s.scale.set(0.12);
      Object.assign(s, { tint: 0xff8a34, blendMode: "add", alpha: 0.9 });
      hills.addChild(s, new Graphics().rect(x - 1, y - 1, 2, 2).fill(0xffd890));
    }
    // Somebody is coming after them, a long way back. That is all that can be seen of it.
    if (behind) {
      const s = new Sprite(glow());
      s.anchor.set(0.5);
      s.position.set(...FAR_LIGHT);
      s.scale.set(0.09);
      Object.assign(s, { tint: 0xffb060, blendMode: "add", alpha: 0.8 });
      hills.addChild(s, new Graphics().rect(FAR_LIGHT[0] - 1, FAR_LIGHT[1] - 1, 2, 2).fill(0xffe0a0));
      this.follower = s;
    }
    this.laid(battle);
    this.lay(battle);
    this.hearken(battle);
    for (const u of battle.units) if (u.hp > 0) this.enter(u, u.side === 0 ? -1 : 1);
    if (battle.awake) this.after(battle);
    if (!this.quiet) for (let i = 0; i < battle.units.filter((u) => u.side === 0 && u.hp > 0).length; i++) this.wait(i * 90, () => play("lamp"));
  }

  // ---- the ground ----
  private laid(b: Battle) {
    b.tiles.forEach((tile, i) => {
      const k = tile.trap ? "trap" : tile.k;
      const now = this.pieces.get(i);
      if (now?.k === k) return;
      now?.s.destroy();
      now?.light?.destroy();
      this.pieces.delete(i);
      if (k === "open") return;
      const stands = ["rock", "wall", "stone", "lamp", "brazier"].includes(k);
      const s = new Sprite(tex(`g:${this.region}:${k}:${tile.v}`, () => groundPiece(k, this.region, tile.v)));
      s.position.set(BOARD_X + xOf(i) * TW, BOARD_Y + yOf(i) * TH + TH - SLIP_H);
      s.zIndex = foot(i)[1] * 10 - 5;
      (stands ? this.field : this.floor).addChild(s);
      let light: Sprite | undefined;
      if (k === "lamp" || k === "brazier") {
        light = new Sprite(glow());
        light.anchor.set(0.5);
        light.position.set(foot(i)[0], foot(i)[1] - 24);
        light.tint = 0xff9a44;
        light.scale.set(0.62);
        light.blendMode = "add";
        light.alpha = 0.5;
        this.floor.addChild(light);
      }
      this.pieces.set(i, { k, s, light });
    });
    this.darken(b);
  }
  /** What was lying there before anybody came, with a little light on it so that it is seen. */
  private find?: { s: Sprite; light: Sprite; at: [number, number] };
  private lay(b: Battle) {
    if (!b.left || b.left.got || this.find) return;
    const { what, tile } = b.left;
    const [x, y] = foot(tile);
    const s = new Sprite(tex(`left:${what}`, () => leftFigure(what)));
    s.anchor.set(0.5, 1);
    s.scale.set(0.42);
    s.position.set(x, y + 3);
    // Whoever stands on it stands in front of it.
    s.zIndex = y * 10 - 4;
    const light = new Sprite(glow());
    light.anchor.set(0.5);
    light.position.set(x, y - 10);
    Object.assign(light, { tint: what === "bottle" ? 0x8ce0a0 : 0xffc860, blendMode: "add", alpha: 0.4 });
    light.scale.set(0.42);
    this.floor.addChild(light);
    this.field.addChild(s);
    this.find = { s, light, at: [x, y] };
  }
  /** Whoever can be heard and not seen: what they are, as a shape in the falling snow, and the snow moving under it. */
  private heard = new Map<number, Container>();
  private hearken(b: Battle) {
    const now = new Set(b.coming?.map((c) => c.u.id));
    for (const [id, c] of this.heard) if (!now.has(id)) { c.destroy({ children: true }); this.heard.delete(id); }
    for (const c of b.coming ?? []) {
      if (this.heard.has(c.u.id)) continue;
      const look = this.look(c.u);
      const [x, y] = foot(c.tile);
      const root = new Container();
      root.position.set(x, y);
      root.zIndex = y * 10 - 6;
      const f = look.make();
      const s = new Sprite(silhouette(`f:${look.key}`, () => f.body));
      s.anchor.set(0.5, 1);
      s.scale.set(-look.size, look.size);
      Object.assign(s, { tint: 0xc4d0ff, alpha: 0.5 });
      const mark = new Graphics();
      for (const [dx, dy] of [[-13, 1], [-6, -4], [3, 1], [10, -4]]) mark.ellipse(dx, dy, 3.4, 1.8);
      mark.fill({ color: 0x141024, alpha: 0.75 }).ellipse(0, -1, 21, 8).stroke({ color: 0xc4d0ff, width: 2, alpha: 0.9 });
      root.addChild(mark, s);
      this.field.addChild(root);
      this.heard.set(c.u.id, root);
      if (this.age > 900) play("step");
    }
  }
  private lift() {
    this.find?.s.destroy();
    this.find?.light.destroy();
    this.find = undefined;
  }
  private darken(b: Battle) {
    if (!this.unlit) return;
    const seen = b.tiles.map((_, i) => litAt(b, i));
    const now = seen.map(Number).join("");
    if (now === this.lamps) return;
    this.lamps = now;
    const old = this.gloom.texture;
    this.gloom.texture = shades(ARENA_W, ARENA_H, seen.flatMap((x, i) => (x ? [[BOARD_X + xOf(i) * TW, BOARD_Y + yOf(i) * TH, TW, TH] as const] : [])));
    if (old !== Texture.EMPTY) old.destroy(true);
  }

  // ---- people ----
  private look(u: Unit): Look {
    if (u.lantern) return { key: "lantern", size: 0.5, make: lanternFigure };
    if (u.kept) { const k = u.kept; return { key: `kept:${k}`, size: k === "girl" ? 0.66 : k === "widow" ? 0.78 : 0.7, make: () => keptFigure(k) }; }
    if (u.door) return { key: "door", size: 0.7, make: () => enemyFigure("door") };
    if (u.who) {
      const a = this.people.find((p) => p.id === u.who)!;
      const w = a.gear.weapon;
      const key = `${a.look}:${a.race}:${a.cls}:${w?.base ?? ""}:${w?.tier ?? 0}:${w?.rarity ?? ""}`;
      if (u.divine) return { key: `sword:${a.look}:${a.race}`, size: SIZE, make: () => withSword(a) };
      if (u.side === 0 || /^(rival|sworn):/.test(a.id)) return { key, size: SIZE, make: () => adventurerFigure(a) };
      const worn = a.id.startsWith("shade:") || a.id.startsWith("face:") ? shaded : hollowed;
      return { key: `${worn.name}:${key}`, size: SIZE * 1.15, make: () => {
        const f = adventurerFigure(a);
        return { ...f, body: worn(f.body), step: worn(f.step), weapon: f.weapon && worn(f.weapon) };
      } };
    }
    if (u.enemy === "you") {
      const a = this.people.find(isKeeper);
      if (a) return { key: `gilded:${a.look}:${a.race}`, size: 1.2, make: () => {
        const f = adventurerFigure(a);
        return { ...f, body: gilded(f.body), step: gilded(f.step), weapon: f.weapon && gilded(f.weapon) };
      } };
    }
    return { key: `e:${u.enemy}`, size: u.enemy === "fear" ? 1.35 : ENEMIES[u.enemy!].boss ? 1 : u.lead ? SIZE * 1.16 : SIZE, make: () => enemyFigure(u.enemy!) };
  }
  private enter(u: Unit, from: -1 | 0 | 1 | "woodshed", late = 0) {
    const old = this.bodies.get(u.id);
    old?.root.destroy({ children: true });
    old?.bar.destroy();
    const b = new Body(u.id, u.side, u.faction, u.boss, u, this.look(u));
    // Nobody has remarked on it. It is there from the first night, and there is a little more of it every month.
    if (u.side === 0 && u.who && this.people.some((p) => p.id === u.who && isKeeper(p))) b.flame = 0.1 + 0.5 * clamp01(this.day / 90);
    if (from === "woodshed") {
      // Round the corner of the house, one after another. Nobody opens the door for them.
      const [x, y] = b.pos;
      const corner: [number, number] = [-24, BOARD_Y + ROWS * TH + 4];
      b.pos = corner;
      b["way"][0] = { pts: [corner, [BOARD_X + 8, corner[1] - 4], [x, y]], t: -late / 900, ms: 900, hop: 0, slide: false };
    } else if (from && !u.door) {
      const [x, y] = b.pos;
      b.pos = [x + from * 120, y];
      b.go([u.tile], 1);
      b["way"][0] = { pts: [[x + from * 120, y], [x, y]], t: 0, ms: 620, hop: 0, slide: false };
    }
    this.bodies.set(u.id, b);
    this.field.addChild(b.root);
    this.bars.addChild(b.bar);
  }
  /** The same one, in another shape. */
  private become(u: Unit, look = this.look(u)) {
    const old = this.bodies.get(u.id);
    const [pos, dir] = [old?.pos, old?.dir];
    old?.root.destroy({ children: true });
    old?.bar.destroy();
    const b = new Body(u.id, u.side, u.faction, u.boss, u, look);
    if (pos) [b.pos, b.dir] = [pos, dir!];
    b.hp = b.maxHp = u.maxHp;
    this.bodies.set(u.id, b);
    this.field.addChild(b.root);
    this.bars.addChild(b.bar);
    return b;
  }
  private crown(b: Body, color: number, size = 0.95) {
    const s = (b.halo = new Sprite(glow()));
    s.anchor.set(0.5);
    s.tint = color;
    s.blendMode = "add";
    s.scale.set(size);
    s.position.set(0, -b.top * 0.5);
    b.root.addChildAt(s, 0);
    b.divine = true;
  }
  private asleep = false;
  /** Whatever it was that everything stopped for, it has been read. */
  wake() {
    this.asleep = false;
    this.opening = undefined;
  }

  // ---- the door, and what comes out of it ----
  private fires = 0;
  /** For how long it has been opening, in milliseconds. */
  private opening?: number;
  private told = false;
  private way?: Doorway;
  /** There is a hand on it, from the inside. */
  open() {
    if (!this.asleep || this.opening !== undefined) return;
    this.opening = 0;
    this.home();
    play("door");
    const you = this.battle.units.find((u) => u.divine)!;
    const w = this.doorway(this.battle);
    const f = this.look(you);
    const shape = new Container();
    const drawn = f.make();
    const flat = new Sprite(silhouette(`f:${f.key}`, () => drawn.body));
    flat.anchor.set(0.5, 1);
    const arm = new Sprite(silhouette(`w:${f.key}`, () => drawn.weapon!));
    arm.anchor.set(drawn.grip[0] / drawn.weapon!.w, drawn.grip[1] / drawn.weapon!.h);
    arm.position.set(drawn.hand[0] - DOLL_W / 2, drawn.hand[1] - DOLL_H);
    flat.tint = arm.tint = 0x120a10;
    shape.addChild(flat, arm);
    shape.position.set(w.at[0] + 1, w.at[1] - 1);
    shape.scale.set(SIZE * 0.84);
    shape.alpha = 0;
    shape.zIndex = w.at[1] * 10 - 3;
    this.field.addChild(shape);
    w.you = shape;
  }
  /** Where the shut one was, there is a wall with light in it now, and what hung there stands open. */
  private doorway(b: Battle): Doorway {
    const old = [...this.bodies.values()].find((v) => v.sill);
    const at = old ? old.pos : foot(b.sill ?? (ROWS >> 1) * COLS);
    if (old) { this.bodies.delete(old.id); old.root.destroy({ children: true }); old.bar.destroy(); }
    const put = (k: "wall" | "leaf", x: number, z: number) => {
      const s = new Sprite(tex(`door:${k}`, () => door(k)));
      s.anchor.set(x / DOLL_W, 1);
      s.scale.set(HUNG);
      s.position.set(at[0] + (x - DOLL_W / 2) * HUNG, at[1]);
      // Whoever stands in it stands in front of it.
      s.zIndex = at[1] * 10 + z;
      this.field.addChild(s);
      return s;
    };
    put("wall", DOLL_W / 2, -6);
    const hole = new Graphics().rect((13 - DOLL_W / 2) * HUNG, (19 - DOLL_H) * HUNG, 46 * HUNG, 62 * HUNG).fill(0x0a0710);
    hole.position.set(...at);
    hole.zIndex = at[1] * 10 - 5;
    hole.alpha = 0;
    const leaf = put("leaf", 13, -2);
    const beam = new Graphics();
    beam.blendMode = "add";
    beam.alpha = 0;
    const [x, y] = [at[0] + 8, at[1]];
    for (const [near, far, a] of [[7, 40, 0.1], [5, 70, 0.085], [4, 104, 0.07], [3, 146, 0.05]]) beam.poly([x, y - near * 2, ARENA_W + 20, y - far, ARENA_W + 20, y + far, x, y + 2]).fill({ color: 0xffc870, alpha: a });
    // Over what the night takes away, or there would be nothing left of it.
    this.world.addChildAt(beam, this.world.getChildIndex(this.shine.root) + 1);
    this.field.addChild(hole);
    return (this.way = { at: [...at] as [number, number], leaf, hole, beam });
  }
  private opens(raw: number) {
    const w = this.way!;
    const p = clamp01((this.opening! += raw) / (this.quiet ? OPENS.calm : OPENS.ms));
    // It sticks, as it has all year, and then it goes.
    const wide = p < 0.3 ? p * 0.35 : 0.105 + 0.895 * (1 - (1 - (p - 0.3) / 0.7) ** 2);
    w.leaf.scale.x = HUNG * (1 - OPENS.leaf * wide);
    w.beam.alpha = wide;
    this.night.alpha = 0.86 - 0.5 * wide;
    w.you!.alpha = clamp01((p - 0.45) / 0.3);
    // One after another, from the door outwards, they look round.
    for (const b of this.bodies.values()) {
      if (!b.dead && p > 0.35 + 0.4 * clamp01((b.pos[0] - w.at[0]) / 380)) b.dir = b.pos[0] > w.at[0] ? -1 : 1;
      b.update(raw * 0.25, this.clock, raw);
    }
    this.glows(raw, wide);
    this.bars.alpha = 0;
    if (p < 1 || this.told) return;
    this.told = true;
    this.on.opened();
  }
  /** Every lamp in the house has gone out, and that is the last anybody sees of its windows. */
  private unlitHouse() {
    if (this.windows) return;
    this.windows = new Graphics();
    for (const y of [84, 196]) this.windows.rect(10, y, 7, 9).rect(19, y, 7, 9).rect(10, y + 11, 7, 9).rect(19, y + 11, 7, 9);
    this.world.addChildAt(this.windows.fill(0x16141f), this.world.getChildIndex(this.scorch));
    if (!this.way) return;
    this.way.leaf.scale.x = HUNG * (1 - OPENS.leaf);
    this.way.hole.alpha = 0.94;
    this.way.beam.alpha = 0;
    this.way.you?.destroy({ children: true });
    this.way.you = undefined;
  }
  /** As much of you as has come back, and as much of it as there is by now. */
  private stature(b: Battle) {
    for (const u of b.units) {
      const x = this.bodies.get(u.id);
      if (!x) continue;
      if (u.divine) { x.glory = b.man?.got ?? 0; x.swell = 1 + 0.42 * x.glory; x.halo?.scale.set(0.5 + 0.7 * x.glory); }
      else if (u.enemy === "you" && u.side === 1 && b.met) x.swell = 1 + 0.28 * clamp01((u.atk / b.met - 1) / 2);
    }
  }
  /** The page was closed, and is open again, and all of that has happened. */
  private after(b: Battle) {
    this.doorway(b);
    this.unlitHouse();
    for (const u of b.units) {
      const x = this.bodies.get(u.id);
      if (!x) continue;
      if (u.divine) this.crown(x, 0xffc060, 0.5);
      if (u.enemy === "you" && u.side === 1) { this.crown(x, 0x7a4a2c); if (b.struck) x.scar(); }
    }
    this.stature(b);
    b.lost?.forEach((v, i) => this.stand(v.id, i, b.lost!.length));
  }
  /** One of those you buried, by the fence, and more light than person. */
  private stand(id: string, i: number, of: number) {
    const a = this.people.find((p) => p.id === id);
    if (!a) return;
    const root = new Container();
    const s = new Sprite(tex(`gone:${a.look}:${a.race}:${a.cls}`, () => unarmed(a).body));
    s.anchor.set(0.5, 1);
    s.scale.set(SIZE * (i % 2 ? 1 : -1), SIZE);
    s.tint = 0xffe8bc;
    const pale = new Sprite(silhouette(`gone:${a.look}:${a.race}:${a.cls}`, () => unarmed(a).body));
    pale.anchor.copyFrom(s.anchor);
    pale.scale.copyFrom(s.scale);
    Object.assign(pale, { tint: 0xffdc98, alpha: 0.42 });
    const n = new BitmapText({ text: first(a.name), style: { fontFamily: "hit", fontSize: 9 }, anchor: 0.5 });
    n.tint = 0xffe2a8;
    n.position.set(0, 5);
    root.addChild(s, pale, n);
    root.alpha = 0;
    root.position.set(ARENA_W / 2 + 20 + (i - (of - 1) / 2) * Math.min(54, 400 / of), 74);
    this.fence.addChild(root);
    this.ghosts.push({ id, root, going: false });
  }
  /** Light that goes from one place to another, and gets there. */
  private stream(from: [number, number], to: [number, number], n: number, color: number, ms = 700, wide = 5) {
    for (let i = 0; i < n; i++) this.wait((i * ms) / n, () => {
      const [x, y] = [from[0] + rand(-wide, wide), from[1] + rand(-wide, wide)];
      this.motes.add({ x, y, vx: ((to[0] + rand(-6, 6) - x) * 1000) / ms, vy: ((to[1] + rand(-10, 10) - y) * 1000) / ms, life: ms, size: rand(1.6, 3), color, add: true });
    });
  }
  headOf(id: number) {
    const b = this.bodies.get(id);
    // Never up into what stands at the top of the screen, however tall they are.
    return b && { x: (b.pos[0] / ARENA_W) * 100, y: Math.max(21, ((b.pos[1] - b.top) / ARENA_H) * 100) };
  }
  private wait(ms: number, f: () => void) {
    this.later.push({ at: this.clock + ms, f });
  }
  private say(text: string, x: number, y: number, color: number, size = 10, life = 750, of?: number) {
    const s = new BitmapText({ text, style: { fontFamily: "hit", fontSize: size }, anchor: 0.5 });
    s.tint = color;
    s.position.set(Math.max(24, Math.min(ARENA_W - 24, x)), Math.max(26, y));
    this.over.addChild(s);
    this.texts.push({ t: s, life, vy: -34, of });
  }
  announce(text: string, color: number, size: number, life: number, y = 56) {
    const s = new BitmapText({ text, style: { fontFamily: "hit", fontSize: size, align: "center", wordWrap: true, wordWrapWidth: ARENA_W - 90 }, anchor: 0.5 });
    s.tint = color;
    s.position.set(ARENA_W / 2, y);
    this.root.addChild(s);
    this.texts.push({ t: s, life, vy: -3 });
  }
  /** Lean in on someone for a while. */
  watch(id: number, z: number, ms: number) {
    const b = this.bodies.get(id);
    if (b && !this.quiet) this.look2 = { x: b.pos[0], y: b.pos[1] - b.top * 0.5, z, left: ms };
  }

  /** Back to the whole board, where the buttons are. */
  home() {
    this.look2.left = 0;
    this.cam = { x: ARENA_W / 2, y: ARENA_H / 2, z: 1 };
  }

  // ---- what the menus ask for ----
  private get under() {
    const h = this.lights.hover;
    return h === undefined ? undefined : this.battle.units.find((u) => u.hp > 0 && u.tile === h)?.id;
  }
  light(l: Lights) {
    this.lights = l;
    for (const b of this.bodies.values()) {
      b.soon = l.soon?.get(b.id);
      b.spent = !!l.spent?.has(b.id);
      b.chosen = l.chosen === b.id;
      const u = this.battle.units.find((x) => x.id === b.id);
      b.soft = u && u.side === 0 ? bandage(u) : 0;
    }
  }
  play(events: BattleEvent[], after: Battle) {
    const b = structuredClone(after);
    this.queue.push(...events.map((e) => ({ e, b })));
    this.playing = true;
  }
  get busy() {
    return this.playing;
  }
  /** Somebody has got up because they were told to. */
  answer(id: number) {
    const x = this.bodies.get(id);
    if (!x) return;
    play("ignite");
    this.dim = 2.2;
    this.shake = 12;
    this.watch(id, 1.5, 1500);
    for (const [i, r] of [60, 140].entries()) this.wait(i * 170, () => this.flourish.ring(x.root.x, x.root.y, 0xffd890, r, 1000));
    this.motes.burst(70, () => ({ x: x.pos[0] + rand(-10, 10), y: x.pos[1] - rand(0, 40), vx: rand(-150, 150), vy: rand(-150, 10), gravity: 60, life: rand(500, 1500), size: rand(1.5, 3), color: Math.random() > 0.4 ? 0xffc050 : 0xfff0c0, add: true }));
  }
  /** Taking back a step: no show, just as it was. */
  reset(b: Battle) {
    this.battle = b;
    this.queue = [];
    for (const u of b.units) {
      const body = this.bodies.get(u.id);
      if (!body) continue;
      body.put(u.tile);
      [body.hp, body.maxHp, body.carried, body.shield, body.ward, body.st] = [u.hp, u.maxHp, u.carried ?? 0, u.shield, u.ward, { ...u.st }];
      if (u.side === 0) body.dir = 1;
    }
    this.laid(b);
  }

  /** Starts one event and says how long before the next. */
  private show(e: BattleEvent, b: Battle): number {
    switch (e.k) {
      case "round":
        this.on.round(e.n);
        return 0;
      case "turn":
        for (const x of this.bodies.values()) { const u = b.units.find((v) => v.id === x.id); if (u) x.st = { ...u.st }; }
        if (e.side === 1) { this.scorch.clear(); play("windup"); }
        return e.side === 1 ? 260 : 80;
      case "walk": {
        const x = this.bodies.get(e.id);
        if (!x || e.path.length < 2) return 0;
        const ms = 125 * (e.path.length - 1);
        x.go(e.path, ms);
        for (let i = 0; i < e.path.length - 1; i++) this.wait(i * 125, () => play("step"));
        return ms + 30;
      }
      case "use": return this.used(e);
      case "hit": {
        const x = this.bodies.get(e.to);
        if (!x) return 0;
        const [cx, cy] = x.chest;
        if (e.cause === "carried") {
          // It was going to somebody else, and does not get there.
          const meant = this.lastHit === undefined ? undefined : this.bodies.get(this.lastHit);
          const off = Math.min(e.n, x.maxHp - 1);
          x.maxHp -= off;
          x.carried += off;
          x.hp = e.hp;
          if (meant) this.stream(meant.chest, [cx, cy], 14, CARRIED, 260, 8);
          this.wait(220, () => { x.struck(false); this.shine.spark(cx, cy, CARRIED, 1.1, 320); });
          this.say(String(e.n), cx + rand(-4, 4), cy - 30, CARRIED, 13, 1000);
          play("block");
          return 90;
        }
        [x.hp, x.shield] = [e.hp, e.shield];
        this.lastFrom = e.from;
        this.lastHit = e.to;
        const ours = x.side === 0;
        const slow = { poison: 0x9cd45c, fire: 0xff9a3c, dark: 0xb4b8f0 }[e.cause as string];
        if (slow && (e.cause !== "fire" || e.n < x.maxHp * 0.2)) {
          this.say(String(e.n), cx + rand(-4, 4), cy - 14, slow, 11, 800);
          x.struck(false);
          this.shine.spark(cx, cy, slow, 0.7);
          this.motes.burst(5, () => ({ x: cx + rand(-9, 9), y: cy + rand(0, 16), vy: rand(-50, -20), life: 480, size: 2, color: slow, add: true }));
          return e.cause === "dark" ? 60 : 130;
        }
        const by = e.from === undefined ? undefined : this.bodies.get(e.from);
        x.struck(!!e.big, by?.pos);
        if (by && e.cause === "blow" && MOVES[this.lastUse]?.melee) this.flourish.slash(cx - by.dir * 5, cy, by.dir, e.flank ? 0xffe0a0 : by.side === 0 ? 0xf4ecdc : 0xffb4a0, e.big ? 1.45 : 1, rand(-0.5, 0.5));
        play(e.cause === "crash" || e.cause === "fall" ? "interrupt" : e.big ? "crit" : "hit");
        if (e.cause === "crash") this.say(t("fight.crash"), cx, cy - 32, 0xffe0b0, 10, 700);
        if (e.cause === "fall") this.say(t("fight.fall"), cx, cy - 32, 0xffe0b0, 10, 900);
        // Gold is for what settles something.
        const dire = e.hp <= 0 || e.n >= x.maxHp * 0.45;
        this.say(String(e.n), cx + rand(-5, 5), cy - 16, ours ? 0xff7a64 : dire ? 0xffd050 : 0xffffff, dire ? 20 : 15, dire ? 1050 : 850, e.to);
        this.motes.burst(e.big ? 14 : 7, () => ({ x: cx, y: cy, vx: rand(-80, 80), vy: rand(-90, 10), gravity: 260, life: rand(200, 480), size: rand(1, 2.6), color: e.big ? 0xffd888 : 0xf0c8a0 }));
        if (e.big) {
          this.shake = Math.max(this.shake, 4);
          const [dx, dy] = by ? [cx - by.pos[0], x.pos[1] - by.pos[1]] : [0, 1];
          this.kick = [dx / (Math.hypot(dx, dy) || 1), dy / (Math.hypot(dx, dy) || 1)];
          this.freeze = 55;
        }
        return this.using > 0 ? 55 : 130;
      }
      case "ward": {
        const x = this.bodies.get(e.to);
        if (!x) return 0;
        x.ward = e.on;
        if (e.on) { play("shield"); this.ringAt(x, 0xffe6a0); return 150; }
        play("perfect");
        this.freeze = 110;
        this.say(t("fight.warded"), x.chest[0], x.chest[1] - 24, 0xffe6a0, 12, 1100);
        this.ringAt(x, 0xffe6a0);
        return 220;
      }
      case "heal": {
        const x = this.bodies.get(e.to);
        if (!x) return 0;
        x.hp = e.hp;
        const [cx, cy] = x.chest;
        // The door goes back on its hinges, too.
        if (x.dead && e.hp > 0) x.rise();
        if (!e.n) return 0;
        play("heal");
        this.say(`+${e.n}`, cx, cy - 18, 0x9cf08c, 14, 850);
        this.motes.burst(7, () => ({ x: cx + rand(-10, 10), y: cy + rand(-4, 18), vy: rand(-46, -18), life: rand(400, 800), size: 2, color: 0x9cf08c, add: true }));
        return 110;
      }
      case "shield": {
        const x = this.bodies.get(e.to);
        if (!x) return 0;
        x.shield = e.shield;
        play("shield");
        this.ringAt(x, 0x8cc8ff);
        return 90;
      }
      case "status": {
        const x = this.bodies.get(e.to);
        if (!x) return 0;
        x.st[e.s] = 1;
        if (e.s === "burn" || e.s === "poison") return 0;
        if (e.s === "stun") play("stun");
        // Two at once go one above the other.
        this.stack = this.clock - this.stackAt < 420 ? this.stack + 12 : 0;
        this.stackAt = this.clock;
        this.say(t(`status.${e.s}.0`), x.chest[0], x.chest[1] - 30 - this.stack, ["hidden", "taunt", "brace", "roused"].includes(e.s) ? 0xffe6a0 : 0xd8b8f8, 10, 950);
        return 70;
      }
      case "shoved": {
        const x = this.bodies.get(e.id);
        if (!x) return 0;
        const ms = 70 * (e.path.length - 1) + 40;
        if (e.path.length > 1) x.go(e.path, ms, 0, true);
        const [x0, y0] = foot(e.path[0]);
        this.motes.burst(8, () => ({ x: x0, y: y0, vx: rand(-30, 30), vy: rand(-24, -4), life: 420, size: 2, color: 0xd8ccb8, alpha: 0.7 }));
        return ms;
      }
      case "leap": {
        const x = this.bodies.get(e.id);
        if (!x) return 0;
        const d = foot(e.tile);
        x["way"].push({ pts: [[...x.pos], d], t: 0, ms: 230, hop: 26, slide: false });
        play("swing");
        this.wait(220, () => { this.flourish.ring(d[0], d[1], 0xf0e0c8, 26, 320); play("step"); });
        return 240;
      }
      case "swap": {
        const [p, q] = [this.bodies.get(e.a), this.bodies.get(e.b)];
        if (!p || !q) return 0;
        const [pp, qp] = [[...p.pos], [...q.pos]] as [number, number][];
        p["way"].push({ pts: [pp, qp], t: 0, ms: 260, hop: 18, slide: false });
        q["way"].push({ pts: [qp, pp], t: 0, ms: 260, hop: 6, slide: false });
        return 270;
      }
      case "ground":
        this.laid(b);
        this.burning = b;
        return 60;
      case "broken": {
        const x = this.bodies.get(e.id);
        if (!x) return 0;
        play("interrupt");
        this.shake = Math.max(this.shake, 5);
        this.freeze = Math.max(this.freeze, 90);
        this.say(t(e.late ? "fight.late" : "fight.broken"), x.chest[0], x.chest[1] - 34, 0xfff0b0, 14, 1300);
        this.motes.burst(22, () => ({ x: x.chest[0], y: x.chest[1] - 16, vx: rand(-110, 110), vy: rand(-110, 40), gravity: 260, life: rand(300, 700), size: rand(1.5, 3), color: 0xffd860, add: true }));
        return 200;
      }
      case "winds": {
        const x = this.bodies.get(e.id);
        if (!x) return 0;
        play("boom");
        this.dim = Math.max(this.dim, 0.9);
        this.flourish.ring(x.root.x, x.root.y, 0xfff0c0, 90, 900);
        this.on.winds(e.id);
        return 320;
      }
      case "again": {
        const x = this.bodies.get(e.id);
        if (!x) return 0;
        this.flourish.ring(x.root.x, x.root.y, 0xffd890, 30, 420);
        return 40;
      }
      case "drink": {
        const x = this.bodies.get(e.to);
        play("pour");
        if (x) this.flourish.column(x.root.x, x.root.y, 0x9cf08c, 14, 520);
        return 180;
      }
      case "ember": {
        const x = this.bodies.get(e.to);
        play("ember");
        this.dim = 1;
        if (x) {
          this.flourish.column(x.root.x, x.root.y, e.order === "mend" ? 0xffc070 : 0xff6a28, 22, 700);
          x.lit();
          this.shine.spark(...x.chest, e.order === "mend" ? 0xffc070 : 0xff6a28, 2.2, 700);
        }
        return 260;
      }
      case "save": {
        const x = this.bodies.get(e.to);
        if (!x) return 0;
        play("save");
        x.lit();
        x.hp = Math.max(1, b.units.find((u) => u.id === e.to)?.hp ?? 1);
        // Everything that was on you goes with them.
        const all = e.how === "dead" && x.carried > 0;
        if (all) {
          const [cx, cy] = x.chest;
          this.motes.burst(40, () => ({ x: cx + rand(-9, 9), y: cy + rand(-20, 20), vx: rand(-26, 26), vy: rand(-90, -30), life: rand(700, 1400), size: rand(1.5, 3), color: CARRIED, add: true }));
          x.maxHp += x.carried;
          x.carried = 0;
        }
        this.freeze = 160;
        this.dim = 0.7;
        const by = e.by === undefined ? undefined : this.bodies.get(e.by);
        const ghost = this.ghosts.find((v) => v.id === e.ghost && !v.going);
        const name = (this.people.find((p) => p.id === e.ghost)?.name ?? b.units.find((u) => u.id === e.by)?.name ?? "").split(" ")[0];
        if (ghost) {
          // They have come all the way from the fence for this, and it was all that they had.
          ghost.going = true;
          this.freeze = 320;
          this.dim = 1.6;
          const [x1, y1, x2, y2] = [ghost.root.x, ghost.root.y - 26, ...x.chest];
          this.motes.burst(60, (i) => ({ x: x1 + ((x2 - x1) * i) / 60 + rand(-5, 5), y: y1 + ((y2 - y1) * i) / 60 + rand(-9, 9), vy: rand(-18, 4), life: 500 + i * 12, size: 2, color: 0xffe2a8, add: true }));
          this.flourish.column(x.root.x, x.root.y, 0xffe2a8, 26, 1100);
          this.shine.spark(x2, y2, 0xffe2a8, 2.4, 1100);
        }
        this.say(t(`fight.${all ? "deadYou" : e.how}`, { name }), x.chest[0], x.chest[1] - 32, 0xffe6a0, 12, all ? 2600 : 1700);
        if (by) {
          const [[x1, y1], [x2, y2]] = [by.chest, x.chest];
          this.motes.burst(24, (i) => ({ x: x1 + ((x2 - x1) * i) / 24, y: y1 + ((y2 - y1) * i) / 24, vy: rand(-14, 4), life: 500 + i * 16, size: 2, color: 0xffd890, add: true }));
        }
        return 520;
      }
      case "ended": {
        const [x, v] = [this.bodies.get(e.id), this.bodies.get(e.to)];
        if (!x || !v) return 0;
        play("save");
        x.lit();
        const [cx, cy] = v.chest;
        const color = { fell: 0xffe0b0, fan: 0xff9a3c, burst: 0x9cd45c, spare: 0xffe6a0 }[e.how];
        this.shake = Math.max(this.shake, 3);
        this.shine.spark(cx, cy, color, 1.6);
        this.motes.burst(20, () => ({ x: cx, y: cy, vx: rand(-90, 90), vy: rand(-90, 20), life: rand(260, 560), size: rand(1.4, 2.8), color, add: true }));
        this.say(t(`ends.${e.how}.said`), cx, cy - 52, color, 12, 1300);
        return 260;
      }
      case "together": {
        const [x, v] = [this.bodies.get(e.id), this.bodies.get(e.to)];
        if (!x || !v) return 0;
        play("save");
        x.lit();
        this.dim = 0.7;
        this.freeze = 90;
        const [[x1, y1], [x2, y2]] = [x.chest, v.chest];
        this.motes.burst(24, (i) => ({ x: x1 + ((x2 - x1) * i) / 24, y: y1 + ((y2 - y1) * i) / 24, vy: rand(-14, 4), life: 300 + i * 12, size: 2, color: 0xffd890, add: true }));
        this.say(t("fight.together"), x1, y1 - 32, 0xffe6a0, 12, 1300);
        return 300;
      }
      case "down": {
        const x = this.bodies.get(e.id);
        if (!x || x.dead) return 0;
        x.hp = 0;
        x.die();
        const u = b.units.find((v) => v.id === e.id);
        // In the ring nobody dies of it.
        x.fade = x.side === 1 && u?.bones === undefined && !u?.who?.startsWith("rival:");
        play(x.side === 0 ? "fell" : x.fade ? "gone" : "down");
        // It ends in the silence, and the horns have to wait for it.
        if (x.boss && b.over === "win") music(undefined);
        const [cx, cy] = x.chest;
        const cold = x.cold;
        if (x.fade) this.shine.spark(cx, cy, cold ? 0x7fe0cc : 0xff8a34, x.boss ? 3 : 1.1, x.boss ? 1100 : 480);
        this.motes.burst(x.boss ? 60 : 16, () => ({ x: cx + rand(-8, 8), y: cy + rand(-10, 16), vx: rand(-50, 50), vy: rand(-70, -6), gravity: cold ? -30 : 160, life: rand(400, 1100), size: rand(1.5, 3), color: cold ? 0x7fe0cc : 0xc8a888, add: cold }));
        this.shake = Math.max(this.shake, x.boss ? 12 : x.side === 0 ? 6 : 3);
        this.freeze = x.boss ? 380 : x.side === 0 ? 170 : 45;
        if (x.side === 1 && this.lastFrom !== undefined && this.lastFrom !== e.id && this.bodies.get(this.lastFrom)?.side === 1) {
          // Your doing, though you never touched them.
          this.freeze = 260;
          this.watch(e.id, 1.22, 620);
          this.say(t("fight.own"), cx, cy - 34, 0xffe6a0, 13, 1300);
          return 420;
        }
        if (x.side === 0) this.dim = 0.8;
        else if (x.boss) { this.freeze = 520; this.watch(e.id, 1.35, 1100); if (!this.quiet) this.shine.flare(80); }
        else if (b.over === "win") { this.freeze = 520; this.watch(e.id, 1.2, 1100); }
        return x.side === 0 ? 420 : 150;
      }
      case "goes": {
        const x = this.bodies.get(e.id);
        if (!x) return 0;
        this.bodies.delete(e.id);
        x.dir = 1;
        const from = x.root.x;
        const ms = 1100;
        for (let i = 1; i <= 30; i++) this.wait((ms / 30) * i, () => { x.root.x = from + i * 7; x.root.alpha = x.bar.alpha = 1 - i / 30; });
        for (let i = 0; i < 6; i++) this.wait(i * 170, () => play("step"));
        this.wait(ms + 60, () => { x.root.destroy({ children: true }); x.bar.destroy(); });
        return 500;
      }
      case "leaderless": {
        const x = this.bodies.get(e.id);
        this.freeze = 420;
        this.dim = Math.max(this.dim, 1.2);
        if (x) this.watch(e.id, 1.25, 1000);
        play("interrupt");
        for (const v of this.bodies.values()) if (v.side === 1 && !v.dead) v.st = { ...v.st, stun: 1 };
        this.on.leaderless();
        return 900;
      }
      case "taken": {
        const at = this.find?.at;
        this.lift();
        if (!at) return 0;
        play("coin");
        this.say(t("fight.taken"), at[0], at[1] - 46, 0xffe6a0, 13, 1300);
        this.flourish.ring(at[0], at[1], 0xffd070, 34, 600);
        this.motes.burst(16, () => ({ x: at[0] + rand(-10, 10), y: at[1] - rand(0, 16), vy: rand(-60, -20), life: rand(400, 900), size: 2, color: 0xffe6a0, add: true }));
        return 420;
      }
      case "kept": {
        const x = this.bodies.get(e.id);
        if (!x) return 0;
        play("shield");
        this.say(t("fight.heldBack"), x.chest[0], x.chest[1] - 34, 0xffe6a0, 11, 1100);
        this.ringAt(x, 0xa8b8e8);
        return 160;
      }
      case "sunk": {
        const at = this.find?.at;
        this.lift();
        if (!at) return 0;
        play("gone");
        this.say(t("fight.sunk"), at[0], at[1] - 24, 0xb8bcf0, 11, 1300);
        this.motes.burst(12, () => ({ x: at[0] + rand(-14, 14), y: at[1] + rand(-6, 2), vy: rand(-14, -2), life: rand(500, 1000), size: 2, color: 0xd8e0f8, alpha: 0.6 }));
        return 300;
      }
      case "snuffed": {
        const x = this.bodies.get(e.id);
        music(undefined);
        play("whisper");
        this.freeze = 420;
        this.dim = 2.4;
        if (x) this.watch(e.id, 1.3, 1300);
        this.shine.unlit();
        this.unlit = true;
        this.laid(b);
        this.on.snuffed();
        return 1500;
      }
      case "rise": {
        const x = this.bodies.get(e.id);
        const u = b.units.find((v) => v.id === e.id);
        if (!u) return 0;
        if (!x) { this.enter(u, 0); return 200; }
        play(x.side === 0 ? "rise" : x.faction === "undead" ? "bones" : "whisper");
        x.hp = e.hp;
        x.st = { ...u.st };
        x.put(u.tile);
        x.rise();
        this.flourish.column(x.root.x, x.root.y, x.side === 0 ? 0xffe6a0 : 0x7fe0cc, 22, 900);
        if (u.guest) this.on.herself();
        else if (b.called !== u.who || !u.who) this.say(t(x.side === 0 ? "fight.rise" : "fight.bones"), x.chest[0], x.chest[1] - 30, x.side === 0 ? 0xffe6a0 : 0x9cffe8, 12, 1300);
        return 320;
      }
      case "spawn": {
        if (e.why === "faces") {
          // No horn. One after another, out of the dark, and yours is the last.
          play("whisper");
          this.dim = 3;
          this.on.faces();
          const ids = [...e.ids].reverse();
          ids.forEach((id, i) => this.wait(500 + i * 650, () => {
            const u = b.units.find((x) => x.id === id)!;
            this.enter(u, 1);
            play("step");
            this.dim = Math.max(this.dim, 2);
            if (i === ids.length - 1) { play("whisper"); this.watch(id, 1.5, 1700); }
          }));
          return 500 + ids.length * 650 + 2200;
        }
        if (e.why === "rally") {
          e.ids.forEach((id, i) => { const u = b.units.find((x) => x.id === id); if (u) { this.enter(u, "woodshed", i * 170); this.wait(i * 170, () => play("step")); } });
          // What has just gone into it is still being told at the top.
          this.announce(t(e.old ? "story.rallyOld" : "story.rally"), 0xffd890, 16, 4200, b.into === undefined ? undefined : 200);
          return 900 + e.ids.length * 170;
        }
        // Whoever was heard comes up out of the place where they were heard.
        for (const id of e.ids) { const u = b.units.find((x) => x.id === id); if (u) this.enter(u, this.heard.has(id) ? 0 : u.side === 0 ? -1 : 1); }
        if (e.ids.some((id) => this.heard.has(id))) {
          for (const id of e.ids) {
            const [x, y] = this.bodies.get(id)?.pos ?? [0, 0];
            this.heard.get(id)?.destroy({ children: true });
            this.heard.delete(id);
            this.motes.burst(16, () => ({ x: x + rand(-14, 14), y: y - rand(0, 30), vx: rand(-40, 40), vy: rand(-50, 10), gravity: 90, life: rand(350, 800), size: rand(1.5, 3), color: 0xd8e0f8 }));
          }
          play("horn");
          this.shake = 4;
          return 380;
        }
        play("horn");
        this.shake = 6;
        if (e.why === "wave") this.announce(t("fight.wave"), 0x9cffe8, 22, 2200);
        return 640;
      }
      case "phase": {
        const x = this.bodies.get(e.id);
        if (!x) return 0;
        play("phase");
        for (const n of this.texts) if (n.of === e.id) n.life = 0;
        this.shine.spark(...x.chest, x.cold ? 0x7fe0cc : 0xff6a48, 3, 900);
        this.shake = 11;
        this.dim = 1.8;
        this.watch(e.id, 1.25, 1200);
        this.flourish.ring(x.root.x, x.root.y, x.faction === "dark" ? 0x7fe0cc : 0xff6a48, 150, 900);
        const [cx, cy] = x.chest;
        this.motes.burst(50, () => ({ x: cx, y: cy, vx: rand(-160, 160), vy: rand(-130, 40), life: rand(400, 1200), size: rand(1.5, 3.5), color: x.faction === "dark" ? 0x7fe0cc : 0xff7a4c, add: true }));
        this.on.phase(e.id, e.left, e.as);
        return 1250;
      }
      case "despair": {
        const u = b.units.find((v) => v.id === e.id)!;
        let x = this.bodies.get(e.id);
        if (!e.n) {
          this.crown((x = this.become(u)), 0xc8782c);
          this.watch(e.id, 1.4, 2400);
        }
        if (!x) return 0;
        play(e.n ? "whisper" : "boom");
        x.hp = x.maxHp;
        x.lit();
        this.dim = 2.6;
        this.shake = e.n ? 5 : 13;
        this.flourish.ring(x.root.x, x.root.y, 0x7fe0cc, 170, 1300);
        this.flourish.column(x.root.x, x.root.y, 0x2c6464, 34, 1500);
        const [cx, cy] = [x.pos[0], x.pos[1]];
        // It comes in from everybody, and goes up into it.
        this.motes.burst(70, () => { const a = rand(0, Math.PI * 2); const r = rand(60, 190); return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * 0.6, vx: -Math.cos(a) * r * 0.9, vy: -Math.sin(a) * r * 0.6 - 26, life: rand(700, 1100), size: rand(1.5, 3), color: 0x7fe0cc, add: true }; });
        this.on.despair(e.n);
        // If you are at the door already, this still has to be read first.
        return this.queue[0]?.e.k === "awaken" ? 4200 * this.speed : 2500;
      }
      case "into": {
        const u = b.units.find((v) => v.id === e.id);
        // It may not have been here yet. What it is called by now it will be called in a moment.
        if (u && !this.bodies.has(e.id)) this.enter({ ...u, enemy: LAST, hp: e.hp, maxHp: e.hp }, 1);
        const it = this.bodies.get(e.id);
        play("phase");
        this.dim = 2.2;
        this.shake = 7;
        this.on.into();
        for (const id of e.ids) {
          const x = this.bodies.get(id);
          if (!x || x.dead || !it) continue;
          this.bodies.delete(id);
          const to = it.pos;
          x["way"] = [{ pts: [[...x.pos], [...to]], t: 0, ms: 900, hop: 0, slide: true }];
          this.stream(x.chest, [to[0], to[1] - it.top * 0.5], 16, 0x7fe0cc, 800);
          for (let i = 1; i <= 20; i++) this.wait((950 / 20) * i, () => { if (x.root.destroyed) return; x.update(50, this.clock, 16); x.root.alpha = x.bar.alpha = 1 - i / 20; });
          this.wait(980, () => { x.root.destroy({ children: true }); x.bar.destroy(); });
        }
        if (it) this.wait(900, () => { it.lit(); this.flourish.ring(it.root.x, it.root.y, 0x7fe0cc, 130, 900); });
        return 3600 * this.speed;
      }
      case "awaken":
        this.asleep = true;
        this.dim = 3;
        for (const n of this.texts) n.life = 0;
        this.on.awaken();
        this.wait(40, () => {
          const [you, it] = [b.units.find((v) => v.id === e.id)!, b.units.find((v) => v.id === e.foe)!];
          play("ignite");
          if (!this.way) this.doorway(b);
          this.unlitHouse();
          this.crown(this.become(it), 0x7a4a2c);
          this.enter(you, 0);
          const x = this.bodies.get(e.id)!;
          const at = x.pos;
          this.crown(x, 0xffc060, 0.5);
          x.lit();
          this.dim = 1.2;
          this.shake = 15;
          this.watch(e.id, 1.5, 1500);
          for (const [i, r] of [70, 150, 260].entries()) this.wait(i * 170, () => this.flourish.ring(x.root.x, x.root.y, 0xffd890, r, 1000));
          this.flourish.column(at[0], at[1], 0xffe6a0, 40, 1700);
          this.motes.burst(110, () => ({ x: at[0] + rand(-10, 10), y: at[1] - rand(0, 50), vx: rand(-190, 190), vy: rand(-190, 20), gravity: 60, life: rand(600, 1700), size: rand(1.5, 3.5), color: Math.random() > 0.4 ? 0xffc050 : 0xfff0c0, add: true }));
          // For the first time tonight.
          const back = this.bodies.get(e.foe);
          if (back) this.wait(700, () => { const p = back.pos; back["way"] = [{ pts: [[...p], [p[0] + 15, p[1]]], t: 0, ms: 260, hop: 0, slide: true }, { pts: [[p[0] + 15, p[1]], [...p]], t: -3, ms: 500, hop: 0, slide: true }]; });
        });
        // Long enough to be read, however fast everything else is going.
        return 5200 * this.speed;
      case "mark": {
        const x = this.bodies.get(e.to);
        if (!x) return 0;
        x.scar();
        this.freeze = 420;
        this.dim = 1.2;
        play("steel");
        this.watch(e.to, 1.5, 2200);
        this.shine.spark(...x.chest, 0xfff0b0, 2, 1400);
        this.on.mark();
        return 2400 * this.speed;
      }
      case "gift": {
        const [x, u] = [this.bodies.get(e.id), b.units.find((v) => v.id === e.id)];
        if (!x || !u) return 0;
        const [cx, cy] = x.chest;
        const color = { hills: 0xffd070, told: CARRIED, word: 0xfff0c0, leg: 0xff6a28 }[e.of];
        const much = [14, 26, 40][e.s];
        play(({ hills: "rise", told: "whisper", word: "save", leg: "ignite" } as const)[e.of]);
        this.dim = 1.5;
        this.on.gift(e.of, e.s);
        if (e.of === "hills") {
          // From as many fires as there are. If there is none, it finds its own way down the road.
          const from = this.fires ? Array.from({ length: this.fires }, (_, i) => HILL(i)) : [FAR_LIGHT];
          for (const p of from) { this.shine.spark(...p, color, 0.5 + e.s * 0.25, 1400); this.stream(p, [cx, cy], Math.ceil(much / from.length) + 3, color, 1100, 2); }
        } else if (e.of === "told") {
          const all = [...this.bodies.values()].filter((v) => v.side === 0 && v !== x && !v.dead);
          for (const v of all) { this.shine.spark(...v.chest, color, 0.8, 1000); this.stream(v.chest, [cx, cy], Math.ceil(much / all.length) + 3, color, 900); }
          if (!all.length) this.stream(this.way?.at ?? [0, cy], [cx, cy], much, color, 900);
        } else if (e.of === "word") {
          // It goes the other way: out of you, to everybody, and to whoever is standing by the fence.
          [60, 130, 220].slice(0, e.s + 1).forEach((r, i) => this.wait(i * 220, () => this.flourish.ring(x.root.x, x.root.y - 10, color, r, 1000)));
          for (const v of this.bodies.values()) if (v.side === 0 && v !== x && !v.dead) { this.stream([cx, cy], v.chest, 6, color, 600); this.wait(620, () => v.lit()); }
          for (const g of this.ghosts) if (!g.going) this.stream([cx, cy], [g.root.x, g.root.y - 26], 5, color, 700);
        } else {
          const [fx, fy] = x.pos;
          // The snow goes to water round your feet.
          this.scorch.ellipse(fx, fy - 2, 20 + e.s * 9, 8 + e.s * 3).fill({ color: 0x0a0c18, alpha: 0.6 });
          this.flourish.blaze(fx, fy, 1 + e.s * 0.4);
          this.flourish.column(fx, fy, color, 22 + e.s * 12, 1500);
          for (let i = 0; i < much; i++) this.wait(i * 18, () => this.motes.add({ x: fx + rand(-16, 16), y: fy + rand(-4, 4), vy: rand(-130, -50), wave: 10, life: rand(400, 1000), size: rand(1.6, 3.2), color: Math.random() > 0.35 ? color : 0xffd070, add: true }));
        }
        this.wait(1050, () => {
          [x.hp, x.maxHp, x.carried] = [u.hp, u.maxHp, u.carried ?? 0];
          this.stature(b);
          x.lit();
          this.shine.spark(cx, cy, color, 2 + e.s * 0.6, 900);
          this.flourish.ring(x.root.x, x.root.y, color, 70 + e.s * 40, 800);
          this.shake = Math.max(this.shake, 4 + e.s * 2);
        });
        return 3600 * this.speed;
      }
      case "grows": {
        const x = this.bodies.get(e.id);
        if (!x) return 0;
        this.stature(b);
        this.flourish.ring(x.root.x, x.root.y, 0x7fe0cc, 46, 700);
        this.motes.burst(12, () => { const a = rand(0, Math.PI * 2); return { x: x.chest[0] + Math.cos(a) * 50, y: x.chest[1] + Math.sin(a) * 34, vx: -Math.cos(a) * 90, vy: -Math.sin(a) * 60, life: 540, size: 2, color: 0x7fe0cc, add: true }; });
        return 260;
      }
      case "lost": {
        this.on.lost(e.ids.length);
        e.ids.forEach((id, i) => this.wait(500 + i * 260, () => { this.stand(id, i, e.ids.length); play("lamp"); }));
        return e.ids.length ? 2600 + e.ids.length * 260 : 2400;
      }
      case "given": {
        const x = this.bodies.get(e.id);
        const it = [...this.bodies.values()].find((v) => v.side === 1 && v.boss && !v.dead);
        if (x && it) {
          const [to, gap] = [it.pos, x.pos[0] < it.pos[0] ? -20 : 20];
          x["way"].push({ pts: [[...x.pos], [to[0] + gap, to[1]]], t: 0, ms: 2600, hop: 0, slide: false });
          this.watch(it.id, 1.6, 5200);
        }
        play("ember");
        this.on.given();
        // Nothing comes after this until you say so, and then it is the morning.
        return Infinity;
      }
      case "over":
        if (e.result === "win") for (const x of this.bodies.values()) if (x.side === 0 && !x.dead && x.faction !== "human") x.hop = 1;
        this.pyre = e.result === "win" ? pyreAt(this.about, this.region as RegionId) : undefined;
        this.shine.leave(this.pyre && 0xa8765c);
        if (this.pyre) {
          play("ignite");
          this.shake = 5;
          const s = (this.blaze = new Sprite(glow()));
          s.anchor.set(0.5, 0.62);
          s.position.set(this.pyre[0], this.pyre[1] - 16);
          Object.assign(s, { tint: 0xff7a28, blendMode: "add", alpha: 0 });
          this.world.addChildAt(s, this.world.getChildIndex(this.air.root));
        }
        play(e.result === "win" ? "good" : e.result === "loss" ? "bad" : "horn");
        if (e.result === "recalled") {
          this.announce(t("fight.recall"), 0xffe6a0, 18, 1500);
          // Whoever stays does not look round.
          const last = b.stays && b.units.find((u) => u.who === b.stays)?.id;
          for (const x of this.bodies.values()) if (x.side === 0 && !x.dead && x.id !== last && !b.units.find((u) => u.id === x.id)?.door) x["way"].push({ pts: [[...x.pos], [x.pos[0] - 260, x.pos[1]]], t: 0, ms: 1500, hop: 0, slide: false });
        }
        this.wait(this.pyre ? 2700 * this.speed : e.result === "win" ? 1500 : 1300, () => this.on.over());
        return this.pyre ? 2600 * this.speed : 1400;
    }
  }
  /** The motion of doing something, up to the moment it lands. */
  private used(e: Extract<BattleEvent, { k: "use" }>): number {
    const x = this.bodies.get(e.id);
    const m = MOVES[e.move];
    this.lastUse = e.move;
    this.using = 500;
    if (!x) return 0;
    const [ax, ay] = foot(e.at);
    const color = TINT[m.fx];
    const big = !!m.once || x.boss;
    let gap = 90;
    if (m.once && x.side === 0) {
      this.on.signature(e.id, e.move);
      play("heroic");
      this.dim = 1.6;
      x.lit();
      this.watch(e.id, 1.2, 640);
      gap += 620;
    } else if (e.move === "oneBlow") {
      // Nothing else happens in that yard until it lands.
      const [cx, cy] = x.chest;
      play("windup");
      this.dim = 2.4;
      this.watch(e.id, 1.35, 900);
      this.motes.burst(50, () => { const a = rand(0, Math.PI * 2); const r = rand(40, 130); return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * 0.6, vx: -Math.cos(a) * r * 1.2, vy: -Math.sin(a) * r * 0.75, life: 800, size: rand(1.5, 3), color: 0xffe6a0, add: true }; });
      this.wait(900, () => {
        x.dir = 1;
        x.attack(30, 0, 520);
        this.wait(150, () => {
          play("heroic");
          this.home();
          this.freeze = 130;
          this.shake = 14;
          if (!this.quiet) this.shine.flare(110);
          this.flourish.slash(ARENA_W / 2, BOARD_Y + (ROWS * TH) / 2, 1, 0xfff0c0, 7, -0.12);
          e.tiles.map(foot).forEach(([tx, ty]) => { this.flourish.slash(tx, ty - 28, 1, 0xffe6a0, 1.9, -0.3); this.shine.spark(tx, ty - 20, 0xffe6a0, 2, 500); });
        });
      });
      return 1130;
    } else if (x.side === 1 && e.move !== "bite") this.say(t(`move.${e.move}`), x.chest[0], x.pos[1] - x.top - 8, 0xffb8a0, 11, 1000);
    const go = () => {
      x.face(ax);
      if (m.melee && e.tiles.length) {
        const [dx, dy] = [ax - x.pos[0], ay - x.pos[1]];
        const far = Math.hypot(dx, dy) || 1;
        x.attack((dx / far) * Math.min(26, far), (dy / far) * Math.min(14, far), 340);
        this.wait(60, () => play("swing"));
      } else x.attack(5 * x.dir, 0, 320);
      const spots = e.tiles.map(foot);
      if (["foe", "ally", "other"].includes(m.aim) && !m.melee && (m.area ?? "one") === "one") this.shoot(x, [ax, ay - 24], color, m.fx === "blades");
      else if (!m.melee || big) this.unleash(m.fx, x, spots, color, big);
      if (["quake"].includes(m.fx) && (m.area || big)) { this.flourish.ring(ax, ay, color, big ? 110 : 54); this.shake = Math.max(this.shake, big ? 8 : 4); }
    };
    if (gap > 90) this.wait(gap - 90, go);
    else go();
    return gap + (m.melee ? 70 : 170);
  }
  private shoot(x: Body, to: [number, number], color: number, arrow: boolean) {
    this.wait(60, () => {
      play(arrow ? "arrow" : "magic");
      const s = new Sprite(Texture.WHITE);
      s.anchor.set(0.5);
      s.tint = color;
      s.width = arrow ? 10 : 6;
      s.height = arrow ? 2 : 6;
      this.over.addChild(s);
      const [cx, cy] = x.chest;
      if (!arrow) this.shine.spark(cx, cy, color, 0.9, 200);
      this.shots.push({ s, from: [cx + x.dir * 14, cy - 4], to, t: 0, ms: 160, arc: arrow ? 12 : 5, trail: arrow ? 0 : color });
    });
  }
  private unleash(fx: Fx, by: Body, spots: [number, number][], color: number, big: boolean) {
    const f = this.flourish;
    const spray = ([x, y]: [number, number], up: number, n = 10) => this.motes.burst(n, () => ({ x: x + rand(-18, 18), y: y + rand(-16, 4), vx: rand(-40, 40), vy: rand(-up, -10), life: rand(350, 900), size: rand(1.5, 3.5), color, add: true }));
    const each = (ms: number, g: (s: [number, number]) => void) => spots.slice(0, 24).forEach((s, i) => this.wait(i * ms, () => g(s)));
    if (big) this.shake = Math.max(this.shake, 8);
    play("cast");
    for (const s of spots.slice(0, 5)) this.shine.spark(s[0], s[1] - 12, color, big ? 2 : 1.6, big ? 480 : 240);
    switch (fx) {
      case "fire": {
        // It starts where it was thrown and runs outwards.
        const far = spots.map((s) => Math.hypot((s[0] - spots[0][0]) / TW, (s[1] - spots[0][1]) / TH));
        spots.slice(0, 24).forEach((s, i) => this.wait(far[i] * 45, () => {
          f.blaze(s[0], s[1], big ? 1.4 : 1);
          this.scorch.rect(s[0] - TW / 2 + 1, s[1] - 20, TW - 2, TH - 2).fill({ color: 0x0c0810, alpha: 0.35 });
          spray(s, 110, 5);
        }));
        break;
      }
      case "ice": each(26, (s) => { f.spikes(s[0], s[1], 0x9cdcff, 5); spray(s, 50, 6); }); break;
      case "roots": each(26, (s) => { f.spikes(s[0], s[1], 0x54743c, 5); spray(s, 50, 5); }); break;
      case "quake": each(20, (s) => f.spikes(s[0], s[1], 0x8c7058, 3)); break;
      case "storm": each(40, (s) => f.bolt(s[0], s[1], color)); break;
      case "bell": [50, 100, 150].forEach((r, i) => this.wait(i * 130, () => f.ring(by.root.x, by.root.y - 14, color, r, 800))); break;
      case "light": each(40, (s) => { f.column(s[0], s[1], color, 20, 800); spray(s, 80, 8); }); break;
      case "shadow": this.dim = Math.max(this.dim, big ? 1.4 : 0.6); each(20, (s) => { spray(s, 70, 8); f.ring(s[0], s[1], color, 24, 420); }); break;
      default: each(45, (s) => f.slash(s[0], s[1] - 24, Math.random() > 0.5 ? 1 : -1, color, big ? 1.7 : 1.1, rand(-1.2, 1.2)));
    }
  }
  private ringAt(b: Body, color: number) {
    const [x, y] = b.chest;
    this.motes.burst(12, (i) => {
      const a = (i / 12) * Math.PI * 2;
      return { x: x + Math.cos(a) * 15, y: y + Math.sin(a) * 22, vx: Math.cos(a) * 7, vy: Math.sin(a) * 7, life: 420, size: 2, color, add: true };
    });
  }
  /** Who is carrying a light, and what else is burning. */
  private glows(real: number, ajar = 0) {
    this.age += real;
    if (ajar && this.way) this.shine.lamp("door", this.way.at[0] + 20, this.way.at[1] - 20, 0xffc478, 0.8 + ajar * 4.6, 0.95 * ajar, 0, true);
    const flick = (i: number) => (this.quiet ? 0 : Math.sin(this.clock / 130 + i * 2) * 0.02);
    const first = this.age < 900 && !this.quiet;
    let n = 0;
    for (const b of this.bodies.values()) {
      if (b.faded) continue;
      const mine = b.side === 0;
      if (b.wicks) { if (!b.dead) this.shine.lamp(`b${b.id}`, b.root.x, b.root.y - 30, 0xffb060, 0.7 + b.hp * 0.45, 0.55 + b.hp * 0.12 + flick(b.id) * 3); continue; }
      const base = (mine ? 0.62 : 0.55) * (b.dead ? 0.25 : b.unseen ? 0.5 : 1);
      const color = b.st.burn && !b.dead ? 0xff9040 : mine ? 0xffcf90 : 0x8498c8;
      this.shine.lamp(`b${b.id}`, b.root.x, b.root.y - b.top * 0.45, color, b.divine ? (b.side === 0 ? 1.7 + b.glory * 1.6 : 1.5) : mine ? 0.95 + b.flame : b.boss ? 0.95 : 0.62, base + (b.aglow ? 0.35 : 0) + flick(b.id), !first ? 0 : mine ? n++ * 90 : 450, b.divine);
    }
    for (const [i, p] of this.pieces) if (p.light) this.shine.lamp(`p${i}`, p.light.x, p.light.y, 0xffa450, 1.25, (0.92 + flick(i) * 3) * this.shine.left);
    (this.burning ?? this.battle).tiles.forEach((tile, i) => { if (tile.fire) this.shine.lamp(`t${i}`, foot(i)[0], foot(i)[1] - 8, 0xff8030, 0.6, (0.5 + flick(i) * 3) * this.shine.left); });
    // The windows of the house, and the fires that are always kept in its yard.
    if (this.follower) this.follower.alpha = (0.75 + flick(7) * 5) * this.shine.left;
    for (const b of this.bodies.values()) if (b.sill && !b.dead && !this.windows) this.shine.lamp(`sill${b.id}`, b.root.x + 6, b.root.y + 2, 0xffb050, 0.75, 0.85 + flick(b.id) * 3);
    if (this.region === "siege" && !this.windows) for (const y of [94, 206]) this.shine.lamp(`w${y}`, 26, y, 0xffb060, 0.8, 0.7 * this.shine.left);
    if (this.pyre) {
      this.caught += real;
      const [x, y] = this.pyre;
      const up = clamp01(this.caught / 1300);
      // It goes up from the bottom, and then everybody can see everybody.
      this.gloom.alpha = 1 - up;
      this.shine.lamp("pyre", x, y - 14 - up * 12, 0xffa04a, 0.8 + up * 4.4, 0.95 * up + flick(3) * 3);
      this.blaze!.alpha = 0.75 * up + flick(5) * 4;
      this.blaze!.scale.set(0.25 + up * 0.75, 0.3 + up * 1.1);
      const high = Math.random();
      for (let k = 0; k < Math.min(8, real / 5); k++) this.air.add({ x: x + rand(-21, 21) * (1.05 - high * 0.8), y: y - high * (10 + up * 38), vx: rand(-4, 4), vy: rand(-64, -24), wave: 5, life: rand(260, 720), size: rand(3, 6.5) * (1.15 - high * 0.6), color: high > 0.5 ? 0xff6a20 : Math.random() > 0.5 ? 0xffb040 : 0xffe49a, add: true });
      if (Math.random() < real / 40) this.motes.add({ x: x + rand(-14, 14), y: y - 44, vx: rand(-22, 22), vy: rand(-80, -40), wave: 12, life: rand(900, 1900), size: 1.6, color: 0xffb050, add: true });
    }
    this.ghosts.forEach((v, i) => {
      v.root.alpha = clamp01(v.root.alpha + (v.going ? -real / 700 : v.root.alpha < 0.85 ? real / 1200 : 0));
      if (v.root.alpha) this.shine.lamp(`g${i}`, v.root.x, v.root.y - 26, 0xffdca0, 0.75, 0.75 * v.root.alpha * this.shine.left);
    });
    this.bars.alpha = Math.min(this.quiet ? 1 : clamp01((this.age - 450) / 300), this.shine.left);
    this.shine.update(real);
  }
  private burning?: Battle;
  private follower?: Sprite;
  private windows?: Graphics;
  /** The wood on the hill, once it has caught, and how long ago that was. */
  private pyre?: [number, number];
  private blaze?: Sprite;
  private caught = 0;
  private weather(dt: number) {
    const often = (ms: number) => Math.random() < dt / ms;
    const ground = (this.burning ??= this.battle);
    ground.tiles.forEach((tile, i) => {
      if (!tile.fire && tile.k !== "brazier") return;
      const [x, y] = foot(i);
      if (often(tile.fire ? 34 : 70)) this.motes.add({ x: x + rand(-17, 17) * (tile.fire ? 1 : 0.6), y: y + (tile.fire ? rand(-10, 5) : -22), vy: rand(-46, -18), wave: 9, life: rand(350, 850), size: rand(2, 3.4), color: Math.random() > 0.45 ? 0xff7a28 : 0xffc050, add: true });
    });
    if (this.quiet) return;
    const x = rand(0, ARENA_W);
    const snow = (ms: number) => { if (often(ms)) this.air.add({ x: x + 30, y: -3, vy: rand(16, 34), vx: rand(-16, -4), wave: 9, life: 14000, size: Math.random() > 0.75 ? 2 : 1, color: 0xe4ecf4, alpha: 0.85 }); };
    switch (this.region) {
      case "wood": snow(80); break;
      case "pass": if (often(30)) this.air.add({ x: x + 50, y: -3, vy: rand(34, 62), vx: rand(-34, -14), wave: 8, life: 7000, size: Math.random() > 0.7 ? 2 : 1, color: 0xffffff }); break;
      case "deep": if (often(140)) this.air.add({ x, y: ARENA_H, vy: rand(-22, -8), wave: 9, life: 9000, size: 2, color: 0x7fe0cc, add: true, alpha: 0.6 }); break;
      default: snow(this.region === "siege" ? 60 : 130);
    }
  }

  update(raw: number) {
    // What the eye does goes on while everything on the board is held.
    const real = raw;
    if (this.freeze > 0) {
      this.freeze -= raw;
      raw *= 0.12;
    }
    // Everything holds its breath, except the snow.
    if (this.asleep) {
      this.dim = 3;
      this.weather(raw);
      this.air.update(raw);
      if (this.opening === undefined) this.night.alpha = Math.min(0.86, this.night.alpha + raw / 900);
      else this.opens(raw);
      return;
    }
    const dt = raw * this.speed * (this.hurried && !this.grave ? 5 : 1);
    this.clock += dt;
    this.using -= dt;
    this.busyFor -= dt;
    let guard = 0;
    while (this.queue.length && this.busyFor <= 0 && guard++ < 40) {
      const { e, b } = this.queue.shift()!;
      this.grave = weighty(e, b);
      // What was hurried was the enemy's turn. How it ended is seen, unless it is pressed again.
      if (e.k === "over") this.hurried = false;
      this.busyFor = this.show(e, b);
      // They do not wait for each other to arrive.
      const next = this.queue[0]?.e;
      if (e.k === "walk" && next?.k === "walk" && next.id !== e.id) this.busyFor = Math.min(this.busyFor, 90);
    }
    if (this.playing && !this.queue.length && this.busyFor <= 0) {
      this.playing = this.hurried = this.grave = false;
      // Whatever wore off without a sound.
      for (const x of this.bodies.values()) { const u = this.battle.units.find((v) => v.id === x.id); if (u) { x.st = { ...u.st }; x.shield = u.shield; x.ward = u.ward; x.maxHp = u.maxHp; x.carried = u.carried ?? 0; if (!x.dead) x.hp = u.hp; } }
      this.laid(this.battle);
      this.hearken(this.battle);
      this.burning = this.battle;
      this.on.still();
    }
    const due = this.later.filter((l) => l.at <= this.clock);
    if (due.length) {
      this.later = this.later.filter((l) => l.at > this.clock);
      due.forEach((l) => l.f());
    }
    this.weather(raw);
    // The last one standing hears it too.
    const standing = this.playing || this.battle.over ? [] : [...this.bodies.values()].filter((b) => b.side === 0 && !b.dead);
    let low = standing.length === 1 && this.battle.units.filter((u) => u.side === 0 && u.who).length > 1;
    const watched = [this.lights.chosen, this.under].map((id) => (id === undefined ? undefined : this.bodies.get(id))).filter((b) => b && !b.dead);
    for (const b of this.bodies.values()) {
      b.veiled = !watched.includes(b) && watched.some((w) => Math.abs(w!.pos[0] - b.pos[0]) < 26 && b.pos[1] - w!.pos[1] > 4 && b.pos[1] - w!.pos[1] < 40);
      if (this.lamps) b.unseen = this.lamps[tileAt(b.pos)] !== "1";
      const was = b.burnt;
      b.update(dt, this.clock, real);
      if (b.burnt !== was) this.motes.burst(b.boss ? 9 : 3, () => ({ x: b.pos[0] + rand(-10, 10), y: b.pos[1] - b.top * (1 - b.burnt / (BURNS + 1)) + rand(-4, 4), vx: rand(-10, 10), vy: rand(-52, -20), wave: 8, life: rand(400, 900), size: 2, color: b.cold ? 0x7fe0cc : 0xff8a34, add: true }));
      if (b.st.burn && !b.dead && Math.random() < dt / 60) this.motes.add({ x: b.chest[0] + rand(-9, 9), y: b.chest[1] + rand(0, 20), vy: rand(-50, -22), life: 480, size: 2, color: 0xff9a3c, add: true });
      if (b.st.poison && !b.dead && Math.random() < dt / 130) this.motes.add({ x: b.chest[0] + rand(-9, 9), y: b.chest[1] + rand(-6, 14), vy: rand(-24, -8), life: 620, size: 2, color: 0x9cd45c });
      if (b.halo) {
        b.halo.alpha = b.dead ? 0 : 0.6 + Math.sin(this.clock / 240) * 0.14;
        if (!b.dead && Math.random() < dt / 70) this.motes.add({ x: b.pos[0] + rand(-15, 15), y: b.pos[1] - rand(0, b.top), vy: rand(-56, -20), wave: 7, life: rand(400, 1000), size: rand(1.5, 2.6), color: b.side ? 0xb8682c : 0xffd070, add: true });
      }
      if (b.faded) b.root.visible = false;
      else b.root.visible = true;
      low ||= b.side === 0 && !b.dead && b.hp < b.maxHp * 0.25;
    }
    if (low && performance.now() > this.beatIn) {
      this.beatIn = performance.now() + 1050;
      play("heartbeat");
    }
    for (const p of this.pieces.values()) if (p.light) p.light.alpha = 0.42 + Math.sin(this.clock / 130 + p.s.x) * 0.05 + Math.sin(this.clock / 47) * 0.03;
    this.drawLights();
    this.glows(real);
    this.flourish.update(dt);
    this.shots = this.shots.filter((s) => {
      s.t += dt / s.ms;
      const p = clamp01(s.t);
      const x = s.from[0] + (s.to[0] - s.from[0]) * p;
      const y = s.from[1] + (s.to[1] - s.from[1]) * p - Math.sin(p * Math.PI) * s.arc;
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
    this.night.alpha = Math.min(0.6, this.dim * 0.55);
    this.shake *= Math.exp(-real / 90);
    this.look2.left -= real;
    const goal = this.look2.left > 0 ? this.look2 : { x: ARENA_W / 2, y: ARENA_H / 2, z: 1 };
    const ease = Math.min(1, real / (this.look2.left > 0 ? 110 : 200));
    for (const k of ["x", "y", "z"] as const) this.cam[k] += (goal[k] - this.cam[k]) * ease;
    const z = this.cam.z < 1.004 ? 1 : this.cam.z;
    const pan = (c: number, size: number) => Math.min(0, Math.max(size * (1 - z), size / 2 - c * z));
    const jolt = this.shake < 0.3 || this.quiet ? 0 : this.shake;
    this.world.scale.set(z);
    if (!jolt) this.kick = undefined;
    const [jx, jy] = this.kick ? this.kick.map((k) => k * Math.cos(this.age / 14)) : [rand(-1, 1), rand(-1, 1) * 0.6];
    this.world.position.set(pan(this.cam.x, ARENA_W) + jx * jolt, pan(this.cam.y, ARENA_H) + jy * jolt);
  }
  /** Everything on the ground that tells you something. */
  private drawLights() {
    const l = this.lights;
    const g = this.grid.clear();
    const beat = 0.5 + Math.sin(performance.now() / 260) * 0.5;
    const box = (i: number, color: number, fill: number, edge: number) => {
      const [x, y] = [BOARD_X + xOf(i) * TW, BOARD_Y + yOf(i) * TH];
      g.rect(x + 1, y + 1, TW - 2, TH - 2).fill({ color, alpha: fill });
      if (edge) g.rect(x + 1.5, y + 1.5, TW - 3, TH - 3).stroke({ color, width: 1, alpha: edge });
    };
    for (const i of l.marked ?? []) {
      box(i, 0xff4c34, 0.3 + beat * 0.18, 1);
      const [x, y] = [BOARD_X + xOf(i) * TW, BOARD_Y + yOf(i) * TH];
      for (let k = 0; k < 4; k++) g.moveTo(x + 4 + k * 12, y + TH - 4).lineTo(x + 4 + k * 12 + 8, y + 4);
      g.stroke({ color: 0xff6a48, width: 1, alpha: 0.35 });
    }
    for (const i of l.walk ?? []) box(i, 0x8cc4ff, 0.3, 0.75);
    for (const i of l.scope ?? []) box(i, 0xe8dcc8, 0.1, 0.28);
    for (const i of l.aim ?? []) box(i, l.kind === "help" ? 0x9ce08c : 0xffb040, 0.16 + beat * 0.1, 0.85);
    for (const i of l.area ?? []) box(i, l.kind === "help" ? 0x9ce08c : 0xffc860, 0.42, 1);
    if (l.rings) {
      const { safe, now } = l.rings;
      if (now) for (let i = 0; i < TILES; i++) if (!safe.includes(i)) box(i, 0xff4c34, 0.1 + beat * 0.06, 0);
      for (const i of safe) {
        const [x, y] = foot(i);
        g.ellipse(x, y - 2, 25, 11).fill({ color: 0xfff0c0, alpha: 0.2 + beat * 0.12 }).stroke({ color: 0xfff0c0, width: 2.5, alpha: 1 });
        g.ellipse(x, y - 2, 19, 7.5).stroke({ color: 0xfff0c0, width: 1, alpha: 0.6 });
      }
    }
    if (l.path?.length) {
      const pts = l.path.map(foot);
      g.moveTo(...pts[0]);
      for (const p of pts.slice(1)) g.lineTo(...p);
      g.stroke({ color: 0xd8ecff, width: 2.5, alpha: 0.85 });
      g.circle(...pts.at(-1)!, 3).fill(0xd8ecff);
    }
    // Four corners round whoever can be struck from here: seen from across the board, and not taken for ground.
    for (const i of l.prey ?? []) {
      const [x, y, w, h] = [BOARD_X + xOf(i) * TW + 2, BOARD_Y + yOf(i) * TH + 2, TW - 4, TH - 4];
      for (const [cx, cy, dx, dy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) g.moveTo(cx + dx * 11, cy).lineTo(cx, cy).lineTo(cx, cy + dy * 8);
      g.stroke({ color: 0xffa040, width: 2.5, alpha: 0.75 + beat * 0.25 });
    }
    if (l.hover !== undefined) box(l.hover, 0xffffff, 0.08, 0.7);
    const me = l.chosen === undefined ? undefined : this.bodies.get(l.chosen);
    if (me && !me.dead) g.ellipse(me.pos[0], me.pos[1], 18, 7).stroke({ color: 0xffe6a0, width: 2, alpha: 0.7 + beat * 0.3 });
    // Feet planted: a bracket on either side of them, until they step.
    for (const id of l.set ?? []) {
      const b = this.bodies.get(id);
      if (!b || b.dead || b.moving) continue;
      const [x, y] = b.pos;
      for (const d of [-1, 1]) g.moveTo(x + d * 17, y - 6).lineTo(x + d * 22, y - 1).lineTo(x + d * 17, y + 4);
      g.stroke({ color: 0xffd890, width: 2, alpha: 0.95 });
    }
    const s = this.lines.clear();
    if (this.playing) return;
    for (const { from, to, loud } of l.lines ?? []) {
      const [a, b] = [this.bodies.get(from), this.bodies.get(to)];
      if (!a || !b || a.dead || b.dead) continue;
      const [x0, y0, x1, y1] = [a.pos[0], a.pos[1] - 4, b.pos[0], b.pos[1] - 4];
      const lift = 12 + Math.hypot(x1 - x0, y1 - y0) * 0.12;
      const at = (p: number): [number, number] => [x0 + (x1 - x0) * p, y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * lift];
      const n = Math.max(6, Math.round(Math.hypot(x1 - x0, y1 - y0) / 7));
      const run = (performance.now() / 900) % 1;
      for (let i = 0; i < n; i++) {
        const [x, y] = at(clamp01((i + run) / n));
        s.rect(Math.round(x) - 1, Math.round(y) - 1, 2, 2);
      }
      s.fill({ color: 0xff5a3c, alpha: loud ? 0.95 : 0.4 });
      if (loud) {
        const [hx, hy] = at(0.93);
        s.poly([hx - 3, hy - 4, hx + 3, hy - 4, hx, hy + 2]).fill(0xff5a3c);
      }
    }
  }
  unitName = (id: number) => unit(this.battle, id)?.name;
  destroy() {
    this.later = [];
    if (this.gloom.texture !== Texture.EMPTY) this.gloom.texture.destroy(true);
    this.root.destroy({ children: true });
  }
}
