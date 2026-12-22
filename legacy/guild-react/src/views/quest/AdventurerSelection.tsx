import { Adventurer } from "../../store/adventurer";
import gameStore from "../../store/gameStore";
import guildStore from "../../store/guildStore";
import { EAdventurerActivityStatus } from "../../types/adventurer";
import { observer } from "mobx-react-lite";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const AdventurerSelectionScreen = observer(() => {
  const { name: questName } = useParams();
  const navigate = useNavigate();
  const parsedQuest = gameStore.availableQuests.find(
    (q) => q.name === questName
  )!;
  const [selectedAdventurers, setSelectedAdventurers] = useState<Adventurer[]>(
    []
  );

  const toggleSelection = (adventurer: Adventurer) => {
    if (selectedAdventurers.includes(adventurer)) {
      setSelectedAdventurers(
        selectedAdventurers.filter((adv) => adv.id !== adventurer.id)
      );
    } else if (selectedAdventurers.length < 4) {
      setSelectedAdventurers([...selectedAdventurers, adventurer]);
    }
  };

  const startQuest = () => {
    if (selectedAdventurers.length !== 0) {
      gameStore.startQuestForGuild(parsedQuest, selectedAdventurers);
      navigate(-1);
    }
  };

  if (!parsedQuest) {
    return (
      <div className="min-h-screen bg-zinc-900 text-white px-6 py-10">
        <h1 className="text-2xl font-bold text-center mb-6">Quest not found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-900 text-white px-6 py-10">
      <h1 className="text-2xl font-bold text-center mb-6">
        Select 1–4 Adventurers for{" "}
        <span className="text-blue-400">{parsedQuest.name}</span>
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {guildStore.adventurers
          .filter(
            (adv) => adv.activityStatus === EAdventurerActivityStatus.Idle
          )
          .map((item) => {
            const isSelected = selectedAdventurers.includes(item);
            return (
              <div
                key={item.id}
                onClick={() => toggleSelection(item)}
                className={`cursor-pointer p-4 rounded-lg text-center font-semibold transition-colors ${
                  isSelected
                    ? "bg-green-600 text-white"
                    : "bg-zinc-800 hover:bg-zinc-700"
                }`}
              >
                {item.name}
              </div>
            );
          })}
      </div>

      <button
        onClick={startQuest}
        disabled={selectedAdventurers.length === 0}
        className={`w-full sm:w-fit mx-auto block text-center font-bold py-2 px-6 rounded transition 
        ${
          selectedAdventurers.length
            ? "bg-green-600 hover:bg-green-700 text-white"
            : "bg-zinc-700 text-gray-400 cursor-not-allowed"
        }`}
      >
        Start Quest
      </button>
    </div>
  );
});

export default AdventurerSelectionScreen;
