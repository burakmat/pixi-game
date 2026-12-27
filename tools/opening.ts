import { shoot } from "./shoot";
/** Looks at every beat of the first night. `npx vite-node tools/opening.ts -- <dir> [WxH] [fight]`: with `fight`, plays the first fight round by round instead, as somebody new would. */
const [dir, size = "1280x720", only] = process.argv.slice(2).filter((a) => a !== "--");
const [width, height] = size.split("x").map(Number);
await shoot(async (page, snap) => {
  const next = async (name: string, ms = 2800) => { await page.click(".vigil-foot .btn"); await page.waitForTimeout(ms); await snap(name); };
  await page.click(".title-menu .btn >> nth=-2");
  await page.click(".found .btn.ember");
  await page.waitForSelector(".inside");
  await page.waitForTimeout(2500); await snap("1-night");
  await next("2-friends", 1800);
  await next("2-ask", 2500);
  for (let i = 0; i < (only ? 1 : 7); i++) { await page.locator(".said button").nth(i).click(); await page.waitForTimeout(700); await snap(`3-origin${i}`); }
  await page.click(".end-row .btn >> nth=0"); await page.waitForTimeout(900); await snap("4-mirror");
  await page.click(".end-row .ember"); await page.waitForTimeout(1500); await snap("5-title");
  await page.waitForTimeout(4000); await snap("5-fight");
  if (only) {
    const mine = ".end-round:not([disabled])";
    const tiles = (k: "foes" | "walk") => page.evaluate((k) => { const f = (window as any).fight; return k === "foes" ? [...f.s.lights.prey ?? []] : [...f.s.lights.walk ?? []]; }, k) as Promise<number[]>;
    const round = () => page.evaluate(() => (window as any).fight?.b().round ?? 0) as Promise<number>;
    for (let n = 1; n < 9 && (await page.locator(".fight").count()); n++) {
      await page.waitForSelector(`${mine}, .vigil-foot`, { timeout: 30000 });
      if (!(await page.locator(mine).count())) break;
      await page.waitForTimeout(1300); await snap(`6-round${n}-0`);
      const now = await round();
      if (n === 1) { const [to] = (await tiles("walk")).slice(-1); await page.locator(".tile").nth(to).click(); await page.waitForTimeout(1500); await snap("6-round1-walked"); }
      for (let k = 1; k < 7 && (await page.locator(mine).count()) && (await round()) === now; k++) {
        const [foe] = await tiles("foes");
        if (foe === undefined) { if (!(await page.locator(".fighter:not([disabled]):not(.spent):not(.on)").count())) break; await page.locator(".fighter:not([disabled]):not(.spent):not(.on)").first().click(); await page.waitForTimeout(300); continue; }
        await page.locator(".tile").nth(foe).hover(); await page.waitForTimeout(350); await snap(`6-round${n}-${k}aim`);
        await page.locator(".tile").nth(foe).click(); await page.mouse.move(640, 40); await page.waitForTimeout(2300); await snap(`6-round${n}-${k}done`);
      }
      for (let k = 0; k < 2 && (await page.locator(mine).count()) && (await round()) === now; k++) { await page.click(".end-round"); await page.waitForTimeout(500); }
      await page.waitForTimeout(1500);
    }
    await page.waitForTimeout(2500); await snap("7-over");
    return;
  }
  await page.click(".fight-top .skip"); await page.waitForTimeout(1500);
  if (await page.locator(".outcome .btn, .result .btn").count()) await page.locator(".outcome .btn, .result .btn").first().click();
  await page.waitForSelector(".vigil-foot"); await page.waitForTimeout(2500); await snap("6-after");
  await next("7-follow", 3500);
  await next("8-face", 3500);
  await next("9-strike", 250); await page.waitForTimeout(3500); await snap("a-blank");
  for (const k of ["b-road", "c-aeris", "d-dinner", "e-hall"]) await next(k, 3500);
}, dir, { width, height });
