// src/api/guild.ts
import { Adventurer } from "../store/adventurer";
import guildStore from "../store/guildStore";
import { Item } from "../store/item";
import { Quest } from "../store/quest";
import { tryOk, tryOkData, type Ok, type OkData } from "./_ok";

/**
 * Get the guild's inventory items.
 * @returns {OkData<Item[]>} `{ ok: true, data }` on success.
 */
export const getInventory = (): OkData<Item[]> =>
  tryOkData(() => guildStore.inventory);

/**
 * Get all banners owned by the guild.
 * @returns {OkData<Item[]>} `{ ok: true, data }` on success.
 */
export const getBanners = (): OkData<Item[]> =>
  tryOkData(() => guildStore.banners);

/**
 * Get the list of adventurers currently in the guild.
 * @returns {OkData<Adventurer[]>} `{ ok: true, data }` on success.
 */
export const getAdventurers = (): OkData<Adventurer[]> =>
  tryOkData(() => guildStore.adventurers);

/**
 * Get the list of quests the guild has undertaken.
 * @returns {OkData<Quest[]>} `{ ok: true, data }` on success.
 */
export const getQuests = (): OkData<Quest[]> =>
  tryOkData(() => guildStore.quests);

/**
 * Get the list of completed quests by the guild.
 * @returns {OkData<Quest[]>} `{ ok: true, data }` on success.
 */
export const getCompletedQuests = (): OkData<Quest[]> =>
  tryOkData(() => guildStore.completedQuests);

/**
 * Get the list of quests that are waiting to be started.
 * @returns {OkData<Quest[]>} `{ ok: true, data }` on success.
 */
export const getWaitingQuests = (): OkData<Quest[]> =>
  tryOkData(() => guildStore.waitingQuests);

/**
 * Resolve a quest and apply its rewards/outcomes.
 * @param {Quest} quest - The quest to resolve.
 * @returns {Ok} `{ ok: true }` on success.
 */
export const resolveQuest = (quest: Quest): Ok =>
  tryOk(() => {
    guildStore.resolveQuest(quest);
  });
