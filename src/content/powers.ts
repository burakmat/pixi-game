import type { ClassId, RaceId, RegionId } from "../rules/types";
import { MONTH } from "./guild";

/** Three powers with a use for your fire. What pleases one is often noticed by another. */
export const POWER_IDS = ["crown", "temple", "college"] as const;
export type PowerId = (typeof POWER_IDS)[number];
export const POWERS: Record<PowerId, { regions: RegionId[]; sends: ClassId; icon: string }> = {
  crown: { regions: ["road", "marsh"], sends: "rogue", icon: "crown" },
  temple: { regions: ["barrows", "wood"], sends: "cleric", icon: "bell" },
  college: { regions: ["pass", "deep"], sends: "mage", icon: "snow" },
};
/** Where their word starts to mean something: they send somebody, and later they stand behind you. Under the last, their own look at you sideways. */
export const FAVOR = { start: 45, sends: 60, stands: 80, cold: 20, win: 7, lose: -4, late: -3 };

/** The other guilds the Crown counts. */
export const RIVAL_IDS = ["wolf", "bell", "salt", "widow"] as const;
export type RivalId = (typeof RIVAL_IDS)[number];
/** Renown on the first day, and how fast it grows. Like yours, it comes quicker towards the end. */
export const RIVALS: Record<RivalId, { start: number; gain: number; team: { name: string; race: RaceId; cls: ClassId; look: number }[] }> = {
  wolf: { start: 60, gain: 20, team: [
    { name: "Lucan Verros", race: "human", cls: "warrior", look: -1007 }, { name: "Berit", race: "dwarf", cls: "cleric", look: 4211 }, { name: "Rana", race: "elf", cls: "rogue", look: 90211 }, { name: "Casimir", race: "human", cls: "mage", look: 733 },
  ] },
  bell: { start: 75, gain: 13, team: [
    { name: "Gorm", race: "halforc", cls: "warrior", look: 1207 }, { name: "Sister Ane", race: "human", cls: "cleric", look: 55012 }, { name: "Ilse", race: "elf", cls: "mage", look: 6119 }, { name: "Wick", race: "human", cls: "rogue", look: 31 },
  ] },
  salt: { start: 25, gain: 15, team: [
    { name: "Dagna", race: "dwarf", cls: "warrior", look: 2093 }, { name: "Osric", race: "human", cls: "cleric", look: 81 }, { name: "Pell", race: "human", cls: "rogue", look: 1451 },
  ] },
  widow: { start: 10, gain: 7, team: [] },
};
export const gainOn = (r: RivalId, day: number) => RIVALS[r].gain * (0.5 + day / 17);
/** The Crown pays by place at the end of every month, and more the later in the year it is. */
export const PRIZE_EVERY = MONTH;
const PRIZES = [160, 100, 60, 30, 0];
export const prizeFor = (place: number, month: number) => Math.round((PRIZES[place - 1] * (1 + (month - 1) * 0.35)) / 5) * 5;
/** The ring at Harl, and who stands in it. */
export const RING: { day: number; rival: RivalId; gold: number }[] = [{ day: 12, rival: "salt", gold: 180 }, { day: 25, rival: "bell", gold: 360 }, { day: 39, rival: "wolf", gold: 620 }];
export const newFavor = () => Object.fromEntries(POWER_IDS.map((p) => [p, FAVOR.start])) as Record<PowerId, number>;
export const newRivals = (day = 1) => Object.fromEntries(RIVAL_IDS.map((r) => [r, Array.from({ length: day - 1 }, (_, i) => gainOn(r, i + 1)).reduce((a, b) => a + b, RIVALS[r].start)])) as Record<RivalId, number>;
