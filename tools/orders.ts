/**
 * Is there anything to decide at the gate? Plays whole games, and for every party that can be told something on its way out
 * fights the same fights three times over: told nothing, told to come home, and told that it has to be done.
 * What each comes to is in gold, by `PRICE` in the bot. `npx vite-node tools/orders.ts 12 [from] [fights]`
 */
import { playGame, PRICE, watching, weigh, worth } from "../src/rules/bot";
import { heroes } from "../src/rules/battle";
import { monthOf } from "../src/content/guild";
import { mayOrder } from "../src/rules/days";
import { mayGo, others } from "../src/rules/keeper";
import { levelOf, maxHp } from "../src/rules/people";
import { canSend, partyLimit } from "../src/rules/quests";
import type { Adventurer, Game, Quest } from "../src/rules/types";

const [n = "12", from = "0", fights = "8"] = process.argv.slice(2);
const KEYS = ["none", "home", "done"] as const;
type Key = (typeof KEYS)[number];
interface Sheet { month: number; kind: string; odds: number; best: Key; of: Record<Key, number>; dead: Record<Key, number>; cheap: Key; dear: Key }
const sheets: Sheet[] = [];
function look(g: Game, q: Quest, party: Adventurer[]) {
  const all = weigh(g, q, party, +fights);
  const mean = (price: typeof PRICE) => Object.fromEntries(all.map(({ order, job, fights: f }) => [order ?? "none", f.reduce((s, b) => s + worth(g, job, b, price), 0) / f.length])) as Record<Key, number>;
  const top = (of: Record<Key, number>) => KEYS.filter((k) => of[k] !== undefined).sort((a, b) => of[b] - of[a])[0];
  const of = mean(PRICE);
  sheets.push({
    month: monthOf(g.day), kind: q.kind, odds: all[0].fights.filter((b) => b.over === "win").length / +fights, best: top(of), of,
    dead: Object.fromEntries(all.map(({ order, fights: f }) => [order ?? "none", f.reduce((s, b) => s + heroes(b).filter((u) => u.hp <= 0).length, 0) / f.length])) as Record<Key, number>,
    cheap: top(mean({ ...PRICE, level: PRICE.level / 2 })), dear: top(mean({ ...PRICE, level: PRICE.level * 2 })),
  });
}
/** Once a morning, whoever is in and can stand, sent to whatever is up: the best of them, and then the rest. Not every party that goes out is the best there is. */
let day = -1;
watching.gate = (g, q, party) => {
  look(g, q, party);
  if (g.day === day) return;
  day = g.day;
  for (const x of g.board.filter((b) => b !== q && canSend(g, b)).slice(0, 2)) {
    const free = others(g).filter((a) => mayGo(a, x) && a.wounds < maxHp(a) * 0.5 && !party.includes(a)).sort((a, b) => levelOf(b) - levelOf(a)).slice(0, partyLimit(g, x));
    if (free.length > 2 && (!x.hero || free.some((a) => a.id === x.hero)) && mayOrder(g, x, free)) look(g, x, free);
  }
};
for (let i = +from; i < +from + +n; i++) playGame(1000 + i * 77, "true", 1);
for (const s of sheets) console.log(JSON.stringify(s));
