import { makeAutoObservable } from "mobx";
import { TAdventurerClass } from "../types/adventurer";
import { Effect, TItemRarity, TItemType } from "../types/item";
import { generateuuid } from "../utils/uuid";
import { Adventurer } from "./adventurer";

export class Item {
  id: string = generateuuid();
  name: string;
  description: string;
  assigned: Adventurer | "guild" | null = null;
  image: string = "sword";

  effects?: Effect[];
  type: TItemType;
  rarity: TItemRarity;

  allowedClasses: TAdventurerClass[];

  constructor(
    name: string,
    description: string,
    type: TItemType,
    rarity: TItemRarity,
    allowedClasses?: TAdventurerClass[],
    effects?: Effect[]
  ) {
    this.name = name;
    this.description = description;
    this.type = type;
    this.rarity = rarity;
    this.allowedClasses = allowedClasses || [
      "Cleric",
      "Mage",
      "Rogue",
      "Warrior",
    ];
    this.effects = effects;
    makeAutoObservable(this);
  }
}
