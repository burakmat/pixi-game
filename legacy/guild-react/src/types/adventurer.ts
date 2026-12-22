import { Stat } from "./general";

export type TAdventurerClass = "Warrior" | "Mage" | "Cleric" | "Rogue";

export enum EAdventurerActivityStatus {
  Dead = 4,
  Resting = 3,
  OnTraining = 2,
  OnQuest = 1,
  Idle = 0,
}

export const AdventurerClassMultiplier: Record<TAdventurerClass, Stat> = {
  Warrior: {
    Strength: 4,
    Faith: 1,
    Dexterity: 2,
    Intelligence: 1,
    Charisma: 1,
    Constitution: 2,
  },
  Mage: {
    Strength: 1,
    Dexterity: 1,
    Intelligence: 4,
    Faith: 1,
    Constitution: 2,
    Charisma: 1,
  },
  Cleric: {
    Strength: 1,
    Dexterity: 1,
    Intelligence: 1,
    Faith: 4,
    Constitution: 1,
    Charisma: 2,
  },
  Rogue: {
    Strength: 1,
    Dexterity: 4,
    Intelligence: 2,
    Faith: 1,
    Charisma: 2,
    Constitution: 1,
  },
};

export const AdventurerSkillMultiplier: Record<TAdventurerClass, Stat> = {
  Warrior: {
    Strength: 0.5,
    Faith: 0,
    Dexterity: 0,
    Intelligence: 0,
    Charisma: 0,
    Constitution: 0.2,
  },
  Mage: {
    Strength: 0,
    Dexterity: 0,
    Intelligence: 0.5,
    Faith: 0,
    Constitution: 0.2,
    Charisma: 0,
  },
  Cleric: {
    Strength: 0,
    Dexterity: 0,
    Intelligence: 0,
    Faith: 0.5,
    Constitution: 0,
    Charisma: 0.2,
  },
  Rogue: {
    Strength: 0,
    Dexterity: 0.5,
    Intelligence: 0,
    Faith: 0,
    Charisma: 0.2,
    Constitution: 0,
  },
};
