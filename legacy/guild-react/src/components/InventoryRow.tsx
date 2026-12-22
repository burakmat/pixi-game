import { Adventurer } from "../store/adventurer";
import guildStore from "../store/guildStore";
import { Item } from "../store/item";
import { observer } from "mobx-react-lite";
import React from "react";

interface Props {
  item: Item;
  onAssign: () => void;
  onToggleBanner: () => void;
}

const InventoryRow: React.FC<Props> = observer(
  ({ item, onAssign, onToggleBanner }) => {
    const wearer = item.assigned as Adventurer | null;
    const isBanner = item.type === "banner";
    const bannerOn = Boolean(item.assigned);

    let rightNode: React.ReactNode;

    if (isBanner) {
      rightNode = bannerOn ? (
        <button
          className="px-3 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded"
          onClick={onToggleBanner}
        >
          Kaldır
        </button>
      ) : (
        <button
          className="px-3 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded"
          onClick={() => {
            if (guildStore.banners.length < 4) onToggleBanner();
          }}
        >
          {guildStore.banners.length < 4 ? "As" : "Sancak Limiti Dolu"}
        </button>
      );
    } else {
      rightNode = wearer ? (
        <p className="text-green-400 font-semibold">{wearer.name}</p>
      ) : (
        <button
          className="px-3 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded"
          onClick={onAssign}
        >
          Ata
        </button>
      );
    }

    return (
      <div className="flex items-center justify-between bg-zinc-800 p-4 rounded-lg mb-3">
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-8 h-8 rounded mr-3"
          />
        <div className="flex-1 pr-4">
          <p className="text-white text-base font-bold">{item.name}</p>
          <p className="text-gray-400 text-sm">{item.description}</p>
        </div>
        {rightNode}
      </div>
    );
  }
);

export default InventoryRow;
