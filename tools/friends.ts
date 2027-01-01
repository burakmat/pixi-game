import { hire } from "../src/rules/guild";
import { endDay, newGame, send } from "../src/rules/days";
import { ringQuest, sponsorFor } from "../src/rules/outside";
import { DOORS } from "../src/content/story";
import { shoot } from "./shoot";
/** Looks at the old party, the world outside and the ring. `npx vite-node tools/friends.ts -- <dir> [day] [WxH]` */
const [dir, day = "13", size] = process.argv.slice(2);
const g = newGame(Number(process.env.SEED ?? 7), "The Thirteenth Flame", "true");
g.flags.lit = 1;
for (const d of DOORS) g.flags[`open:${d}`] = 1;
Object.assign(g.staff, { kirel: 2, aeris: 3, braneth: 1, mavren: 4, solira: 5 });
g.gold = 2000;
for (let i = 0; i < 4; i++) { const c = g.candidates[0]; if (c) hire(g, c.id); }
while (g.day < Number(day)) { g.pending = []; g.gold = 900; endDay(g); }
g.flags.lucan = 1;
Object.assign(g.favor, { crown: 64, temple: 14, college: 83 });
g.rep = 160;
g.board.unshift(ringQuest(g, 2));
for (const q of g.board) q.sponsor ??= sponsorFor(g, q);
// Nobody has sat with them for days, and the ring wants people who will go.
for (const a of g.roster) a.loyalty = 70;
const hero = g.roster[1].id;
const wh = size?.split("x").map(Number);
await shoot(async (page, snap) => {
  const load = async (pending: unknown[]) => {
    await page.evaluate((save) => localStorage.setItem("thirteenth-flame.save", save), JSON.stringify({ ...g, pending }));
    await page.reload();
    await page.waitForSelector(".title-menu");
    await page.click(".title-menu .btn.ember");
    await page.waitForTimeout(3000);
  };
  await load([]);
  await snap("hall");
  const key = async (k: string, name: string) => { await page.keyboard.press(k); await page.waitForTimeout(900); await snap(name); };
  await key("g", "world");
  await page.keyboard.press("Escape"); await page.waitForTimeout(400);
  await key("r", "rooms");
  await page.click(".tabs button >> nth=1"); await page.waitForTimeout(500); await snap("friends");
  await page.keyboard.press("Escape"); await page.waitForTimeout(400);
  await key("h", "hire");
  await page.keyboard.press("Escape"); await page.waitForTimeout(400);
  await key("q", "board");
  await page.click(".quest-list button >> nth=0"); await page.waitForTimeout(500);
  await page.click(".detail .hint .link"); await page.waitForTimeout(700); await snap("board-ring");
  await page.keyboard.press("Escape"); await page.keyboard.press("Escape"); await page.waitForTimeout(600);
  const people: { id: string; x: number; y: number }[] = await page.evaluate(() => (window as any).hall.people());
  const box = (await page.locator(".scene canvas").boundingBox())!;
  for (const id of ["solira", "aeris"]) {
    const p = people.find((x) => x.id === id)!;
    await page.mouse.click(box.x + (p.x / 1024) * box.width, box.y + ((p.y - 25) / 576) * box.height);
    await page.waitForSelector(".talk"); await page.waitForTimeout(900);
    await page.click(".asks li:nth-child(3) button"); await page.waitForTimeout(500);
    await snap(`talk-${id}`);
    await page.keyboard.press("Escape"); await page.waitForTimeout(700);
  }
  for (const event of ["pastTheDoor", "theLine", "oswald", "lucanComes", "theGrave", "oneTable", "whatYouKilled", "candidate", "lastVerse", "wishQuiet", "wishRaise", "wolfsLetter", "lastEvening"]) {
    await load([{ t: "event", event, hero }]);
    await snap(`e-${event}`);
    if (["theLine", "theGrave", "oneTable", "wishQuiet", "wishRaise"].includes(event)) { await page.keyboard.press("1"); await page.waitForTimeout(700); await snap(`e-${event}-after`); }
  }
  const ring = g.board[0].id;
  send(g, ring, g.roster.slice(1, 5).map((a) => a.id));
  await load([{ t: "battle", questId: ring }]);
  await snap("ring-1");
  await page.keyboard.press("Enter"); await page.waitForTimeout(3500); await snap("ring-2");
}, dir, wh ? { width: wh[0], height: wh[1] } : undefined);
