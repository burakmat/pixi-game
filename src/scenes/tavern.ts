import { COMPANY } from "../content/company";
import { muses } from "../screens/say";
import type { StaffId } from "../content/staff";
import { here as inHouse } from "../rules/company";
import { Container, Graphics, Sprite, Texture } from "pixi.js";
import { LONG_NIGHT } from "../content/world";
import { amid, fill, list, t } from "../locale";
import { TROPHY } from "../content/guild";
import { adventurerFigure, DOLL_H, DOLL_W, overTheFire, type Figure } from "../pixel/doll";
import { cat, plainTable, plainTavern, roundTable } from "../pixel/furniture";
import { Px } from "../pixel/px";
import { fire } from "../pixel/scenery";
import { bannerPx, icon } from "../pixel/icons";
import { frost } from "../pixel/scenery";
import { weaponPx } from "../pixel/weapons";
import { flame, isOpen } from "../rules/story";
import { emberMax } from "../rules/guild";
import { friendsIn } from "../rules/keeper";
import { isKeeper, maxHp } from "../rules/people";
import { atFire } from "../rules/lodge";
import type { Adventurer, Game, RegionId } from "../rules/types";
import { Motes } from "./motes";
import { artTexture, glow, tex } from "./pix";
import { calm, H, rand, W, type Scene } from "./stage";
import { Ways, type P } from "./ways";

export const FIRE: P = [530, 132];
export const DOOR: P = [741, 168];
const COLUMNS = [520, 690, 858];
const ROWS = [246, 372];
/** Two behind each table, so the table hides their legs and they read as sitting. */
const SEATS = ROWS.flatMap((y) => COLUMNS.flatMap((x) => [{ x: x + 27, y: y + 13, row: y }, { x: x + 71, y: y + 13, row: y }]));
const SEAT_ORDER = [2, 3, 0, 1, 4, 5, 8, 9, 6, 7, 10, 11];
/** A shelf under the banners, for the cups of those who will not be wanting them. */
export const SHELF = { x: 270, y: 142, w: 154, holds: 9 };
/** Nailed up on both sides of the chimney. */
const NAILS: P[] = [[446, 76], [614, 76], [470, 76], [592, 76], [446, 102], [614, 102], [470, 102], [592, 102]];
/** What each step of a room adds to what can be seen from the fire. */
const ROOMS: [room: "forge" | "shrine" | "yard" | "tower" | "bar", kind: string, step: number, at: P, scale: number][] = [
  ["forge", "forge", 1, [454, 172], 2], ["forge", "sword", 2, [484, 170], 1], ["forge", "hammer", 3, [428, 172], 1],
  ["shrine", "shrine", 1, [628, 172], 2], ["shrine", "shrine", 2, [654, 172], 1], ["shrine", "shrine", 3, [672, 172], 1],
  ["yard", "yard", 1, [286, 206], 2], ["yard", "yard", 2, [326, 196], 2], ["yard", "yard", 3, [246, 196], 2],
  ["tower", "bell", 1, [682, 150], 1],
  ["bar", "bottle", 1, [66, 356], 1], ["bar", "bottle", 2, [84, 354], 1], ["bar", "bottle", 3, [102, 356], 1],
];
/** What they go on talking about for some days. */
const TOLD = ["boss", "lost", "reclaimed", "sits", "named", "freed"];
/** Those who were not killed, or not like anybody else. */
const UNSAID = ["lucan", "chosen", "fourFaces", "choir", "her", "fear", "you"];
/** Where the old friends stand. Kirel has his back to a wall, and can see the door. */
const POSTS: Record<StaffId, P> = { aeris: [150, 318], kirel: [812, 194], braneth: [598, 196], mavren: [398, 198], solira: [330, 244] };
/** From the fire to the door and out: where you have trodden, since the leg. One more print for every ember out of the fire, and three for every time you said it. */
const TRAIL: P[] = [[738, 184], [722, 194], [704, 200], [688, 208], [668, 209], [650, 212], [630, 211], [612, 208], [596, 204], [580, 200], [566, 194], [554, 187]];
const STRANGERS: P[] = [[262, 322], [334, 322], [262, 398], [334, 398]];

/** Nobody walks through a table. */
export const WAYS = new Ways([52, 176, 972, 452], [
  ...ROWS.flatMap((y) => COLUMNS.map((x): [number, number, number, number] => [x - 4, y + 4, x + 102, y + 64])),
  ...STRANGERS.map(([x, y]): [number, number, number, number] => [x - 27, y - 14, x + 27, y + 14]),
  [0, 330, 214, 440],
]);
/** Where you stand to look at each of the things in the room. */
const STANDS: Record<string, P> = { board: [150, 190], bar: [232, 330], book: [908, 190], hall: [530, 186] };
const KEYS: Record<string, string> = { a: "left", d: "right", w: "up", s: "down", arrowleft: "left", arrowright: "right", arrowup: "up", arrowdown: "down" };
const START: P = [470, 214];
const REACH = 46;

