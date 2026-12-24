import { TRAITS } from "../content/people";
import { OWN_FIRST, PLEA, PLEA_IDS, pleaEvent, type PleaId } from "../content/pleas";
import { originOf, others } from "./keeper";
import { paired } from "./people";
import { pick } from "./rng";
import { isRaised } from "./story";
import type { Adventurer, Game, Pending, Slot } from "./types";

const marked = (a: Adventurer, how: "scar" | "deed") => a.traits.some((t) => TRAITS[t]?.earned === how);
const partner = (g: Game, a: Adventurer) => others(g).find((b) => paired(a, b) && !b.questId);
/** Whether it is theirs to ask. */
const FITS: Record<PleaId, (g: Game, a: Adventurer) => boolean> = {
  scar: (_, a) => marked(a, "scar"),
  song: (_, a) => marked(a, "deed"),
  cold: (_, a) => a.corruption >= 40,
  beside: (g, a) => !!partner(g, a),
  stone: (_, a) => a.race === "dwarf" && a.cast !== "torga",
  hearth: (_, a) => a.cls === "cleric",
  dead: (_, a) => a.cls === "rogue" && a.cast !== "joss",
  road: (g, a) => a.cls === "warrior" && originOf(g) !== "sexton",
  blade: (_, a) => !!a.gear.weapon?.named,
  home: (g, a) => !!a.ended && !a.beside && g.day >= 40 && others(g).length >= 7 && g.day >= (g.flags[`said:${a.cast}`] ?? 0) + 8,
};
/** Now and then somebody who has earned it asks for something that only you can give them. Once each, and nobody asks twice. */
export function petition(g: Game): Extract<Pending, { t: "event" }> | undefined {
  if (g.day < PLEA.from || g.day > PLEA.to || g.day < (g.flags.plea ?? -99) + PLEA.every) return undefined;
  // Hodur does not make speeches.
  const may = others(g).filter((a) => !a.questId && !a.word && a.quests >= PLEA.quests && a.loyalty >= PLEA.loyalty && a.corruption < 100 && !isRaised(a) && a.cast !== "hodur");
  const open = PLEA_IDS.filter((k) => !g.seen.includes(pleaEvent(k)) && may.some((a) => FITS[k](g, a)));
  const own = open.filter((k) => PLEA_IDS.indexOf(k) < OWN_FIRST);
  if (!open.length) return undefined;
  const k = pick(g, own.length ? own : open);
  const hero = may.filter((a) => FITS[k](g, a)).sort((x, y) => y.quests - x.quests)[0];
  g.seen.push(pleaEvent(k));
  g.flags.plea = g.day;
  return { t: "event", event: pleaEvent(k), hero: hero.id, other: k === "beside" ? partner(g, hero)!.id : undefined };
}
export const gave = (a: Adventurer, k: PleaId) => a.word?.k === k && a.word.yes;
/** Nor does anybody else carry it before then. */
export const keptBy = (a: Adventurer, slot: Slot) => slot === "weapon" && gave(a, "blade") && !!a.gear.weapon?.named;
/** What you said would go into the ground with them does, and if they are ever got up again they have it. */
export function buryWith(a: Adventurer): Adventurer["gear"] {
  const weapon = keptBy(a, "weapon") ? a.gear.weapon : undefined;
  if (!weapon) return {};
  delete a.gear.weapon;
  return { weapon };
}
/** Those you let go, who said they would see it from there. */
export const cameBack = (g: Pick<Game, "fallen">) => g.fallen.filter((f) => f.cause === "left" && gave(f.who, "home")).map((f) => f.who);
