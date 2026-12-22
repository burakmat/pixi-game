import { shoot } from "./shoot";
/** Looks at every beat of the first night. */
const [dir, size] = [process.argv[2], process.argv[3]];
const wh = size?.split("x").map(Number);
await shoot(async (page, snap) => {
  await page.click(".title-menu .btn:has-text('Take')").catch(() => page.click(".title-menu .btn >> nth=0"));
  await page.click(".found .btn.ember");
  await page.waitForSelector(".inside");
  await page.waitForTimeout(2500);
  await snap("1-night");
  await page.click(".vigil-foot .btn"); await page.waitForTimeout(3000); await snap("2-wolves");
  await page.click(".vigil-foot .btn"); await page.waitForTimeout(2500); await snap("3-ask");
  const said = page.locator(".said button");
  for (let i = 0; i < 6; i++) { await said.nth(i).click(); await page.waitForTimeout(700); await snap(`4-origin${i}`); }
  await page.click(".end-row .ember"); await page.waitForTimeout(900); await snap("5-mirror");
  await page.click(".peoples button >> nth=2"); await page.waitForTimeout(400); await snap("5-mirror-dwarf");
  await page.click(".end-row .ember"); await page.waitForTimeout(2500); await snap("6-shutters");
  if (process.argv[4]) { await page.click(".vigil-foot .btn"); await page.waitForTimeout(3000); await snap("6-fight"); await page.waitForTimeout(3000); await snap("6-fight2"); return; }
  await page.click(".vigil .skip"); await page.waitForTimeout(2500); await snap("7-after");
  await page.click(".vigil-foot .btn"); await page.waitForTimeout(2500); await snap("8-knock");
  await page.click(".vigil-foot .btn"); await page.waitForTimeout(2500); await snap("9-her");
  await page.click(".vigil-foot .btn"); await page.waitForTimeout(3000); await snap("a-think");
  await page.click(".losses button >> nth=1"); await page.waitForTimeout(2000); await snap("b-blank");
  for (let i = 0; i < 4; i++) { await page.click(".vigil-foot .btn"); await page.waitForTimeout(3200); await snap(`c-road${i}`); }
  await page.click(".vigil-foot .btn"); await page.waitForTimeout(2500); await snap("d-hall");
}, dir, wh ? { width: wh[0], height: wh[1] } : undefined);
