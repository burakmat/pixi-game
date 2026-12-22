// default max 20, min 1
export function rollDice(max: number = 20, min: number = 1): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function rollChance(chance: number): boolean {
  return rollDice(100) < chance;
}

export function rollDiceString(dice: string): number {
  const match = /^(\d*)d(\d+)$/.exec(dice);
  if (!match) throw new Error("Invalid dice format");

  const count = parseInt(match[1] || "1", 10);
  const sides = parseInt(match[2], 10);

  let total = 0;
  for (let i = 0; i < count; i++) {
    total += rollDice(sides);
  }
  return total;
}

// rollDiceString("2d6"); // 2 ile 12 arası
// rollDiceString("1d20"); // 1 ile 20 arası
