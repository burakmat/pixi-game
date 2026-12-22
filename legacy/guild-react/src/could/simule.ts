import { TAdventurerClass } from "../types/adventurer";
import { Stat } from "../types/general";
import { EQuestOutcomes } from "../types/quest";
import {
  adventurerStatGenerator,
  generateAdventurersForGuild,
} from "../utils/adventurer";
import { generateRandomQuest } from "../utils/quest";

interface SimulationResult {
  successRate: number;
  criticalSuccessRate: number;
  failureRate: number;
  criticalFailureRate: number;
}

export const simulateQuest = (
  trials: number = 2
): Record<number, SimulationResult> => {
  const results: Record<number, any> = {
    1: {
      criticalSuccess: 0,
      success: 0,
      failure: 0,
      criticalFailure: 0,
    },
    2: {
      criticalSuccess: 0,
      success: 0,
      failure: 0,
      criticalFailure: 0,
    },
    3: {
      criticalSuccess: 0,
      success: 0,
      failure: 0,
      criticalFailure: 0,
    },
    4: {
      criticalSuccess: 0,
      success: 0,
      failure: 0,
      criticalFailure: 0,
    },
  };

  for (let i = 0; i < trials; i++) {
    const quest = generateRandomQuest(1);
    quest.outcome = EQuestOutcomes.Ongoing as EQuestOutcomes;
    for (let j = 1; j < 5; j++) {
      quest.adventurers = generateAdventurersForGuild(1, j);
      quest.resolveQuest();
      // Başarı sonucunu belirle
      if (quest.outcome === EQuestOutcomes.CriticalSuccess)
        results[j].criticalSuccess++;
      else if (quest.outcome === EQuestOutcomes.Success) results[j].success++;
      else if (quest.outcome === EQuestOutcomes.Failure) results[j].failure++;
      else results[j].criticalFailure++;
      quest.outcome = EQuestOutcomes.Ongoing; // Sonucu sıfırla
      quest.adventurers = []; // Maceracıları sıfırla
    }
  }

  return {
    1: {
      successRate: (results[1].success / trials) * 100,
      criticalSuccessRate: (results[1].criticalSuccess / trials) * 100,
      failureRate: (results[1].failure / trials) * 100,
      criticalFailureRate: (results[1].criticalFailure / trials) * 100,
    },
    2: {
      successRate: (results[2].success / trials) * 100,
      criticalSuccessRate: (results[2].criticalSuccess / trials) * 100,
      failureRate: (results[2].failure / trials) * 100,
      criticalFailureRate: (results[2].criticalFailure / trials) * 100,
    },
    3: {
      successRate: (results[3].success / trials) * 100,
      criticalSuccessRate: (results[3].criticalSuccess / trials) * 100,
      failureRate: (results[3].failure / trials) * 100,
      criticalFailureRate: (results[3].criticalFailure / trials) * 100,
    },
    4: {
      successRate: (results[4].success / trials) * 100,
      criticalSuccessRate: (results[4].criticalSuccess / trials) * 100,
      failureRate: (results[4].failure / trials) * 100,
      criticalFailureRate: (results[4].criticalFailure / trials) * 100,
    },
  };
};

type GeneratedStats = {
  classType: TAdventurerClass;
  level: number;
  stats: Stat;
}[];

export const generateStatsForAllClasses = (): GeneratedStats => {
  const classes: TAdventurerClass[] = ["Warrior", "Mage", "Cleric", "Rogue"];
  const levels = [1, 4, 8, 10];
  const generatedStats: GeneratedStats = [];

  classes.forEach((classType) => {
    levels.forEach((level) => {
      for (let i = 0; i < 5; i++) {
        const stats = adventurerStatGenerator(classType, level);
        generatedStats.push({ classType, level, stats });
      }
    });
  });

  return generatedStats;
};
