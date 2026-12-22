import { Adventurer } from "../store/adventurer";
import { Item } from "../store/item";
import {
  AdventurerClassMultiplier,
  TAdventurerClass,
} from "../types/adventurer";
import { Stat } from "../types/general";
import { TItemType } from "../types/item";
import { rollDice } from "./dice";

export const adventurerStatGenerator = (
  AdventureClass: TAdventurerClass,
  level: number = 1
): Stat => {
  const stats = { ...AdventurerClassMultiplier[AdventureClass] };
  const roll = rollDice(10);
  const levelRoll = (level - 1) * 5;

  const totalIncreases = roll + levelRoll;

  const statWeights = AdventurerClassMultiplier[AdventureClass];
  const totalWeight = Object.values(statWeights).reduce(
    (sum, weight) => sum + weight,
    0
  );

  for (let i = 0; i < totalIncreases; i++) {
    const randomValue = Math.random() * totalWeight;
    let cumulativeWeight = 0;

    for (const stat in statWeights) {
      cumulativeWeight += statWeights[stat as keyof Stat];
      if (randomValue <= cumulativeWeight) {
        stats[stat as keyof Stat] += 1;
        break;
      }
    }
  }

  return stats;
};

export const generateAdventurersForGuild = (
  guildLevel: number,
  countprop?: number
): Adventurer[] => {
  const adventurers: Adventurer[] = [];
  const classTypes: TAdventurerClass[] = ["Warrior", "Mage", "Cleric", "Rogue"];
  const count = countprop || 4; // Varsayılan olarak 4 maceracı üret

  // 4 adet maceracı üret
  for (let i = 0; i < count; i++) {
    const randomClass =
      classTypes[Math.floor(Math.random() * classTypes.length)];
    const adventurer = new Adventurer(
      `Adventurer${i + 1} - ${randomClass}`,
      randomClass,
      guildLevel
    );
    adventurers.push(adventurer);
  }

  return adventurers;
};

export const equippedCount = (items: Item[], type: TItemType) => {
  return items.filter((i) => i.type === type).length;
};
