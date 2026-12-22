import guildStore from "../../store/guildStore";
import { EAdventurerActivityStatus } from "../../types/adventurer";
import { observer } from "mobx-react-lite";
import { useParams } from "react-router-dom";

const getStatColor = (v: number) =>
  v >= 8 ? "text-green-400" : v >= 5 ? "text-yellow-300" : "text-red-500";

const getStatusColor = (s: EAdventurerActivityStatus) =>
  s === EAdventurerActivityStatus.OnQuest
    ? "bg-blue-500"
    : s === EAdventurerActivityStatus.Idle
    ? "bg-slate-600"
    : "bg-purple-600";

const AdventurerDetail = observer(() => {
  const { id } = useParams();
  const adv = guildStore.adventurers.find((a) => a.id === id);

  if (!adv)
    return <p className="text-center text-white mt-8">Maceracı bulunamadı.</p>;

  return (
    <div className="min-h-screen bg-zinc-900 text-white px-6 py-10">
      <button onClick={() => adv.addXP(100)} className="mb-4">
        <span>add xp</span>
      </button>

      <button onClick={() => adv.changeCorruption(1)} className="mb-4">
        <span>add curr</span>
      </button>

      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <img
          src={adv.image}
          alt="avatar"
          className="w-16 h-16 rounded-full object-cover"
        />
        <div className="flex-1">
          <p className="text-xl font-bold">{adv.name}</p>
          <p className="text-gray-300 text-sm">
            {adv.class} • Lvl {adv.getLevel} • XP {adv.XP} • Kalan Geliştirme
            Puanı: {adv.availablePoints}
          </p>
        </div>
        <div
          className={`px-3 py-1 rounded ${getStatusColor(adv.activityStatus)}`}
        >
          <span className="text-white text-sm font-semibold">
            Status: {adv.activityStatus}
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-zinc-800 rounded-lg p-4 mb-6">
        {Object.entries(adv.stats).map(([k, v]) => (
          <div key={k} className="text-center relative">
            <p className={`text-xs font-semibold ${getStatColor(Number(v))}`}>
              {k}
            </p>
            <p className="text-white text-base">{v}</p>

            {adv.availablePoints > 0 && (
              <button
                onClick={() => adv.increaseStat(k as keyof typeof adv.stats)}
                className="absolute top-0 right-2 text-sm bg-green-600 hover:bg-green-700 text-white w-5 h-5 rounded-full"
              >
                +
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-zinc-800 rounded-lg p-4 mb-6">
        <div className="text-center">
          <p className="text-xs font-semibold">Loyalty</p>
          <p className="text-white text-base">{adv.loyalty}</p>
        </div>
        <div className="text-center">
          <p className="text-xs font-semibold">TotalStats</p>
          <p className="text-white text-base">{adv.totalStats}</p>
        </div>
        <div className="text-center">
          <p className="text-xs font-semibold">Value</p>
          <p className="text-white text-base">{adv.value}</p>
        </div>
        <div className="text-center">
          <p className="text-xs font-semibold">CostOfLiving</p>
          <p className="text-white text-base">{adv.costOfLiving}</p>
          <input
            type="range"
            min={-10}
            max={10}
            step={1}
            value={adv.costOfLivingRate}
            onChange={(e) => adv.setCostOfLivingRate?.(Number(e.target.value))}
            className="mt-1 w-24 accent-yellow-500"
          />
          <p className="text-xs text-yellow-400 mt-1">
            {adv.costOfLivingRate > 0 ? "+" : ""}
            {adv.costOfLivingRate}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs font-semibold">Corruption</p>
          <p className="text-white text-base">{adv.corruption}</p>
        </div>
        <div className="text-center">
          <p className="text-xs font-semibold">Hp</p>
          <p className="text-white text-base">
            {adv.getHP} / {adv.getMaxHP}
          </p>
        </div>
      </div>

      {/* Items */}
      <div className="bg-zinc-800 rounded-lg p-4">
        <p className="text-lg font-bold mb-4">Eşyalar</p>
        {adv.items.length > 0 ? (
          adv.items.map((it) => (
            <div key={it.id} className="flex items-start gap-3 mb-4">
              {it.imageUrl ? (
                <img
                  src={it.imageUrl}
                  alt={it.name}
                  className="w-8 h-8 rounded bg-zinc-700"
                />
              ) : (
                <div className="w-8 h-8 rounded bg-zinc-700" />
              )}
              <div>
                <p className="text-yellow-400 text-sm font-semibold">
                  {it.name}
                </p>
                <p className="text-green-400 text-xs">{it.description}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-sm">Eşya yok.</p>
        )}
      </div>
    </div>
  );
});

export default AdventurerDetail;
