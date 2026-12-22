import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
// import EventModal from "../components/eventModal";
import {
  DialogModal,
  DialogModalData,
  EventModal,
  EventModalData,
} from "../components/modals";
import { generateStatsForAllClasses, simulateQuest } from "../could/simule";
import { itemsByLevel } from "../static/items";
import gameStore from "../store/gameStore";
import guildStore from "../store/guildStore";
import { adventurerStatGenerator } from "../utils/adventurer";

const Index = observer(() => {
  // const [show, setShow] = useState(false);

  const {
    t,
    i18n: { changeLanguage, language },
  } = useTranslation();

  const handleChangeLanguage = () => {
    changeLanguage(language === "en" ? "tr" : "en");
  };

  useEffect(() => {
    if (gameStore.turn === 1 && guildStore.inventory.length <= 0) {
      // const banners = bannersByLevel["1"];
      const items = itemsByLevel["1"];

      // banners.forEach((banner) => guildStore.addItemToInventory(banner));
      items.forEach((item) => guildStore.addItemToInventory(item));
      return;
    }

    // setShow(true);
  }, [gameStore.turn]);

  return (
    <div className="relative min-h-screen flex flex-col items-center gap-6 px-6 py-10 bg-zinc-900 text-white">
      {/* <EventModal /> */}
      <div>
        <h1>
          Our Translated Header:
          {t("headerTitle", { appName: "App for Translations" })}
        </h1>{" "}
        <h3>Current Language: {language}</h3>{" "}
        <button type="button" onClick={handleChangeLanguage}>
          Change Language
        </button>
      </div>

      {gameStore.eventManager.currentEventType === "Dialogue" ? (
        <DialogModal
          open={gameStore.eventManager.currentEvent !== null}
          onClose={() => {}}
          dialog={gameStore.eventManager.currentEvent as DialogModalData}
        ></DialogModal>
      ) : (
        <EventModal
          open={gameStore.eventManager.currentEvent !== null}
          onClose={() => {}}
          eventObj={gameStore.eventManager.currentEvent as EventModalData}
        ></EventModal>
      )}

      <div className="bg-zinc-800 p-4 rounded-lg w-full max-w-2xl text-sm space-y-1">
        <p>
          <strong>{guildStore.name}</strong> — Level {guildStore.level}
        </p>
        <p>Money: {guildStore.money} Gold</p>
        <p>Reputation: {guildStore.reputation}</p>
        <p>TURN: {gameStore.turn}</p>
        <p>
          Quests:{" "}
          {guildStore.quests.map((quest) => quest.name).join(", ") || "None"}
        </p>
        <p>
          Quest Waiting:{" "}
          {guildStore.waitingQuests.map((quest) => quest.name).join(", ") ||
            "None"}
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full max-w-2xl">
        <Link
          to="/market/adventurers"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded text-center"
        >
          See Market
        </Link>
        <Link
          to="/quest"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded text-center"
        >
          See Quests
        </Link>
        <Link
          to="/adventurers"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded text-center"
        >
          See Adventurers
        </Link>
        <Link
          to="/guild/inventory"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded text-center"
        >
          Inventory
        </Link>
        <Link
          to="/mapscreen"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded text-center"
        >
          MAP
        </Link>
        <Link
          to="/pixi"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded text-center"
        >
          Pixi
        </Link>
        <button
          onClick={() => gameStore.passTurn()}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
        >
          End Day
        </button>
        <button
          onClick={() => {
            console.log(adventurerStatGenerator("Mage"));
            const generatedStats = generateStatsForAllClasses();
            console.log(JSON.stringify(generatedStats, null, 2));
          }}
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded"
        >
          Deneme
        </button>
        <button
          onClick={() => {
            console.log(simulateQuest(100000));
          }}
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded"
        >
          Deneme Quest
        </button>
      </div>
    </div>
  );
});

export default Index;
