/** Contact sheet of every generated figure: `npx vite-node tools/sheet.ts out.png` */
import { ENEMIES } from "../src/content/world";
import { adventurerFigure, enemyFigure, type Figure } from "../src/pixel/doll";
import { Px } from "../src/pixel/px";
import { CLASSES, RACES } from "../src/rules/types";
import { savePng } from "./png";
const figs: Figure[] = [];
CLASSES.forEach((cls, c) => { for (let i = 0; i < 9; i++) figs.push(adventurerFigure({ cls, race: RACES[(i + c) % 4], look: (c * 9 + i) * 7919131 + 12345 }, i === 8)); });
for (const k of Object.keys(ENEMIES)) figs.push(enemyFigure(k));
const cols = 9, W = 58, H = 56;
const p = new Px(cols * W, Math.ceil(figs.length / cols) * H);
for (let i = 0; i < p.data.length; i += 4) p.data.set([92, 84, 100, 255], i);
figs.forEach((f, i) => {
  const x = (i % cols) * W + 4, y = Math.floor(i / cols) * H + 4;
  p.draw(f.body, x, y);
  if (f.weapon) p.draw(f.weapon, x + f.hand[0] - f.grip[0], y + f.hand[1] - f.grip[1]);
});
savePng(p, process.argv[2], 3);
