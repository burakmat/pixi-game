import { Item } from "../store/item";
import React from "react";

interface GuildItemCardProps {
  item: Item;
  onAssign: () => void;
}

const GuildItemCard: React.FC<GuildItemCardProps> = ({ item, onAssign }) => (
  <div className="flex justify-between items-center p-4 bg-zinc-800 rounded-lg mb-3">
    <div>
      <p className="text-white text-base font-bold">{item.name}</p>
      <p className="text-gray-400 text-sm">{item.description}</p>
    </div>
    <button
      onClick={onAssign}
      className="px-3 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-md"
    >
      Ata
    </button>
  </div>
);

export default GuildItemCard;
