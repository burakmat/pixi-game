import { MOVES, type Effect } from "../content/moves";
import { became } from "../rules/became";
import { SPENT } from "../content/cast";
import { cap, list, low, raw, t } from "../locale";
import { sheIsBack, sheIsOut } from "../rules/company";
import { canSit } from "../rules/keeper";
import { isRaised } from "../rules/story";
import type { Adventurer, Game, Mods, Outcome } from "../rules/types";

/** Words written from numbers, so that no text can promise what the rules do not keep. */
export const moveName = (id: string) => t(`move.${id.split("~")[0]}`);
/** What it has grown into, in their hands: a name and a line. */
export const moveTurn = (id: string): [string, string] | undefined => (id.includes("~") ? (raw(`turn.${id.split("~")[1]}`) as [string, string]) : undefined);

export function moveFacts(id: string): string[] {
  const m = MOVES[id];
  const out: string[] = [];
  const [lo, hi] = m.range ?? [1, 1];
  if (m.aim !== "self") out.push(lo === 0 ? t("fightUi.reachSelf", { hi }) : hi === 1 ? t("fightUi.close") : t("fightUi.reach", { lo, hi }));
  if (m.once) out.push(t("fightUi.once"));
  else if (m.cd) out.push(t("fightUi.cd", { n: m.cd + 1 }));
  if (m.free) out.push(t("fightUi.free"));
  if (m.low) out.push(t("fightUi.low"));
  return out;
}
/** What it does, given how hard whoever uses it hits. */
export function moveDoes(id: string, atk: number): string {
  const m = MOVES[id];
  const onSelf = m.aim === "self" && m.area !== "party";
  const one = (e: Effect): string => {
    const mine = "on" in e && e.on === "self" ? "Self" : onSelf ? "Self" : "";
    switch (e.e) {
      case "hit": return [t("does.hit", { n: Math.max(1, Math.round(atk * e.pow)) }), e.pierce && t("does.pierce"), e.execute && t("does.execute", { n: e.execute }), e.drain && t("does.drain", { n: e.drain })].filter(Boolean).join(", ");
      case "push": case "pull": return t(`does.${e.e}`, { n: e.n });
      case "set": return t(`does.set${e.on === "self" ? "Self" : ""}`, { what: t(`does.be.${e.s}`), n: e.n });
      case "heal": case "shield": if (e.on === "all" || (e.e === "shield" && e.on === "allies" && onSelf)) return t("does.shieldAll", { n: Math.round(e.pct * 100) });
        return t(`does.${e.e}${mine && m.aim !== "ally" ? "Self" : ""}`, { n: Math.round(e.pct * 100) });
      case "raise": case "pay": return t(`does.${e.e}`, { n: Math.round(e.pct * 100) });
      case "ward": return t(`does.ward${e.on === "self" ? "Self" : ""}`);
      case "again": return t(e.on === "self" ? "does.again" : m.area === "party" ? "does.againAll" : "does.againOther");
      case "fleet": return t(e.on === "self" ? "does.fleetSelf" : onSelf ? "does.fleetAll" : "does.fleet");
      case "clear": return t(onSelf ? "does.clearAll" : "does.clear");
      case "lay": return t(`does.lay.${e.tile}`, { n: e.n ?? 0 });
      case "call": case "cool": case "fire": return t(`does.${e.e}`, { n: e.n });
      default: return t(`does.${e.e}`);
    }
  };
  // What it costs, and where it takes them, is theirs alone. The rest happens to everybody in the area.
  const alone = m.does.filter((e) => e.e === "pay" || e.e === "leap").map((e) => `${cap(one(e))}. `).join("");
  const parts = m.does.filter((e) => e.e !== "pay" && e.e !== "leap").map((e) => cap(one(e))).join(". ");
  if (!parts) return alone.trim();
  // Only if something really lands on that area: what is for the user, or for all of yours, says so by itself.
  const lands = (e: Effect) => !["pay", "leap", "cool"].includes(e.e) && !("on" in e && (e.on === "self" || e.on === "all" || (onSelf && e.on === "allies")));
  const where = m.area && m.area !== "one" && m.does.some(lands) ? `${t(`area.${m.area === "foes" && m.most ? "few" : m.area}`, { n: m.most ?? m.len ?? 3 })}: ` : "";
  return `${alone}${where}${where ? low(parts[0]) + parts.slice(1) : parts}.`;
}

