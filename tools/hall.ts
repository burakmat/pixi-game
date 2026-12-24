import { hire } from "../src/rules/guild";
import { endDay, newGame } from "../src/rules/days";
import { shoot } from "./shoot";
/** Walks round the hall on a later day and talks to people. `npx vite-node tools/hall.ts -- <dir> [day] [WxH]` */
const [dir, day = "5", size] = process.argv.slice(2);
const g = newGame(Number(process.env.SEED ?? 7), "The Thirteenth Flame", "true");
g.flags.lit = 1;
for (const d of ["bar", "board", "book", "question", "hall", "room-beds", "room-hearth", "room-forge", "cleanse", "again"]) g.flags[`open:${d}`] = 1;
g.gold = 2000;
for (let i = 0; i < 4; i++) { const c = g.candidates[0]; if (c) hire(g, c.id); }
while (g.day < Number(day)) { g.pending = []; g.gold = 900; endDay(g); }
g.pending = [];
for (const a of g.roster) a.loyalty = 82;
const wh = size?.split("x").map(Number);
await shoot(async (page, snap) => {
  await page.evaluate((save) => localStorage.setItem("thirteenth-flame.save", save), JSON.stringify(g));
  await page.reload();
  await page.waitForSelector(".title-menu");
  await page.click(".title-menu .btn.ember");
  await page.waitForTimeout(3500);
  await snap("hall");
  await page.keyboard.down("s"); await page.waitForTimeout(900); await page.keyboard.up("s");
  await page.keyboard.down("d"); await page.waitForTimeout(700); await page.keyboard.up("d");
  await page.waitForTimeout(400);
  await snap("hall-walked");
  const seated = await page.evaluate(() => (window as any).hall.people());
  console.log(JSON.stringify(seated));
  const box = (await page.locator(".scene canvas").boundingBox())!;
  const tap = (p: { x: number; y: number }) => page.mouse.click(box.x + (p.x / 1024) * box.width, box.y + ((p.y - 25) / 576) * box.height);
  await tap(seated[0]);
  await page.waitForSelector(".talk"); await page.waitForTimeout(900);
  await snap("talk");
  await page.click(".asks li:nth-child(4) button"); await page.waitForTimeout(500);
  await snap("talk-teach");
  await page.click(".speech .btn.plain"); await page.waitForTimeout(900);
  await tap(seated.find((p: any) => p.id === "aeris"));
  await page.waitForSelector(".talk"); await page.waitForTimeout(900);
  await page.click(".asks li:nth-child(3) button"); await page.waitForTimeout(600);
  await snap("talk-aeris");
  await page.keyboard.press("Escape"); await page.waitForTimeout(700);
  await page.keyboard.press("b"); await page.waitForTimeout(700); await snap("book-you");
  await page.keyboard.press("Escape"); await page.waitForTimeout(500);
  await page.keyboard.press("q"); await page.waitForTimeout(700);
  await page.click(".quest-list button >> nth=0"); await page.waitForTimeout(400); await snap("board");
}, dir, wh ? { width: wh[0], height: wh[1] } : undefined);
