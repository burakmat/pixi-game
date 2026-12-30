import { R } from "./palette";
import { ellipse, line, poly, Px, ramp, rect, type Ramp } from "./px";

const S = 24;
const METAL: Ramp[] = [R.iron, ramp("#8c7464", 0.5), ramp("#96a2ae", 0.7), ramp("#bccad6", 0.7), ramp("#e2cf8c", 0.7), ramp("#f0a868", 0.7)];
const CLOTH: Ramp[] = [R.leather, ramp("#7a6450"), ramp("#5c7a58"), ramp("#3f6c94"), ramp("#8a3f74"), ramp("#a4482c")];

/** Item, order, room and quest pictures. `tier` picks the material, `glow` marks legendaries. */
export function icon(kind: string, tier = 2, glow = false): Px {
  const p = new Px(S, S);
  const m = () => p.mask();
  const metal = glow ? R.cold : METAL[tier] ?? R.steel;
  const cloth = glow ? ramp("#5c3a7c", 0.6) : CLOTH[tier] ?? R.leather;
  if (kind.startsWith("m:")) return moveIcon(kind.slice(2));
  switch (kind) {
    case "sword":
      p.paint(poly(m(), [7, 14], [18, 3], [21, 2], [20, 5], [9, 16]), metal).paint(line(m(), 4, 12, 11, 19, 2), R.gold).paint(line(m(), 3, 20, 6, 17, 3), R.leather);
      break;
    case "axe":
      p.paint(line(m(), 4, 21, 16, 5, 2), R.wood).paint(poly(m(), [11, 5], [15, 2], [21, 5], [21, 12], [17, 13], [14, 9]), metal, { depth: 2 });
      break;
    case "hammer": p.paint(line(m(), 4, 21, 14, 9, 2), R.wood).paint(poly(m(), [9, 7], [14, 2], [21, 9], [16, 14]), metal, { depth: 2 }); break;
    case "dagger": p.paint(poly(m(), [10, 12], [17, 5], [19, 5], [18, 7], [12, 14]), metal).paint(line(m(), 7, 11, 12, 16, 2), R.gold).paint(line(m(), 5, 18, 8, 15, 3), R.leather); break;
    case "staff": p.paint(line(m(), 5, 21, 16, 8, 2), R.wood).paint(ellipse(m(), 17, 6, 3.6, 3.6), glow ? R.cold : R.fire); break;
    case "tome": p.paint(poly(m(), [5, 4], [18, 3], [20, 19], [7, 21]), cloth, { depth: 2 }).paint(line(m(), 8, 20, 19, 18, 1), R.white, { rim: false }).paint(ellipse(m(), 12, 11, 3, 3), R.gold); break;
    case "censer": p.paint(line(line(m(), 12, 2, 7, 11, 1), 12, 2, 17, 11, 1), R.gold, { depth: 0 }).paint(ellipse(m(), 12, 15, 6, 5.5), metal, { depth: 2 }); p.dots(R.fire[3], [9, 15], [12, 14], [15, 15], [10, 17], [14, 17]); break;
    case "plate": case "mail": case "leather": {
      const r = kind === "leather" ? CLOTH[Math.min(tier, 1)] : metal;
      p.paint(poly(m(), [3, 5], [8, 3], [12, 6], [16, 3], [21, 5], [20, 11], [17, 11], [18, 21], [6, 21], [7, 11], [4, 11]), r, { depth: 2, grain: kind === "mail" ? 0.45 : 0 });
      if (kind === "plate") p.paint(line(m(), 12, 8, 12, 19, 1), r, { rim: false, depth: 0 }).dots(R.gold[3], [9, 9], [15, 9]);
      if (kind === "leather") p.dots(R.gold[2], [12, 9], [12, 12], [12, 15], [12, 18]);
      break;
    }
    case "robe": case "cloak":
      p.paint(poly(m(), [8, 3], [16, 3], [18, 9], [20, 21], [4, 21], [6, 9]), cloth, { depth: 2 }).paint(kind === "robe" ? rect(m(), 11, 4, 2, 17) : ellipse(m(), 12, 6, 2, 2), R.gold, { onto: true });
      break;
    case "ring": { const o = ellipse(m(), 12, 14, 7, 7); const h = ellipse(m(), 12, 14, 4, 4); o.d.forEach((_, i) => h.d[i] && (o.d[i] = 0)); p.paint(o, R.gold, { depth: 2 }).paint(poly(m(), [9, 6], [12, 2], [15, 6], [12, 9]), glow ? R.cold : [R.blood, R.blood, ramp("#4c8c5c", 0.7), ramp("#4a7ac0", 0.7), ramp("#a04ac0", 0.7), ramp("#e08030", 0.7)][tier]); break; }
    case "gourd": p.paint(line(m(), 12, 5, 15, 1, 2), ramp("#5c7a48"), { depth: 0 }).paint(ellipse(ellipse(ellipse(m(), 8, 13, 6, 8), 16, 13, 6, 8), 12, 13, 5, 9), ramp("#c4702c", 0.6), { depth: 2 }).paint(poly(poly(m(), [6, 9], [10, 11], [7, 13]), [18, 9], [14, 11], [17, 13]), R.fire, { rim: false, depth: 0 }).paint(poly(m(), [6, 16], [9, 18], [12, 16], [15, 18], [18, 16], [15, 20], [12, 18], [9, 20]), R.fire, { rim: false, depth: 0 }); break;
    case "amulet": p.paint(line(line(m(), 5, 2, 12, 12, 1), 19, 2, 12, 12, 1), R.gold, { depth: 0 }).paint(ellipse(m(), 12, 15, 5, 6), R.gold, { depth: 2 }).paint(ellipse(m(), 12, 15, 2.6, 3.4), glow ? R.cold : cloth); break;
    case "charm": p.paint(line(m(), 12, 2, 12, 7, 1), R.leather, { depth: 0 }).paint(ellipse(m(), 12, 11, 5, 5), R.bone, { depth: 2 }).paint(poly(m(), [9, 15], [11, 22], [12, 16], [15, 21], [15, 15]), cloth); p.dots(R.blood[2], [12, 9], [12, 10], [12, 11], [12, 12], [11, 10], [13, 10]); break;
    case "boots": p.paint(poly(m(), [7, 3], [14, 3], [14, 13], [20, 16], [20, 20], [6, 20]), cloth, { depth: 2 }).paint(rect(m(), 6, 20, 15, 2), R.dark); break;
    case "cap": p.paint(poly(m(), [4, 14], [6, 7], [12, 3], [18, 7], [20, 14]), cloth, { depth: 2 }).paint(rect(m(), 3, 13, 18, 4), metal, { depth: 1 }); break;
    case "greathelm": p.paint(poly(m(), [5, 5], [12, 2], [19, 5], [19, 18], [12, 22], [5, 18]), metal, { depth: 2 }).paint(rect(rect(m(), 6, 9, 13, 2), 11, 10, 3, 9), ramp("#1c1420"), { rim: false, depth: 0 }); break;
    case "hood": p.paint(poly(m(), [3, 22], [5, 9], [12, 2], [19, 9], [21, 22]), cloth, { depth: 2 }).paint(ellipse(m(), 12, 13, 5, 6), ramp("#1c1420"), { rim: false, depth: 0 }); break;
    case "circlet": p.paint(poly(m(), [2, 10], [12, 14], [22, 10], [21, 15], [12, 19], [3, 15]), R.gold, { depth: 1 }).paint(poly(m(), [9, 12], [12, 6], [15, 12], [12, 18]), glow ? R.cold : cloth); break;
    case "greaves": p.paint(poly(m(), [7, 2], [15, 2], [14, 13], [20, 16], [20, 21], [6, 21]), metal, { depth: 2 }).paint(line(line(m(), 7, 8, 14, 8, 1), 7, 13, 14, 13, 1), R.dark, { rim: false, depth: 0 }); break;
    // Over the fire, and on the shelf
    case "scales": p.paint(rect(rect(m(), 11, 3, 2, 17), 7, 20, 10, 2), R.gold).paint(line(m(), 3, 6, 21, 6, 2), R.gold).paint(poly(poly(m(), [1, 13], [8, 13], [6, 17], [3, 17]), [16, 13], [23, 13], [21, 17], [18, 17]), R.gold, { depth: 2 }).paint(line(line(line(line(m(), 4, 7, 2, 13, 1), 4, 7, 7, 13, 1), 20, 7, 17, 13, 1), 20, 7, 22, 13, 1), R.iron, { rim: false, depth: 0 }); break;
    case "cup": p.paint(ellipse(ellipse(m(), 5, 8, 4, 4), 19, 8, 4, 4), R.gold, { depth: 0 }).paint(poly(m(), [5, 3], [19, 3], [17, 11], [13, 14], [13, 18], [17, 21], [7, 21], [11, 18], [11, 14], [7, 11]), R.gold, { depth: 2 }); break;
    case "bottle": p.paint(poly(m(), [10, 6], [14, 6], [14, 10], [19, 15], [18, 21], [6, 21], [5, 15], [10, 10]), ramp("#4c9c64", 0.7), { depth: 2 }).paint(rect(m(), 9, 2, 6, 5), ramp("#a8845c")).paint(rect(m(), 8, 15, 8, 3), R.white, { rim: false, onto: true }); break;
    // Interface
    case "ember": p.paint(poly(m(), [12, 1], [18, 10], [18, 17], [14, 22], [9, 22], [5, 17], [6, 11], [9, 12]), R.fire, { depth: 2 }).paint(poly(m(), [12, 10], [15, 16], [12, 21], [9, 16]), ramp("#ffe28a", 0.8), { rim: false }); break;
    case "crown": p.paint(poly(m(), [3, 20], [2, 6], [7, 12], [12, 3], [17, 12], [22, 6], [21, 20]), R.gold, { depth: 2 }).paint(rect(m(), 3, 18, 19, 3), R.gold); p.dots(R.blood[2], [7, 19], [12, 19], [17, 19], [12, 5]); break;
    case "bell": return moveIcon("bell");
    case "snow": return moveIcon("frost");
    case "company": p.paint(poly(m(), [4, 3], [20, 3], [20, 21], [12, 16], [4, 21]), ramp("#24304c", 0.6), { depth: 2 }).paint(poly(m(), [12, 4], [16, 9], [15, 13], [12, 15], [9, 13], [8, 9]), R.fire, { depth: 1 }); break;
    case "world": p.paint(poly(m(), [2, 5], [9, 3], [15, 5], [22, 3], [22, 18], [15, 20], [9, 18], [2, 20]), ramp("#d8c498"), { depth: 2 }).paint(line(line(line(m(), 5, 15, 10, 10, 1), 10, 10, 14, 13, 1), 14, 13, 19, 7, 1), R.blood, { rim: false, depth: 0 }); break;
    case "rope": p.paint(rect(rect(m(), 3, 4, 3, 18), 18, 4, 3, 18), R.wood, { depth: 1 }).paint(line(line(m(), 4, 9, 12, 12, 2), 12, 12, 20, 9, 2), R.bone, { depth: 1 }).paint(line(line(m(), 4, 15, 12, 18, 2), 12, 18, 20, 15, 2), R.bone, { depth: 1 }); break;
    case "emberOut": p.paint(poly(m(), [12, 6], [16, 13], [17, 18], [14, 22], [9, 22], [6, 18], [7, 13]), ramp("#4a3c48"), { depth: 2 }); break;
    case "gold": p.paint(ellipse(m(), 15, 16, 6, 5), R.gold, { depth: 2 }).paint(ellipse(m(), 9, 10, 6.6, 6), R.gold, { depth: 2 }).paint(rect(m(), 8, 7, 2, 7), R.gold, { rim: true, onto: true }); break;
    case "rep": p.paint(poly(m(), [6, 11], [4, 22], [9, 19], [12, 22], [12, 12]), R.blood).paint(poly(m(), [12, 12], [13, 22], [16, 19], [20, 22], [18, 11]), R.blood).paint(ellipse(m(), 12, 9, 7, 7), R.gold, { depth: 2 }).paint(ellipse(m(), 12, 9, 3.6, 3.6), R.gold); break;
    case "moon": { const o = ellipse(m(), 11, 12, 9, 9); const h = ellipse(m(), 16, 9, 7, 7); o.d.forEach((_, i) => h.d[i] && (o.d[i] = 0)); p.paint(o, ramp("#cfe0e4", 0.6), { depth: 2 }); break; }
    case "mend": p.paint(poly(m(), [12, 21], [3, 12], [3, 6], [8, 3], [12, 7], [16, 3], [21, 6], [21, 12]), ramp("#5cae6c", 0.6), { depth: 2 }).paint(rect(rect(m(), 11, 8, 3, 9), 8, 11, 9, 3), R.white, { rim: false }); break;
    case "smite": p.paint(poly(m(), [14, 1], [5, 13], [11, 13], [8, 23], [19, 9], [13, 9], [18, 1]), R.fire, { depth: 2 }); break;
    case "ward": p.paint(poly(m(), [12, 2], [21, 5], [20, 14], [12, 22], [4, 14], [3, 5]), ramp("#5c8cc0", 0.6), { depth: 2 }).paint(poly(m(), [12, 6], [17, 8], [16, 13], [12, 17], [8, 13], [7, 8]), R.white); break;
    case "recall": p.paint(poly(m(), [2, 12], [11, 4], [11, 9], [21, 9], [21, 15], [11, 15], [11, 20]), R.bone, { depth: 2 }); break;
    case "skull": p.paint(rect(ellipse(m(), 12, 10, 8, 8), 8, 15, 9, 6), R.bone, { depth: 2 }); p.paint(ellipse(ellipse(m(), 9, 11, 2, 2.4), 15, 11, 2, 2.4), ramp("#1c1420"), { rim: false, depth: 0 }); p.dots("#1c1420", [12, 14], [10, 19], [12, 19], [14, 19]); break;
    case "hunt": p.paint(line(m(), 3, 21, 18, 4, 2), R.steel).paint(line(m(), 21, 21, 6, 4, 2), R.steel).paint(line(line(m(), 3, 15, 9, 21, 2), 21, 15, 15, 21, 2), R.gold); break;
    case "delve": p.paint(poly(m(), [3, 22], [3, 9], [8, 3], [16, 3], [21, 9], [21, 22]), ramp("#7c808c"), { depth: 2 }).paint(poly(m(), [7, 22], [7, 11], [10, 7], [14, 7], [17, 11], [17, 22]), ramp("#1c1424"), { depth: 0 }); p.dots(R.fire[3], [12, 15], [12, 16]).dots(R.fire[2], [11, 16], [13, 16], [12, 17]); break;
    case "beds": p.paint(rect(m(), 2, 12, 20, 6), ramp("#8c4a44"), { depth: 2 }).paint(rect(m(), 3, 9, 7, 5), R.white).paint(rect(rect(rect(m(), 1, 6, 2, 16), 21, 11, 2, 11), 1, 17, 22, 2), R.wood); break;
    case "yard": p.paint(rect(m(), 11, 6, 3, 17), R.wood).paint(rect(m(), 4, 9, 17, 3), R.wood).paint(ellipse(m(), 12, 5, 4, 4), ramp("#c8a868"), { grain: 0.3 }).paint(rect(m(), 8, 9, 9, 8), ramp("#c8a868"), { grain: 0.3, depth: 2 }); break;
    case "bar": p.paint(rect(m(), 4, 6, 12, 16), ramp("#a86c34"), { depth: 2 }).paint(line(line(m(), 17, 9, 20, 11, 2), 20, 11, 17, 18, 2), R.iron).paint(ellipse(m(), 10, 5, 7, 3), R.white, { depth: 2 }).paint(line(m(), 4, 11, 15, 11, 1), R.iron, { rim: false, depth: 0 }).paint(line(m(), 4, 18, 15, 18, 1), R.iron, { rim: false, depth: 0 }); break;
    case "forge": p.paint(poly(m(), [2, 8], [20, 8], [20, 12], [15, 14], [15, 18], [18, 22], [5, 22], [8, 18], [8, 14], [4, 12]), R.iron, { depth: 2 }); p.dots(R.fire[3], [10, 4], [14, 2], [17, 5], [7, 3]); break;
    case "shrine": p.paint(rect(m(), 5, 18, 14, 5), ramp("#8c909c"), { depth: 2 }).paint(rect(m(), 10, 9, 5, 10), R.white, { depth: 2 }).paint(poly(m(), [12, 1], [15, 6], [12, 9], [9, 6]), R.fire); break;
    case "pyre":
      for (const [y, w] of [[19, 9], [15, 7], [11, 5]]) p.paint(rect(rect(m(), 12 - w, y, w * 2, 3), 12 - w + 2, y - 2, 3, 2), R.wood, { depth: 1 }).paint(rect(m(), 12 + w - 4, y - 2, 3, 2), R.wood, { depth: 1 });
      p.paint(line(line(m(), 5, 22, 11, 3, 1), 19, 22, 13, 3, 1), ramp("#b08848"), { depth: 1 });
      break;
    case "tower": p.paint(poly(m(), [6, 22], [7, 9], [17, 9], [18, 22]), ramp("#8c909c"), { depth: 2 }).paint(rect(rect(rect(m(), 4, 4, 4, 6), 10, 4, 4, 6), 16, 4, 4, 6), ramp("#8c909c")).paint(rect(m(), 10, 14, 4, 6), ramp("#1c1424"), { depth: 0 }); break;
    case "book": p.paint(poly(m(), [2, 5], [11, 7], [11, 21], [2, 19]), ramp("#d8c498")).paint(poly(m(), [13, 7], [22, 5], [22, 19], [13, 21]), ramp("#d8c498")); p.dots("#8c7454", [4, 9], [5, 9], [7, 10], [8, 10], [4, 12], [6, 12], [8, 13], [15, 10], [17, 10], [19, 9], [15, 13], [18, 12]); break;
    case "board": p.paint(rect(m(), 2, 3, 20, 16), R.wood, { depth: 2 }).paint(rect(m(), 5, 6, 6, 8), ramp("#d8c498")).paint(rect(m(), 13, 7, 6, 9), ramp("#d8c498")); break;
    case "hall": p.paint(poly(m(), [1, 12], [12, 2], [23, 12]), ramp("#8c4a38"), { depth: 2 }).paint(rect(m(), 4, 12, 17, 10), ramp("#a88c68"), { depth: 2 }).paint(rect(m(), 10, 15, 5, 8), R.dark); break;
    case "heart": p.paint(poly(m(), [12, 21], [3, 12], [3, 6], [8, 3], [12, 7], [16, 3], [21, 6], [21, 12]), R.blood, { depth: 2 }); break;
    case "eye": p.paint(poly(m(), [1, 12], [8, 6], [16, 6], [23, 12], [16, 18], [8, 18]), ramp("#2c2440"), { depth: 2 }).paint(ellipse(m(), 12, 12, 4.4, 4.4), R.cold, { rim: false }).paint(ellipse(m(), 12, 12, 1, 3), ramp("#120c1a"), { rim: false, depth: 0 }); break;
    case "die": p.paint(poly(m(), [12, 1], [22, 7], [22, 17], [12, 23], [2, 17], [2, 7]), ramp("#a83a34"), { depth: 2 }).paint(poly(m(), [12, 6], [18, 16], [6, 16]), ramp("#c85a4c"), { rim: true }); break;
    case "point": p.paint(poly(poly(m(), [12, 3], [20, 12], [4, 12]), [9, 12], [15, 12], [15, 21], [9, 21]), R.gold, { depth: 2 }); break;
    case "chest": p.paint(rect(m(), 2, 5, 20, 6), R.wood, { depth: 2 }).paint(rect(m(), 2, 11, 20, 11), R.wood, { depth: 2 }).paint(rect(rect(m(), 4, 5, 3, 17), 17, 5, 3, 17), R.iron, { depth: 1 }).paint(rect(m(), 10, 9, 5, 6), R.gold, { depth: 1 }); break;
    case "cog": {
      const teeth = m();
      for (const [x, y] of [[10, 1], [10, 18], [1, 10], [18, 10], [3, 3], [16, 3], [3, 16], [16, 16]]) rect(teeth, x, y, 5, 5);
      p.paint(ellipse(teeth, 12, 12, 8, 8), R.iron, { depth: 2 }).paint(ellipse(m(), 12, 12, 3, 3), R.dark, { rim: false });
      break;
    }
    case "lost": p.paint(ellipse(m(), 12, 12, 9, 9), ramp("#33284c"), { depth: 2 }); p.dots(R.cold[3], [8, 10], [9, 10], [15, 10], [16, 10]); break;
  }
  return p.outline();
}

