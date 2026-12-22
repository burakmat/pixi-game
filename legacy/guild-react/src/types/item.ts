import { IReactionDisposer } from "mobx";
import { Adventurer } from "../store/adventurer";
import { Encounter } from "../store/encounter";
import { Unit } from "../store/unit";

export class Effect {
  name: string;
  description?: string;
  duration?: number;
  onWear?: (params: { adventurer: Adventurer }) => void;
  onRemove?: (params: { adventurer: Adventurer }) => void;
  onFightStart?: (params: {
    adventurer: Adventurer;
    allies: Adventurer[];
    enemies: Unit[];
    encounter: Encounter;
  }) => IReactionDisposer;

  constructor(
    name: string,
    description?: string,
    duration?: number,
    onWear?: (params: { adventurer: Adventurer }) => void,
    onRemove?: (params: { adventurer: Adventurer }) => void,
    onFightStart?: (params: {
      adventurer: Adventurer;
      allies: Adventurer[];
      enemies: Unit[];
      encounter: Encounter;
    }) => IReactionDisposer
  ) {
    this.name = name;
    this.description = description;
    this.duration = duration;
    this.onWear = onWear;
    this.onRemove = onRemove;
    this.onFightStart = onFightStart;
  }
}

export type TItemType =
  | "weapon"
  | "helmet"
  | "armor"
  | "shoes"
  | "accessory"
  | "banner";
export type TItemRarity = "common" | "uncommon" | "rare" | "legendary";
