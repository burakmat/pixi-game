/** Everything a fight says about itself. What a move does is written from its numbers, in screens/say.ts, so it can never be out of date. */
export const move: Record<string, string> = {
  strike: "Strike", shove: "Shove", brace: "Guard", bolt: "Magic bolt", burst: "Fire burst", frost: "Freeze", smite: "Holy blow", mend: "Heal", ward: "Ward", stab: "Stab", knife: "Throw a knife", slip: "Vanish", shot: "Arrow",
  // Paths
  getBehind: "Get behind me", redHour: "Reckless blow", whiteHeat: "White heat", forked: "Forked lightning", overThem: "Shield a friend", onYourFeet: "Take heart", oneBreath: "Finish them", sandInTheEyes: "Sand in the eyes",
  // Warriors
  barway: "Barricade", dig: "Dig a pit", millburner: "Leap on them", inHisPlace: "Take their place", longBlade: "The long blade", noMaam: "Stare down",
  gateShut: "Shut the Gate", belowFrost: "Below the Frost", allOfThem: "The Mill Door", whereHeStood: "Where He Stood", theOath: "The Road Is Closed", answerHer: "He Stops Answering",
  // Mages
  shutDoors: "Wall of fire", seenTheDay: "See their end", footnote: "Word of force", otherDoor: "Trade places", oneBean: "Poison cloud", otherVoice: "Call them closer",
  schoolFire: "The Shut Doors", threeNames: "The Day and the Hour", lastPage: "Seven Footnotes", twentieth: "One Coal Kept Back", aYear: "A Year of Her Life", lullaby: "The Second Verse",
  // Clerics
  toll: "Ring the bell", patentCure: "Bottled cure", untie: "Set free", wash: "Draining hand", lampLit: "Light their way", shortStraw: "Take my turn",
  comeHome: "The Bell That Calls Home", oneOfThem: "The Blue Bottle", notYet: "Breathe", layOut: "One Last Word", behindMe: "A Light Left Burning", markedStraw: "The Short Straw",
  // Rogues
  snare: "Set a snare", runOn: "Cut through", politeWord: "Mark and hide", tunnel: "Tunnel", collect: "Drag them in", fiveNotes: "Hit and run",
  lastFarm: "The Last Farm", ownGrave: "Ahead of the Date", contract: "The Last Contract", roofFall: "Bring Down the Roof", inFull: "Paid in Full", endPart: "Both of Us",
  // You
  halberd: "Halberd", hook: "Hook them in", breakRanks: "Break Ranks", headstone: "Raise a headstone", fillItIn: "Bury Them", pin: "Pin down", openSeason: "Open Season", bramble: "Grow thorns", letItBurn: "Let It Burn",
  pole: "Lamp pole", setLamp: "Set down a lamp", allLamps: "Every Lamp in the Street", oneMoreVerse: "One more turn", sourNote: "Sour note", unfinishedSong: "The Unfinished Song", lastVerse: "The Last Verse",
  wideSwing: "Wide swing", onMe: "Rally", carryFlame: "Carry the Flame", bothHands: "Both Hands", highNoon: "High Noon", blueFlame: "The Blue Flame",
  // Them
  bite: "Attack", venomBite: "Poisoned bite", chill: "Freezing bite", sling: "Shot", darkBolt: "Dark bolt", touch: "Cold hand", gnaw: "Gnaw", mendAlly: "Bog medicine", web: "Web", hex: "Hex", beckon: "Pull closer", hurl: "Hurl", cudgel: "Cudgel",
  charge: "Charge", slam: "Slam", sweep: "Great sweep", volley: "Volley", aimed: "Aimed shot", blizzard: "Blizzard", gaze: "The gaze", warcry: "War cry", shadowstep: "Out of the dark", raiseDead: "\"Stand.\"", greatSweep: "Royal sweep",
  keepHouse: "Draining shadow", longNight: "The Long Night", byTheHand: "Pull by the hand",
  bury: "Bury", pourOut: "Burning oil", emberRain: "Ember rain", shortenDay: "Shorten the day", longCut: "The long cut", verse: "The verse", joinIn: "Join in", riseForMe: "\"Get up.\"", hisWord: "Burning voice",
  // What the great ones wind up for
  lieDown: "\"Lie down.\"", oneEach: "One for Everybody", littleMore: "A Little More", endOfDay: "The End of the Day", lastQuestion: "The Last Question", putDown: "He Puts It Down", first: "First", wholeVerse: "The Whole Verse", lookAtMe: "Look at My Face",
  // You, on the last night
  oneBlow: "Strike", flameStrike: "The Flame", letThereBe: "Let There Be Light", getUp: "Get Up", giveMeYourFear: "Give Me Your Fear", giveYourself: "Sacrifice",
};
/** Name, and what it means. */
export const status: Record<string, [string, string]> = {
  stun: ["Stunned", "Loses its next turn. A heavy blow it was preparing is cancelled. A great blow with rings is only put off for a round."],
  root: ["Rooted", "Cannot walk."],
  slow: ["Slowed", "Walks half as far."],
  weak: ["Weakened", "Deals 40% less damage."],
  mark: ["Marked", "Takes 35% more damage."],
  poison: ["Poisoned", "Loses health at the end of every round."],
  burn: ["Burning", "Loses health at the end of every round."],
  hidden: ["Hidden", "Cannot be chosen as a target."],
  taunt: ["Taunting", "Every enemy within four steps attacks them first."],
  brace: ["Guarding", "Takes half damage."],
  roused: ["Fired up", "Deals 30% more damage and walks further."],
};
export const ground: Record<string, [string, string]> = {
  open: ["Open ground", ""],
  rock: ["Rock", "Nobody can walk, shoot or cast through it. Whoever is shoved into it is hurt."],
  wall: ["Barricade", "Nobody can walk, shoot or cast through it. It falls after a few rounds."],
  stone: ["Headstone", "Nobody can walk, shoot or cast through it. It falls after a few rounds."],
  lamp: ["Lamp", "Whoever stands next to it heals 10% every round. It keeps the dark away."],
  brazier: ["Brazier", "Nobody can walk through it. It gives light."],
  bog: ["Bog", "Each tile costs two steps. Nothing burns here."],
  thorn: ["Thorns", "Each tile costs two steps, and hurts whoever walks in."],
  pit: ["Pit", "Whoever is shoved in is badly hurt and loses a turn. After that the pit is full."],
  ice: ["Ice", "Whoever is shoved on to it slides to the end of the ice, or until something stops them."],
  trap: ["Snare", "The first enemy to step here is caught and hurt."],
  fire: ["Fire", "Burns whoever steps in. {n} more {n|round|rounds}."],
};
export const does = {
  hit: "{n} damage", pierce: "ignores armour", drain: "the user heals by {n}% of it", execute: "{n}% more against anyone below 40% health",
  push: "shoves {n} {n|tile|tiles} back", pull: "drags {n} {n|tile|tiles} closer",
  set: "{what} for {n} {n|round|rounds}", setSelf: "the user is {what} for {n} {n|round|rounds}",
  be: { stun: "stunned", root: "rooted", slow: "slowed", weak: "weakened", mark: "marked", poison: "poisoned", burn: "burning", hidden: "hidden", taunt: "taunting", brace: "guarding", roused: "fired up" },
  heal: "heals {n}% of health", healSelf: "the user heals {n}% of their own health", shield: "a shield worth {n}% of health", shieldAll: "a shield for everyone on your side, worth {n}% of their health", shieldSelf: "a shield for the user, worth {n}% of their health", raise: "brings your fallen back with {n}% health",
  ward: "a ward that stops the next blow completely", wardSelf: "a ward for the user that stops the next blow completely", again: "the user may act once more", againOther: "lets a friend act once more", againAll: "everyone on your side except the user may act once more", clear: "removes every harmful condition", clearAll: "removes every harmful condition from everyone on your side", fleet: "may walk again", fleetSelf: "the user may walk again", fleetAll: "everyone on your side may walk again",
  fire: "leaves fire for {n} {n|round|rounds}", lay: { pit: "opens a pit", wall: "puts up a barricade for {n} rounds", stone: "puts up a headstone for {n} rounds", trap: "leaves a snare", thorn: "leaves thorns for {n} rounds", lamp: "leaves a lamp for {n} rounds" },
  leap: "jumps to the chosen tile", swap: "changes places with whoever you choose", ember: "gives one ember back", pay: "costs the user {n}% of their own health", cool: "makes the other moves of everyone on your side ready {n} rounds sooner", call: "calls {n} more into the fight", given: "you give your life, and it dies with you. The night is over",
};
export const area: Record<string, string> = {
  cross: "The chosen tile and the four beside it", square: "Three tiles by three", ring: "Every enemy around the user", disc: "Every enemy within two steps", line: "{n} tiles in a line", path: "Every enemy on the way", bolt: "The first one in line", row: "The whole row",
  arc: "Three tiles in front", foes: "Every enemy", few: "The {n} enemies with the least health", party: "Everyone on your side", dark: "Every tile without light", rest: "Everywhere outside the rings",
};
export const fightUi = {
  reach: "Range {lo} to {hi}", reachSelf: "On the user, or up to {hi} {hi|tile|tiles} away", close: "The target must be on the next tile", cd: "Every {n} rounds", once: "Once in a fight", free: "Does not use up their turn", key: "Key {key}", used: "Used", low: "Only once the enemy is below half health",
  end: "End the round", undo: "Take the step back", auto: "Let them fight", autoTip: "Your people fight by themselves until you press this again. They do not spend embers or bottles and do not pick anything up, and they usually come home more badly hurt than if you lead them.", skip: "Skip to the end", won: "Won: finish", wonTip: "This fight is already won. If they finish it alone nobody falls, nothing of yours is spent, and they end it with {n}% of their health in all. The way home is not counted.", retreat: "Fall back", stay: "Do not fall back",
  retreatTip: "The enemy strikes for one more round. Then everyone still standing goes home, and the job is lost.",
  homeTip: "The enemy strikes for one more round. Then everyone still standing gets away, and the job is lost. Threat in that country rises three times as much as usual.",
  doneTip: "You told them that it has to be done. Nobody turns back.",
  tollTip: "Everyone escapes at once, except one person. You choose who stays behind, and they do not come home.", tollTitle: "Somebody has to stay behind", tollText: "One of them has to hold the road while the others get away. Whoever you choose will not come home.", tollNo: "Nobody. We fight on", mark: "Bring down {name}. The rest will run", dark: "Dark: whoever stands outside the light loses health",
  mend: ["Heal", "Costs one ember. One of yours heals 40% of their health and loses every harmful condition."], again: ["Act again", "Costs one ember. Someone who has already acted this round may act once more."],
  shade: "False {name}", round: "Round {n}", theirs: "The enemy's turn", hold: "Hold out for {n} more {n|round|rounds}", holdLast: "Last round. Hold out", door: "Do not let the door fall", onlyYou: "Only you matter now. If you fall, it is over", carried: "{n} of this health is what you carry for the others. It cannot be healed.", grown: "{n}% harder since you came out, and growing", light: ["Stun, root and slow do nothing to it. Let There Be Light can stop it, once.", "Stun, root and slow do nothing to it. Nothing stops it any more."], impatient: "The fight has gone on too long: enemies hit 15% harder every round", waves: "{n} more {n|wave|waves} of enemies to come",
  goal: "Goal", goalAll: "Defeat every enemy",
  hp: "{n} of {of} health", onWhom: "Next: {move}. Target: {who}", onGround: "Next: {move}, on the red ground", nothing: "Can do nothing this round", tooFar: "Will not hurt anybody this round", lantern: "Lantern: {n} of 3 wicks burning", lanternOut: "The lantern is out. You cannot use embers here",
  bandage: "{n} of this health is only bandaged: it will be a wound again at home",
  great: ["{move}: at the end of the next round it strikes everywhere outside the rings. Deal {n} more damage to it first, and it is cancelled.", "{move}: at the end of this round it strikes everywhere outside the rings. Deal {n} more damage to it first, and it is cancelled."],
  greatAll: ["{move}: at the end of the next round it strikes everywhere. Deal {n} more damage to it first, and it is cancelled.", "{move}: at the end of this round it strikes everywhere. Deal {n} more damage to it first, and it is cancelled."],
  ring: ["Safe ring", "{move}: whoever stands here is not hit by it."],
  steps1: "Footsteps", stepsWhy: "An enemy comes in here in {n} {n|round|rounds}: {foe}. If one of yours stands on this tile then, they take a blow and hold it back for one round. That works once. Fire, thorns, a pit or a snare on the tile will hurt it.",
  stepsHeld: "An enemy comes in here in {n} {n|round|rounds}: {foe}. It was held back once and cannot be again.",
  left: "Something is lying on the field. You have {n} {n|round|rounds} to take it", leftLast: "Last round to take what is lying on the field",
  lying: { chest: "A strongbox", bottle: "A pack with a full bottle in it", ember: "A pack with a lamp still glowing in it" },
  lyingWhy: "To take it, one of yours has to stand here when the round ends, without having acted. You keep it if you win. After round {n} it is gone.",
  wicks: "{n} of 3 wicks burning", wicksWhy: "Enemies who cannot reach your people attack the lantern. Each blow puts out one wick. When the last one goes out you cannot use embers here, and you lose one ember at home.", snuffed: "The lantern goes out. For a moment nobody moves, on either side.",
  steps: "{n} {n|step|steps}", armor: "Takes {n}% less from blows up close", dodge: "Takes {n}% less from arrows and spells", shield: "{n} shield",
  smart: { near: "Attacks whoever is nearest", alone: "Attacks whoever stands alone", frail: "Attacks whoever has least armour and health", hurt: "Attacks whoever is most badly hurt", door: "Attacks the door" },
  lastOfThese: "This is the last of these, but more are coming behind them.",
  flanked: "harder, from two sides", with: "with {name}", who: "Choose who acts", where: "{move}: choose a target, or click the move again to put it away", onSelf: "{move}: click the lit tile to use it", whoMend: "Choose who to heal", whoAgain: "Choose who acts again", whoDrink: "Choose who drinks", doneAll: "Nobody has a move left. End the round", noTarget: "{move}: nobody is in range. The pale tiles show how far it reaches. Click the move again to put it away",
  class: { warrior: "Enemies cannot walk past a warrior.", mage: "A mage who has not walked this round hits 25% harder.", cleric: "Whoever stands next to a cleric heals a little every round.", rogue: "A rogue can still walk after acting. If they kill somebody, they get all their steps back." },
  clean: "Nobody badly hurt so far", stillTurn: "{n} can still act. End?", willFall: "{name} will fall. End?", begin: "Begin",
  you: "You", fresh: "New", walked: "Can still walk", acts: "Can still act", noWalk: "Cannot walk any more this round", noAct: "Cannot act any more this round", wait: "Ready in {n} {n|round|rounds}", guide: "How to play", close2: "Close",
  /** On whoever is about to be hurt: what by, in one or two words. */
  by: { back: "strikes back", own: "own side", fire: "fire", poison: "poison", thorn: "thorns", trap: "snare", fall: "fall", crash: "crash", dark: "dark", blow: "blow", carried: "carried" },
  loses: "Takes {n} damage at the end of this round:",
  because: { back: "{n}: {name} strikes back", foe: "{n}: {name} attacks", own: "{n}: {name}, from its own side, hits it as well", fire: "{n}: fire", poison: "{n}: poison", thorn: "{n}: thorns", trap: "{n}: a snare", fall: "{n}: a fall", crash: "{n}: thrown into something", dark: "{n}: the dark", blow: "{n}: a blow", carried: "{n}: you carry it for one of yours" },
};
/** Why something cannot be done. It stands on the tile that was pointed at. */
export const why: Record<string, string> = {
  solid: "Blocked: nobody can stand here", pit: "A pit: nobody can walk in", taken: "Somebody is standing here", shut: "There is no way through", guarded: "{who} lets nobody past", burning: "The only free tile to strike from is on fire",
  stun: "{name} is Stunned and loses this turn", root: "{name} is Rooted and cannot walk", acted: "{name} has acted and cannot walk any more this round", spent: "{name} has already acted this round", tired: "{name} has no steps left this round",
  tooFar: "Too far: {n} steps away, {name} has {of}", foeFar: "Too far to strike: {n} steps away, {name} has {of}", still: "Out of reach, and {name} cannot walk any more this round", diagonal: "Not from a corner: {name} has to stand right beside it",
  range: "Out of range: {n} tiles away, this reaches {of}", close: "Too close: the target must be at least {of} {of|tile|tiles} away", line: "This only goes in a straight line", sight: "Something is in the way",
  hidden: "It is Hidden and cannot be chosen", needFoe: "This is for an enemy", needFriend: "This is for one of yours", needOther: "This is for somebody else on your side", needSomebody: "Somebody has to be standing there", needEmpty: "This needs an empty tile",
  whole: "{who} is at full health", fresh: "{who} has not acted yet this round", rising: "{name} is still getting to their feet",
};
/** What the colours on the board mean, for whoever asks. */
export const guide = {
  turn: "In a round, each of yours can walk and then act once. After acting they cannot walk any more. When you end the round, the enemy moves.",
  walk: "Blue: where the chosen person can walk.", prey: "Orange corners: an enemy they can strike this round. Click it.", scope: "Pale: how far the move in hand reaches.",
  means: "Red frame over an enemy: the attack it is going to make, and how much it will take.",
  marked: "Red ground: a heavy blow lands here at the end of the round. Move away.", line: "Red dots: who each enemy is going to attack.", hurt: "Red number: damage one of yours will take at the end of the round. A shield takes it first.",
  own: "Yellow number over an enemy: damage it will take at the end of the round. The reason is beside it.", skull: "Skull: that one will fall at the end of the round.", set: "Brackets at the feet: has not walked, and strikes back at the first enemy to hit them up close.",
};
/** One at a time, the first time each of them matters, and never two in one round. */
export const coach: Record<string, string> = {
  walk: "The one marked You is you: {name}. The blue tiles are where whoever is chosen can walk. Click one.",
  walkOther: "The blue tiles are where {name} can walk. Click one.",
  strike: "Click an enemy with orange corners. {name} walks into reach if need be, and strikes.",
  others: "Now play your friends: click one to choose them. Each of you can walk and then act once in a round.",
  end: "Nobody has a move left to make this round. Press End the round, and the enemy moves.",
  intent: "The red dots show who each enemy will attack, and the red number how much damage it does. If you walk away, they change.",
  moves: "Each of you now has a new move, at the bottom of the screen. Choose it, then click a target. Point at it to read what it does.",
  marked: "A heavy blow will land on the red ground at the end of this round. Move off it.",
  ember: "Embers heal in the middle of a fight. Press Heal on the right, then choose who.",
  dying: "The skull means that somebody will fall at the end of this round. Move them away, kill whoever is attacking them, or press Heal on the right to spend an ember on them.",
  dark: "It is dark here. At the end of a round, each of yours who is not standing near a fire or a lamp loses a little health.",
  great: "At the end of the next round this enemy strikes everyone who is not standing in a ring. Before then, deal as much damage to it as the pale part of its bar, and the blow is cancelled.",
  bandage: "Healing from a friend's move is only a bandage. The pale end of the health bar is the half that opens again on the way home. Embers and bottles heal for good.",
  steps: "Footsteps: an enemy will come in on that tile. The number says in how many rounds. If one of yours stands on it then, they take a blow and hold it back for one round.",
  left: "Something is lying on the field. To take it, one of yours has to stand on it when the round ends, without having acted.",
  lantern: "Enemies who cannot reach your people attack the lantern. After three blows it goes out, and you cannot use embers any more.",
  shove: "Shove an enemy into a rock, another enemy, a fire or a pit. That hurts more than the blow itself.",
  flank: "When two of yours stand next to the same enemy, they hit it at least 25% harder.",
  set: "Whoever does not walk in a round strikes back at the first enemy to hit them up close. They have brackets at their feet, and the yellow number is the damage the enemy will take.",
  own: "The yellow number is damage an enemy will take from its own side. A heavy blow lands on the red ground, whoever is standing there.",
  ends: "The sign over that enemy means that {name} can finish what a friend has begun on it, for an extra effect. Point at the enemy to read what happens.",
};
export const mod: Record<string, string> = {
  str: "{n} Strength", dex: "{n} Dexterity", con: "{n} Constitution", int: "{n} Intellect", fai: "{n} Faith", cha: "{n} Charisma",
  hpPct: "{n}% health", dmgPct: "{n}% damage", armor: "{n}% protection from blows up close", dodge: "{n}% protection from arrows and spells", crit: "{n}% damage from two sides", critDmg: "{n}% damage from two sides",
  hungry: "When they kill, their longest-waiting move is ready at once", oath: "While they are Guarding, those beside them also take half damage", candle: "The dark cannot hurt them or anyone beside them", deadkin: "The dead and the Hollow attack somebody else if they can", alone: "{u}% more damage, and {u}% less taken, with none of yours within two steps", paid: "Once a fight, instead of falling, they pay 60 gold and stay up",
  warded: "The first blow against them in a fight does nothing", holds: "Enemies cannot walk past them", light: "May walk after acting", move: "{n} {n|step|steps} a round", lifesteal: "Heals by {u}% of what they deal", regen: "Heals {u}% of their health every round", thorns: "Whoever hits them up close takes {u}% of it back",
  healPct: "{n}% healing", startShield: "Starts with a shield worth {u}% of their health", mana: "Moves come back a round sooner", stunResist: "Cannot be stunned, and is harder to shove",
  shieldBreak: "Every hit knocks off armour", rage: "Up to {n}% damage as their health falls", payback: "Strikes back a little at everyone who hits them up close, whether they have stepped or not", execute: "{n}% damage to anyone below 40% health", opening: "{n}% damage to anyone still unhurt",
  burn: "Their blows from a distance set enemies Burning", poison: "Their hits poison", slow: "If they have not walked, their hits slow", cleave: "Their close blows also hit a second enemy for {u}%", taunt: "Enemies within three steps go for them first", lastStand: "Survives one killing blow each fight",
  dive: "Walks through enemies, and always strikes as if from two sides", healShield: "Healing also leaves a shield, {u}% as big", revive: "Once a fight, stops someone from falling", soloPct: "{n}% damage and health when sent alone",
  vsUndead: "{n}% damage to the undead and the Hollow", vsBeast: "{n}% damage to beasts and things of the frost", vsBoss: "{n}% damage to bosses", still: "{n}% damage if they have not walked", jolt: "{n}% damage when shoving into things",
  partyRegen: "The whole party heals {u}% every round", partyDmg: "The whole party deals {u}% more", partyDodge: "The whole party takes {u}% less from arrows and spells", freeOrder: "One free ember each fight", frenzy: "Their close blows also hurt friends beside them",
  pack: "{n}% damage for every friend beside the same target", guards: "Whoever stands beside them takes {u}% less", ghost: "Walks through anything", rises: "Gets up a round later, unless somebody stands on the spot or fire felled it",
  nimble: "{u}% less from every blow, in a round that they end somewhere else than they began it", quick: "Takes what lies on the field by stepping on it, and can still act", firm: "Wounds they heal in a fight do not open again at home", partyShield: "The whole party starts with a shield worth {u}% of their health",
  goldPct: "{n}% quest gold", xpPct: "{n}% experience", wagePct: "{n}% wages", check: "{n} to dice rolls", corruptPct: "{n}% corruption taken", loyaltyDay: "{n} loyalty a day",
};
/** What one of yours begins and another ends: see content/ends.ts. */
export const ends = {
  fell: { who: "{a} holds, {b} fells", said: "Down it goes", what: "When their blow lands on an enemy somebody else has Rooted or Slowed, it knocks it down: extra damage, and it loses its next turn if it can be stunned." },
  fan: { who: "{a} lights, {b} spreads it", said: "It spreads", what: "When their blow lands on an enemy somebody else has set Burning, the fire bursts out and hurts it and every enemy beside it." },
  burst: { who: "{a} poisons, {b} sets it off", said: "It bursts", what: "When their blow lands on an enemy somebody else has Poisoned, the poison does its harm all at once." },
  spare: { who: "{a} weakens, {b} uses it", said: "Breathing room", what: "When their blow lands on what somebody else has Marked or Weakened, whoever of yours is worst off heals {n}%." },
  once: "Works once on each enemy, and takes the condition off it.", then: "A {path} can finish what this begins.", can: "{name} can finish it.", board: "Together:",
};
/** What a move of theirs has grown into: see content/deep.ts. */
export const turn: Record<string, [string, string]> = {
  faint: ["Faint", "Weaker than it could be: this part of the year was thin."],
  steady: ["Steady", "Fairly strong, but not as strong as it could be."],
  through: ["Through", "It also hits the enemy behind."],
  drive: ["Drive them back", "One step back may mean fire, or a pit."],
  open: ["Leave them open", "A lighter blow, but the next ones bite deeper."],
  round: ["All round", "It hits every enemy around them."],
  one: ["Only one", "All the weight falls on one enemy."],
  far: ["Farther", "It reaches further than it used to."],
  near: ["Up close", "Shorter reach, heavier blow."],
  lit: ["Leave it lit", "The target burns, and so does its ground."],
  back: ["Take it back", "Some of the harm done returns as health."],
  show: ["Show them", "Everyone sees the gap, and hits harder."],
  twice: ["Twice", "Two quick blows instead of one."],
  tendon: ["Behind the knee", "They still come, only slower."],
  deep: ["Deeper", "Far worse for the badly hurt."],
  long: ["Longer", "Longer than it used to be."],
  soon: ["Sooner", "Less waiting before it can be used again."],
  hard: ["Harder", "The same move, with more behind it."],
  set: ["Feet set", "Then they stand on guard."],
  wide: ["Wider", "It reaches far more ground."],
  weak: ["Out of their arms", "Their arms fail, and they hit for less."],
  ward: ["And a ward", "The next blow does nothing."],
  them: ["One of theirs", "An enemy can be swapped with, too."],
  row: ["The whole line", "Every enemy standing in the line is hit."],
  stay: ["Stay there", "Where they are dragged to, they cannot move."],
  push: ["Farther back", "Farther back, perhaps into a pit."],
  heal: ["Mend as well", "It closes more of the wound."],
  bold: ["Put heart in them", "Your friend hits harder and walks further."],
  heavy: ["Thicker", "The shield is harder to break."],
  warm: ["Still warm", "The light closes wounds as well."],
  cheap: ["For less", "It takes very little blood now."],
  theirs: ["For the others", "Everyone on your side gets a shield too."],
  alone: ["All of it", "A stronger move, paid for in health."],
  reach: ["From a step away", "They need not stand beside it any more."],
};
/** How they go in, when there is more than one way: a name, and what it does and costs. */
export const entry = {
  ask: "How do you go in?", shut: "Nobody here has {stat} {n} on their own.",
  walk: ["Walk in", "You go in as you are. It costs nothing."],
  quiet: ["{hero} goes round first", "The two enemies at the back lose their first turn. {hero} starts behind them, alone, and takes 35% more damage in the first round."],
  break: ["{hero} goes straight at them", "The front enemies go back a step, and yours deal 30% more damage for a round. Enemies within four steps attack {hero}, who takes 35% more."],
  read: ["{hero} reads the ground", "Two snares are set where the enemy means to step. Nobody of yours can walk in the first round."],
  pray: ["{hero} prays first", "A ward on the two of yours with least health. {hero} can neither walk nor act in the first round."],
  talk: ["{hero} talks to one of them", "One enemy goes home: {foe}. The rest deal 30% more damage for two rounds."],
};
