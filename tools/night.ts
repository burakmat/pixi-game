import { CHAPTER_DAYS } from "../src/content/story";
import type { Ending, Game } from "../src/rules/types";
import { REGION_IDS } from "../src/content/world";
import { kindle } from "../src/rules/lodge";
import { playGame } from "../src/rules/bot";
import { send } from "../src/rules/days";
import { levelOf, makeAdventurer } from "../src/rules/people";
import { mayGo } from "../src/rules/keeper";
import { readFileSync } from "node:fs";
import { shoot } from "./shoot";
/** The last night, by itself, and every way it can end. `npx vite-node tools/night.ts -- <dir> [WxH] [fight|give|ends|months]` */
const ENDINGS: Ending[] = ["given", "risen", "shared", "loosed"];
const [dir, size = "1280x720", only = ""] = process.argv.slice(2);
// EVE: a last evening somebody has kept, for when what matters is what sort of year it was.
let g = process.env.EVE ? (JSON.parse(readFileSync(process.env.EVE, "utf8")) as Game) : playGame(Number(process.env.SEED ?? 1077), "true", 1, 78);
for (let i = 1; !g.board.some((q) => q.kind === "siege") && i < 9; i++) g = playGame(1077 + i * 77, "true", 1, 78);
const quest = g.board.find((q) => q.kind === "siege")!;
const [w, h] = size.split("x").map(Number);
await shoot(async (page, snap) => {
  const load = async (state: unknown) => {
    await page.evaluate((save) => localStorage.setItem("thirteenth-flame.save", save), JSON.stringify(state));
    await page.reload();
    await page.waitForSelector(".title-menu");
    await page.click(".title-menu .btn.ember");
  };
  if (!only || only === "months") for (const n of [0, 1, 6, 11, 12]) {
    await load({ ...g, day: n ? CHAPTER_DAYS[n - 1] : 1, pending: [{ t: "chapter", n }] });
    await page.waitForTimeout(6500); await snap(`month-${n}`);
  }
  if (!only || only === "ends") for (const ending of [...ENDINGS, undefined]) {
    await load({ ...g, pending: [], over: { win: !!ending, reason: "siege", day: 78, ending } });
    await page.waitForTimeout(8500); await snap(`end-${ending ?? "lost"}`);
    if (ending === "given") { await page.click(".vigil-foot .btn"); await page.waitForTimeout(4000); await snap("end-stone"); }
    if (ending === "shared") { await page.click(".vigil-foot .btn"); await page.waitForTimeout(700); await snap("end-after"); }
  }
  if (only && only !== "fight" && only !== "give") return;
  const party = g.roster.filter((a) => mayGo(a, quest)).sort((a, b) => levelOf(b) - levelOf(a)).slice(0, 6).map((a) => a.id);
  // A year in which somebody lit the hills, and not everybody came home.
  if (process.env.DEAD) g.fallen.push(...Array.from({ length: +process.env.DEAD }, (_, i) => ({ who: makeAdventurer(g), day: 9 + i, cause: "battle" as const })));
  if (process.env.HILLS) for (let i = 0; i < +process.env.HILLS; i++) kindle(g, REGION_IDS[i >> 1]);
  const field = structuredClone(g);
  field.pending = [];
  if (!send(field, quest.id, party)) throw new Error("they would not go");
  await load({ ...field, pending: [{ t: "battle", questId: quest.id }] });
  await page.waitForTimeout(2500); await snap("fight-0");
  await page.click(".face-off .btn").catch(() => undefined);
  const seen = new Set<string>();
  const state = () => page.evaluate(() => { const b = (window as any).fight.b(); return { round: b.round, waves: b.waves.length, despair: b.despair, awake: b.awake, back: b.back, over: b.over, busy: (window as any).fight.s.busy }; });
  // If the door should go before the worst of it has come, it is seen with EARLY=1.
  if (process.env.EARLY) { await page.waitForTimeout(3000); await page.evaluate(() => { (window as any).fight.b().units.find((u: any) => u.door).hp = 1; }); }
  await page.keyboard.press("a"); await page.keyboard.press("f");
  for (let i = 0; i < 1400; i++) {
    await page.waitForTimeout(250);
    if (!(await page.locator(".fight").count())) break;
    const s = await state();
    const once = async (k: string, wait = 0) => { if (seen.has(k)) return false; seen.add(k); await page.waitForTimeout(wait); await snap(`fight-${k}`); return true; };
    if (await page.locator(".hall-over").count()) {
      await once("hall", 1600);
      // The sword, and then the door. On foot.
      await page.keyboard.press("Enter"); await page.waitForTimeout(1100); await snap("fight-hall-walk");
      await page.waitForTimeout(2200); await snap("fight-hall-hand");
      if (process.env.IDLE) { await page.waitForTimeout(9500); await snap("fight-hall-idle"); }
      for (let k = 0; k < 20 && (await page.locator(".hall-over").count()); k++) { await page.keyboard.press("Enter"); await page.waitForTimeout(500); }
      await page.waitForTimeout(600); await snap("fight-door1"); await page.waitForTimeout(1000); await snap("fight-door2"); await page.waitForTimeout(900); await snap("fight-door3");
      continue;
    }
    if (await page.locator(".boss-line.long").count()) await once(`line${(await page.locator(".boss-line.long").innerText()).length}`, 500);
    if (await page.locator(".moment.awaken").count()) {
      await once("awaken", 4200);
      await page.click(".moment .btn"); await once("risen", 900); await once("risen2", 1800); await once("lost", 2600); await once("lost2", 1800);
      await page.waitForSelector(".lone .btn", { timeout: 30000 }); await once("rising", 700);
      await page.click(".lone .btn"); await once("blow1", 700); await once("blow2", 450); await once("blow3", 350); await once("mark", 900);
      // One a round, while they fight it out between them.
      await page.keyboard.press("a");
      for (let k = 1; k <= 4; k++) {
        await page.waitForSelector(".brings", { timeout: 40000 }).catch(() => undefined);
        await once(`gift${k}`, 350); await once(`gift${k}b`, 900);
        // In the middle of it, as somebody would who closes the page.
        if (k === 2 && process.env.CLOSE) { await page.waitForTimeout(4500); await page.reload(); await page.waitForSelector(".title-menu"); await page.click(".title-menu .btn.ember"); await page.waitForTimeout(2500); await snap("fight-opened-again"); await page.keyboard.press("a"); }
        if (k === 4) await page.keyboard.press("a");
        await page.waitForSelector(".brings", { state: "detached", timeout: 30000 }).catch(() => undefined);
      }
      await page.waitForSelector(".end-round:not([disabled])", { timeout: 30000 }).catch(() => undefined);
      // Some of them are over by now.
      if (!(await page.locator(".moves .move").count())) continue;
      await once("god", 500); await page.locator(".move").last().hover(); await page.waitForTimeout(400); await snap("fight-godmove");
      if (only === "give") {
        await page.evaluate(() => { for (const u of (window as any).fight.b().units) if (u.enemy === "you") u.hp = Math.floor(u.maxHp * 0.3); });
        await page.click(".fighter:has(.you)"); await page.waitForTimeout(300); if (!(await page.locator(".moves .move").count())) await page.click(".fighter:has(.you)"); await page.waitForTimeout(500); await snap("fight-give");
        await page.keyboard.press("6"); await page.waitForTimeout(500); await snap("fight-give2");
        const at = await page.evaluate(() => (window as any).fight.b().units.find((u: any) => u.divine).tile);
        if (!(await page.locator(".moment").count())) await page.locator(".tile").nth(at).click();
        await page.waitForTimeout(900); await snap("fight-given0");
        continue;
      }
      await page.keyboard.press("a");
    }
    if (await page.locator(".moment.given").count()) { await once("given", 4800); await page.click(".moment .btn"); await page.waitForTimeout(2500); await snap("fight-morning"); await page.keyboard.press("Enter"); await page.waitForTimeout(4500); await snap("fight-stone"); break; }
    if (s.round % 4 === 0) await once(`round${s.round}`);
  }
  await page.waitForTimeout(2500); await snap("fight-over");
  for (let k = 0; k < 8 && !(await page.locator(".came").count()); k++) { await page.keyboard.press("Enter"); await page.waitForTimeout(1500); }
  await page.locator(".came").scrollIntoViewIfNeeded().catch(() => undefined); await page.waitForTimeout(400); await snap("fight-came");
}, dir, { width: w, height: h });
