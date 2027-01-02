import { shoot } from "./shoot";

/** Plays a whole game through the real buttons, to catch anything that only breaks on screen. `npm run play -- <dir> [WxH]`, `TONGUE=tr` in front of it for the other language. */
const [dir = ".", size = "1280x720"] = process.argv.slice(2).filter((x) => x !== "--");
const [width, height] = size.split("x").map(Number);
const BY_HAND = Number(process.env.HAND ?? 4);
await shoot(async (page, snap) => {
  await page.click(".title-menu .btn >> nth=-2");
  await page.click(".found .choice >> nth=0");
  await page.click(".found button[type=submit]");
  const has = (s: string) => page.locator(s).count();
  const seen = new Set<string>();
  const once = async (k: string) => { if (!seen.has(k)) { seen.add(k); await page.waitForTimeout(700); await snap(`play-${k}`); } };
  let day = "";
  let fights = 0;
  let sat = "";
  let seats = 0;
  let lost = 0;
  let stays = 0;
  let idle = 0;
  let told = 0;
  const purse = async () => page.evaluate(() => { const g = (window as any).hearth.getState().game; return { gold: g.gold as number, people: (g.roster.length - 1) as number }; });
  /** Points, skills, gear and rooms, the way anybody would after a good night. */
  const grow = async () => {
    if (await has(".spot-book")) {
      await page.keyboard.press("b"); await page.waitForSelector(".roll");
      // The first of them is you, and there is nothing on that page to press.
      for (let who = 1; who < (await page.locator(".roll button").count()); who++) {
        await page.locator(".roll button").nth(who).click();
        await page.locator(".sides button").nth(1).click();
        for (let n = 0; n < 12 && (await has(".stats.grow button:not([disabled])")); n++) {
          const best = await page.locator(".stats.grow > .has-tip > div").evaluateAll((all) => { const v = all.map((e) => (e.querySelector("button:not([disabled])") ? +e.querySelector("dd")!.textContent! : -1)); return v.indexOf(Math.max(...v)); });
          await page.locator(".stats.grow button").nth(best).click();
        }
        if (await has(".yard .link") && !(await page.evaluate((n) => (window as any).hearth.getState().game.roster[n].train, who))) { await page.click(".yard .link"); await page.locator(".drill button").nth(2).click(); await once("yard"); }
        if (await has(".skills .open button")) await page.locator(".skills .open button").first().click();
        for (let n = 0; n < 3 && (await has(".gear-slot:not([disabled]):has(.hot)")); n++) { await page.locator(".gear-slot:not([disabled]):has(.hot)").first().click(); await page.locator(".picker button[aria-label]").first().click(); }
      }
      await page.keyboard.press("Escape");
    }
    if ((await has(".spot-fire:not(.kindle)")) && (await purse()).gold > 1000) {
      await page.keyboard.press("r"); await page.waitForSelector(".tabs");
      const build = page.locator(".panel .btn.ember:not([disabled])");
      if (await build.count()) await build.last().click();
      const friends = page.locator(".tabs button").nth(1);
      if ((await page.locator(".tabs button").count()) > 1) {
        await friends.click();
        if ((await has(".friends")) && (await build.count()) && (await purse()).gold > 1000) { await build.first().click(); await once(`friends-${await page.locator(".rank").count()}`); }
        const guild = page.locator(".tabs button:has(.hot)");
        if (await guild.count()) { await guild.first().click(); while (await has(".branches .btn")) await page.locator(".branches .btn").last().click(); await once(`guild-${await page.locator(".branches .got").count()}`); }
      }
      await page.keyboard.press("Escape");
    }
    await page.keyboard.press("g"); await page.waitForTimeout(200);
    if (await has(".world")) { await once(`world-${Math.floor((parseInt(day.replace(/\D/g, "")) || 0) / 9)}`); if (await has(".agent button:not([disabled])")) { await page.locator(".agent button:not([disabled])").first().click(); await once("agent"); } if (await has(".relight .btn:not([disabled])")) { await page.click(".relight .btn"); await once("relight"); } await page.keyboard.press("Escape"); }
  };
  for (let i = 0; i < 2500; i++) {
    if (await has(".mishap")) { await snap("play-mishap"); return console.log("it fell over on", day); }
    if (await has(".finale")) {
      await page.waitForTimeout(2600);
      await snap("play-end");
      console.log("ended:", (await page.locator(".finale").innerText()).split("\n").slice(0, 2).join(" / "));
      await page.click(".finale .btn"); await page.waitForTimeout(500); await snap("play-after");
      await page.click(".aftermath .vigil-foot .btn >> nth=0"); await page.waitForTimeout(300); await snap("play-chronicle");
      await page.locator(".aftermath .vigil-foot .btn").last().click(); await page.waitForSelector(".title"); await page.waitForTimeout(500); await snap("play-title");
      return;
    }
    const step = async () => {
      if (await has(".face-off")) { const n = await page.locator(".face-off h2").innerText(); await once(`fight-${n.replace(/\W+/g, "")}`); if (await has(".face-off .btn")) await page.click(".face-off .btn"); if (await has(".ways-in button")) { await once("ways"); await page.locator(".ways-in button:not(:disabled)").last().click(); } await page.waitForTimeout(2400); return; }
      if (await has(".moment .btn")) { const down = (await page.locator(".moment .btn").count()) > 1; await page.waitForTimeout(down ? 1500 : 4500); await once(down ? "fallen" : "awaken"); return page.click(".moment .btn >> nth=0"); }
      if (await has(".fight")) {
        // Nobody can skip the last one, and it goes on for a while.
        if (await page.evaluate(() => (window as any).fight?.b().flame !== undefined)) {
          // Through your own house on foot, and then the one thing that is yours to do. The rest they fight out again.
          if (await has(".hall-over")) { await once("hall"); await page.keyboard.press("Enter"); return page.waitForTimeout(400); }
          if (await has(".lone .btn")) { await once("rising"); await page.click(".lone .btn"); return page.waitForTimeout(3000); }
          if (await has(".fight.away, .fight-bottom.lone")) return page.waitForTimeout(400);
          if (!seen.has("last-1")) { await once("last-1"); await page.keyboard.press("f"); }
          if (!(await has(".fight-top .btn.on"))) await page.keyboard.press("a");
          await once(`last-${await page.evaluate(() => Math.floor((window as any).fight.b().round / 5) * 5)}`);
          return page.waitForTimeout(1500);
        }
        // The first few are played by hand for a round or two, then left to them.
        const mine = page.locator(".end-round:not([disabled])");
        if (fights < BY_HAND && (await mine.count())) {
          for (let n = 0; n < 6 && (await has(".fighter:not([disabled]):not(.spent)")); n++) {
            await page.locator(".fighter:not([disabled]):not(.spent)").nth(n % (await page.locator(".fighter:not([disabled]):not(.spent)").count())).click();
            const foes = await page.evaluate(() => (window as any).fight.b().units.filter((u: any) => u.side === 1 && u.hp > 0).map((u: any) => u.tile as number));
            for (const f of foes.slice(0, 3)) {
              if (!(await has(".tile:not([disabled])"))) break;
              await page.locator(".tile").nth(f).hover();
              await page.waitForTimeout(120);
              if (await has(".chip.dealt")) { await once(`aim${fights}`); await page.locator(".tile").nth(f).click(); await page.waitForTimeout(1300); break; }
            }
            if (!(await has(".fight"))) return;
          }
          await once(`round${fights}`);
        }
        if (fights++ < BY_HAND && (await mine.count())) {
          await mine.first().click();
          await page.waitForTimeout(200);
          if (await has(".end-round:not([disabled])")) await page.click(".end-round");
          return page.waitForTimeout(3500);
        }
        // A great one cannot be skipped until it has shown what it does, so they fight it themselves until then.
        if (await has(".fight-top .skip")) return page.click(".fight-top .skip");
        if (!(await has(".fight-top .btn.on"))) await page.keyboard.press("a");
        return page.waitForTimeout(500);
      }
      if (await has(".said")) { await page.locator(".said button").nth(Math.floor(Math.random() * 7)).click(); return page.click(`.end-row .btn >> nth=${seen.has("mirror") ? 1 : 0}`); }
      if (await has(".likeness")) { await once("mirror"); return page.click(".end-row .ember"); }
      if (await has(".struck")) return page.waitForTimeout(400);
      if (await has(".staged .choices")) { await once(`staged-${(await page.locator(".staged .prose").first().innerText()).slice(0, 14).replace(/\W+/g, "")}`); return page.locator(".staged .choices button").last().click(); }
      if (await has(".vigil:not(.finale):not(.aftermath)")) { await once(`vigil-${(await page.locator(".telling-line").innerText()).slice(0, 14).replace(/\W+/g, "")}`); return page.locator(".vigil-foot .btn").last().click(); }
      if (await has(".unlit")) return page.keyboard.press(" ");
      if (await has(".omen")) { await once(`omen${seen.size}`); return page.click(".omen .btn"); }
      if (await has(".outcome .three")) { await once("three"); await page.locator(".outcome .three button").first().click(); await page.waitForTimeout(300); }
      if (await has(".outcome")) return page.click(".outcome .btn");
      if (await has(".result .btn")) return page.click(".result .btn");
      if (await has(".die")) return page.waitForTimeout(300);
      // Every other one stays up there.
      if (await has(".stay")) { await once(`stay-${stays % 2}`); return page.locator(stays++ % 2 ? ".stay .btn" : ".stay .last").first().click(); }
      if (await has(".landing")) { await once("landing"); return page.click(".landing .btn >> nth=0"); }
      if (await has(".choices")) { const t = await page.locator(".telling h2").innerText(); if (seen.size < 60) await once(`ev-${t.replace(/\W+/g, "")}`); return page.locator(".choices button[aria-disabled=false]").first().click(); }
      if (await has(".talk")) { await page.waitForTimeout(300); await page.keyboard.press("Escape"); return page.waitForTimeout(400); }
      if (await has(".hud.night")) return page.waitForTimeout(300);
      const now = await page.locator(".day b").innerText();
      if (now !== day) {
        day = now;
        idle = 0;
        if (!(await has(".spot-board"))) {
          day = "";
          if (!(await has(".spot-bar"))) return page.waitForTimeout(300);
          await page.keyboard.press("h"); await page.waitForSelector(".hire");
          return page.locator(".person .btn:not([disabled])").first().click();
        }
        // For a moment after the night no key does anything.
        for (let n = 0; n < 6 && !(await has(".panel")); n++) { await page.keyboard.press("q"); await page.waitForTimeout(300); }
        await page.waitForSelector(".board");
        for (let n = 0; n < (await page.locator(".quest-list:not(.out) button").count()) || (await has(".detail")); n++) {
          if (!(await has(".detail"))) await page.locator(".quest-list:not(.out) button").nth(n).click();
          if (await has(".hint .link")) await page.click(".hint .link");
          // What is said at the gate, one after the other, and every third time the evening with them.
          if (await has(".gate button:not([disabled])")) { const k = told++ % 3; const say = page.locator(".gate button").nth(k); if (await say.isEnabled()) { await say.click(); await once(`gate-${k}`); } }
          if (told % 3 === 1 && (await has(".evening:not([disabled])"))) { await page.click(".evening"); await once("through"); }
          const danger = (await has(".danger")) ? await page.locator(".danger").getAttribute("class") : "";
          const siege = !(await has(".back-to"));
          const go = page.locator(".send > .btn");
          if ((siege || !danger || /sure|good|own/.test(danger)) && (await go.isEnabled())) { await go.click(); if (siege) return; n = -1; }
          else await page.click(".back-to");
        }
        await page.keyboard.press("Escape");
        if (await has(".panel")) await page.keyboard.press("Escape");
        await page.keyboard.press("h"); await page.waitForSelector(".hire");
        const hire = page.locator(".person .btn:not([disabled])").first();
        if ((await hire.count()) && (await purse()).people < 7 && (await purse()).gold > 350) await hire.click();
        await page.keyboard.press("Escape");
        // His own hand, when there is room for what it takes out.
        if ((await has(".spot-fire:not(.kindle)")) && parseInt(day.replace(/\D/g, "")) % 7 === 0) {
          await page.keyboard.press("r"); await page.waitForSelector(".tabs");
          if (await has(".by-hand .btn:not([disabled])")) { await page.click(".by-hand .btn"); await once("by-hand"); }
          await page.keyboard.press("Escape");
        }
        return grow();
      }
      // An evening with whoever is nearest.
      if (sat !== day && seats++ < 5 && (await has(".hud .end"))) {
        sat = day;
        const near = await page.evaluate(() => (window as any).hall?.people().filter((p: any) => !["you", "kirel", "aeris", "braneth", "mavren", "solira"].includes(p.id) && p.seated && p.x > 400)[0]);
        if (near) {
          const box = (await page.locator(".scene canvas").boundingBox())!;
          await page.mouse.click(box.x + (near.x / 1024) * box.width, box.y + ((near.y - 20) / 576) * box.height);
          await page.waitForSelector(".talk", { timeout: 8000 }).catch(async (e) => { await snap(`no-talk-${day}`); throw e; });
          await once("talk");
          const asks = page.locator(".asks li button:not([aria-disabled=true])");
          await asks.nth(Math.max(0, (await asks.count()) - 2)).click();
        }
        return;
      }
      // The day will not end while something is open, and nothing above knew what it was.
      if (++idle > 12) {
        idle = 0;
        const open = await page.evaluate(() => { const s = (window as any).hearth.getState(); return JSON.stringify({ panel: s.panel, focus: s.focus, night: s.night, day: s.game.day, gold: s.game.gold, unpaid: s.game.unpaid, pending: s.game.pending, inert: !!document.querySelector(".hud[inert]"), veil: document.querySelector(".veil,.vigil,.talk,.panel")?.className }); });
        console.log(day, "nothing happens:", open.slice(0, 400));
        await snap(`idle-${day}`);
        await page.keyboard.press("Escape"); await page.waitForTimeout(400);
        if (await has(".settings")) await page.keyboard.press("Escape");
        return page.waitForTimeout(300);
      }
      await page.keyboard.press(" ");
      return page.waitForTimeout(400);
    };
    let failed = false;
    await step().catch((e: Error) => { failed = true; console.log(day, e.message.split("\n").slice(0, 4).join(" | ").slice(0, 300)); });
    lost = failed ? lost + 1 : 0;
    if (lost >= 5) { await snap("play-stuck"); console.log("stuck:", await page.evaluate(() => `${document.querySelector(".box")?.innerHTML.replace(/<svg.*?<\/svg>/g, "").slice(0, 900)} ${JSON.stringify((window as any).hearth?.getState?.()?.game?.pending ?? null)}`)); return; }
  }
  await snap("play-stuck");
  console.log("did not finish", day);
}, dir, { width, height });
