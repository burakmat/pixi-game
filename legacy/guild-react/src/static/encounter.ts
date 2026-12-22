import { Adventurer } from "../store/adventurer";
import { Encounter } from "../store/encounter";
import { Unit } from "../store/unit";
import { WarriorSkillTree } from "./skillTree";

// Setup initial adventurers and enemies
const adv1 = new Adventurer("Warrior", "Warrior", 2, {
  baseDamage: 50,
  baseHP: 100,
  baseCritChance: 20,
  baseStunChance: 20,
  baseDodgeChance: 10,
});
const adv2 = new Adventurer("Mage", "Mage", 2, {
  baseDamage: 20,
  baseHP: 50,
  healingGain: 10,
  shieldGain: 5,
});
adv1.addSkillTreeEffect(
  WarriorSkillTree.Basic[WarriorSkillTree.Basic.length - 1]
);
// adv1.addSkillTreeEffect(
//   WarriorSkillTree.Basic[WarriorSkillTree.Basic.length - 2]
// );

const encounter = new Encounter(
  [adv1, adv2],
  [
    new Unit("GIANT", {
      baseDamage: 5,
      baseHP: 70,
      baseStunChance: 20,
    }),
    new Unit("GOBLIN", {
      baseDamage: 10,
      baseHP: 100,
      baseCritChance: 10,
      baseDodgeChance: 20,
    }),
    new Unit("HEALER", {
      baseDamage: 3,
      baseHP: 50,
      healingGain: 5,
      shieldGain: 5,
    }),
  ]
);
export { encounter };
