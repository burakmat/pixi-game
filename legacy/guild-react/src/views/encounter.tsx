import { TCombatHistory } from "../store/encounter";
import { Unit } from "../store/unit";
// import { fightManeger } from "../store/fightManager";
import { observer } from "mobx-react-lite";
import { encounter } from "../static/encounter";

const BattleScene = observer(() => {
  const resetFight = () => {
    encounter.resetEncounter();
  };

  const startFight = () => {
    console.log("here la ----", encounter.nextAction()?.action);
  };

  return (
    <div className="p-4 space-y-4">
      <button
        className="bg-blue-500 text-white px-4 py-10 rounded cursor-pointer"
        onClick={startFight}
      >
        Start Fight
      </button>
      <button
        className="bg-blue-500 text-white px-4 py-10 rounded"
        onClick={resetFight}
      >
        Reset Fight
      </button>
      <button
        className="bg-blue-500 text-white px-4 py-10 rounded"
        onClick={() => {
          encounter.adventurers[0].damageTaken += 10;
        }}
      >
        damage Fight
      </button>
      <button
        className="bg-blue-500 text-white px-4 py-10 rounded"
        onClick={() => {
          encounter.adventurers[0].damageTaken -= 10;
        }}
      >
        heal Fight
      </button>
      <button
        className="bg-blue-500 text-white px-4 py-10 rounded"
        onClick={() => {
          encounter.adventurers[0].shield += 10;
        }}
      >
        shield Fight
      </button>

      <h2 className="text-xl font-bold">Turn {encounter.turn}</h2>

      <div className="grid grid-cols-2 gap-8">
        <div>
          <h3 className="font-semibold">Adventurers</h3>
          {encounter.adventurers.map((a) => (
            <FighterDisplay key={a.id} unit={a} />
          ))}
        </div>
        <div>
          <h3 className="font-semibold">Enemies</h3>
          {encounter.enemies.map((e) => (
            <FighterDisplay key={e.id} unit={e} />
          ))}
        </div>
      </div>
      <CombatHistoryLog history={encounter.combatHistory} />
    </div>
  );
});

export default BattleScene;

const FighterDisplay = observer(({ unit }: { unit: Unit }) => {
  return (
    <div className="border p-2 rounded mb-2 bg-white">
      <strong>{unit.name}</strong>
      <div className="text-sm">
        HP: {unit.currentHP} / {unit.maxHP}
        Shield: {unit.shield}
      </div>
      <div className="text-sm">Damage: {unit.damageOutput}</div>
      {!unit.isAlive && <div className="text-red-500 text-sm">💀 Dead</div>}
    </div>
  );
});

type Props = {
  history: TCombatHistory[];
};

const CombatHistoryLog: React.FC<Props> = ({ history }) => {
  return (
    <div className="bg-zinc-800 text-white p-3 rounded-lg max-h-96 overflow-y-auto text-sm shadow">
      <ul className="space-y-1">
        {history.map((event, index) => {
          const { action, from, to } = event;
          const fromName = from.name;
          const toName = to.name;

          switch (action) {
            case "attack":
              return (
                <li key={index}>
                  ⚔️ <b>{fromName}</b> attacked <b>{toName}</b> for{" "}
                  <b>{event.amount}</b> damage.
                </li>
              );
            case "damage":
              return (
                <li key={index}>
                  💥 <b>{toName}</b> took <b>{event.amount}</b> damage from{" "}
                  <b>{fromName}</b>.
                </li>
              );
            case "heal":
              return (
                <li key={index}>
                  ✨ <b>{fromName}</b> healed <b>{toName}</b> for{" "}
                  <b>{event.amount}</b> HP.
                </li>
              );
            case "shield":
              return (
                <li key={index}>
                  🛡️ <b>{fromName}</b> gave <b>{event.amount}</b> shield to{" "}
                  <b>{toName}</b>.
                </li>
              );
            case "stun":
              return (
                <li key={index}>
                  😵 <b>{fromName}</b> stunned <b>{toName}</b>.
                </li>
              );
            case "kill":
              return (
                <li key={index} className="text-red-500 font-semibold">
                  💀 <b>{fromName}</b> killed <b>{toName}</b>!
                </li>
              );
            case "dodge":
              return (
                <li key={index}>
                  🏃 <b>{toName}</b> dodged the attack from <b>{fromName}</b>.
                </li>
              );
            case "endTurn":
              return (
                <li key={index}>
                  🛑 <b>{fromName}</b> ended their turn.
                </li>
              );

            default:
              return null;
          }
        })}
      </ul>
    </div>
  );
};
