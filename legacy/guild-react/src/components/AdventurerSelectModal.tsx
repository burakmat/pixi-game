import { Adventurer } from "../store/adventurer";
import guildStore from "../store/guildStore";
import { observer } from "mobx-react-lite";
import React from "react";

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (adv: Adventurer) => void;
}

const AdventurerSelectModal: React.FC<ModalProps> = observer(
  ({ visible, onClose, onSelect }) => {
    if (!visible) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-zinc-800 rounded-lg p-6 w-full max-w-md shadow-lg">
          <h2 className="text-white text-xl font-bold mb-4">Maceracı Seç</h2>

          <div className="max-h-64 overflow-y-auto mb-4">
            {guildStore.adventurers.map((adv) => (
              <div
                key={adv.name}
                className="py-2 px-3 rounded hover:bg-zinc-700 cursor-pointer"
                onClick={() => onSelect(adv)}
              >
                <p className="text-white text-base">{adv.name}</p>
              </div>
            ))}
          </div>

          <button
            onClick={onClose}
            className="mt-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded w-full"
          >
            Kapat
          </button>
        </div>
      </div>
    );
  }
);

export default AdventurerSelectModal;
