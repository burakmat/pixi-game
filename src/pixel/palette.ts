import type { ClassId, RaceId } from "../rules/types";
import { ramp, type Ramp } from "./px";

export const SKIN: Record<RaceId, string[]> = {
  human: ["#e8b48c", "#d49a70", "#b87a50", "#8f5a3a", "#6b4230"],
  elf: ["#f0c8a4", "#dcae88", "#a87458", "#c9a08c"],
  dwarf: ["#e2a07a", "#d08c66", "#b0704e"],
  halforc: ["#8fa06a", "#7c9060", "#a09468", "#6e8468"],
};
export const HAIR: Record<RaceId, string[]> = {
  human: ["#3a2620", "#6b4028", "#a8682c", "#d9b060", "#8e3a24", "#9a9490", "#241a22"],
  elf: ["#e8dcb0", "#cfd4d8", "#a86a34", "#4a3a5c", "#5c7048"],
  dwarf: ["#b04a22", "#7a4426", "#c98a3c", "#a8a29c", "#4a2c22"],
  halforc: ["#1e1820", "#3c2a28", "#5c4a40"],
};
/** Cloth and metal by class: main, trim, legs. */
export const GARB: Record<ClassId, [string, string, string][]> = {
  warrior: [["#8c97a4", "#a83a2e", "#4c3c38"], ["#7d8894", "#3f6c8c", "#403844"], ["#9a8f80", "#c08a34", "#4a3a30"]],
  mage: [["#4a4a94", "#d8a848", "#33305c"], ["#7a3a6c", "#e0b86c", "#4a2848"], ["#2f6a74", "#d9c890", "#254450"]],
  cleric: [["#dccfae", "#b8462e", "#8c7c5c"], ["#c8d0d0", "#3f7a8c", "#6c7c80"], ["#d8b878", "#7a3a3a", "#7c6444"]],
  rogue: [["#4c6440", "#a87c3c", "#38302c"], ["#5a4038", "#a8442c", "#30282c"], ["#454458", "#7c9c8c", "#2c2834"]],
};
export const R = {
  steel: ramp("#a4aeb8", 0.7), iron: ramp("#6c7480", 0.5), gold: ramp("#d8a03c", 0.6), wood: ramp("#7c5030"), dark: ramp("#3c3240"), leather: ramp("#7a4c30"), bone: ramp("#d8cca8", 0.5),
  fire: ramp("#ff9a3c", 0.7), cold: ramp("#7fe0cc", 0.7), white: ramp("#e4e0dc", 0.5), blood: ramp("#a03028"), fur: ramp("#8a6a4c"), snow: ramp("#c4d4e0", 0.5), night: ramp("#33284c"),
} satisfies Record<string, Ramp>;
