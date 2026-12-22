import { makeAutoObservable } from "mobx";
import settings from "../settings";
import { itemsByLevel } from "../static/items";
import { generateAdventurersForGuild } from "../utils/adventurer";
import { Adventurer } from "./adventurer";
import { Item } from "./item";
import { Quest } from "./quest";

// const guildAdventurerCapacity = {
//   1: 5,
//   2: 8,
//   3: 11,
//   4: 14,
//   5: 17,
//   6: 20,
//   7: 23,
//   8: 26,
//   9: 27,
//   10: 30,
// };

class GuildStore {
  // adventurers: Adventurer[] = [];
  adventurers: Adventurer[] = generateAdventurersForGuild(1);
  quests: Quest[] = [];
  completedQuests: Quest[] = [];
  waitingQuests: Quest[] = [];
  inventory: Item[] = [itemsByLevel[1][0]];
  banners: Item[] = [];

  money: number = 1000;
  reputation: number = 0;
  XP = 0;

  constructor() {
    makeAutoObservable(this);
  }

  get level(): number {
    for (let i = settings.levelThresholds.length - 1; i >= 0; i--) {
      if (this.XP >= settings.levelThresholds[i]) {
        return i + 1;
      }
    }
    return 1;
  }

  passTurn(turn: number) {
    this.quests.forEach((quest) => {
      if (quest.startTurn + quest.duration === turn) {
        this.waitingQuests.push(quest);
        this.quests = this.quests.filter((q) => q.name !== quest.name);
      }
    });
    this.adventurers.map((adv) => {
      this.payAdventurer(adv);
      adv.passTurn();
      if (adv.loyalty === 0) {
        this.removeAdventurer(adv);
        console.error("Adventurer left the guild");
      }
      if (adv.corruption >= 100) {
        // TODO: delirme eventi
      }
    });
  }

  startQuest(quest: Quest) {
    this.quests.push(quest);
    quest.adventurers.forEach((adv) => {
      adv.startQuest();
    });
  }

  resolveQuest(quest: Quest) {
    if (!quest.encounter.finished) {
      console.error("Encounter is not finished");
      return;
    }
    quest.resolveQuest();
    if (quest.isOutcomeSuccess) {
      guildStore.addMoney(quest.reward);
      guildStore.addXP(quest.xp);
      guildStore.addReputation(quest.reputation);
    }
    quest?.adventurers.forEach((adv) => {
      adv.resolveQuest(quest);
    });

    this.completedQuests.push(quest);
    this.waitingQuests = this.waitingQuests.filter(
      (q) => q.name !== quest.name
    );
  }

  addAdventurer(adventurer: Adventurer) {
    if (this.adventurers.length >= settings.maxAdventurerOnGuild[this.level]) {
      console.error("Guild is full");
      throw new Error("Guild is full");
    }
    if (!this.removeMoney(adventurer.value)) this.adventurers.push(adventurer);
  }

  removeAdventurer(adventurer: Adventurer) {
    this.adventurers = this.adventurers.filter((a) => a.id !== adventurer.id);
  }

  payAdventurer(adventurer: Adventurer) {
    if (this.removeMoney(adventurer.costOfLiving)) {
      console.error("Not enough money to pay adventurer");
      adventurer.changeLoyalty(-5);
      return 1;
    }
    if (adventurer.costOfLivingRate > 0) {
      adventurer.changeLoyalty(Math.ceil(adventurer.costOfLivingRate / 2));
    } else if (adventurer.costOfLivingRate < 0) {
      adventurer.changeLoyalty(Math.ceil(adventurer.costOfLivingRate / 2));
    }
    return 0;
  }

  addMoney(amount: number) {
    this.money += amount;
  }

  addXP(amount: number) {
    // const oldLevel = this.getLevel;
    this.XP += amount;
    // const newLevel = this.getLevel;

    // if (newLevel > oldLevel) {
    //   let pointsEarned = 0;
    //   for (let lvl = oldLevel; lvl < newLevel; lvl++) {
    //     pointsEarned += settings.levelPointRewards[lvl] || 0;
    //   }
    //   this.availablePoints += pointsEarned;
    // }
  }

  addReputation(amount: number) {
    this.reputation += amount;
  }

  removeMoney(amount: number) {
    if (this.money - amount < 0) {
      console.error("Not enough money");
      return 1;
    }
    this.money -= amount;
    return 0;
  }

  addItemToInventory(item: Item) {
    this.inventory.push(item);
  }

  removeItemFromInventory(item: Item) {
    this.inventory = this.inventory.filter((i) => i.id !== item.id);
  }

  assignBanner(item: Item) {
    if (this.banners.length < 4) {
      this.banners.push(item);
      item.assigned = "guild";
    }
  }

  removeBanner(item: Item) {
    this.banners = this.banners.filter((i) => i.id !== item.id);
    item.assigned = null;
  }
}

const guildStore = new GuildStore();
export default guildStore;
