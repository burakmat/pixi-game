import AdventurerSelectModal from "../../components/AdventurerSelectModal";
import InventoryRow from "../../components/InventoryRow";
import { Adventurer } from "../../store/adventurer";
import guildStore from "../../store/guildStore";
import { Item } from "../../store/item";
import { observer } from "mobx-react-lite";
import { useState } from "react";

const GuildInventory = observer(() => {
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const openAssignModal = (item: Item) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  const assignItemToAdventurer = (adventurer: Adventurer) => {
    if (selectedItem) {
      adventurer.addItem(selectedItem);
    }
    setModalVisible(false);
  };

  const toggleBanner = (item: Item) => {
    if (item.assigned) {
      guildStore.removeBanner(item);
    } else {
      guildStore.assignBanner(item);
    }
  };

  const sections = [
    {
      title: "Ekipmanlar",
      data: guildStore.inventory.filter((item) => item.type !== "banner"),
    },
    {
      title: "Sancaklar",
      data: guildStore.inventory.filter((item) => item.type === "banner"),
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-900 text-white px-6 py-10">
      <h1 className="text-2xl font-bold text-center mb-8">Lonca Envanteri</h1>

      <div className="space-y-6">
        {sections.map((section) => (
          <div key={section.title}>
            <h2 className="text-lg font-semibold text-indigo-300 mb-2">
              {section.title}
            </h2>
            <div className="space-y-3">
              {section.data.map((item) => (
                <InventoryRow
                  key={item.id}
                  item={item}
                  onAssign={() => openAssignModal(item)}
                  onToggleBanner={() => toggleBanner(item)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <AdventurerSelectModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSelect={assignItemToAdventurer}
      />
    </div>
  );
});

export default GuildInventory;