/** People are drawn bigger than the furniture was. This brings a human to the height of the bar door. */
const SIZE = 0.8;
/** How high over the floor somebody's head is, hat and all. */
const heights = new Map<string, number>();

/** Dead a week or more. */
const shelved = (g: Game) => g.fallen.filter((f) => f.cause !== "left" && f.day > 0 && g.day - f.day >= 7);

export class Walker {
  readonly tall: number;
  readonly root = new Container();
  private body: Sprite;
  private path: P[] = [];
  private then?: () => void;
  private stride = 0;
  private breath = Math.random() * 9;
  pace = 78;
  seated = true;
  gone = false;

  constructor(readonly who: Pick<Adventurer, "id" | "look" | "race" | "cls" | "name"> & { gear?: Adventurer["gear"] }, key: string, at: P, pick: () => void, hover: (on: boolean) => void) {
    const f = () => adventurerFigure(who);
    this.still = tex(`doll:${key}`, () => f().body);
    this.stepping = tex(`dollstep:${key}`, () => f().step);
    if (!heights.has(key)) heights.set(key, (DOLL_H - f().body.bounds().y) * SIZE);
    this.tall = heights.get(key)!;
    const shadow = new Graphics().ellipse(0, 0, 14, 4).fill({ color: 0x000000, alpha: 0.35 });
    this.body = new Sprite(this.still);
    this.body.anchor.set(0.5, 1);
    this.body.scale.set(SIZE);
    this.root.addChild(shadow, this.body);
    this.root.position.set(...at);
    this.root.zIndex = at[1];
    this.root.eventMode = "static";
    this.root.cursor = "pointer";
    this.root.hitArea = { contains: (x, y) => Math.abs(x) < 17 && y < 2 && y > -this.tall };
    this.root.on("pointertap", pick);
    this.root.on("pointerover", () => { this.body.tint = 0xffe2b0; hover(true); });
    this.root.on("pointerout", () => { this.body.tint = 0xffffff; hover(false); });
  }
  private still: Texture;
  private stepping: Texture;
  face(dir: 1 | -1) {
    this.body.scale.x = dir * SIZE;
    this.carry();
  }
  /** Nobody has anything in their hands in here. This is for the one time that somebody does. */
  private arm?: { s: Sprite; at: P };
  hold(f: Figure, key: string) {
    const s = new Sprite(tex(`w:${key}`, () => f.weapon!));
    s.anchor.set(f.grip[0] / f.weapon!.w, f.grip[1] / f.weapon!.h);
    this.arm = { s, at: [(f.hand[0] - f.body.w / 2) * SIZE, (f.hand[1] - f.body.h) * SIZE] };
    this.still = tex(`doll:${key}`, () => f.body);
    this.stepping = tex(`dollstep:${key}`, () => f.step);
    this.root.addChild(s);
    this.carry();
  }
  private carry() {
    if (!this.arm) return;
    const { s, at } = this.arm;
    const dir = Math.sign(this.body.scale.x);
    s.scale.set(dir * SIZE, SIZE);
    s.position.set(dir * at[0], at[1] + this.body.y);
  }
  /** Under somebody's own hand, a step at a time. */
  drive(dx: number, dy: number, dt: number) {
    this.path = [];
    this.then = undefined;
    const go = (dt / 1000) * this.pace;
    const n = Math.hypot(dx, dy) || 1;
    if (dx) this.face(dx > 0 ? 1 : -1);
    this.root.position.set(...WAYS.slide([this.root.x, this.root.y], (dx / n) * go, (dy / n) * go * 0.8));
    this.root.zIndex = this.root.y;
    this.driven = true;
  }
  private driven = false;
  stop() {
    this.path = [];
    this.then = undefined;
  }
  walk(path: P[], then?: () => void) {
    this.path = path;
    this.then = then;
    this.seated = false;
  }
  update(dt: number) {
    const next = this.path[0];
    if (this.driven) {
      this.driven = false;
      this.stride += dt;
      this.pose();
      return;
    }
    if (!next) {
      this.breath += dt / 1000;
      this.body.y = Math.round(Math.sin(this.breath * 1.8) * 0.6);
      this.body.texture = this.still;
      this.carry();
      return;
    }
    const dx = next[0] - this.root.x;
    const dy = next[1] - this.root.y;
    const far = Math.hypot(dx, dy);
    const go = (dt / 1000) * this.pace;
    if (Math.abs(dx) > 1) this.face(dx > 0 ? 1 : -1);
    if (far <= go) {
      this.root.position.set(...next);
      this.path.shift();
      if (!this.path.length) {
        const f = this.then;
        this.then = undefined;
        f?.();
        // Reaching the door ends in being taken off the floor.
        if (this.root.destroyed) return;
      }
    } else this.root.position.set(this.root.x + (dx / far) * go, this.root.y + (dy / far) * go);
    this.stride += dt;
    this.pose();
    this.root.zIndex = this.root.y;
  }
  private pose() {
    const up = Math.floor(this.stride / (10400 / this.pace)) % 2;
    this.body.texture = up ? this.stepping : this.still;
    this.body.y = up ? -2 : 0;
    this.carry();
  }
  get busy() {
    return this.path.length > 0;
  }
}

