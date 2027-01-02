/** Straight into a fight: `npx vite-node tools/look.ts dir marsh goblin,goblinShield,slinger halla,sabine,maud,joss [level]` */
import type { OriginId } from "../src/pixel/face";
import { anyKeeper, setKeeper } from "../src/rules/keeper";
import { DOORS } from "../src/content/story";
import { newGame } from "../src/rules/days";
import { autoSpend, giveXp, LEVEL_XP, newcomer } from "../src/rules/people";
import { bossQuest, makeQuest, siegeQuest } from "../src/rules/quests";
import type { QuestKind, RegionId } from "../src/rules/types";
import { shoot } from "./shoot";
const [dir, region = "marsh", foes = "goblin,goblinShield,slinger,goblin", who = "halla,sabine,maud", level = "3", kind = "hunt"] = process.argv.slice(2).filter((x) => x !== "--");
const g = newGame(11, "The Lantern Company", "true");
g.day = 9;
g.flags.lit = 1;
for (const d of DOORS) g.flags[`open:${d}`] = 1;
g.roster = g.roster.slice(0, 1); g.candidates = []; // You, who stay at home whatever is sent.
setKeeper(g, { ...anyKeeper(11), origin: (process.env.PAST ?? "deserter") as OriginId });
for (const a of g.roster) { giveXp(a, LEVEL_XP[+level - 1]); autoSpend(a); }
for (const c of who.split(",")) { const a = newcomer(g, { among: [c] }); giveXp(a, LEVEL_XP[+level - 1]); autoSpend(a); g.roster.push(a); }
const q = kind === "boss" ? bossQuest(g, foes) : kind === "siege" ? siegeQuest(g) : makeQuest(g, region as RegionId, kind as QuestKind, { level: +level, enemies: foes.split(",") });
q.party = g.roster.slice(1).map((a) => a.id);
g.active = [q]; g.board = []; g.pending = [{ t: "battle", questId: q.id }];
await shoot(async (page, snap) => {
  await page.evaluate((game) => (window as any).hearth.set({ game, view: "game" }), g);
  await page.waitForSelector(".fight");
  await page.waitForTimeout(500);
  await snap("f0");
  if (await page.locator(".face-off button").count()) await page.locator(".face-off button").first().click();
  await page.waitForSelector(".moves");
  await page.waitForTimeout(700);
  await snap("f1");
  await page.keyboard.press("2");
  await page.waitForTimeout(200);
  await snap("f2");
  await page.keyboard.press("Escape");
  const foe = await page.evaluate(() => { const b = (window as any).fight.b(); return b.units.filter((u: any) => u.side === 1).map((u: any) => u.tile); });
  await page.locator(".tile").nth(foe[0]).hover();
  await page.waitForTimeout(300);
  await snap("f3");
  await page.locator(".tile").nth(foe[0]).click();
  await page.waitForTimeout(350);
  await snap("f4");
  await page.waitForTimeout(1500);
  await page.keyboard.press("a");
  for (let i = 0; i < 6; i++) { await page.waitForTimeout(900); await snap(`g${i}`); }
}, dir);
