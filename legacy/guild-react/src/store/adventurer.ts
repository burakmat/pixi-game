import { action, computed, makeObservable, observable } from "mobx";
import settings from "../settings";
import { EQUIP_LIMITS } from "../settings/adventurer";
import {
  AdventurerSkillMultiplier,
  EAdventurerActivityStatus,
  TAdventurerClass,
} from "../types/adventurer";
import { Stat } from "../types/general";
import { Effect } from "../types/item";
import { adventurerStatGenerator, equippedCount } from "../utils/adventurer";
import { rollDice } from "../utils/dice";
import { Item } from "./item";
import { Quest } from "./quest";
import { Unit, UnitBaseStats } from "./unit";

export class Adventurer extends Unit {
  class: TAdventurerClass;
  activityStatus = EAdventurerActivityStatus.Idle;
  costOfLivingRate: number = 0; // -10 to 10
  loyalty: number = 50;
  availablePoints: number = 0;
  corruption: number = 0;
  regenRate: number = 10;

  race: string = "Human";

  constructor(
    name: string,
    classType: TAdventurerClass,
    level: number = 1,
    baseFightStats: UnitBaseStats = {
      baseDamage: 10,
      baseHP: 10,
      baseCritChance: 0,
      baseCritMultiplier: 1.5,
      baseStunChance: 0,
      baseShield: 0,
      shieldGain: 0,
      healingGain: 0,
      baseDamageMultiplier: 1,
    },
    image: string = "/adventurer.jpg"
  ) {
    super(name, baseFightStats, image);

    this.stats = adventurerStatGenerator(classType, level);
    this.class = classType;
    this.isAdventurer = true;
    this.skillMultiplier = AdventurerSkillMultiplier[classType];
    makeObservable(this, {
      activityStatus: observable,
      costOfLivingRate: observable,
      loyalty: observable,
      availablePoints: observable,
      corruption: observable,
      regenRate: observable,

      totalStats: computed,
      value: computed,
      costOfLiving: computed,
      isStatusDead: computed,

      changeLoyalty: action,
      changeCorruption: action,
      increaseStat: action,
      setCostOfLivingRate: action,
      changeActivityStatus: action,
    });
  }

  get totalStats(): number {
    return Object.values(this.stats).reduce((sum, val) => sum + val, 0);
  }

  get value(): number {
    return Math.round(this.totalStats * 10);
  }

  get costOfLiving(): number {
    return Math.round(
      this.totalStats + (this.totalStats * this.costOfLivingRate) / 100
    );
  }

  get isStatusDead() {
    if (this.activityStatus === EAdventurerActivityStatus.Dead) {
      console.log(`${this.name} is dead`);
      return true;
    }
    return false;
  }

  passTurn() {
    if (this.isStatusDead) return;

    if (this.corruption > 0) {
      this.changeCorruption(1);
    }
    if (this.effects.length > 0) {
      this.effects.forEach((effect) => {
        if (effect.duration) {
          effect.duration--;
        }
        if (effect.duration !== undefined && effect.duration <= 0) {
          this.removeEffect(effect);
        }
      });
    }
    if (this.damageTaken > 0) {
      this.damageTaken = Math.max(0, this.damageTaken - this.regenRate);
      if (this.damageTaken === 0) {
        this.changeActivityStatus(EAdventurerActivityStatus.Idle);
      }
    }
  }

  changeCorruption(amount: number) {
    if (this.isStatusDead) return;
    this.corruption += amount;
    this.corruption = Math.max(0, Math.min(100, this.corruption));
  }

  increaseStat(stat: keyof Stat) {
    if (this.isStatusDead) return;
    if (this.availablePoints <= 0) return;
    this.stats[stat]++;
    this.availablePoints--;
  }

  setCostOfLivingRate(rate: number) {
    if (this.isStatusDead) return;
    this.costOfLivingRate = rate;
  }

