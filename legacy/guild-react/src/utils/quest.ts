import { Adventurer } from "../store/adventurer";
import { Encounter } from "../store/encounter";
import { Quest } from "../store/quest";
import { Unit } from "../store/unit";
import { TAdventurerClass } from "../types/adventurer";
import { Stat } from "../types/general";
import { rollDice } from "./dice";

export const getQuestOutcomeLabel = (val: number) => {
  switch (val) {
    case 4:
      return "Kritik Başarı";
    case 3:
      return "Başarı";
    case 2:
      return "Başarısızlık";
    case 1:
      return "Kritik Başarısızlık";
    default:
      return "Belirsiz";
  }
};

function generateRandomStatWeights(): Stat {
  // Tüm stat isimlerini al
  const allStats = Object.keys({
    Strength: 0,
    Constitution: 0,
    Dexterity: 0,
    Intelligence: 0,
    Perception: 0,
    Memory: 0,
    Charisma: 0,
    Faith: 0,
    Empathy: 0,
  }) as (keyof Stat)[];

  // Rastgele 3 stat seç
  const selectedStats = [...allStats]
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  // Stat çarpanlarını oluştur
  const weights: Partial<Stat> = {};

  // Seçilen 3 state özel çarpanlar ver
  weights[selectedStats[0]] = 1.4; // Birinci stat: 1.4
  weights[selectedStats[1]] = 1.2; // İkinci stat: 1.2
  weights[selectedStats[2]] = 1.2; // Üçüncü stat: 1.2

  // Diğer tüm statlara 1.0 ver
  allStats.forEach((stat) => {
    if (!weights[stat]) {
      weights[stat] = 1.0;
    }
  });

  return weights as Stat;
}

export const generateRandomQuest = (level: number): Quest => {
  const questNames = [
    "Ork Kampını Yok Et",
    "Gizli Belgeyi Çal",
    "Köylüleri Koru",
    "Büyü Kitabını Bul",
    "Kale Kuşatması",
  ];

  // Görevin zorluğunu hesapla (1.15^level çarpanı ile)
  const baseDifficulty = Math.floor(Math.random() * 21) + 60; // 60-80 arası
  const requiredTotal = Math.round(baseDifficulty * Math.pow(1.15, level - 1));

  // Rastgele bir görev adı seç
  const name =
    questNames[Math.floor(Math.random() * questNames.length)] +
    ` - Total ${requiredTotal}`;

  const statWeights: Stat = generateRandomStatWeights();

  // Rastgele sınıf ağırlıkları oluştur
  const diceClass = rollDice(4);
  const classTmp = 1.2;

  const classWeights: Record<TAdventurerClass, number> = {
    Warrior: diceClass === 1 ? classTmp : 1,
    Mage: diceClass === 2 ? classTmp : 1,
    Cleric: diceClass === 3 ? classTmp : 1,
    Rogue: diceClass === 4 ? classTmp : 1,
  };

  const encounter = new Encounter(
    [new Adventurer("Warrior", "Warrior", 2)],
    [
      new Unit("Goblin", {
        baseDamage: 1,
        baseHP: 10000,
        baseCritChance: 0,
        healingGain: 1,
        shieldGain: 1,
        baseStunChance: 20,
      }),
    ]
  );

  // Görevi oluştur ve döndür
  return new Quest(
    name,
    level,
    "explore",
    statWeights,
    classWeights,
    encounter
  );
};
