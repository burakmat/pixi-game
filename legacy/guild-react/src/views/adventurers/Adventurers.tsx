import { Adventurer } from "../../store/adventurer";
import guildStore from "../../store/guildStore";
import { EAdventurerActivityStatus } from "../../types/adventurer";
import { observer } from "mobx-react-lite";
import { Link } from "react-router-dom";

const getStatColor = (v: number) =>
  v >= 8 ? "text-green-400" : v >= 5 ? "text-yellow-300" : "text-red-500";

const getStatusColor = (s: EAdventurerActivityStatus) =>
  s === EAdventurerActivityStatus.OnQuest
    ? "bg-blue-500"
    : s === EAdventurerActivityStatus.Idle
    ? "bg-slate-600"
    : "bg-purple-600";

const Adventurers = observer(() => {
  return (
    <div className="min-h-screen bg-zinc-900 px-6 py-10 text-white">
      <h1 className="text-2xl font-bold text-center mb-6">Maceracılarım</h1>

      {guildStore.adventurers.length === 0 ? (
        <p className="text-center text-gray-400">No adventurers available</p>
      ) : (
        <div className="space-y-4">
          {guildStore.adventurers.map(renderAdventurer)}
        </div>
      )}
    </div>
  );
});

const renderAdventurer = (item: Adventurer) => {
  const topStats = Object.entries(item.stats)
    .sort((a, b) => Number(b[1]) - Number(a[1]))
    .slice(0, 3);

  return (
    <Link
      to={`/adventurers/${item.id}`}
      key={item.id}
      className="flex items-center justify-between gap-4 bg-zinc-800 p-4 rounded-lg shadow hover:bg-zinc-700 transition"
    >
      <img
        src={item.image}
        alt="avatar"
        className="w-16 h-16 rounded-full object-cover"
      />
      <div className="flex-1">
        <p className="text-white text-lg font-bold">{item.name}</p>
        <p className="text-gray-400 text-sm mb-2">
          {item.class} • Lvl {item.getLevel}
        </p>
        <div className="flex gap-4 text-sm">
          {topStats.map(([k, v]) => (
            <span
              key={k}
              className={`font-semibold ${getStatColor(Number(v))}`}
            >
              {k.slice(0, 3).toUpperCase()} {v}
            </span>
          ))}
        </div>
      </div>
      <div
        className={`px-3 py-1 rounded ${getStatusColor(item.activityStatus)}`}
      >
        <span className="text-white text-xs font-semibold">detay</span>
      </div>
    </Link>
  );
};

export default Adventurers;