  changeLoyalty(loyalty: number) {
    if (this.isStatusDead) return;
    this.loyalty += loyalty;
    this.loyalty = Math.max(0, Math.min(100, this.loyalty));
  }

  resolveQuest(quest: Quest) {
    if (this.isStatusDead) return;
    if (this.damageTaken) {
      this.changeActivityStatus(EAdventurerActivityStatus.Resting);
    } else {
      this.changeActivityStatus(EAdventurerActivityStatus.Idle);
    }
    if (quest.isOutcomeSuccess) {
      this.addXP(quest.xp / quest.adventurers.length);
      this.changeLoyalty(quest.level);
      if (!this.isAlive) {
        if (rollDice(100) > 10) {
          console.log(`${this.name} has survived the quest ${this.name}`);
          this.damageTaken = this.maxHP - 1;
        } else {
          console.log(`${this.name} has died in the quest ${this.name}`);
          this.changeActivityStatus(EAdventurerActivityStatus.Dead);
        }
      }
    } else {
      this.changeLoyalty(-quest.level);
      if (!this.isAlive) {
        if (rollDice(100) > 50) {
          this.damageTaken = this.maxHP - 1;
          console.log(`${this.name} has survived the quest ${this.name}`);
        } else {
          console.log(`${this.name} has died in the quest ${this.name}`);
          this.changeActivityStatus(EAdventurerActivityStatus.Dead);
        }
      }
    }
  }

  changeActivityStatus = (status: EAdventurerActivityStatus) => {
    if (this.isStatusDead) return;
    this.activityStatus = status;
  };

  addItem(item: Item) {
    if (this.isStatusDead) return;

    if (item.allowedClasses && item.allowedClasses.length > 0) {
      if (!item.allowedClasses.includes(this.class)) {
        throw new Error(
          `Cannot equip '${item.name}'. Only ${item.allowedClasses.join(
            ", "
          )} can use this item.`
        );
      }
    }

    if (item.assigned && item.assigned !== this) {
      throw new Error(
        `Item '${item.name}' already assigned to ${
          item.assigned === "guild" ? "guild" : "another adventurer"
        }.`
      );
    }

    const limit = EQUIP_LIMITS[item.type];
    if (limit !== undefined) {
      const current = equippedCount(this.items, item.type);
      if (current >= limit) {
        throw new Error(
          `Cannot equip '${item.name}'. ${item.type} limit (${limit}) reached.`
        );
      }
    }

    this.items.push(item);
    item.effects?.forEach((effect) => {
      effect.onWear?.({ adventurer: this });
    });
    item.assigned = this;
  }

  removeItem(item: Item) {
    if (this.isStatusDead) return;
    this.items = this.items.filter((i) => i.id !== item.id);
    item.effects?.forEach((effect) => {
      effect.onRemove?.({ adventurer: this });
    });
    item.assigned = null;
  }

  addSkillTreeEffect(effect: Effect) {
    if (this.isStatusDead) return;
    this.skillTree.push(effect);
    if (effect.onWear) effect.onWear({ adventurer: this });
  }

  addEffect(effect: Effect) {
    if (this.isStatusDead) return;
    this.effects.push(effect);
    if (effect.onWear) effect.onWear({ adventurer: this });
  }

  removeEffect(effect: Effect) {
    if (this.isStatusDead) return;
    this.effects = this.effects.filter((e) => e !== effect);
    if (effect.onRemove) effect.onRemove({ adventurer: this });
  }

  startQuest() {
    if (this.isStatusDead) return;
    this.changeActivityStatus(EAdventurerActivityStatus.OnQuest);
  }

  addXP(amount: number) {
    if (this.isStatusDead) return;
    const oldLevel = this.level;
    this.XP += amount;
    const newLevel = this.level;

    if (newLevel > oldLevel) {
      let pointsEarned = 0;
      for (let lvl = oldLevel; lvl < newLevel; lvl++) {
        pointsEarned += settings.levelPointRewards[lvl] || 0;
      }
      this.availablePoints += pointsEarned;
    }
  }
}