export interface Tag {
  x: number;
  y: number;
  text: string;
  /** Close enough to speak to without the mouse. */
  key?: boolean;
  /** It is a place, and not a person, and there is a sign over it as well. */
  place?: string;
}
export interface Bubble {
  x: number;
  y: number;
  text: string;
  id: number;
}

/** The hall. It is always there behind the menus, and it shows who is home, who left and how late it is. */
export class Tavern implements Scene {
  readonly root = new Container();
  protected room = new Container();
  protected floor = new Container();
  protected lights = new Container();
  protected motes = new Motes(140);
  private people = new Map<string, Walker>();
  private strangers = new Map<string, Walker>();
  protected fireGlow: Sprite;
  protected gloom: Graphics;
  private kindled = 0;
  protected friends = new Map<string, Walker>();
  protected prints = new Container();
  protected rime: Sprite;
  private cold: Sprite;
  protected shade: Graphics;
  protected dark: Graphics;
  private sleeping = 0;
  private wantSleep = 0;
  protected mantle = new Container();
  protected sword?: Sprite;
  /** The one the player is. */
  protected you?: Walker;
  protected held = new Set<string>();
  protected nearest?: string;
  private view = { x: W / 2, y: H / 2, z: 1 };
  private wantView = { x: W / 2, y: H / 2, z: 1 };
  private catSprite?: Sprite;
  protected game?: Game;
  protected clock = 0;
  private nextBark = 3500;
  private nextStroll = 9000;
  private seats = new Map<string, number>();
  protected cups: Sprite[] = [];
  private banners = new Container();
  protected shelf = new Container();
  protected get quiet() { return calm(); }
  protected ended = false;

