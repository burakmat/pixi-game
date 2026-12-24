/** Every battlefield with its pieces on it: `npx vite-node tools/ground.ts dir` */
import { arena, groundPiece, SLIP_H } from "../src/pixel/scenery";
import { makeField, xOf, yOf } from "../src/rules/field";
import { REGION_IDS } from "../src/content/world";
import { savePng } from "./png";
for (const r of [...REGION_IDS, "siege"] as const) {
  const p = arena(r);
  makeField({ rng: 77 }, r).forEach((t, i) => { if (t.k !== "open") p.draw(groundPiece(t.k, r, t.v), 40 + xOf(i) * 48, 78 + yOf(i) * 28 + 28 - SLIP_H); });
  if (r === "marsh") ["thorn", "wall", "stone", "lamp", "trap", "bones", "door", "pit", "ice"].forEach((k, i) => p.draw(groundPiece(k, r, 1), 40 + i * 48, 220 - 28));
  savePng(p, `${process.argv.at(-1)}/arena-${r}.png`, 2);
}
