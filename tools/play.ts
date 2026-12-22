import { shoot } from "./shoot";

/** Plays a whole game through the real buttons, to catch anything that only breaks on screen. */
const dir = process.argv[2] ?? ".";
await shoot(async (page, snap) => {
  await page.click(".title-menu .btn >> nth=-2");
  await page.click(".found .choice >> nth=0");
  await page.click(".found button[type=submit]");
  const has = (s: string) => page.locator(s).count();
  const seen = new Set<string>();
  const once = async (k: string) => { if (!seen.has(k)) { seen.add(k); await page.waitForTimeout(700); await snap(`play-${k}`); } };
  let day = "";
  for (let i = 0; i < 1500; i++) {
    if (await has(".finale")) {
      await page.waitForTimeout(2600);
      await snap("play-end");
      console.log("ended:", (await page.locator(".finale").innerText()).split("\n").slice(0, 2).join(" / "));
      await page.click(".finale .btn"); await page.waitForTimeout(500); await snap("play-after");
      await page.click(".aftermath .vigil-foot .btn >> nth=0"); await page.waitForTimeout(300); await snap("play-chronicle");
      await page.click(".aftermath .vigil-foot .btn >> nth=1"); await page.waitForSelector(".title"); await page.waitForTimeout(500); await snap("play-title");
      return;
    }
    const step = async () => {
      if (await has(".face-off")) { const n = await page.locator(".face-off h2").innerText(); await once(`fight-${n.replace(/\W+/g, "")}`); if (n === "The Long Night") { await page.click(".face-off .btn"); await page.waitForTimeout(9000); await snap("play-siege1"); } return page.click(".fight-top .btn >> nth=-1"); }
      if (await has(".vigil")) { await once(`vigil-${(await page.locator(".telling-line").innerText()).slice(0, 14).replace(/\W+/g, "")}`); return page.locator(".vigil-foot .btn").last().click(); }
      if (await has(".unlit")) return page.keyboard.press(" ");
      if (await has(".omen")) { await once(`omen${seen.size}`); return page.click(".omen .btn"); }
      if (await has(".outcome")) return page.click(".outcome .btn");
      if (await has(".result .btn")) return page.click(".result .btn");
      if (await has(".die")) return page.waitForTimeout(300);
      if (await has(".landing")) { await once("landing"); return page.click(".landing .btn >> nth=0"); }
      if (await has(".choices")) { const t = await page.locator(".telling h2").innerText(); if (seen.size < 60) await once(`ev-${t.replace(/\W+/g, "")}`); return page.locator(".choices button[aria-disabled=false]").first().click(); }
      if (await has(".hud.night")) return page.waitForTimeout(300);
      const now = await page.locator(".day b").innerText();
      if (now !== day) {
        day = now;
        if (!(await has(".spot-board"))) {
          day = "";
          await page.keyboard.press("h"); await page.waitForSelector(".hire");
          return page.locator(".person .btn:not([disabled])").first().click();
        }
        if (!(await has(".panel"))) await page.keyboard.press("q");
        await page.waitForSelector(".board");
        for (let n = 0; n < (await page.locator(".quest-list:not(.out) button").count()) || (await has(".detail")); n++) {
          if (!(await has(".detail"))) await page.locator(".quest-list:not(.out) button").nth(n).click();
          if (await has(".mini:not([disabled])")) await page.click(".hint .link");
          const danger = (await has(".danger")) ? await page.locator(".danger").getAttribute("class") : "";
          const siege = !(await has(".detail > .link"));
          const go = page.locator(".detail > .btn");
          if ((siege || !danger || /sure|good/.test(danger)) && (await go.isEnabled())) { await go.click(); if (siege) return; n = -1; }
          else await page.click(".detail > .link");
          if (!(await has(".mini:not([disabled])")) && n > 0) break;
        }
        await page.keyboard.press("Escape");
        if (await has(".panel")) await page.keyboard.press("Escape");
        await page.keyboard.press("h"); await page.waitForSelector(".hire");
        const hire = page.locator(".person .btn:not([disabled])").first();
        if (await hire.count()) await hire.click();
        await page.keyboard.press("Escape");
        return;
      }
      await page.keyboard.press(" ");
      return page.waitForTimeout(400);
    };
    await step().catch((e: Error) => console.log(day, e.message.split("\n")[0]));
  }
  await snap("play-stuck");
  console.log("did not finish", day);
}, dir);
