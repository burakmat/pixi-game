import { observer } from "mobx-react-lite";
import { Adventurer } from "../../store/adventurer";
import gameStore from "../../store/gameStore";

const getStatColor = (value: number) => {
  if (value >= 8) return "text-green-400";
  if (value >= 5) return "text-yellow-300";
  return "text-red-500";
};

const renderAdventurer = (adv: Adventurer) => {
  return (
    <div
      key={adv.id}
      className="flex flex-col sm:flex-row items-start sm:items-center bg-zinc-800 p-4 rounded-lg shadow-md mb-4"
    >
      <img
        src={adv.image}
        alt="avatar"
        className="w-16 h-16 rounded-full object-cover mb-4 sm:mb-0 sm:mr-4"
      />

      <div className="flex-1 space-y-1 text-sm">
        <p className="text-white text-lg font-semibold">
          {adv.name} (Lvl {adv.level})
        </p>
        <p className="text-gray-400">{adv.class}</p>

        <div className="mt-2 space-y-1">
          <div className="flex gap-4">
            <span className={getStatColor(adv.stats.Strength)}>
              STR: {adv.stats.Strength}
            </span>
            <span className={getStatColor(adv.stats.Constitution)}>
              CON: {adv.stats.Constitution}
            </span>
            <span className={getStatColor(adv.stats.Dexterity)}>
              DEX: {adv.stats.Dexterity}
            </span>
          </div>
          <div className="flex gap-4">
            <span className={getStatColor(adv.stats.Intelligence)}>
              INT: {adv.stats.Intelligence}
            </span>
          </div>
          <div className="flex gap-4">
            <span className={getStatColor(adv.stats.Charisma)}>
              CHA: {adv.stats.Charisma}
            </span>
            <span className={getStatColor(adv.stats.Faith)}>
              FTH: {adv.stats.Faith}
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          gameStore.giveGuildAdventurer(adv);
        }}
        className="mt-4 sm:mt-0 sm:ml-4 bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2 rounded"
      >
        Hire
      </button>
    </div>
  );
};

const AdventurerMarketScreen = observer(() => {
  return (
    <div className="min-h-screen bg-zinc-900 px-6 py-10 text-white">
      <h1 className="text-2xl font-bold text-center mb-8">Adventurer Market</h1>
      {gameStore.availableAdventurers.map((adv) => renderAdventurer(adv))}
    </div>
  );
});

export default AdventurerMarketScreen;
