import { action, computed, makeObservable, observable } from "mobx";
import settings from "../settings";
import { Stat } from "../types/general";
import { Effect } from "../types/item";
import { rollChance } from "../utils/dice";
import { generateuuid } from "../utils/uuid";
import { Encounter } from "./encounter";
import { Item } from "./item";

export type UnitBaseStats = {
  baseDamage?: number;
  baseHP?: number;
  baseCritChance?: number;
  baseCritMultiplier?: number;
  baseStunChance?: number;
  baseShield?: number;
  shieldGain?: number;
  healingGain?: number;
  baseDamageMultiplier?: number;
  baseDodgeChance?: number;
};

export class Unit {
  id: string = generateuuid();
  image: string = "adventurer";
  name: string = "Monster";
  fightIndex = 0;
  isAdventurer = false;
  XP = 0;
  skillTree: Effect[] = [];
  items: Item[] = [];
  effects: Effect[] = [];

  stats: Stat = {
    Strength: 0,
    Intelligence: 0,
    Faith: 0,
    Dexterity: 0,
    Constitution: 0,
    Charisma: 0,
  };

  skillMultiplier: Stat = {
    Strength: 0,
    Intelligence: 0,
    Faith: 0,
    Dexterity: 0,
    Constitution: 0,
    Charisma: 0,
  };

  stunTurnsRemaining = 0;
  damageTaken = 0;
  shield: number;

  baseHP: number;
  baseCritMultiplier: number;
  baseCritChance: number;
  baseStunChance: number;
  baseDodgeChance: number;
  baseDamage: number;
  baseDamageMultiplier: number;
  shieldGain: number;
  healingGain: number;

  divineShield = false;
  skillUseTime = 1;

  constructor(
    name: string,
    baseStats: UnitBaseStats = {
      baseDamage: 10,
      baseHP: 10,
      baseCritChance: 0,
      baseCritMultiplier: 1.5,
      baseStunChance: 0,
      baseShield: 0,
      shieldGain: 0,
      healingGain: 0,
      baseDamageMultiplier: 1,
      baseDodgeChance: 0,
    },
    image: string = "/adventurer.jpg"
  ) {
    this.name = name;
    this.image = image;

    this.baseDamage = baseStats.baseDamage ?? 10;
    this.baseHP = baseStats.baseHP ?? 10;
    this.baseCritChance = baseStats.baseCritChance ?? 0;
    this.baseCritMultiplier = baseStats.baseCritMultiplier ?? 1.5;
    this.baseStunChance = baseStats.baseStunChance ?? 0;
    this.shield = baseStats.baseShield ?? 0;
    this.shieldGain = baseStats.shieldGain ?? 0;
    this.healingGain = baseStats.healingGain ?? 0;
    this.baseDamageMultiplier = baseStats.baseDamageMultiplier ?? 1;
    this.baseDodgeChance = baseStats.baseDodgeChance ?? 0;

    makeObservable(this, {
      stats: observable,
      skillMultiplier: observable,
      XP: observable,
      stunTurnsRemaining: observable,
      fightIndex: observable,

      damageTaken: observable,
      shield: observable,
      baseHP: observable,
      baseCritMultiplier: observable,
      baseCritChance: observable,
      baseStunChance: observable,
      baseDodgeChance: observable,
      baseDamage: observable,
      shieldGain: observable,
      healingGain: observable,
      baseDamageMultiplier: observable,

      divineShield: observable,

      skillUseTime: observable,

      skillTree: observable,
      items: observable,
      effects: observable,

      level: computed,
      currentHP: computed,
      maxHP: computed,
      critMultiplier: computed,
      critChance: computed,
      stunChance: computed,
      damageOutput: computed,
      isStunned: computed,
      isAlive: computed,

      applyShieldChange: action,
      applyDamageChange: action,
    });
  }

  get level(): number {
    for (let i = settings.levelThresholds.length - 1; i >= 0; i--) {
      if (this.XP >= settings.levelThresholds[i]) {
        return i + 1;
      }
    }
    return 1;
  }

  get currentHP(): number {
    return this.maxHP - this.damageTaken;
  }

  get maxHP(): number {
    return this.baseHP + this.stats.Constitution * 5;
  }

  get critMultiplier(): number {
    return this.baseCritMultiplier;
  }

  get critChance(): number {
    return this.stats.Dexterity / 2 + this.baseCritChance;
  }

  get stunChance(): number {
    return this.stats.Strength / 2 + this.baseStunChance;
  }

  get damageOutput(): number {
    return Math.round(
      (this.baseDamage +
        this.stats.Strength * this.skillMultiplier.Strength +
        this.stats.Intelligence * this.skillMultiplier.Intelligence +
        this.stats.Faith * this.skillMultiplier.Faith +
        this.stats.Dexterity * this.skillMultiplier.Dexterity +
        this.stats.Constitution * this.skillMultiplier.Constitution) *
        this.baseDamageMultiplier
    );
  }

