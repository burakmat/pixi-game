// src/api/adventurer.ts
import { Adventurer } from "../store/adventurer";
import { Item } from "../store/item";
import { Stat } from "../types/general";
import { tryOk, type Ok } from "./_ok";

/**
 * Equip (add) an item to an adventurer.
 * Runs all internal validations (class match, slot limits, assignment) and triggers `onWear` effects.
 * @param {Adventurer} adv - Target adventurer.
 * @param {Item} item - Item to equip.
 * @returns {Ok} `{ ok: true }` if equipped, otherwise `{ ok: false, error }`.
 */
export const equipItem = (adv: Adventurer, item: Item): Ok =>
  tryOk(() => {
    adv.addItem(item);
  });

/**
 * Unequip (remove) an item from an adventurer.
 * Triggers `onRemove` effects and frees the slot.
 * @param {Adventurer} adv - Target adventurer.
 * @param {Item} item - Item to remove.
 * @returns {Ok} `{ ok: true }` if removed, otherwise `{ ok: false, error }`.
 */
export const unequipItem = (adv: Adventurer, item: Item): Ok =>
  tryOk(() => {
    adv.removeItem(item);
  });

/**
 * Allocate one available stat point to the given stat.
 * Does nothing if no available points remain.
 * @param {Adventurer} adv - Target adventurer.
 * @param {keyof Stat} stat - Stat key to increase (e.g., "Strength").
 * @returns {Ok} `{ ok: true }` if allocated, `{ ok: false, error }` if not.
 */
export const allocatePoint = (adv: Adventurer, stat: keyof Stat): Ok => {
  if (adv.availablePoints <= 0)
    return { ok: false, error: "No available points." };
  return tryOk(() => {
    adv.increaseStat(stat);
  });
};

/**
 * Change adventurer loyalty by a delta.
 * Value is clamped to [0, 100] internally.
 * @param {Adventurer} adv - Target adventurer.
 * @param {number} delta - Positive or negative change amount.
 * @returns {Ok} `{ ok: true }` if applied, `{ ok: false, error }` otherwise.
 */
export const changeLoyalty = (adv: Adventurer, delta: number): Ok =>
  tryOk(() => {
    adv.changeLoyalty(delta);
  });

/**
 * Set the adventurer's cost-of-living rate (percentage, e.g. -10 to 10).
 * Affects computed `costOfLiving`.
 * @param {Adventurer} adv - Target adventurer.
 * @param {number} rate - Percentage rate to set.
 * @returns {Ok} `{ ok: true }` if updated, `{ ok: false, error }` otherwise.
 */
export const setCostOfLivingRate = (adv: Adventurer, rate: number): Ok =>
  tryOk(() => {
    adv.setCostOfLivingRate(rate);
  });
