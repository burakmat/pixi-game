/**
 * Plays many whole games and prints how they went. `npm run balance -- 200 true 1`
 * The careful player can be told what kind of landlord to be: `EVENING=mix|people|party|fire`, `ORDER=best|none|home|done`, `ANSWER=mix|yes|no`.
 */
import { habits, playGame } from "../src/rules/bot";
import { POWER_IDS, RIVAL_IDS } from "../src/content/powers";
import { STAFF_IDS } from "../src/content/staff";
import { yourPlace } from "../src/rules/outside";
import { levelOf } from "../src/rules/people";
import type { Difficulty } from "../src/rules/types";

const [n = "100", difficulty = "true", skill = "1"] = process.argv.slice(2);
const told = process.env as Record<string, string | undefined>;
Object.assign(habits, told.EVENING && { evening: told.EVENING }, told.ORDER && { order: told.ORDER }, told.ANSWER && { answer: told.ANSWER });
const runs = Array.from({ length: +n }, (_, i) => playGame(1000 + i * 77, difficulty as Difficulty, +skill));
const avg = (f: (g: (typeof runs)[number]) => number) => (runs.reduce((s, g) => s + f(g), 0) / runs.length).toFixed(1);
const count = (f: (g: (typeof runs)[number]) => boolean) => runs.filter(f).length;
console.log(`${n} games on ${difficulty}, skill ${skill}`);
console.log("won", count((g) => !!g.over?.win), "| lost siege", count((g) => g.over?.reason === "siege" && !g.over.win), "| ruin", count((g) => g.over?.reason === "ruin"), "| unfinished", count((g) => !g.over));
console.log("end day", avg((g) => g.day), "gold", avg((g) => g.gold), "earned", avg((g) => g.totals.gold), "rep", avg((g) => g.rep));
console.log("quests won", avg((g) => g.totals.quests), "lost", avg((g) => g.totals.lost), "bosses", avg((g) => g.bosses.length), "regions lost", avg((g) => Object.values(g.regions).filter((r) => r.lost).length));
console.log("dead", avg((g) => g.fallen.filter((f) => f.cause === "battle").length), "turned", avg((g) => g.fallen.filter((f) => f.cause === "hollow").length), "left", avg((g) => g.fallen.filter((f) => f.cause === "left").length));
console.log("roster", avg((g) => g.roster.length), "level", avg((g) => g.roster.reduce((s, a) => s + levelOf(a), 0) / Math.max(1, g.roster.length)), "rooms", avg((g) => Object.values(g.rooms).reduce((s, x) => s + x, 0)));
console.log("place", avg((g) => yourPlace(g)), "friends", avg((g) => STAFF_IDS.reduce((s, k) => s + g.staff[k], 0)), "favor", POWER_IDS.map((p) => `${p} ${avg((g) => g.favor[p])}`).join(" "), "| ring won", avg((g) => g.chronicle.filter((e) => e.k === "ringWon").length), "lost", avg((g) => g.chronicle.filter((e) => e.k === "ringLost").length), "poached", avg((g) => g.chronicle.filter((e) => e.k === "poached").length));
console.log("evenings with people", avg((g) => g.flags.evenings ?? 0), "embers by hand", avg((g) => g.flags.byHand ?? 0), "word", avg((g) => g.flags.word ?? 0), "will not go on it again", avg((g) => g.roster.filter((a) => a.refuses).length));
console.log("rivals", RIVAL_IDS.map((r) => `${r} ${avg((g) => g.rivals[r])}`).join(" "));
