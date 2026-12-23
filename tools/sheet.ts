/**
 * Contact sheets of everybody we draw: `npx vite-node tools/sheet.ts <dir> [scale]`
 * Look at the black ones first. If you cannot tell who it is there, the clothes are not doing their work.
 */
import { CAST } from "../src/content/cast";
import { COMPANY } from "../src/content/company";
import { ENEMIES } from "../src/content/world";
import { adventurerFigure, DOLL_H, DOLL_W, enemyFigure, MARRA, type Figure } from "../src/pixel/doll";
import { ORIGINS, packFace, type FaceBits } from "../src/pixel/face";
import { FACE, portrait } from "../src/pixel/portrait";
import { Px } from "../src/pixel/px";
import { CLASSES, RACES } from "../src/rules/types";
import { savePng } from "./png";

type Who = Parameters<typeof portrait>[0];
const [dir = ".", scale = "4"] = process.argv.slice(2);
const cast: Who[] = [...Object.values(CAST).map((c, i) => ({ look: -1 - i, race: c.race, cls: c.cls })), MARRA, ...Object.values(COMPANY)];
const keepers: Who[] = RACES.flatMap((race, r) => ORIGINS.map((o, i) => ({ look: packFace(o, [(i + r) % 2, i + r, i * 2 + r, i + r, i + r * 2, (i + r) % 2 ? 0 : 1 + ((i + r) % 3), r, i, i + 2 * r].map(Math.floor) as FaceBits), race, cls: "warrior" as const })));
const strangers: Who[] = Array.from({ length: 32 }, (_, i) => ({ look: 1 + ((i * i * 104729 + i * 7919131 + 12345) % 2 ** 31), race: RACES[i % 4], cls: CLASSES[Math.floor(i / 4) % 4] }));

function sheet(name: string, cols: number, w: number, h: number, bg: [number, number, number], all: ((p: Px, x: number, y: number) => void)[]) {
  const p = new Px(cols * w, Math.ceil(all.length / cols) * h);
  for (let i = 0; i < p.data.length; i += 4) p.data.set([...bg, 255], i);
  all.forEach((put, i) => put(p, (i % cols) * w, Math.floor(i / cols) * h));
  savePng(p, `${dir}/${name}.png`, +scale);
}
/** Weapons reach a long way past the body, so the cells are wide. */
const [W, H] = [DOLL_W + 28, DOLL_H + 34];
const stand = (f: Figure, black: boolean) => (p: Px, x: number, y: number) => {
  const one = new Px(W + 20, H + 20);
  one.draw(f.body, 10, H - DOLL_H - 2);
  if (f.weapon) one.draw(f.weapon, 10 + f.hand[0] - f.grip[0], H - DOLL_H - 2 + f.hand[1] - f.grip[1]);
  if (black) one.each(() => [10, 8, 12]);
  p.draw(one, x, y);
};
const groups: [string, number, Figure[]][] = [
  ["cast", 5, cast.map((a) => adventurerFigure(a))],
  ["keepers", 6, keepers.map((a) => adventurerFigure(a))],
  ["strangers", 8, strangers.map((a) => adventurerFigure(a))],
  ["foes", 7, [...Object.keys(ENEMIES), ..."door" in ENEMIES ? [] : ["door"]].map(enemyFigure)],
];
for (const [name, cols, figs] of groups) {
  sheet(name, cols, W, H, [58, 50, 62], figs.map((f) => stand(f, false)));
  sheet(`${name}-black`, cols, W, H, [150, 146, 150], figs.map((f) => stand(f, true)));
}
const face = (a: Who, turned = false) => (p: Px, x: number, y: number) => void p.draw(portrait(a, turned), x + 3, y + 3);
for (const [name, cols, all] of [["cast", 5, cast], ["keepers", 6, keepers], ["strangers", 8, strangers]] as const) sheet(`${name}-faces`, cols, FACE + 6, FACE + 6, [44, 36, 48], all.map((a) => face(a)));
const x = strangers.slice(4, 10);
sheet("faces-hurt", 6, FACE + 6, FACE + 6, [44, 36, 48], [...x.map((a) => face({ ...a, wounds: 50 })), ...x.map((a) => face({ ...a, corruption: 40 })), ...x.map((a) => face({ ...a, corruption: 90 })), ...x.map((a) => face(a, true))]);
