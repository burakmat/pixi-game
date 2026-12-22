import { Adventurer } from "../store/adventurer";
import { Quest } from "../store/quest";

export class DailyReport {
  turn: number; // Tarih yerine turn bilgisi
  adventurers: Adventurer[];
  completedQuests: Quest[];
  totalRewards: {
    gold: number;
    reputation: number;
    items: string[];
  };
  specialEvents: string[];

  constructor(
    turn: number,
    adventurers: Adventurer[],
    completedQuests: Quest[],
    totalRewards: { gold: number; reputation: number; items: string[] },
    specialEvents: string[]
  ) {
    this.turn = turn;
    this.adventurers = adventurers;
    this.completedQuests = completedQuests;
    this.totalRewards = totalRewards;
    this.specialEvents = specialEvents;
  }
}
