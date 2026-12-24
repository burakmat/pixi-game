import type { Effect, Move } from "./moves";

/** At these levels a move somebody has used a thousand times becomes theirs: first the plain one, then the one only they have. */
export const DEEP_LEVELS = [5, 9];
const hit = (pow: number, more: Partial<Extract<Effect, { e: "hit" }>> = {}): Effect => ({ e: "hit", pow, ...more });
const set = (s: Extract<Effect, { e: "set" }>["s"], n: number, on?: "self" | "allies"): Effect => (on ? { e: "set", s, n, on } : { e: "set", s, n });
const on = "allies" as const;

export const PLAIN: Record<string, Record<string, Partial<Move>>> = {
  strike: { through: { area: "line", len: 2, does: [hit(0.95)] }, drive: { does: [hit(0.95), { e: "push", n: 1 }] }, open: { does: [hit(0.75), set("mark", 1)] } },
  halberd: { through: { area: "line", len: 3, does: [hit(0.9)] }, drive: { does: [hit(0.9), { e: "push", n: 1 }] }, open: { does: [hit(0.7), set("mark", 1)] } },
  wideSwing: { round: { area: "ring", does: [hit(0.8)] }, drive: { does: [hit(0.75), { e: "push", n: 1 }] }, one: { area: "one", does: [hit(1.2)] } },
  bolt: { far: { range: [1, 6], does: [hit(1)] }, near: { range: [1, 2], does: [hit(1.3)] }, lit: { does: [hit(0.7), set("burn", 1), { e: "fire", n: 2 }] } },
  smite: { far: { range: [1, 5], does: [hit(0.95)] }, back: { does: [hit(0.8, { drain: 60 })] }, show: { does: [hit(0.7), set("mark", 1)] } },
  pole: { far: { range: [1, 4], does: [hit(0.9)] }, back: { does: [hit(0.85, { drain: 60 })] }, show: { does: [hit(0.7), set("mark", 1)] } },
  stab: { twice: { does: [hit(0.57), hit(0.57)] }, tendon: { does: [hit(1), set("slow", 1)] }, deep: { does: [hit(1, { execute: 60 })] } },
  shot: { far: { range: [2, 8], does: [hit(1.05)] }, near: { range: [1, 3], does: [hit(1.2)] }, tendon: { does: [hit(0.95), set("slow", 1)] } },
};
export const OWN: Record<string, Record<string, Partial<Move>>> = {
  barway: { far: { range: [1, 4] }, long: { does: [{ e: "lay", tile: "wall", n: 4 }] } },
  dig: { far: { range: [1, 3] }, soon: { cd: 1 } },
  millburner: { far: { range: [1, 5] }, hard: { does: [{ e: "pay", pct: 0.08 }, { e: "leap" }, hit(1.1)] } },
  inHisPlace: { soon: { cd: 1 }, set: { does: [{ e: "swap" }, { e: "ward", on: "self" }, set("brace", 1, "self")] } },
  longBlade: { long: { len: 5 }, hard: { does: [hit(1.4, { pierce: true })] } },
  noMaam: { wide: { area: "foes", does: [set("weak", 2), set("taunt", 1, "self")] }, soon: { cd: 1 } },
  shutDoors: { hard: { does: [hit(0.95), { e: "fire", n: 3 }] }, soon: { cd: 1 } },
  seenTheDay: { long: { does: [set("mark", 3)] }, weak: { does: [set("mark", 2), set("weak", 1)] } },
  footnote: { hard: { does: [hit(1), { e: "push", n: 3 }] }, row: { area: "line", len: 4, does: [hit(0.7), { e: "push", n: 3 }] } },
  otherDoor: { ward: { cd: 2, does: [{ e: "swap" }, { e: "ward", on }] }, them: { aim: "any" } },
  oneBean: { far: { range: [1, 8] }, hard: { does: [{ e: "pay", pct: 0.1 }, hit(0.4), set("poison", 3), set("slow", 2)] } },
  otherVoice: { hard: { does: [hit(0.9), { e: "pull", n: 3 }, set("slow", 1)] }, weak: { does: [hit(0.5), { e: "pull", n: 3 }, set("weak", 1)] } },
  toll: { hard: { does: [hit(0.85), { e: "push", n: 1 }] }, push: { does: [hit(0.6), { e: "push", n: 2 }] } },
  patentCure: { far: { range: [0, 4] }, ward: { does: [{ e: "clear", on }, { e: "heal", pct: 0.45, on }, { e: "ward", on }] } },
  untie: { heal: { does: [{ e: "clear", on }, { e: "fleet", on }, { e: "heal", pct: 0.22, on }] }, bold: { does: [{ e: "clear", on }, { e: "fleet", on }, { e: "heal", pct: 0.1, on }, set("roused", 1, "allies")] } },
  wash: { reach: { range: [1, 2], melee: undefined, does: [hit(1.15, { drain: 80 }), set("weak", 1)] }, soon: { cd: undefined, does: [hit(0.9, { drain: 80 })] } },
  lampLit: { heavy: { does: [{ e: "shield", pct: 0.34, on }, { e: "fleet", on }] }, warm: { does: [{ e: "shield", pct: 0.2, on }, { e: "fleet", on }, { e: "heal", pct: 0.12, on }] } },
  shortStraw: { cheap: { does: [{ e: "pay", pct: 0.03 }, { e: "again", on }] }, bold: { does: [{ e: "pay", pct: 0.12 }, { e: "again", on }, set("roused", 1, "allies")] } },
  snare: { far: { range: [1, 6] }, soon: { cd: undefined } },
  runOn: { far: { range: [2, 7] }, hard: { does: [hit(1.15), { e: "leap" }] } },
  politeWord: { long: { does: [set("mark", 2), set("hidden", 1, "self")] }, weak: { does: [set("mark", 1), set("weak", 1), set("hidden", 1, "self")] } },
  tunnel: { hard: { does: [{ e: "leap" }, hit(0.8)] }, soon: { cd: 1 } },
  collect: { hard: { does: [hit(1), { e: "pull", n: 3 }] }, stay: { does: [hit(0.6), { e: "pull", n: 3 }, set("root", 1)] } },
  fiveNotes: { hard: { does: [hit(1.25), { e: "fleet", on: "self" }] }, soon: { cd: undefined, does: [hit(0.8), { e: "fleet", on: "self" }] } },
  hook: { hard: { does: [hit(0.9), { e: "pull", n: 2 }] }, weak: { does: [hit(0.5), { e: "pull", n: 2 }, set("weak", 1)] } },
  headstone: { long: { does: [{ e: "lay", tile: "stone", n: 5 }] }, hard: { aim: "spot", does: [hit(0.35), { e: "push", n: 1 }, { e: "lay", tile: "stone", n: 3 }] } },
  bramble: { far: { range: [1, 6] }, wide: { area: "square" } },
  setLamp: { far: { range: [1, 5], cd: 2 }, long: { does: [{ e: "lay", tile: "lamp", n: 6 }] } },
  oneMoreVerse: { bold: { does: [{ e: "again", on }, set("roused", 1, "allies")] }, soon: { cd: 1 } },
  onMe: { long: { does: [set("roused", 2, "allies"), set("taunt", 1, "self")] }, set: { does: [set("roused", 1, "allies"), set("taunt", 1, "self"), set("brace", 1, "self")] } },
};
/** For somebody without a move of their own. */
export const TRADE: Record<string, Record<string, Partial<Move>>> = {
  shove: { push: { does: [hit(0.4), { e: "push", n: 4 }] }, hard: { does: [hit(0.85), { e: "push", n: 2 }] } },
  burst: { hard: { does: [hit(1), { e: "fire", n: 2 }] }, long: { does: [hit(0.75), { e: "fire", n: 4 }] } },
  mend: { far: { range: [0, 6] }, hard: { does: [{ e: "heal", pct: 0.42, on }] } },
  knife: { far: { range: [2, 6] }, hard: { does: [hit(0.95)] } },
};
export const DEEP: Record<string, Record<string, Partial<Move>>> = { ...PLAIN, ...OWN, ...TRADE };