  constructor(private on: { light(): void; pick(id: string): void; stranger(id: string): void; bubble(b: Bubble | undefined): void; open(panel: string): void; name(n: Tag | undefined): void }) {
    this.floor.sortableChildren = true;
    this.shade = new Graphics().rect(0, 0, W, H).fill(0xffffff);
    this.shade.blendMode = "multiply";
    this.shade.tint = 0xb9a3a0;
    this.fireGlow = this.light(FIRE[0], FIRE[1] + 30, 0xff8a34, 3.4, 0.6);
    this.light(FIRE[0], FIRE[1], 0xffc070, 1, 0.6);
    this.light(146, 372, 0xffa850, 1.5, 0.3);
    this.cold = this.light(DOOR[0], DOOR[1] - 30, 0x5fd8c4, 1.5, 0);
    this.dark = new Graphics().rect(0, 0, W, H).fill(0x070512);
    this.dark.alpha = 0;
    this.rime = new Sprite(tex("frost", frost));
    this.rime.scale.set(2);
    this.rime.alpha = 0;
    this.gloom = new Graphics().rect(0, 0, W, H).fill(0x06050f);
    this.gloom.eventMode = "none";
    this.root.addChild(this.room, this.shelf, this.banners, this.mantle, this.prints, this.floor, this.shade, this.rime, this.gloom, this.lights, this.motes.root, this.dark);
    this.furnish();
    // Point at the floor, and you go there.
    const ground = new Container();
    ground.eventMode = "static";
    ground.hitArea = { contains: () => true };
    this.root.addChildAt(ground, 0);
    ground.on("pointertap", (e) => {
      if (!this.you || this.you.gone || !this.awake) return;
      const p = this.root.toLocal(e.global);
      if (p.y > 168) this.you.walk(WAYS.path([this.you.root.x, this.you.root.y], [p.x, p.y]));
    });
    // For tools/hall.ts, which cannot see who is sitting where.
    if (import.meta.env.DEV) Object.assign(window, { hall: { people: () => [...this.people, ...this.strangers, ...this.friends, ...(this.you ? [["you", this.you] as const] : [])].filter(([, w]) => !w.gone).map(([id, w]) => ({ id, x: w.root.x, y: w.root.y, seated: w.seated })) } });
    addEventListener("keydown", this.press);
    addEventListener("keyup", this.release);
    addEventListener("blur", this.letGo);
  }
  /** The room listens to keys only while nothing else is open. */
  awake = false;
  protected press = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey || !this.awake || e.target instanceof HTMLInputElement) return;
    const k = KEYS[e.key.toLowerCase()];
    if (k) { this.held.add(k); e.preventDefault(); }
    else if (e.key.toLowerCase() === "e" && !e.repeat && this.nearest) this.visit(this.nearest);
  };
  private release = (e: KeyboardEvent) => void this.held.delete(KEYS[e.key.toLowerCase()]);
  private letGo = () => this.held.clear();

  /** Go over to somebody, and speak to them when you get there. */
  private visit(id: string) {
    const w = this.whois(id);
    const there = () => {
      if (w) this.you?.face(w.root.x > this.you.root.x ? 1 : -1);
      if (id in STANDS) this.on.open(id);
      else if (this.strangers.has(id)) this.on.stranger(id);
      else if (w && !w.gone) this.on.pick(id);
    };
    this.on.name(undefined);
    if (!this.you || this.you.gone) return there();
    const to = this.spot(id);
    if (!to) return;
    if (Math.hypot(to[0] - this.you.root.x, to[1] - this.you.root.y) < 14) return there();
    this.you.walk(WAYS.path([this.you.root.x, this.you.root.y], to), there);
  }
  private whois = (id: string) => this.friends.get(id) ?? this.people.get(id) ?? this.strangers.get(id);
  private spot(id: string): P | undefined {
    if (id in STANDS) return STANDS[id];
    const f = this.friends.get(id);
    if (f) return id === "aeris" ? STANDS.bar : [f.root.x + (f.root.x > 700 ? -38 : 38), f.root.y + 6];
    const s = this.strangers.get(id);
    if (s) return [s.root.x + (s.root.x < 300 ? -36 : 38), s.root.y + 6];
    const w = this.people.get(id);
    if (!w) return undefined;
    const seat = this.seats.get(id);
    // At a table you come round to their end of it.
    return w.seated && seat !== undefined ? [w.root.x + (seat % 2 ? 42 : -40), w.root.y + 6] : [w.root.x - 34, w.root.y + 4];
  }
  protected watch(dt: number): void {
    const you = this.you;
    if (!you || you.gone) return;
    if (!this.awake) this.held.clear();
    const dx = +this.held.has("right") - +this.held.has("left");
    const dy = +this.held.has("down") - +this.held.has("up");
    if (dx || dy) you.drive(dx, dy, dt);
    you.update(dt);
    if (!this.awake) return void (this.nearest = undefined);
    let best: string | undefined;
    let far = REACH;
    for (const id of [...this.people.keys(), ...this.strangers.keys(), ...this.friends.keys(), ...Object.keys(STANDS)]) {
      const p = this.spot(id);
      const d = p ? Math.hypot(p[0] - you.root.x, p[1] - you.root.y) + (id in STANDS ? 8 : 0) : Infinity;
      if (d < far) [best, far] = [id, d];
    }
    if (best === this.nearest) return;
    this.nearest = best;
    const w = best ? this.whois(best) : undefined;
    this.on.name(w ? { x: w.root.x, y: w.root.y - w.tall - 4, text: w.who.name, key: true } : best ? { x: STANDS[best][0], y: STANDS[best][1] - you.tall - 6, text: t(`ui.${best}`), key: true, place: best } : undefined);
  }
  /** Close in on somebody while you talk to them. */
  attend(panel: string | undefined, id?: string) {
    const w = panel === "talk" && id ? this.whois(id) : undefined;
    this.wantView = w ? { x: w.root.x, y: w.root.y + 28, z: 2 } : { x: W / 2, y: H / 2, z: 1 };
    if (panel && panel in STANDS && this.you && !this.you.gone) this.you.walk(WAYS.path([this.you.root.x, this.you.root.y], STANDS[panel]), () => this.you?.face(panel === "board" || panel === "bar" ? -1 : 1));
  }

  protected light(x: number, y: number, color: number, scale: number, alpha: number) {
    const s = new Sprite(glow());
    s.anchor.set(0.5);
    s.position.set(x, y);
    s.tint = color;
    s.scale.set(scale);
    s.alpha = alpha;
    s.blendMode = "add";
    s.eventMode = "none";
    this.lights.addChild(s);
    return s;
  }

  private async furnish() {
    const names = ["room", "notice-board", "fireplace", "door", "bookshelf", "cupboard", "bar", "table", "candle", "mug"];
    const [room, ...rest] = await Promise.all(names.map((n) => artTexture(`tavern/${n}.png`)));
    if (this.ended) return;
    const [table, candle, mug] = rest.splice(-3);
    if (room) {
      this.room.addChild(new Sprite(room));
      // The room picture has a white seam where wall meets floor. A skirting board covers it.
      this.room.addChild(new Graphics().rect(36, 153, 954, 9).fill(0x2c211f).rect(36, 153, 954, 2).fill(0x4b3a34).rect(36, 162, 954, 3).fill({ color: 0x000000, alpha: 0.25 }));
      for (const t of rest) if (t) this.room.addChild(new Sprite(t));
    } else {
      const s = new Sprite(tex("plain-tavern", plainTavern));
      s.scale.set(2);
      const f = new Sprite(tex("hearth-fire", () => { const p = new Px(26, 30); fire(p, 12, 28, 10); return p; }));
      f.anchor.set(0.5, 1);
      f.scale.set(2);
      f.position.set(FIRE[0] + 2, 160);
      this.room.addChild(s, f);
    }
    const board = new Graphics();
    // Chalk marks: something is always written up.
    for (const [x, y, w] of [[76, 72, 46], [76, 84, 62], [76, 96, 38], [150, 72, 52], [150, 84, 30], [150, 96, 56], [76, 112, 124]]) board.rect(x, y, w, 2).fill({ color: 0xd8dcd0, alpha: 0.3 });
    this.room.addChild(board);

    const top = table ?? tex("plain-table", plainTable);
    ROWS.forEach((y, r) => COLUMNS.forEach((x, c) => {
      const box = new Container();
      box.zIndex = y + 60;
      box.position.set(x, y);
      box.addChild(new Graphics().ellipse(49, 60, 46, 6).fill({ color: 0x000000, alpha: 0.28 }), new Sprite(top));
      if (mug) {
        const m = new Sprite(mug);
        m.position.set(-718 + 22 + c * 9, -388 + 12 + r * 6);
        box.addChild(m);
      }
      if (candle && (r + c) % 2 === 0) {
        const s = new Sprite(candle);
        s.position.set(-747 + 46, -372 - 14);
        box.addChild(s);
        this.light(x + 49, y - 8, 0xffb050, 0.85, 0.5);
      }
      this.floor.addChild(box);
    }));
    for (const [x, y] of STRANGERS) {
      const s = new Sprite(tex("round-table", roundTable));
      s.position.set(x - 24, y - 17);
      s.zIndex = y + 10;
      this.floor.addChild(s);
    }
  }

  /** Bring the room in line with the game: people come and go, they never just blink. */
  sync(g: Game) {
    const first = !this.game;
    this.game = g;
    if (first && g.flags.lit) this.kindled = 1;
    this.house(g);
    this.yourself(g, first);
    const home = g.roster.filter((a) => !a.questId && !isKeeper(a));
    for (const [id, w] of this.people) {
      if (w.gone || home.some((a) => a.id === id)) continue;
      w.gone = true;
      this.seats.delete(id);
      w.walk(this.route([w.root.x, w.root.y], DOOR), () => this.drop(this.people, id));
    }
    let late = 0;
    // Whoever walks beside somebody sits beside them, if there is room.
    const free = (n: number) => ![...this.seats.values()].includes(n);
    const place = (a: Adventurer) => {
      const by = a.beside && this.seats.get(a.beside);
      if (by !== undefined && by !== "" && free(by ^ 1)) return by ^ 1;
      const pair = a.beside && home.some((b) => b.id === a.beside && !this.seats.has(b.id));
      return (pair ? SEAT_ORDER.find((s) => free(s) && free(s ^ 1)) : undefined) ?? SEAT_ORDER.find(free);
    };
    for (const a of home) {
      const old = this.people.get(a.id);
      if (old && !old.gone) continue;
      if (old) this.drop(this.people, a.id);
      const n = place(a);
      if (n === undefined) continue;
      this.seats.set(a.id, n);
      const s = SEATS[n];
      const w = this.person(a, first ? [s.x, s.y] : DOOR, () => this.visit(a.id));
      this.people.set(a.id, w);
      if (!first) {
        w.seated = false;
        w.root.visible = false;
        setTimeout(() => {
          if (w.root.destroyed) return;
          w.root.visible = true;
          w.walk(this.route(DOOR, [s.x, s.y]), () => (w.seated = true));
        }, late++ * 450 + 300);
      }
    }
    // Nobody sits there for a while. Somebody has washed the cup, and put it back upside down.
    for (const c of this.cups.splice(0)) c.destroy();
    const taken = [...this.seats.values()];
    g.fallen.filter((f) => f.cause === "battle" && f.day > 0 && g.day - f.day < 7).slice(-3).forEach((_, i) => {
      const n = SEAT_ORDER.filter((s) => !taken.includes(s))[i];
      if (n === undefined) return;
      const s = new Sprite(tex("i:cup", () => icon("cup")));
      s.anchor.set(0.5);
      s.scale.set(0.9, -0.9);
      s.position.set(SEATS[n].x, SEATS[n].row + 24);
      s.zIndex = SEATS[n].row + 61;
      this.floor.addChild(s);
      this.cups.push(s);
    });
    // After a week it goes up on the shelf with the others, and nobody drinks from those.
    this.shelf.removeChildren().forEach((c) => c.destroy());
    const gone = shelved(g).slice(-SHELF.holds);
    if (gone.length) this.shelf.addChild(new Graphics().rect(SHELF.x, SHELF.y, SHELF.w, 4).fill(0x5a3c28).rect(SHELF.x, SHELF.y + 4, SHELF.w, 2).fill(0x2a1a16));
    gone.forEach((f, i) => {
      const s = new Sprite(tex("i:cup", () => icon("cup")));
      s.anchor.set(0.5, 0.12);
      s.scale.set(0.6, -0.6);
      s.position.set(SHELF.x + 12 + i * 16, SHELF.y - 1);
      s.tint = 0xb0a8a0;
      s.eventMode = "static";
      s.on("pointerover", () => this.on.name({ x: s.x, y: s.y - 18, text: f.who.name }));
      s.on("pointerout", () => this.on.name(undefined));
      this.shelf.addChild(s);
    });
    for (const [id] of this.strangers) if (!g.candidates.some((c) => c.id === id)) this.drop(this.strangers, id);
    g.candidates.forEach((c) => {
      if (this.strangers.has(c.id)) return;
      const spot = STRANGERS.find((s) => ![...this.strangers.values()].some((w) => w.root.x === s[0] && w.root.y === s[1]));
      if (!spot) return;
      const w = this.person(c, spot, () => this.visit(c.id));
      this.strangers.set(c.id, w);
    });

    this.mantle.removeChildren();
    const max = emberMax(g);
    for (let i = 0; i < max; i++) {
      const lit = i < g.embers;
      const s = new Sprite(tex(lit ? "i:ember" : "i:emberOut", () => icon(lit ? "ember" : "emberOut")));
      s.anchor.set(0.5, 1);
      s.scale.set(1);
      s.position.set(FIRE[0] + (i - (max - 1) / 2) * 21, 60);
      this.mantle.addChild(s);
    }
    // Kirel hung it there on the first day. It is a thing on a wall: nothing to press, and it has no name to read.
    if (isOpen(g, "board")) {
      const s = new Sprite(tex("your-sword", () => weaponPx(overTheFire).px));
      s.anchor.set(26 / 64, 53 / 116);
      s.rotation = Math.PI / 2;
      s.scale.set(1.5);
      s.position.set(FIRE[0], 71);
      this.sword = s;
      const nails = new Graphics();
      for (const x of [-26, 20]) nails.rect(FIRE[0] + x, 74, 3, 4).fill(0x1a1416).rect(FIRE[0] + x, 74, 3, 1).fill(0x6a5a50);
      this.mantle.addChild(s, nails);
    }
    // What you hang and build shows up in the room.
    this.banners.removeChildren();
    g.hung.forEach((b, i) => {
      const s = new Sprite(tex(`b:${b}`, () => bannerPx(b)));
      s.anchor.set(0.5, 0);
      s.position.set([282, 346, 410, 656][i] ?? 656, 62);
      this.banners.addChild(s);
    });
    for (const [room, kind, step, at, scale] of ROOMS) {
      if (g.rooms[room] < step) continue;
      const s = new Sprite(tex(`i:${kind}`, () => icon(kind)));
      s.anchor.set(0.5, 1);
      s.scale.set(scale);
      s.position.set(...at);
      this.banners.addChild(s);
    }
    g.trophies?.forEach((k, i) => {
      const at = NAILS[i];
      if (!at) return;
      const s = new Sprite(tex(`i:${TROPHY[k].icon}`, () => icon(TROPHY[k].icon)));
      s.anchor.set(0.5, 0);
      s.position.set(...at);
      s.eventMode = "static";
      s.on("pointerover", () => this.on.name({ x: s.x, y: s.y - 2, text: t(`trophy.${k}`) }));
      s.on("pointerout", () => this.on.name(undefined));
      this.banners.addChild(s);
    });
    const late01 = g.day / LONG_NIGHT;
    // From candle-warm to moon-cold as the nights go by.
    const mix = (a: number, b: number) => Math.round(a + (b - a) * late01);
    this.shade.tint = (mix(196, 112) << 16) | (mix(170, 112) << 8) | mix(164, 150);
    this.cold.alpha = 0.55 * late01 ** 2;
    this.rime.alpha = Math.max(0, late01 - 0.3) * 1.15;
    if (g.flags.cat && !this.catSprite) {
      this.catSprite = new Sprite(tex("cat", () => cat(true)));
      this.catSprite.position.set(580, 172);
      this.catSprite.zIndex = 190;
      this.floor.addChild(this.catSprite);
    }
  }
  /** You, wherever you had got to. Your coat and what you carry change with the game. */
  private yourself(g: Game, first: boolean) {
    const a = g.roster.find(isKeeper);
    const old = this.you;
    const at: P = old && !old.gone ? [old.root.x, old.root.y] : first ? START : DOOR;
    if (!a || a.questId) {
      if (old && !old.gone) {
        old.gone = true;
        old.walk(WAYS.path(at, [DOOR[0], DOOR[1] + 10]), () => { old.root.destroy({ children: true }); if (this.you === old) this.you = undefined; });
      }
      return;
    }
    const key = `${a.look}:${a.race}:${a.gear.weapon?.tier ?? 0}`;
    if (old && !old.gone && this.youKey === key) return;
    if (old && !old.root.destroyed) old.root.destroy({ children: true });
    this.youKey = key;
    const w = this.person(a, at, () => this.on.pick(a.id));
    w.pace = 215;
    w.face(1);
    this.you = w;
    if (!old && !first || old?.gone) w.walk(WAYS.path(DOOR, START));
  }
  private youKey = "";
  /** The old friends, and what your bad leg leaves on the floor. */
  private house(g: Game) {
    const home: string[] = inHouse(g);
    for (const id of [...this.friends.keys()]) if (!home.includes(id)) this.drop(this.friends, id);
    for (const id of inHouse(g)) {
      // Nobody is standing about before there is a fire to stand by.
      if (!g.flags.lit || this.friends.has(id)) continue;
      const who = { ...COMPANY[id], id };
      const w = new Walker(who, id, POSTS[id], () => this.visit(id), (on) => this.on.name(on && !w.busy ? { x: w.root.x, y: w.root.y - w.tall - 4, text: who.name } : undefined));
      w.face(POSTS[id][0] > 700 ? -1 : 1);
      this.friends.set(id, w);
      this.floor.addChild(w.root);
    }
    this.prints.removeChildren();
    TRAIL.slice(0, Math.round(flame(g) * 3)).forEach(([x, y], i) => {
      const n = new Graphics().ellipse(0, 0, 4.5, 2.2).fill({ color: 0x0c080c, alpha: 0.8 }).ellipse(-5.5, 0, 1.8, 1.4).fill({ color: 0x0c080c, alpha: 0.8 }).ellipse(0.5, -0.4, 2, 0.7).fill({ color: 0xff9a44, alpha: 0.5 });
      n.position.set(x, y + (i % 2 ? 4 : -3));
      n.rotation = 0.15;
      this.prints.addChild(n);
    });
  }
  private person(a: Adventurer, at: P, pick: () => void) {
    const key = `${a.look}:${a.race}:${a.cls}:${a.gear.weapon?.base ?? ""}:${a.gear.weapon?.tier ?? 0}`;
    const w = new Walker(a, key, at, pick, (on) => this.on.name(on && !w.busy ? { x: w.root.x, y: w.root.y - w.tall - 4, text: a.name } : undefined));
    w.face(Math.random() > 0.5 ? 1 : -1);
    this.floor.addChild(w.root);
    return w;
  }
  private drop(from: Map<string, Walker>, id: string) {
    const w = from.get(id);
    if (!w) return;
    from.delete(id);
    this.on.name(undefined);
    w.root.destroy({ children: true });
  }
  /** Aisles run above each row of tables and between the columns. */
  private route(a: P, b: P): P[] {
    const aisle = (p: P) => (p[1] < 200 ? 206 : p[1] < 330 ? 212 : 336);
    const [ya, yb] = [aisle(a), aisle(b)];
    const gap = Math.abs((a[0] + b[0]) / 2 - 654) < Math.abs((a[0] + b[0]) / 2 - 823) ? 654 : 823;
    return ya === yb ? [[a[0], ya], [b[0], yb], b] : [[a[0], ya], [gap, ya], [gap, yb], [b[0], yb], b];
  }

  setSleep(on: boolean) {
    this.wantSleep = on ? 1 : 0;
  }
  private bark(g: Game) {
    const old = [...this.friends];
    if (old.length && Math.random() < 0.3) {
      const [id, f] = old[Math.floor(Math.random() * old.length)];
      const says = list(`companyTalk.${id}.barks`);
      return this.say(f, says[Math.floor(Math.random() * says.length)]);
    }
    const sitting = [...this.people.values()].filter((w) => w.seated && !w.gone);
    if (!sitting.length) return;
    const w = sitting[Math.floor(Math.random() * sitting.length)];
    const a = g.roster.find((x) => x.id === w.who.id);
    if (!a) return;
    const friends = friendsIn(g, a);
    const dead = g.fallen.filter((f) => f.cause !== "left" && f.day > 0 && g.day - f.day < 7).at(-1);
    const kinds = ["any"];
    if (g.day <= 2) kinds.push("first", "first");
    if (a.wounds > maxHp(a) * 0.25) kinds.push("hurt", "hurt");
    if (a.loyalty < 30) kinds.push("unhappy", "unhappy", "unhappy");
    if (a.loyalty > 75) kinds.push("happy");
    if (a.corruption > 45) kinds.push("corrupt", "corrupt", "corrupt");
    if (friends.length) kinds.push("friend");
    if (dead) kinds.push("grief", "grief");
    if (g.day > 24) kinds.push("late", "late");
    if (shelved(g).length) kinds.push("shelf");
    const told = g.chronicle.filter((e) => TOLD.includes(e.k) && g.day - e.day < 6 && e.p?.name !== a.name && !UNSAID.includes(String(e.p?.boss)) && (e.k !== "named" || g.roster.some((b) => b.name === e.p!.name)) && (e.k !== "sits" || g.roster.some((b) => b.name === e.p!.name && atFire(b))) && (e.k !== "lost" || g.regions[e.p!.region as RegionId].lost)).at(-1);
    if (told) kinds.push(told.k, told.k, told.k);
    if (g.flags.cat) kinds.push("cat");
    // Mostly they talk like themselves.
    if (a.cast) kinds.push(...Array(kinds.length + 1).fill("own"));
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    if (kind === "own") return this.say(w, muses(a, g.day > 26 && Math.random() < 0.5));
    const lines = list(`bark.${kind}`);
    const text = fill(lines[Math.floor(Math.random() * lines.length)], { other: friends[0]?.name.split(" ")[0] ?? "", dead: dead?.who.name.split(" ")[0] ?? "", name: String(told?.p?.name ?? "").split(" ")[0], boss: told?.p?.boss ? t(`enemy.${told.p.boss}`) : "", region: told?.p?.region ? amid(t(`region.${told.p.region}`)) : "" });
    this.say(w, text);
  }
  private say(w: Walker, text: string) {
    this.on.bubble({ x: w.root.x, y: w.root.y - w.tall - 2, text, id: Math.random() });
    setTimeout(() => !this.ended && this.on.bubble(undefined), 3800);
  }

  update(dt: number) {
    this.clock += dt;
    const g = this.game;
    for (const w of this.people.values()) w.update(dt);
    for (const w of this.strangers.values()) w.update(dt);
    const beat = this.quiet ? 0 : Math.sin(this.clock / 90) * 0.03 + Math.sin(this.clock / 37) * 0.02 + Math.sin(this.clock / 410) * 0.04;
    const lit = !g || g.flags.lit ? 1 : 0;
    this.kindled = Math.min(1, Math.max(0, this.kindled + (lit ? dt / 2400 : -1)));
    this.gloom.alpha = lit ? 0.9 * (1 - this.kindled) ** 1.6 : 0.9;
    this.lights.alpha = lit ? this.kindled : 0.16 + beat;
    for (const w of this.friends.values()) w.update(dt);
    if (lit && this.kindled < 0.7 && Math.random() < dt / 24) this.motes.add({ x: FIRE[0] + rand(-12, 12), y: FIRE[1] + rand(0, 14), vx: rand(-60, 60), vy: rand(-130, -30), gravity: 40, wave: 20, life: rand(700, 1900), size: rand(2, 4), color: Math.random() > 0.5 ? 0xffc050 : 0xff8a34, add: true });
    const heat = g ? 0.72 + 0.28 * Math.min(1, g.embers / 3) : 1;
    this.fireGlow.scale.set((3.3 + beat * 3) * heat);
    this.fireGlow.alpha = (0.52 + beat) * heat;
    if (!this.quiet) {
      if (Math.random() < dt / 170) this.motes.add({ x: FIRE[0] + rand(-14, 14), y: FIRE[1] + rand(-4, 12), vy: rand(-34, -14), wave: 12, life: rand(700, 1600), size: 2, color: 0xffb040, add: true });
      if (Math.random() < dt / 420) this.motes.add({ x: rand(60, 960), y: rand(120, 440), vy: rand(-5, 3), vx: rand(-4, 4), wave: 5, life: rand(3000, 6000), size: 2, color: 0xe8c890, alpha: 0.28, add: true });
    }
    this.motes.update(dt);

    this.watch(dt);
    const e = this.quiet ? 1 : Math.min(1, dt / 190);
    for (const k of ["x", "y", "z"] as const) this.view[k] += (this.wantView[k] - this.view[k]) * e;
    const { x, y, z } = this.view;
    this.root.scale.set(z);
    this.root.position.set(Math.min(0, Math.max(W - W * z, W / 2 - x * z)), Math.min(0, Math.max(H - H * z, H * (z > 1.01 ? 0.36 + 0.14 * (2 - z) : 0.5) - y * z)));

    this.sleeping += (this.wantSleep - this.sleeping) * Math.min(1, dt / 170);
    this.dark.alpha = this.sleeping * 0.93;
    if (g?.flags.lit && !this.wantSleep) {
      this.nextBark -= dt;
      if (this.nextBark < 0) {
        this.nextBark = rand(6500, 12000);
        this.bark(g);
      }
      this.nextStroll -= dt;
      if (this.nextStroll < 0) {
        this.nextStroll = rand(9000, 18000);
        this.stroll();
      }
    }
  }
  private stroll() {
    const free = [...this.people.entries()].filter(([, w]) => w.seated && !w.gone);
    if (free.length < 2) return;
    const [id, w] = free[Math.floor(Math.random() * free.length)];
    const seat = SEATS[this.seats.get(id)!];
    const spot: P = Math.random() < 0.6 ? [rand(500, 520), 186] : [rand(660, 700), 190];
    w.walk(this.route([w.root.x, w.root.y], spot), () => {
      w.face(1);
      setTimeout(() => {
        if (!w.gone && !w.root.destroyed) w.walk(this.route(spot, [seat.x, seat.y]), () => (w.seated = true));
      }, 4000);
    });
  }
  destroy() {
    this.ended = true;
    removeEventListener("keydown", this.press);
    removeEventListener("keyup", this.release);
    removeEventListener("blur", this.letGo);
    this.on.bubble(undefined);
    this.on.name(undefined);
    this.root.destroy({ children: true });
  }
}

export { DOLL_W };
