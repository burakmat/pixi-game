import type { ClassId, Kind, Mods, Rarity } from "../rules/types";

/** `mods` are per tier (1 to 4) and scale with rarity. */
export const ITEMS: Record<string, { slot: Kind; classes?: ClassId[]; mods: Mods; icon: string; legendary?: true; /** Not yours to sell. */ keep?: true; /** Good for one kind of person: it waits until you put it in a hand. */ hand?: true }> = {
  sword: { slot: "weapon", classes: ["warrior", "rogue"], mods: { dmgPct: 7, crit: 2 }, icon: "sword" },
  axe: { slot: "weapon", classes: ["warrior"], mods: { dmgPct: 9 }, icon: "axe" },
  hammer: { slot: "weapon", classes: ["warrior", "cleric"], mods: { dmgPct: 6, jolt: 14 }, icon: "hammer" },
  dagger: { slot: "weapon", classes: ["rogue"], mods: { dmgPct: 6, crit: 4 }, icon: "dagger" },
  staff: { slot: "weapon", classes: ["mage", "cleric"], mods: { dmgPct: 6, still: 4 }, icon: "staff" },
  tome: { slot: "weapon", classes: ["mage"], mods: { dmgPct: 9 }, icon: "tome" },
  censer: { slot: "weapon", classes: ["cleric"], mods: { healPct: 10, dmgPct: 3 }, icon: "censer" },
  plate: { slot: "armor", classes: ["warrior"], mods: { armor: 5, hpPct: 5 }, icon: "plate" },
  mail: { slot: "armor", classes: ["warrior", "cleric"], mods: { armor: 4, hpPct: 5 }, icon: "mail" },
  leather: { slot: "armor", classes: ["rogue", "warrior"], mods: { dodge: 3, hpPct: 5 }, icon: "leather" },
  robe: { slot: "armor", classes: ["mage", "cleric"], mods: { hpPct: 7, dodge: 2 }, icon: "robe" },
  cloak: { slot: "armor", mods: { dodge: 2, hpPct: 4 }, icon: "cloak" },
  ring: { slot: "trinket", mods: { crit: 3, dmgPct: 2 }, icon: "ring" },
  amulet: { slot: "trinket", mods: { hpPct: 6 }, icon: "amulet" },
  charm: { slot: "trinket", mods: { corruptPct: -12, check: 1 }, icon: "charm" },
  cap: { slot: "helm", mods: { hpPct: 3 }, icon: "cap" },
  greathelm: { slot: "helm", classes: ["warrior", "cleric"], mods: { armor: 2, hpPct: 2 }, icon: "greathelm" },
  hood: { slot: "helm", classes: ["rogue", "mage"], mods: { dodge: 2, crit: 2 }, icon: "hood" },
  circlet: { slot: "helm", classes: ["mage", "cleric"], mods: { dmgPct: 2, still: 2 }, icon: "circlet" },
  boots: { slot: "boots", mods: { haste: 4, dodge: 1 }, icon: "boots" },
  greaves: { slot: "boots", classes: ["warrior", "cleric"], mods: { armor: 2, hpPct: 2 }, icon: "greaves" },
  // One of each exists. `tier` does not scale these.
  lonesoul: { slot: "trinket", mods: { soloPct: 60 }, icon: "amulet", legendary: true, hand: true },
  gravetooth: { slot: "weapon", classes: ["warrior", "rogue"], mods: { dmgPct: 30, lifesteal: 14, corruptPct: 25 }, icon: "sword", legendary: true },
  lastcandle: { slot: "weapon", classes: ["mage", "cleric"], mods: { dmgPct: 22, freeOrder: 1, burn: 25 }, icon: "staff", legendary: true },
  oathplate: { slot: "armor", classes: ["warrior", "cleric"], mods: { armor: 20, thorns: 25, lastStand: 1 }, icon: "plate", legendary: true },
  wolfmantle: { slot: "armor", mods: { move: 2, hpPct: 14, lifesteal: 6 }, icon: "cloak", legendary: true },
  paidcoin: { slot: "trinket", mods: { goldPct: 25, luck: 3, wagePct: -100 }, icon: "ring", legendary: true, hand: true },
  /** It is looking for the rest of itself. */
  gourdhead: { slot: "helm", mods: { stunResist: 60, vsUndead: 15, hpPct: 6, cha: -2 }, icon: "gourd", legendary: true, keep: true },
  gourdplate: { slot: "armor", classes: ["warrior", "cleric"], mods: { armor: 12, hpPct: 14, thorns: 15 }, icon: "plate", legendary: true },
  goblincrown: { slot: "helm", mods: { dmgPct: 14, crit: 14, cha: -2 }, icon: "ring", legendary: true },
};
export const AFFIXES: Record<string, { mods: Mods; slots?: Kind[] }> = {
  keen: { mods: { crit: 7 }, slots: ["weapon", "trinket"] },
  brutal: { mods: { dmgPct: 8 }, slots: ["weapon"] },
  burning: { mods: { burn: 18 }, slots: ["weapon"] },
  venomous: { mods: { poison: 20 }, slots: ["weapon"] },
  thirsty: { mods: { lifesteal: 7 }, slots: ["weapon"] },
  swift: { mods: { haste: 7 } },
  stout: { mods: { hpPct: 9 }, slots: ["armor", "helm", "trinket"] },
  spiked: { mods: { thorns: 14 }, slots: ["armor"] },
  warded: { mods: { startShield: 14 }, slots: ["armor", "helm", "trinket"] },
  blessed: { mods: { corruptPct: -20, regen: 1 }, slots: ["armor", "boots", "trinket"] },
  gravebane: { mods: { vsUndead: 22 }, slots: ["weapon"] },
  slayers: { mods: { vsBoss: 18 }, slots: ["weapon", "trinket"] },
};
export const RARITY: Record<Rarity, { scale: number; affix: boolean; price: number }> = {
  common: { scale: 1, affix: false, price: 45 },
  uncommon: { scale: 1.25, affix: true, price: 95 },
  rare: { scale: 1.7, affix: true, price: 210 },
  legendary: { scale: 1, affix: false, price: 520 },
};

export type BannerCond = "always" | "solo" | "twoClerics" | "allClasses" | "kin" | "wounded" | "bonded" | "boss" | "duo" | "keeper";
export const BANNERS: Record<string, { cond: BannerCond; mods: Mods }> = {
  lonehero: { cond: "solo", mods: { dmgPct: 60, hpPct: 60, move: 1 } },
  faith: { cond: "twoClerics", mods: { healPct: 45, vsUndead: 25, corruptPct: -40 } },
  justice: { cond: "allClasses", mods: { dmgPct: 10, hpPct: 10, check: 2 } },
  warlord: { cond: "boss", mods: { dmgPct: 20, armor: 6 } },
  kin: { cond: "kin", mods: { move: 1, armor: 6 } },
  oath: { cond: "bonded", mods: { hpPct: 15, dodge: 6 } },
  ragged: { cond: "wounded", mods: { rage: 45, lifesteal: 5 } },
  coin: { cond: "always", mods: { goldPct: 15 } },
  /** Yours, from before. There is only one, and it is never found lying about. */
  flame: { cond: "keeper", mods: { dmgPct: 10, hpPct: 10, startShield: 6 } },
};
