export enum EQuestOutcomes {
  CriticalSuccess = 4,
  Success = 3,
  Failure = 2,
  CriticalFailure = 1,
  Ongoing = 0,
  Passive = -1,
}

export type TQuestType = "explore" | "combat" | "puzzle";
