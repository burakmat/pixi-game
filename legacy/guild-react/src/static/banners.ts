import { Item } from "../store/item";

export const bannersByLevel = {
  // "1": [
  //   new Item(
  //     "İnanç Birliği Sancağı",
  //     "2 veya daha fazla Cleric varsa, onların Faith statı ×2 olur.",
  //     [bannerEffectLibrary.doubleFaithIfTwoClerics],
  //     "banner",
  //     "rare"
  //   ),
  //   new Item(
  //     "Yalnız Kahraman Sancağı",
  //     "Görevde sadece bir maceracı varsa, tüm statlarına +10 eklenir.",
  //     [bannerEffectLibrary.soloBoostBanner],
  //     "banner",
  //     "uncommon"
  //   ),
  //   new Item(
  //     "Savaş Lordu Sancağı",
  //     "Combat görevlerinde başarı için gereken puan %10 azaltılır.",
  //     [bannerEffectLibrary.combatDifficultyDrop],
  //     "banner",
  //     "rare"
  //   ),
  //   new Item(
  //     "Adalet Sancağı",
  //     "Tüm sınıflar görevdeyse herkesin Empathy statı +5.",
  //     [bannerEffectLibrary.fullClassEmpathyBoost],
  //     "banner",
  //     "legendary"
  //   ),
  // ],
} as const satisfies Record<string, Item[]>;
