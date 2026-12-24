import type { ClassId, RaceId } from "../rules/types";
import { ramp, type Ramp } from "./px";

export const SKIN: Record<RaceId, string[]> = {
  human: ["#e8b48c", "#d49a70", "#b87a50", "#8f5a3a", "#6b4230"],
  elf: ["#f0c8a4", "#dcae88", "#a87458", "#c9a08c"],
  dwarf: ["#e2a07a", "#d08c66", "#b0704e"],
  halforc: ["#84926a", "#74845e", "#978a66", "#687a64"],
};
export const HAIR: Record<RaceId, string[]> = {
  human: ["#3a2620", "#6b4028", "#a8682c", "#d9b060", "#8e3a24", "#9a9490", "#241a22"],
  elf: ["#e8dcb0", "#cfd4d8", "#a86a34", "#4a3a5c", "#5c7048"],
  dwarf: ["#b04a22", "#7a4426", "#c98a3c", "#a8a29c", "#4a2c22"],
  halforc: ["#1e1820", "#3c2a28", "#5c4a40"],
};
/** Cloth and metal by class: main, trim, legs. */
export const GARB: Record<ClassId, [string, string, string][]> = {
  warrior: [["#7e8894", "#8c332a", "#4a3a38"], ["#6c7884", "#3c5c78", "#3c3440"], ["#8c7f70", "#a87a34", "#463830"]],
  mage: [["#4a4a80", "#c09848", "#302c50"], ["#6c3a5c", "#c8a468", "#402840"], ["#34606a", "#c4b688", "#284048"]],
  cleric: [["#cbbd9c", "#9c3e2c", "#7c6c50"], ["#a8b4b8", "#386c7c", "#5c6a70"], ["#b89a68", "#6c3434", "#6c583c"]],
  rogue: [["#4c5c40", "#a07a40", "#38302c"], ["#64483c", "#983e2a", "#30282c"], ["#4c4c60", "#6c8c80", "#2c2834"]],
};
/** Plain things everybody owns. */
export const C = {
  linen: ramp("#c4b696", 0.4), wool: ramp("#7c6c5c", 0.35), soot: ramp("#3a3238", 0.35), rust: ramp("#7c4630", 0.4), moss: ramp("#4c5838", 0.35), brass: ramp("#b08840", 0.7), rope: ramp("#a88c5c", 0.4),
  hide: ramp("#5c4030", 0.35), red: ramp("#94302a", 0.4), paper: ramp("#d0bf94", 0.4), straw: ramp("#a08a50", 0.5), slate: ramp("#4c5460", 0.4), tin: ramp("#8c949c", 0.8), horn: ramp("#c0a884", 0.5), frost: ramp("#a8c4d0", 0.6),
} satisfies Record<string, Ramp>;
export const R = {
  steel: ramp("#98a2ac", 0.55), iron: ramp("#666e78", 0.45), gold: ramp("#d8a03c", 0.6), wood: ramp("#7c5030"), dark: ramp("#3c3240"), leather: ramp("#7a4c30"), bone: ramp("#d8cca8", 0.5),
  fire: ramp("#ff9a3c", 0.7), cold: ramp("#7fe0cc", 0.7), white: ramp("#e4e0dc", 0.5), blood: ramp("#a03028"), fur: ramp("#8a6a4c"), snow: ramp("#c4d4e0", 0.5), night: ramp("#33284c"),
} satisfies Record<string, Ramp>;
