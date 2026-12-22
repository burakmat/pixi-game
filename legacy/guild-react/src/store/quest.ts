import { TAdventurerClass } from "../types/adventurer";
import { Stat } from "../types/general";
import { EQuestOutcomes, TQuestType } from "../types/quest";
import { Adventurer } from "./adventurer";
import { Encounter } from "./encounter";

export class Quest {
  name: string;
  level: number;
  type: TQuestType;
  outcome = EQuestOutcomes.Passive;
  startTurn: number = 0;
  duration: number;
  mapPos: { x: number; y: number } = {
    x: 0.5,
    y: 0.5,
  };
  // Harita üzerindeki konum (x, y) koordinatları
  // örn: { x: 0.3, y: 0.5 } → yatayda %30, dikeyde %50
  encounter: Encounter;

  reward: number = 0;
  reputation: number = 0;
  xp: number = 0;

  statMultiplier: Stat;
  classMultiplier: Record<TAdventurerClass, number>;

  constructor(
    name: string,
    level: number,
    type: TQuestType,
    statMultiplier: Stat,
    classMultiplier: Record<TAdventurerClass, number>,
    encounter: Encounter
  ) {
    this.name = name;
    this.level = level;
    this.duration = level;
    this.type = type;
    this.encounter = encounter;

    this.reward = this.encounter.difficulty;
    this.reputation = this.encounter.difficulty;
    this.xp = this.encounter.difficulty;

    this.statMultiplier = statMultiplier;
    this.classMultiplier = classMultiplier;
  }

  get adventurers() {
    return this.encounter.adventurers;
  }

  get isOutcomeSuccess() {
    return (
      this.outcome === EQuestOutcomes.CriticalSuccess ||
      this.outcome === EQuestOutcomes.Success
    );
  }

  get isOutcomeFailure() {
    return (
      this.outcome === EQuestOutcomes.CriticalFailure ||
      this.outcome === EQuestOutcomes.Failure
    );
  }

  get isOutcomeOngoing() {
    return this.outcome === EQuestOutcomes.Ongoing;
  }

  changeOutcome(outcome: EQuestOutcomes) {
    this.outcome = outcome;
  }

  startQuest(turn: number, adventurers: Adventurer[]) {
    if (adventurers.length === 0) {
      console.error("No adventurers assigned");
      return;
    }
    if (this.outcome !== EQuestOutcomes.Passive) {
      console.error("Quest is not passive");
      return;
    }
    if (adventurers.length > 5) {
      console.error("Too many adventurers");
      return;
    }

    this.startTurn = turn;
    this.changeOutcome(EQuestOutcomes.Ongoing);
    // TODO: SET PROPERLY
    this.encounter.adventurers = adventurers;
  }

  async resolveQuest() {
    if (!this.isOutcomeOngoing) {
      console.error("Quest is not ongoing");
      return;
    }

    if (!this.encounter.finished) {
      console.error("Encounter is not finished");
      return;
    }

    // TODO: BANNER VE ITEMLERIN REWARD'A ETKİSİ

    // const win = await this.encounter.startEncounter();
    const win = this.encounter.win;

    if (win) {
      this.changeOutcome(EQuestOutcomes.Success);
    } else {
      this.changeOutcome(EQuestOutcomes.Failure);
    }
  }
}
