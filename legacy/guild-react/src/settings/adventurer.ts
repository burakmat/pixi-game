import { TItemType } from "../types/item";

export const levelThresholds = [
  0, 100, 250, 500, 800, 1200, 1700, 2300, 3000, 4000,
];
export const levelPointRewards = [0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5];

export const EQUIP_LIMITS: Record<TItemType, number> = {
  helmet: 1,
  armor: 1,
  shoes: 1,
  weapon: 2,
  accessory: 2,
  banner: 0,
};
