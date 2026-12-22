import { IReactionDisposer, makeAutoObservable, reaction } from "mobx";
import { rollDice } from "../utils/dice";
import { Adventurer } from "./adventurer";
import { Unit } from "./unit";

type Fighter = Adventurer | Unit;
// const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
export type TCombatHistory =
  | { action: "attack"; from: Unit; to: Unit; amount: number }
  | { action: "endTurn"; from: Unit; to: Unit }
  | { action: "damage"; from: Unit; to: Unit; amount: number }
  | { action: "heal"; from: Unit; to: Unit; amount: number }
  | { action: "shield"; from: Unit; to: Unit; amount: number }
  | { action: "stun"; from: Unit; to: Unit }
  | { action: "endStun"; from: Unit; to: Unit }
  | { action: "dodge"; from: Unit; to: Unit }
  | { action: "kill"; from: Unit; to: Unit };

export class Encounter {
  fightOrder: Fighter[] = [];
  adventurers: Adventurer[] = [];
  enemies: Unit[] = [];
  // combatHistory: { [turn: number]: TCombatHistory[] } = {};
  combatHistory: TCombatHistory[] = [];

  reactionCollecter: IReactionDisposer[] = [];
  turn: number = 0;
  win: boolean | undefined = undefined;
  finished: boolean = false;

  fighterIndex = 0;
  turnLimit = 10;
  playCount = 0;

  constructor(adventurers: Adventurer[], enemies: Unit[]) {
    this.enemies = enemies;
    this.adventurers = adventurers;
    this.generateUnitFightIndex();
    this.generateFightOrder();
    this.prepareKillReactions();

    makeAutoObservable(this);
    this.prepareItemsAndSkills(this.aliveAdventurers, this.aliveEnemies);
  }

  get currentCombatHistory() {
    return this.combatHistory[0];
  }

  get aliveAdventurers() {
    return this.adventurers.filter((a) => a.isAlive);
  }

  get aliveEnemies() {
    return this.enemies.filter((e) => e.isAlive);
  }

  get difficulty() {
    return Math.round(
      this.enemies.reduce(
        (sum, enemy) => sum + enemy.damageOutput + enemy.level,
        0
      )
    );
  }

  prepareKillReactions() {
    [...this.adventurers, ...this.enemies].forEach((unit) => {
      const disposer = reaction(
        () => unit.isAlive,
        (isAlive, prevAlive) => {
          console.log("Unit isAlive changed:", unit.name, isAlive);
          if (!isAlive && prevAlive) {
            this.pushHistory(
              {
                action: "kill",
                from: this.fightOrder[
                  (this.fighterIndex - 1) % this.fightOrder.length
                ],
                to: unit,
              },
              true
            );
          }
        }
      );
      this.reactionCollecter.push(disposer);
    });
  }

  pushHistory(history: TCombatHistory, isFirst = false) {
    if (isFirst) {
      this.combatHistory.unshift(history);
    } else {
      this.combatHistory.push(history);
    }
  }

  generateUnitFightIndex() {
    this.adventurers.forEach(
      (adventurer, index) => (adventurer.fightIndex = index)
    );
    this.enemies.forEach((enemie, index) => (enemie.fightIndex = index));
  }

  nextAction() {
    if (this.finished) {
      console.log("Encounter is already finished.");
      return;
    } else {
      let fighter = this.fightOrder[this.fighterIndex % this.fightOrder.length];

      if (this.combatHistory.length === 0) {
        if (this.playCount % this.fightOrder.length === 0) {
          if (this.endTurn()) return;
        }
        if (this.checkWinCondition()) return;

        while (!fighter.isAlive) {
          console.log(`${fighter.name} is dead, skipping...`);
          this.fighterIndex++;
          fighter = this.fightOrder[this.fighterIndex % this.fightOrder.length];
        }

        const enemies = fighter.isAdventurer
          ? this.aliveEnemies
          : this.aliveAdventurers;
        const allies = fighter.isAdventurer
          ? this.aliveAdventurers
          : this.aliveEnemies;
        fighter.createAction(enemies, allies, this);
        this.fighterIndex++;
        this.playCount++;
      }
      const fighterAction = this.doAction(this.currentCombatHistory);
      this.combatHistory.shift();
      return fighterAction;
    }
  }

  doAction(history: TCombatHistory) {
    console.log(
      "BURASI ----------",
      history.action,
      history.from.name,
      history.to.name
    );
    if (history.action === "attack") {
      return history;
    } else if (history.action === "dodge") {
      return history;
    } else if (history.action === "stun") {
      history.to.stunTurnsRemaining = 1;
    } else if (history.action === "damage") {
      let leftover = 0;
      if (history.to.shield > 0) {
        const absorbed = Math.min(history.to.shield, history.amount);
        leftover = history.amount - absorbed;
        history.to.applyShieldChange(-absorbed);
        if (leftover > 0) history.to.applyDamageChange(leftover);
      } else {
        history.to.applyDamageChange(history.amount);
      }
    } else if (history.action === "heal") {
      history.to.applyDamageChange(-history.amount);
    } else if (history.action === "shield") {
      history.to.applyShieldChange(history.amount);
    }
    // endTurn and kill
    return history;
  }

  checkWinCondition() {
    if (this.adventurers.find((a) => a.isAlive) === undefined) {
      console.log("Adventurers are all dead.");
      this.finishEncounter(false);
      return true;
    }

    if (this.enemies.find((e) => e.isAlive) === undefined) {
      console.log("Enemies are all dead.");
      this.finishEncounter(true);
      return true;
    }
  }

  endTurn() {
    this.turn++;
    console.log(`Turn ${this.turn}`);

    if (this.turn >= this.turnLimit) {
      console.log("Turn limit reached.");
      this.finishEncounter(false);
      return true;
    }
  }

  finishEncounter(hasWon: boolean) {
    this.finished = true;
    this.win = hasWon;
    if (hasWon) {
      console.log("Encounter finished. Adventurers win!");
    } else {
      console.log("Encounter finished. Adventurers lose!");
    }
    this.deleteReactions();
    // TODO: Handle rewards and experience gain for adventurers
  }

  resetEncounter() {
    this.adventurers.forEach((a) => {
      a.damageTaken = 0;
    });
    this.enemies.forEach((e) => {
      e.damageTaken = 0;
    });
    this.fightOrder = [];
    this.turn = 0;
    this.win = false;
    this.deleteReactions();
  }

  prepareItemsAndSkills(allies: Adventurer[], enemies: Unit[]) {
    this.adventurers.forEach((adventurer) => {
      adventurer.skillTree.forEach((skill) => {
        const disposer = skill.onFightStart?.({
          adventurer,
          allies,
          enemies,
          encounter: this,
        });
        if (disposer) this.reactionCollecter.push(disposer);
      });
    });
  }

  deleteReactions() {
    this.reactionCollecter.forEach((a) => a());
  }

  private rollInitiative() {
    const allUnits: Fighter[] = [...this.adventurers, ...this.enemies];
    return allUnits.map((unit) => ({
      fighter: unit,
      initiative: unit.stats.Dexterity + rollDice(),
    }));
  }

  private generateFightOrder() {
    const rolled = this.rollInitiative();
    // console.log("Rolled initiative:", rolled);

    rolled.sort((a, b) => b.initiative - a.initiative); // büyükten küçüğe
    this.fightOrder = rolled.map((r) => r.fighter);
  }
}