  get isStunned(): boolean {
    return this.stunTurnsRemaining > 0;
  }

  get isAlive(): boolean {
    return this.currentHP > 0;
  }

  damageOutputWithCrit(): number {
    const damage = this.damageOutput;

    const isCrit = rollChance(this.critChance);
    const finalDamage = Math.round(damage * (isCrit ? this.critMultiplier : 1));
    if (isCrit) {
      console.log(`${this.name} lands a critical hit!`);
    }

    return finalDamage;
  }

  applyShieldChange(shield: number) {
    this.shield += shield;
    if (this.shield < 0) {
      this.shield = 0;
    }
  }

  applyDamageChange(damage: number) {
    this.damageTaken += damage;
    if (this.damageTaken < 0) {
      this.damageTaken = 0;
    }
  }

  async createAction(enemy: Unit[], allies: Unit[], encounter: Encounter) {
    if (!this.isAlive) return;

    const firstTarget = enemy[0];
    const firstAlly = allies[0];

    if (this.isStunned) {
      const damage = this.damageOutputWithCrit();
      console.log(
        `${this.name} attacks ${firstTarget.name} for ${damage} damage!`
      );
      encounter.pushHistory({
        action: "attack",
        from: this,
        to: firstTarget,
        amount: damage,
      });
      this.stunTurnsRemaining--;
      console.log(`${this.name} is stunned and cannot act!`);
      encounter.pushHistory({
        action: "endStun",
        from: this,
        to: this,
      });
    } else {
      for (let i = 0; i < this.skillUseTime; i++) {
        this.attack(firstTarget, encounter);

        if (this.shieldGain > 0) {
          firstAlly.receiveShield(this, this.shieldGain, encounter);
        }

        if (this.healingGain > 0) {
          firstAlly.receiveHeal(this, this.healingGain, encounter);
        }
      }
    }

    encounter.pushHistory({
      action: "endTurn",
      from: this,
      to: this,
    });
  }

  attack(to: Unit, encounter: Encounter) {
    if (!this.isAlive) return;

    const damage = this.damageOutputWithCrit();
    console.log(`${this.name} attacks ${to.name} for ${damage} damage!`);
    encounter.pushHistory({
      action: "attack",
      from: this,
      to: to,
      amount: damage,
    });

    if (rollChance(to.baseDodgeChance)) {
      console.log(`${to.name} dodges the attack!`);
      encounter.pushHistory({
        action: "dodge",
        from: this,
        to: to,
      });
      return;
    }

    if (rollChance(this.stunChance)) {
      console.log(`${this.name} stuns ${to.name}!`);
      encounter.pushHistory({
        action: "stun",
        from: this,
        to: to,
      });
      // to.stunTurnsRemaining = 1;
    }

    to.receiveDamage(this, damage, encounter);
  }

  receiveDamage(fromUnit: Unit, damage: number, encounter: Encounter) {
    if (!this.isAlive) return;
    console.log(`${this.name} takes ${damage} damage!, from: ${fromUnit.name}`);
    encounter.pushHistory({
      action: "damage",
      from: fromUnit,
      to: this,
      amount: damage,
    });

    // if (this.shield > 0) {
    //   const absorbed = Math.min(this.shield, damage);
    //   const leftover = damage - absorbed;
    //   this.applyShieldChange(-absorbed);
    //   console.log(`${this.name} blocks ${absorbed} damage with shield.`);

    //   if (leftover <= 0) return;
    //   damage = leftover;
    // }

    // this.applyDamageChange(damage);
    // if (this.currentHP <= 0) {
    //   console.log(`${this.name} has died!`);
    //   encounter.pushHistory({
    //     action: "kill",
    //     from: fromUnit,
    //     to: this,
    //   });
    // }
  }

  receiveHeal(fromUnit: Unit, amount: number, encounter: Encounter) {
    if (!this.isAlive) return;

    console.log(`${this.name} heals ${amount} HP!, from: ${fromUnit.name}`);
    encounter.pushHistory({
      action: "heal",
      from: fromUnit,
      to: this,
      amount: amount,
    });
    // this.applyDamageChange(-amount);
  }

  receiveShield(fromUnit: Unit, amount: number, encounter: Encounter) {
    if (!this.isAlive) return;
    console.log(`${this.name} gains ${amount} shield!, from: ${fromUnit.name}`);
    encounter.pushHistory({
      action: "shield",
      from: fromUnit,
      to: this,
      amount: amount,
    });
    // this.applyShieldChange(amount);
  }
}
