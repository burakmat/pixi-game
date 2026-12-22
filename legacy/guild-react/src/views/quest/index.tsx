import gameStore from "../../store/gameStore";
import { Quest } from "../../store/quest";
import { observer } from "mobx-react-lite";
import { Link } from "react-router-dom";

const QuestMarketScreen = observer(() => {
  return (
    <div className="min-h-screen bg-zinc-900 px-6 py-10 text-white">
      <h1 className="text-2xl font-bold text-center mb-8">Quest Market</h1>

      <div className="space-y-6">
        {gameStore.availableQuests.map((item: Quest) => (
          <div
            key={item.name}
            className="flex flex-col sm:flex-row gap-4 items-start bg-zinc-800 p-4 rounded-lg shadow-md"
          >
            <div className="flex-1 space-y-1 text-sm">
              <p className="text-lg font-semibold text-white">{item.name}</p>
              <p className="text-gray-300">Level: {item.level}</p>
              <p className="text-gray-300">Reward: {item.reward} Gold</p>
              <p className="text-gray-300">Duration: {item.duration} Turns</p>

              <div className="mt-2">
                <p className="font-semibold text-white">Stat Weights:</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {Object.entries(item.statMultiplier).map(([stat, weight]) => (
                    <span
                      key={stat}
                      className="text-xs text-gray-400 bg-zinc-700 px-2 py-1 rounded"
                    >
                      {stat}: {weight.toFixed(2)}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <Link
              to={`/quest/adventurer/${item.name}`}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded self-start sm:self-center"
            >
              Select
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
});

export default QuestMarketScreen;
