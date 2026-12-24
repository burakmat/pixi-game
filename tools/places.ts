import { CLUES, DOORS } from "../src/content/story";
import { playGame } from "../src/rules/bot";
import { shoot } from "./shoot";
/** Looks at the nights that have a place of their own: the grave, the long table, and the two of her. `npx vite-node tools/places.ts -- <dir> [WxH] [told] [answered]` */
const [dir, size = "1280x720", ...flags] = process.argv.slice(2).filter((a) => a !== "--");
const g = playGame(11, "gentle", 1, 27);
for (const d of DOORS) g.flags[`open:${d}`] = 1;
for (const c of CLUES) g.flags[`clue:${c}`] = 1;
delete g.flags.answered;
delete g.flags.told;
for (const f of flags) g.flags[f] = 1;
const [width, height] = size.split("x").map(Number);
await shoot(async (page, snap) => {
  const load = async (event: string) => {
    await page.evaluate((save) => localStorage.setItem("thirteenth-flame.save", save), JSON.stringify({ ...g, pending: [{ t: "event", event }] }));
    await page.reload();
    await page.waitForSelector(".title-menu");
    await page.click(".title-menu .btn.ember");
    await page.waitForSelector(".staged");
  };
  const on = async (ms: number) => { await page.click(".vigil-foot .btn"); await page.waitForTimeout(ms); };
  await load("theGrave");
  await page.waitForTimeout(2600); await snap("grave-1");
  await on(4500); await snap("grave-2");
  await on(3500); await snap("grave-3");
  await page.keyboard.press("1"); await page.waitForTimeout(1500); await snap("grave-4");
  await load("whatYouKilled");
  await page.waitForTimeout(2600); await snap("table-1");
  if (!g.flags.answered) {
    for (const n of [1, 1]) { await page.keyboard.press(String(n)); await page.waitForTimeout(1800); await snap(`table-2-${await page.locator(".answers li").count()}`); }
    await page.click(".answers li:last-child button");
  } else await page.click(".answers button");
  await page.waitForTimeout(1500); await snap("table-3");
  await page.waitForTimeout(4500); await snap("table-4");
  await on(2500); await snap("table-5");
  await page.keyboard.press("1"); await page.waitForTimeout(1500); await snap("table-6");
  await page.click(".vigil-foot .btn"); await page.waitForTimeout(1800); await snap("table-7");
  for (const side of [1, 2]) {
    await load("bringHerHome");
    await page.waitForTimeout(2600); await snap(`two-${side}-look`);
    if (side === 1) { await page.keyboard.press("3"); await page.waitForTimeout(1800); await snap("two-asked"); }
    await page.keyboard.press(String(side)); await page.waitForTimeout(1300); await snap(`two-${side}-took`);
    await page.waitForTimeout(3000); await snap(`two-${side}-then`);
    await on(1500); await snap(`two-${side}-said`);
  }
}, dir, { width, height });
