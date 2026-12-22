import { observer } from "mobx-react-lite";
import { Link } from "react-router";
import guildStore from "../store/guildStore";

const MapScreen = observer(() => {
  return (
    <div className="relative w-full h-screen bg-[#1e1e2e] overflow-hidden">
      {guildStore.waitingQuests.map((q) => (
        <Link
          key={q.name}
          to={`/quest/${q.name}`}
          className="absolute flex flex-col items-center"
          style={{
            top: `${q.mapPos.y * 100}%`,
            left: `${q.mapPos.x * 100}%`,
            transform: "translate(-50%, -100%)",
          }}
        >
          <span className="mt-1 text-white text-[11px] bg-black/50 px-1 rounded">
            {q.name}
          </span>
        </Link>
      ))}
    </div>
  );
});

export default MapScreen;
