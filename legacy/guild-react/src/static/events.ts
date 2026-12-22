import { when } from "mobx";
import { Dialog } from "../store/dialog";
import { Event } from "../store/event";
import gameStore from "../store/gameStore";
import guildStore from "../store/guildStore";

export const EventsLibrary = {
  Goblin1: new Event(
    "Grubfang Baskını",
    `Maceracılarınız, sisle örtülü bataklık yollarını aşarak Grubfang Köyü’nün dışına ulaştı. Çamura gömülü dikenli çitler ve yıpranmış goblin çadırları, karanlık bir sessizlik içinde görünüyordu.
Gözcü goblinler, ağaç dallarının arasında sessizce devriye geziyordu. Ancak sizin loncanız hazırlıklıydı.
Maceracılar, köyün içine sinsice girdiğinde ritüel sesleri duyulmaya başladı. Goblin Şaman, köyün ortasında kemiklerden yapılmış bir dairenin içinde duruyor, anlam verilemeyen kelimelerle bağırıyordu.`,
    [
      {
        text: "Devam et",
        action: () => {
          gameStore.addConnectedEvent(EventsLibrary.Goblin2);
        },
      },
    ]
  ),

  Goblin2: new Event(
    "Grubfang Çatışması",
    `Ritüel sırasında, gökyüzü bir anda koyulaştı. Şaman’ın asasından çıkan mor ışıklar gökyüzüne yükselirken, köyün içinden Gruk’thak Kemik-Yiyen çıktı. Omzunda bir domuz kafatası, elinde çivili dev bir sopa vardı.
Savaş başlamıştı. Goblinler çığlıklar atarak saldırdı. Maceracılarınızdan biri yaralandı, biri ise ambarları ateşe verdi. Alevler çadırları sarmaya başlamıştı.
Gruk’thak, iki darbe aldıktan sonra geri çekilmedi. Sonuna kadar savaştı. Son darbe, loncanızın en eski savaşçısının kılıcıyla boynuna indi.`,
    [
      {
        text: "Devam et",
        action: () => {
          gameStore.addConnectedEvent(EventsLibrary.Goblin3);
        },
      },
    ]
  ),

  Goblin3: new Event(
    "Grubfang'ın Düşüşü",
    `Sabah olduğunda, köyden geriye yanan iskeletler ve küller kalmıştı. Gruk’thak’ın cesedi ateşe verilmiş, şamanın izine rastlanmamıştı.
Maceracılarınız yorgun ama zafer doluydu. Görev tamamlanmış, erzaklar geri getirilmişti.
Grubfang Köyü artık bir tehdit değil. Sadece harabeleri kaldı. Ama söylentilere göre, ormanda hâlâ şamanın fısıltıları duyuluyormuş…`,
    [{ text: "Devam et" }]
  ),

  Warrior1: new Dialog(
    "Savaşçı Eğitimi",
    { name: "Mage", image: "dialogue1" },
    { name: "Warrior", image: "dialogue2" },
    () => {
      const startTurn = gameStore.turn;
      when(
        () => gameStore.turn >= startTurn + 2,
        () => gameStore.addEvent(EventsLibrary.Warrior2)
      );
      console.log("Warrior1 dialog reaction added");
    },
    [
      { text: "The path ahead reeks of danger. Ready your spells, mage — I’ll handle the steel.", isLeftTalking: false },
      { text: "Always the brute solution. Try not to charge before I finish chanting, or you’ll block the blast. Again.", isLeftTalking: true },
      { text: "Blast away. Just make sure it’s the goblins getting fried, not my backside like last time.", isLeftTalking: false },
      { text: "No promises. Duck faster this time — magic doesn’t pause for your heroic poses.", isLeftTalking: true },
    ]
  ),

  Warrior2: new Dialog(
    "Savaşçı Eğitimi 2",
    { name: "Savaşçı 2", image: "warrior2.png" },
    { name: "Büyücü", image: "mage.png" },
    () => {
      when(
        () => guildStore.money < 200,
        () => console.log("Not enough money for Warrior 2 dialog")
      );
      console.log("Warrior2 dialog reaction added");
    },
    [
      { text: "1231321321", isLeftTalking: false },
      { text: "1231231231", isLeftTalking: true },
      { text: "12312312311", isLeftTalking: false },
    ]
  ),
} as const;
