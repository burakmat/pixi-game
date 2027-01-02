import { ENTRIES, ENTRY, entryAt, ENTRY_KINDS, type EntryId } from "../content/entries";
import { THROUGH } from "../content/keeper";
import { ENEMIES } from "../content/world";
import { afflict, alive, endTurn, heroes, plan, shove, standing, unitAt, type Battle, type BattleEvent, type Unit } from "./battle";
import { at, COLS, dist, TILES, xOf, yOf } from "./field";
import type { Adventurer, Quest } from "./types";

/** One of them, and nobody in particular. */
const foes = (b: Battle) => alive(b, 1).filter((u) => u.enemy && !u.boss && !u.who);
const front = (b: Battle) => foes(b).filter((u) => ENEMIES[u.enemy!].row === "front" && (u.mods.stunResist ?? 0) < 60 && xOf(u.tile) < COLS - 1 && !unitAt(b, u.tile + 1)).sort((x, y) => xOf(y.tile) - xOf(x.tile));
const back = (b: Battle) => foes(b).filter((u) => (u.mods.stunResist ?? 0) < 60).sort((x, y) => xOf(y.tile) - xOf(x.tile) || x.id - y.id).slice(0, 2);
const bare = (b: Battle) => heroes(b).filter((u) => u.hp > 0 && !u.ward && !u.guest).sort((x, y) => x.hp - y.hp).slice(0, 2);
/** Whoever has least to do here, and can be spoken to. */
export const talkedTo = (b: Battle): Unit | undefined =>
  alive(b, 1).length < 3 ? undefined : foes(b).filter((u) => !u.mark && !u.lead && ["goblin", "human"].includes(u.faction!)).sort((x, y) => ENEMIES[x.enemy!].cost - ENEMIES[y.enemy!].cost || x.id - y.id)[0];
const worthIt = (b: Battle, k: EntryId) => (k === "quiet" ? back(b).length > 1 : k === "break" ? front(b).length > 0 : k === "talk" ? !!talkedTo(b) : k === "pray" ? bare(b).length > 1 : true);

/** The ways in that this place has, and who would go first. It is shut if nobody has enough of it. */
export function waysIn(b: Battle, q: Quest, party: Adventurer[]): { k: EntryId; who: Adventurer; at: number; open: boolean }[] {
  if (!ENTRY_KINDS.includes(q.kind) || q.late || b.round > 1) return [];
  return ENTRIES[q.kind === "hollow" ? "hollow" : q.region].filter((k) => worthIt(b, k)).map((k) => {
    const s = ENTRY[k].stat;
    const who = party.reduce((x, y) => (y.stats[s] > x.stats[s] ? y : x));
    const at = entryAt(q.level) - (q.through ? THROUGH.less : 0);
    return { k, who, at, open: who.stats[s] >= at };
  });
}

/** Before the first round. No dice: what the button says is what happens, and what it costs. */
export function enterBy(b: Battle, k: EntryId, leader: string): BattleEvent[] {
  const out: BattleEvent[] = [];
  const you = heroes(b).find((u) => u.who === leader && u.hp > 0);
  if (!you || b.round > 1 || !worthIt(b, k)) return out;
  if (k === "quiet") {
    const two = back(b);
    you.tile = standing(b, COLS - 1, yOf(two[0].tile));
    out.push({ k: "leap", id: you.id, tile: you.tile });
    for (const v of two) afflict(b, v, "stun", 1, out);
    // Whoever is left has seen who came from there. It is counted down once before they come.
    afflict(b, you, "mark", 2, out);
  }
  if (k === "break") {
    for (const v of front(b)) shove(b, you, v, 1, 0, 1, out);
    for (const u of heroes(b)) afflict(b, u, "roused", 1, out);
    afflict(b, you, "taunt", 1, out);
    // It is counted down once before they come.
    afflict(b, you, "mark", 2, out);
  }
  if (k === "read") {
    for (const u of heroes(b)) if (u.hp > 0) { u.st.root = 1; out.push({ k: "status", to: u.id, s: "root" }); }
    const c = structuredClone(b);
    c.blind = true;
    const good = (t: number) => b.tiles[t].k === "open" && !b.tiles[t].trap && !b.tiles[t].fire && !unitAt(b, t);
    const steps = endTurn(c).flatMap((e) => (e.k === "walk" && b.units.some((u) => u.id === e.id && u.side === 1) ? [e.path[1]] : []));
    const near = Array.from({ length: TILES }, (_, i) => i).sort((x, y) => dist(x, at(4, 2)) - dist(y, at(4, 2)) || x - y);
    const tiles = [...new Set([...steps, ...near])].filter((t) => t !== undefined && good(t)).slice(0, 2);
    for (const t of tiles) b.tiles[t].trap = true;
    out.push({ k: "ground", tiles });
  }
  if (k === "pray") {
    for (const u of bare(b)) { u.ward = true; out.push({ k: "ward", to: u.id, on: true }); }
    Object.assign(you, { acted: true, steps: 0 });
  }
  if (k === "talk") {
    const gone = talkedTo(b)!;
    Object.assign(gone, { hp: 0, intent: undefined });
    out.push({ k: "goes", id: gone.id });
    for (const v of alive(b, 1)) afflict(b, v, "roused", 3, out);
  }
  plan(b);
  return out;
}
