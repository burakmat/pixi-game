import { Adventurer } from "../store/adventurer";

interface Props {
  adv: Adventurer;
}

const AdventurerCard: React.FC<Props> = ({ adv }) => {
  return (
    <div className="bg-zinc-800 rounded-lg p-4 w-full mb-4">
      <img
        src={adv.image}
        alt="Adventurer"
        className="w-12 h-12 rounded-full mb-2 mx-auto"
      />
      <p className="text-white font-bold text-center">{adv.name}</p>
      <p className="text-sm text-gray-400 text-center mb-2">
        {adv.class} • Lvl {adv.level}
      </p>

      <div className="flex flex-wrap justify-center gap-2">
        {Object.entries(adv.stats).map(([key, val]) => {
          return (
            <div key={key} className="w-1/3 text-center">
              <p className="text-xs text-gray-300">
                {key.slice(0, 3).toUpperCase()}
              </p>
              <p className="text-sm font-semibold text-white">{val}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-4">
        <p className="text-white font-semibold text-sm mb-1">Eşyalar</p>
        {adv.items.length === 0 ? (
          <p className="text-xs text-gray-500">Eşya yok</p>
        ) : (
          adv.items.map((item) => (
            <div key={item.id} className="mb-2">
              <p className="text-yellow-400 text-xs">🗡 {item.name}</p>
              <p className="text-green-400 text-xs">{item.description}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdventurerCard;