const BANNER: Record<string, [string, string, string]> = {
  lonehero: ["#8c2f2b", "#d8a03c", "one"], faith: ["#d8ccae", "#b8462e", "cross"], justice: ["#3f5c8c", "#d8a03c", "four"], warlord: ["#5c4030", "#d8cca8", "skull"],
  kin: ["#4c6c44", "#d8cca8", "ring"], oath: ["#6c3c6c", "#e4c4a0", "two"], ragged: ["#7a4a38", "#2c2028", "torn"], coin: ["#2c5c54", "#e0b04c", "coin"], flame: ["#24304c", "#f0a03c", "flame"],
};
export function bannerPx(key: string): Px {
  const p = new Px(32, 48);
  const [a, b, sign] = BANNER[key] ?? BANNER.coin;
  const cloth = ramp(a);
  const mark = ramp(b, 0.5);
  const m = () => p.mask();
  p.paint(rect(m(), 1, 2, 30, 3), R.wood);
  p.paint(sign === "torn" ? poly(m(), [4, 5], [27, 5], [27, 38], [24, 33], [21, 44], [17, 35], [13, 41], [10, 32], [4, 40]) : poly(m(), [4, 5], [27, 5], [27, 44], [15.5, 36], [4, 44]), cloth, { depth: 2, grain: 0.08 });
  p.paint(rect(rect(m(), 6, 6, 1, 32), 25, 6, 1, 32), mark, { rim: false, onto: true, depth: 0 });
  const c = (x: number, y: number, r: number) => p.paint(ellipse(m(), x, y, r, r), mark, { depth: 2 });
  if (sign === "one") p.paint(poly(m(), [15, 11], [19, 22], [15, 32], [12, 22]), mark, { depth: 2 });
  if (sign === "cross") p.paint(rect(rect(m(), 14, 11, 4, 20), 9, 16, 14, 4), mark, { depth: 2 });
  if (sign === "four") c(12, 15, 2.6), c(20, 15, 2.6), c(12, 24, 2.6), c(20, 24, 2.6);
  if (sign === "two") c(12, 19, 4), c(19, 21, 4);
  if (sign === "coin") c(16, 20, 6), c(16, 20, 3);
  if (sign === "ring") { const o = ellipse(m(), 16, 20, 8, 8); const h = ellipse(m(), 16, 20, 5, 5); o.d.forEach((_, i) => h.d[i] && (o.d[i] = 0)); p.paint(o, mark, { depth: 2 }); }
  if (sign === "skull") p.paint(rect(ellipse(m(), 16, 18, 6, 6), 13, 22, 6, 5), mark, { depth: 2 }).dots(cloth[0], [14, 18], [14, 19], [18, 18], [18, 19], [16, 21]);
  if (sign === "flame") p.paint(poly(m(), [16, 9], [22, 20], [21, 27], [16, 31], [11, 27], [10, 20], [13, 21]), R.fire, { depth: 2 }).paint(poly(m(), [16, 19], [18, 25], [16, 29], [14, 25]), ramp("#ffe28a", 0.8), { rim: false }).paint(line(m(), 21, 34, 23, 39, 2), ramp("#0c0a14"), { rim: false, depth: 0 });
  if (sign === "torn") p.paint(line(line(m(), 9, 12, 22, 27, 3), 22, 12, 9, 27, 3), mark, { depth: 1 });
  return p.outline();
}

