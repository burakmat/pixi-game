import { Item } from "../store/item";
import { TAdventurerClass } from "../types/adventurer";
import { effectLibrary } from "./effects";

const ALL_CLASSES: TAdventurerClass[] = ["Cleric", "Mage", "Rogue", "Warrior"];

export const itemsByLevel = {
  "1": [
    new Item(
      "Yalnız Ruh Kolyesi",
      "Tek başına görev yapanlara tüm statlarda +10 buff verir.",
      "accessory",
      "rare",
      ALL_CLASSES,
      [effectLibrary.soloBoost]
    ),
    new Item(
      "Paslı Kılıç",
      "Çevik olanlara ekstra bonus sağlar.",
      "weapon",
      "common",
      ALL_CLASSES,
      [effectLibrary.basicStr]
    ),
    new Item(
      "Paslı Hançer",
      "Çevik olanlara ekstra bonus sağlar.",
      "weapon",
      "common",
      ALL_CLASSES,
      [effectLibrary.basicStr]
    ),
    new Item(
      "Miğfer",
      "Çevik olanlara ekstra bonus sağlar.",
      "helmet",
      "common",
      ALL_CLASSES,
      [effectLibrary.basicStr]
    ),
    new Item(
      "Paslı Zırh",
      "Çevik olanlara ekstra bonus sağlar.",
      "armor",
      "common",
      ALL_CLASSES,
      [effectLibrary.basicStr]
    ),
    new Item(
      "Paslı Bot",
      "Çevik olanlara ekstra bonus sağlar.",
      "shoes",
      "common",
      ALL_CLASSES,
      [effectLibrary.basicStr]
    ),
    new Item(
      "Cleric Tılsımı",
      "Cleric sınıfı için Faith ×2 bonusu sağlar.",
      "accessory",
      "rare",
      ["Cleric", "Warrior"],
      [effectLibrary.basicInt]
    ),
  ],
} as const satisfies Record<string, Item[]>;
