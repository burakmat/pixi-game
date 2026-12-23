import { shoot } from "./shoot";
/** Looks at every beat of the first night. `npx vite-node tools/opening.ts -- <dir> [WxH] [fight]`: with `fight`, only as far as that. */
const [dir, size = "1280x720", only] = process.argv.slice(2).filter((a) => a !== "--");
const [width, height] = size.split("x").map(Number);
await shoot(async (page, snap) => {
  const next = async (name: string, ms = 2800) => { await page.click(".vigil-foot .btn"); await page.waitForTimeout(ms); await snap(name); };
  await page.click(".title-menu .btn >> nth=-2");
  await page.click(".found .btn.ember");
  await page.waitForSelector(".inside");
  await page.waitForTimeout(2500); await snap("1-night");
  await next("2-ask", 2500);
  for (let i = 0; i < 7; i++) { await page.locator(".said button").nth(i).click(); await page.waitForTimeout(700); await snap(`3-origin${i}`); }
  await page.click(".end-row .btn >> nth=0"); await page.waitForTimeout(900); await snap("4-mirror");
  await page.click(".end-row .ember"); await page.waitForTimeout(1500); await snap("5-title");
  await page.waitForTimeout(4000); await snap("5-fight");
  if (only) return;
  await page.click(".fight-top .btn >> nth=-1"); await page.waitForTimeout(1500);
  if (await page.locator(".outcome .btn, .result .btn").count()) await page.locator(".outcome .btn, .result .btn").first().click();
  await page.waitForSelector(".vigil-foot"); await page.waitForTimeout(2500); await snap("6-after");
  await next("7-follow", 3500);
  await next("8-face", 3500);
  await next("9-strike", 250); await page.waitForTimeout(3500); await snap("a-blank");
  for (const k of ["b-road", "c-aeris", "d-dinner", "e-buy", "f-hall"]) await next(k, 3500);
}, dir, { width, height });