const ARROW: [number, number][] = [[4, 10], [13, 10], [13, 5], [21, 12], [13, 19], [13, 14], [4, 14]];
/** What a move looks like on its button. Bold shapes: these are read at a glance in the middle of a fight. */
function moveIcon(kind: string): Px {
  const p = new Px(S, S);
  const m = () => p.mask();
  const flip = (pts: [number, number][]) => pts.map(([x, y]) => [24 - x, y] as [number, number]);
  switch (kind) {
    case "sword": p.paint(poly(m(), [8, 13], [18, 3], [21, 3], [21, 6], [11, 16]), R.steel, { depth: 2 }).paint(line(m(), 5, 12, 12, 19, 2), R.gold).paint(line(m(), 3, 21, 7, 17, 3), R.leather); break;
    case "dagger": p.paint(poly(m(), [10, 12], [18, 4], [20, 4], [20, 6], [12, 14]), R.steel, { depth: 2 }).paint(line(m(), 7, 11, 13, 17, 2), R.gold).paint(line(m(), 5, 19, 8, 16, 3), R.leather); break;
    case "spear": p.paint(line(m(), 3, 21, 15, 9, 2), R.wood).paint(poly(m(), [13, 7], [21, 3], [17, 11]), R.steel, { depth: 2 }).paint(poly(m(), [10, 8], [14, 8], [14, 13]), R.steel); break;
    case "knife": for (const [x, y] of [[4, 5], [6, 12], [4, 19]]) p.paint(poly(m(), [x, y], [x + 11, y - 2], [x + 15, y], [x + 11, y + 1]), R.steel, { depth: 1 }).paint(rect(m(), x - 1, y - 1, 4, 3), R.leather); break;
    case "bow": p.paint(line(line(line(m(), 7, 2, 14, 7, 2), 14, 7, 14, 16, 2), 14, 16, 7, 21, 2), R.wood, { depth: 1 }).paint(line(m(), 7, 2, 7, 21, 1), R.white, { depth: 0, rim: false }).paint(line(m(), 3, 12, 20, 12, 1), R.leather, { depth: 0 }).paint(poly(m(), [18, 9], [23, 12], [18, 15]), R.steel); break;
    case "shove": p.paint(poly(m(), ...ARROW), R.gold, { depth: 2 }).paint(rect(m(), 1, 5, 2, 14), R.gold, { depth: 1 }); break;
    case "pull": p.paint(poly(m(), ...flip(ARROW)), R.cold, { depth: 2 }).paint(rect(m(), 21, 5, 2, 14), R.cold, { depth: 1 }); break;
    case "dash": for (const [x, k] of [[2, 0], [9, 1], [16, 2]]) p.paint(poly(m(), [x, 4], [x + 6, 12], [x, 20], [x - 1, 16], [x + 2, 12], [x - 1, 8]), k === 2 ? R.gold : R.steel, { depth: 1 }); break;
    case "leap": p.paint(line(line(line(m(), 3, 19, 5, 10, 2), 5, 10, 11, 5, 2), 11, 5, 16, 9, 2), R.gold).paint(poly(m(), [12, 12], [21, 9], [18, 19]), R.gold, { depth: 2 }).paint(line(m(), 12, 22, 23, 22, 2), R.iron); break;
    case "slip": p.paint(poly(m(), [12, 2], [19, 9], [20, 21], [14, 18], [11, 22], [8, 18], [3, 21], [5, 9]), ramp("#4a3c6c"), { depth: 2 }).paint(ellipse(ellipse(m(), 9, 10, 1, 1.6), 15, 10, 1, 1.6), R.cold, { rim: false, depth: 0 }); break;
    case "swap": p.paint(poly(m(), [2, 8], [13, 8], [13, 4], [20, 10], [2, 11]), R.gold, { depth: 1 }).paint(poly(m(), [22, 16], [11, 16], [11, 20], [4, 14], [22, 13]), R.cold, { depth: 1 }); break;
    case "bolt": p.paint(poly(m(), [14, 1], [5, 13], [11, 13], [8, 23], [19, 9], [13, 9], [18, 1]), ramp("#b4c8ff", 0.7), { depth: 2 }); break;
    case "flame": case "ember": p.paint(poly(m(), [12, 1], [18, 10], [18, 17], [14, 22], [9, 22], [5, 17], [6, 11], [9, 12]), R.fire, { depth: 2 }).paint(poly(m(), [12, 10], [15, 16], [12, 21], [9, 16]), ramp("#ffe28a", 0.8), { rim: false }); break;
    case "wallfire": for (const x of [4, 12, 20]) p.paint(poly(m(), [x, 4 + (x % 5)], [x + 3, 13], [x + 2, 20], [x - 2, 20], [x - 3, 13]), R.fire, { depth: 2 }); break;
    case "frost": p.paint(line(line(line(m(), 12, 2, 12, 22, 2), 3, 7, 21, 17, 2), 21, 7, 3, 17, 2), ramp("#a8dcff", 0.8), { depth: 1 }).paint(ellipse(m(), 12, 12, 3, 3), R.white); break;
    case "mend": p.paint(poly(m(), [12, 21], [3, 12], [3, 6], [8, 3], [12, 7], [16, 3], [21, 6], [21, 12]), ramp("#5cae6c", 0.6), { depth: 2 }).paint(rect(rect(m(), 11, 8, 3, 9), 8, 11, 9, 3), R.white, { rim: false }); break;
    case "ward": p.paint(poly(m(), [12, 2], [21, 5], [20, 14], [12, 22], [4, 14], [3, 5]), ramp("#5c8cc0", 0.6), { depth: 2 }).paint(poly(m(), [12, 6], [17, 8], [16, 13], [12, 17], [8, 13], [7, 8]), R.white); break;
    case "wall": for (let i = 0; i < 4; i++) p.paint(poly(m(), [2 + i * 5, 20], [2 + i * 5, 7], [4 + i * 5, 3], [6 + i * 5, 7], [6 + i * 5, 20]), R.wood, { depth: 1 }); p.paint(rect(rect(m(), 1, 9, 22, 2), 1, 16, 22, 2), R.iron, { rim: false }); break;
    case "pit": p.paint(ellipse(m(), 12, 15, 10, 6), R.leather, { depth: 2 }).paint(ellipse(m(), 12, 16, 7, 4), ramp("#0c0812"), { depth: 0 }).paint(poly(m(), [10, 2], [14, 2], [14, 8], [17, 8], [12, 13], [7, 8], [10, 8]), R.gold); break;
    case "trap": p.paint(ellipse(m(), 12, 16, 10, 5), R.iron, { depth: 2 }).paint(ellipse(m(), 12, 16, 7, 3), R.dark, { rim: false }); for (let i = 0; i < 4; i++) p.paint(poly(m(), [3 + i * 5, 14], [5.5 + i * 5, 5], [8 + i * 5, 14]), R.steel); break;
    case "thorn": p.paint(line(line(line(m(), 3, 21, 9, 12, 2), 9, 12, 14, 15, 2), 14, 15, 20, 4, 2), ramp("#6c4a4a"), { depth: 1 }); for (const [x, y] of [[6, 13], [11, 10], [13, 18], [18, 12]]) p.paint(poly(m(), [x, y - 4], [x + 3, y + 2], [x - 2, y + 2]), R.bone); break;
    case "line": p.paint(poly(m(), [1, 11], [16, 9], [23, 12], [16, 15], [1, 13]), R.steel, { depth: 2 }).paint(rect(m(), 4, 7, 2, 10), R.gold); break;
    case "hush": p.paint(ellipse(m(), 12, 12, 9, 9), ramp("#5c3a7c", 0.5), { depth: 2 }).paint(line(m(), 6, 18, 18, 6, 2), R.blood).paint(rect(m(), 8, 12, 8, 2), R.white, { rim: false }); break;
    case "poison": p.paint(poly(m(), [12, 2], [18, 12], [18, 18], [14, 22], [9, 22], [6, 18], [6, 12]), ramp("#7cb83c", 0.6), { depth: 2 }).paint(ellipse(ellipse(m(), 10, 14, 1.4, 1.8), 14, 14, 1.4, 1.8), ramp("#1c2410"), { rim: false, depth: 0 }); break;
    case "bell": p.paint(poly(m(), [9, 3], [15, 3], [18, 15], [21, 18], [3, 18], [6, 15]), R.gold, { depth: 2 }).paint(ellipse(m(), 12, 20, 2.4, 2.4), R.iron); break;
    case "bottle": p.paint(rect(m(), 10, 1, 4, 5), R.leather).paint(poly(m(), [9, 6], [15, 6], [18, 12], [18, 21], [6, 21], [6, 12]), ramp("#4a7ac0", 0.7), { depth: 2 }).paint(rect(m(), 8, 14, 8, 3), R.white, { rim: false }); break;
    case "knot": p.paint(line(line(line(m(), 2, 6, 10, 12, 3), 10, 12, 16, 8, 3), 16, 8, 22, 16, 3), R.bone, { depth: 1 }).paint(line(line(m(), 2, 18, 9, 12, 3), 9, 12, 21, 6, 3), R.bone, { depth: 1 }); break;
    case "wash": p.paint(poly(m(), [2, 10], [22, 10], [19, 21], [5, 21]), R.wood, { depth: 2 }).paint(ellipse(m(), 12, 10, 9, 3), ramp("#6c9cb8", 0.6), { rim: false }).paint(ellipse(ellipse(m(), 8, 5, 2, 2), 15, 4, 2.4, 2.4), R.white); break;
    case "lamp": p.paint(rect(m(), 7, 7, 10, 13), R.iron, { depth: 1 }).paint(rect(m(), 9, 9, 6, 9), R.fire, { depth: 1, rim: false }).paint(poly(m(), [5, 7], [12, 2], [19, 7]), R.iron); break;
    case "again": { const o = ellipse(m(), 12, 12, 9, 9); const h = ellipse(m(), 12, 12, 6, 6); o.d.forEach((_, i) => h.d[i] && (o.d[i] = 0)); rect(m(), 0, 0, 0, 0); for (let y = 3; y < 11; y++) for (let x = 13; x < 24; x++) o.set(x, y, 0); p.paint(o, R.fire, { depth: 1 }).paint(poly(m(), [12, 1], [20, 5], [12, 10]), R.fire, { depth: 1 }); break; }
    case "quake": p.paint(poly(m(), [2, 20], [6, 9], [9, 20]), R.iron, { depth: 2 }).paint(poly(m(), [8, 20], [13, 3], [17, 20]), R.steel, { depth: 2 }).paint(poly(m(), [16, 20], [19, 11], [22, 20]), R.iron, { depth: 2 }); break;
    case "eye": return icon("eye");
    default: p.paint(poly(m(), [12, 1], [15, 8], [23, 9], [17, 14], [19, 22], [12, 18], [5, 22], [7, 14], [1, 9], [9, 8]), R.gold, { depth: 2 }).paint(ellipse(m(), 12, 13, 3, 3), R.fire, { rim: false }); break;
  }
  return p.outline();
}
