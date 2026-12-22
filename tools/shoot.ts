import { chromium, type Page } from "playwright-core";

/** Open the game in the installed Chrome and hand the page to a script. For looking at our own work. */
export async function shoot(run: (page: Page, snap: (name: string) => Promise<void>) => Promise<void>, dir: string, size = { width: 1280, height: 720 }) {
  const browser = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", args: ["--use-angle=metal", "--mute-audio", "--autoplay-policy=no-user-gesture-required"] });
  const page = await browser.newPage({ viewport: size, locale: process.env.TONGUE ?? "en" });
  const problems: string[] = [];
  page.setDefaultTimeout(8000);
  page.on("console", (m) => { if (["error", "warning"].includes(m.type())) problems.push(`${m.type()}: ${m.text().slice(0, 300)}`); });
  page.on("pageerror", (e) => problems.push(`page: ${e.stack?.slice(0, 500)}`));
  try {
    await page.goto(process.env.URL ?? "http://127.0.0.1:5199/");
    await page.waitForSelector(".title", { timeout: 15000 });
    await run(page, async (name) => void (await page.screenshot({ path: `${dir}/${name}.png` })));
  } finally {
    console.log(problems.length ? [...new Set(problems)].join("\n") : "no console problems");
    await browser.close();
  }
}
