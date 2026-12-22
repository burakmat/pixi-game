// src/api/game.ts (veya mevcut dosya yolu)
import { Adventurer } from "../store/adventurer";
import { TEvent } from "../store/eventManager";
import gameStore from "../store/gameStore";
import guildStore from "../store/guildStore";
import { Quest } from "../store/quest";
import { tryOk, tryOkData, type Ok, type OkData } from "./_ok";

type MainMenuData = {
  turn: number;
  level: number;
  reputation: number;
  money: number;
};

/**
 * Get the main menu data including turn, guild level, reputation, and money.
 * @returns {OkData<MainMenuData>} `{ ok: true, data }` on success.
 */
export const getMainMenuData = (): OkData<MainMenuData> =>
  tryOkData(() => ({
    turn: gameStore.turn,
    level: guildStore.level,
    reputation: guildStore.reputation,
    money: guildStore.money,
  }));

/**
 * Advance the game by one turn.
 * Triggers all turn-based updates in the game store.
 * @returns {Ok} `{ ok: true }` on success.
 */
export const passTurn = (): Ok =>
  tryOk(() => {
    gameStore.passTurn();
  });

/**
 * Retrieve the current event from the game store.
 * Returns `null` when no event exists.
 * @returns {OkData<{ currentEvent: any } | null>} `{ ok: true, data }` on success.
 */
export const getCurrentEvent = (): OkData<{
  type: string | null;
  event: TEvent;
} | null> =>
  tryOkData(() => {
    const currentEvent = gameStore.takeCurrentEvent();
    if (!currentEvent) return null;
    return { type: currentEvent.type, event: currentEvent.event };
  });

/**
 * Add a new adventurer to the guild.
 * @param {Adventurer} adv - The adventurer to add.
 * @returns {Ok} `{ ok: true }` on success.
 */
export const buyAdventurer = (adv: Adventurer): Ok =>
  tryOk(() => {
    gameStore.giveGuildAdventurer(adv);
  });

/**
 * Get a list of currently available adventurers for purchase or recruitment.
 * @returns {OkData<Adventurer[]>} `{ ok: true, data }` on success.
 */
export const getBuyableAdventurers = (): OkData<Adventurer[]> =>
  tryOkData(() => gameStore.availableAdventurers);

/**
 * Get a list of currently available quests.
 * @returns {OkData<Quest[]>} `{ ok: true, data }` on success.
 */
export const getBuyableQuests = (): OkData<Quest[]> =>
  tryOkData(() => gameStore.availableQuests);

/**
 * Assign adventurers to a quest and start it for the guild.
 * @param {Quest} quest - The quest to start.
 * @param {Adventurer[]} adventurers - The adventurers assigned to the quest.
 * @returns {Ok} `{ ok: true }` on success.
 */
export const startQuestForGuild = (
  quest: Quest,
  adventurers: Adventurer[]
): Ok =>
  tryOk(() => {
    gameStore.startQuestForGuild(quest, adventurers);
  });
