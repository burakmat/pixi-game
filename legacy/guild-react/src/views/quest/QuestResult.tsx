import guildStore from "../../store/guildStore";
import { Quest } from "../../store/quest";
import { Unit } from "../../store/unit";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

const QuestResult = observer(() => {
  const { name } = useParams();
  const [quest, setQuest] = useState<Quest | null>(null);

  useEffect(() => {
    const quest = guildStore.waitingQuests.find((q) => q.name === name);
    if (quest) {
      setQuest(quest);
    }
  }, [name]);

  useEffect(() => {
    // adv1.addSkillTreeEffect(WarriorSkillTree.Basic[1]);
    if (quest) guildStore.resolveQuest(quest);
  }, [quest]);

  if (!quest) {
    return <div>Quest not found</div>;
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold">Turn {quest.encounter.turn}</h2>

      <div className="grid grid-cols-2 gap-8">
        <div>
          <h3 className="font-semibold">Adventurers</h3>
          {quest.encounter.adventurers.map((a) => (
            <FighterDisplay key={a.id} unit={a} />
          ))}
        </div>
        <div>
          <h3 className="font-semibold">Enemies</h3>
          {quest.encounter.enemies.map((e) => (
            <FighterDisplay key={e.id} unit={e} />
          ))}
        </div>
      </div>
    </div>
  );
});

function FighterDisplay({ unit }: { unit: Unit }) {
  return (
    <div className="border p-2 rounded mb-2 bg-white">
      <strong>{unit.name}</strong>
      <div className="text-sm">
        HP: {unit.getHP} / {unit.getMaxHP}
      </div>
      <div className="text-sm">Damage: {unit.getDamage}</div>
      {!unit.isAlive() && <div className="text-red-500 text-sm">💀 Dead</div>}
    </div>
  );
}

export default QuestResult;