/** Turns a number in the rules into the one the player should read. */
const SHOW: Partial<Record<keyof Mods, (n: number) => number | undefined>> = {
  crit: (n) => n * 1.5,
  regen: (n) => n * 3, partyRegen: (n) => n * 3,
  mana: (n) => (n >= 30 ? n : undefined),
  stunResist: (n) => (n >= 60 ? n : undefined),
  slow: (n) => (n >= 25 ? n : undefined),
};
export function modLines(all: Mods): string[] {
  // Both of them are the same thing to whoever is hit, so it is said once.
  const { critDmg, ...rest } = all;
  const mods: Mods = critDmg && rest.crit ? { ...rest, crit: rest.crit + critDmg / 1.5 } : all;
  return Object.entries(mods).flatMap(([k, v]) => {
    const text = raw(`mod.${k}`);
    const n = v ? (SHOW[k as keyof Mods] ?? ((x: number) => x))(v) : undefined;
    if (!n || typeof text !== "string") return [];
    const r = Math.round(n) || Math.sign(n);
    return [cap(t(`mod.${k}`, { n: `${r > 0 ? "+" : "−"}${Math.abs(r)}`, u: Math.abs(r) }))];
  });
}

/** Died in a fight, in the last three days. */
export const mourned = (g: Game) => g.fallen.filter((f) => f.cause === "battle" && f.day > 0 && g.day - f.day < 3).at(-1)?.who;
/** Whether something is so by now. More than one, with spaces between, and all of them have to be. */
export const holds = (g: Game, when: string): boolean => when.split(" ").every((k) => {
  if (k.startsWith("no:")) return !g.flags[k.slice(3)];
  if (k.startsWith("seen:")) return g.seen.includes(k.slice(5));
  if (k === "out") return sheIsOut(g);
  if (k === "back") return sheIsBack(g);
  if (k === "mourning") return !!mourned(g);
  if (k === "raised") return g.roster.some((a) => isRaised(a) && !a.questId);
  if (k === "dead") return g.fallen.some((f) => f.cause !== "left" && f.day > 0 && ![...g.roster, ...g.hollows].some((a) => a.id === f.who.id));
  if (k === "orrin") return g.roster.some((a) => a.name === "Orrin" && !a.questId);
  // Somebody who is in the house and still themselves, and, with a number, how their own story ended.
  const [, who, end] = /^cast:(\w+)(?:\.(\d))?$/.exec(k) ?? [];
  return who ? g.roster.some((a) => a.cast === who && !a.questId && a.corruption < 100 && !isRaised(a)) && (!end || g.flags[`end:${who}`] === +end) : !!g.flags[k];
});
/** What somebody from the cast would say by themselves: like who they are, and, once their own story is over, half of the time like who they have become. */
export function muses(a: Adventurer, late = false): string {
  const from = late ? 6 : 0;
  const after = a.ended && (raw(`after.${a.cast}`) as string[])[a.ended - 1];
  const spent = a.ended ? SPENT[a.cast!] : undefined;
  const lines = list(`cast.${a.cast}.${late ? "late" : "barks"}`).filter((_, i) => !spent?.includes(from + i));
  return after && Math.random() < 0.5 ? after : lines[Math.floor(Math.random() * lines.length)];
}
/** What a scene adds for somebody who has done a certain thing before it. */
export const echoes = (g: Game, id: string): string[] =>
  Object.entries((raw(`story.echo.${id}`) as Record<string, string> | undefined) ?? {}).filter(([k]) => holds(g, k)).map(([, line]) => line);
/** What they still have to say about what you answered them. */
export const wordOf = (a: Adventurer): string => (a.word ? t(`plea.mark.${a.word.k}.${a.word.yes ? 0 : 1}`, { name: a.name.split(" ")[0] }) : "");
/** What became of them, as far as it was your doing. */
export const becameOf = (g: Game, a: Adventurer, alive: boolean): string =>
  became(g, a, alive).map((x) => t(`became.${x.k}`, { name: short(a.name), other: short(x.other ?? ""), who: short(x.who ?? ""), thing: x.boss ? t(`named.${x.boss}`) : "", hill: x.hill ? low(t(`hills.${x.hill[0]}.${x.hill[1]}.0`)) : "" })).join(" ");
const short = (name: string) => name.split(" ")[0];
/** How whoever went in front brought them home, and that it was not all of them, if it was not. */
export const ledText = (o: Pick<Outcome, "led" | "win" | "people">) => (o.led ? t(`led.${o.led.way}.${o.led.way === "alone" ? (o.led.found ? "found" : "quiet") : o.led.way === "home" && o.people.some((p) => p.died) ? (o.win ? "price" : "lost") : o.win ? "win" : "loss"}`, { name: short(o.led.name) }) : "");
/** What this evening would do for this one, or why there is none. */
export const sitNote = (g: Game, a: Adventurer) => (!canSit(g, a) ? t(g.flags.abed === g.day ? "chat.sitAbed" : "chat.sitDone") : [t("chat.sitTip"), a.wounds > 0 && t("chat.sitHurt"), a.train && !a.wounds && g.rooms.yard > 0 && t("chat.sitYard")].filter(Boolean).join(" "));
