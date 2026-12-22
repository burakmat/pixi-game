import { makeAutoObservable } from "mobx";
import { DailyReport } from "../could/report";
import { generateAdventurersForGuild } from "../utils/adventurer";
import { generateRandomQuest } from "../utils/quest";
import { Adventurer } from "./adventurer";
import { EventManager, TEvent } from "./eventManager";
import guildStore from "./guildStore";
import { Quest } from "./quest";

class GameStore {
  turn: number = 1;
  availableAdventurers: Adventurer[] = generateAdventurersForGuild(
    guildStore.level
  );
  availableQuests: Quest[] = [
    generateRandomQuest(guildStore.level),
    generateRandomQuest(guildStore.level),
    generateRandomQuest(guildStore.level),
  ];
  eventManager: EventManager = new EventManager();

  dailyReports: DailyReport[] = [];
  constructor() {
    makeAutoObservable(this);
  }

  takeCurrentEvent() {
    const currentEvent = this.eventManager.currentEvent;
    if (!currentEvent) {
      return null;
    }
    const type = this.eventManager.currentEventType;
    this.eventManager.removeEvent(currentEvent.name);
    return { type, event: currentEvent };
  }

  async passTurn() {
    if (guildStore.waitingQuests.length > 0) {
      console.error(
        "You have quests waiting to be resolved. Please resolve them first."
      );
      return;
    }

    guildStore.passTurn(this.turn);

    if (this.turn % 7 === 0) {
      const adventurer = generateAdventurersForGuild(guildStore.level);
      gameStore.availableAdventurers = adventurer;
      const newQuests = Array.from({ length: 3 }, () =>
        generateRandomQuest(guildStore.level)
      );
      gameStore.availableQuests = newQuests;
    }

    this.turn += 1;
  }

  giveGuildAdventurer(adv: Adventurer) {
    guildStore.addAdventurer(adv);
    this.removeAvailableAdventurer(adv.id);
  }

  removeAvailableAdventurer(id: string) {
    this.availableAdventurers = this.availableAdventurers.filter(
      (adv) => adv.id !== id
    );
  }

  startQuestForGuild(quest: Quest, adventurers: Adventurer[]) {
    quest.startQuest(this.turn, adventurers);
    this.removeAvailableQuest(quest);
    guildStore.startQuest(quest);
  }

  removeAvailableQuest(quest: Quest) {
    this.availableQuests = this.availableQuests.filter(
      (q) => q.name !== quest.name
    );
  }

  addConnectedEvent(event: TEvent) {
    this.eventManager.addConnectedEvent(event);
  }

  addEvent(event: TEvent) {
    this.eventManager.addEvent(event);
  }
}

const gameStore = new GameStore();
export default gameStore;
