import { reaction } from "mobx";
import { Effect } from "../types/item";

export const WarriorSkillTree = {
  Basic: [
    {
      name: "shield break",
      onFightStart: ({ adventurer, encounter }) => {
        return reaction(
          () => encounter.currentCombatHistory,
          (lastCombat) => {
            if (lastCombat) {
              if (
                lastCombat.action === "attack" &&
                lastCombat.from === adventurer &&
                lastCombat.to.shield > 0
              ) {
                const target = lastCombat.to;
                const damage = Math.round(lastCombat.amount * 0.3);

                target.receiveDamage(adventurer, damage, encounter);
              }
            }
          }
        );
      },
    },
    {
      name: "RAGE",
      onFightStart: ({ adventurer, encounter }) => {
        return reaction(
          () => encounter.currentCombatHistory,
          (lastCombat) => {
            console.log("RAGE skill activated", lastCombat);
            if (lastCombat) {
              if (
                lastCombat.action === "attack" &&
                lastCombat.from === adventurer &&
                adventurer.damageTaken
              ) {
                const target = lastCombat.to;
                const damage = Math.round(adventurer.damageTaken);

                target.receiveDamage(adventurer, damage, encounter);
              }
            }
          }
        );
      },
    },
    {
      name: "Waiting Lule",
      onFightStart: ({ adventurer, encounter }) => {
        let isStunned = true;
        return reaction(
          () => encounter.currentCombatHistory,
          (lastCombat) => {
            if (lastCombat) {
              if (
                lastCombat.action === "stun" &&
                lastCombat.to === adventurer
              ) {
                isStunned = true;
                return;
              }

              if (
                lastCombat.action === "damage" &&
                lastCombat.from === adventurer &&
                isStunned
              ) {
                const target = lastCombat.to;
                const damage = Math.round(lastCombat.amount * 0.2);

                isStunned = false;

                console.log("Waiting Lule skill activated", {
                  target,
                  damage,
                });
                // target.receiveDamage(adventurer, damage, encounter);
                encounter.pushHistory(
                  {
                    action: "damage",
                    from: adventurer,
                    to: target,
                    amount: damage,
                  },
                  true
                );
              }
            }
          }
        );
      },
    },
  ],
} as const satisfies Record<string, Effect[]>;
