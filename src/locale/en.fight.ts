/** Everything a fight says about itself. What a move does is written from its numbers, in screens/say.ts, so it can never be out of date. */
export const move: Record<string, string> = {
  strike: "Strike", shove: "Shove", brace: "Hold fast", bolt: "Bolt", burst: "Burst", frost: "Rime", smite: "Smite", mend: "Mend", ward: "Ward", stab: "Stab", knife: "Thrown knife", slip: "Slip away", shot: "Shot",
  // Paths
  getBehind: "Get behind me", redHour: "The red hour", whiteHeat: "White heat", forked: "Forked", overThem: "A shield over them", onYourFeet: "On your feet", oneBreath: "One breath", sandInTheEyes: "Sand in the eyes",
  // Warriors
  barway: "Bar the way", dig: "Dig", millburner: "Come down hard", inHisPlace: "Take their place", longBlade: "The long blade", noMaam: "\"No, ma'am\"",
  gateShut: "The Gate, Shut", belowFrost: "Below the Frost", allOfThem: "The Mill Door", whereHeStood: "Stand Where He Stood", theOath: "The Road Is Closed", answerHer: "He Stops Answering",
  // Mages
  shutDoors: "A line of fire", seenTheDay: "Seen their day", footnote: "Footnote", otherDoor: "The other door", oneBean: "One bean", otherVoice: "The other voice",
  schoolFire: "The Shut Doors", threeNames: "The Day and the Hour", lastPage: "Seven Footnotes", twentieth: "One Coal Kept Back", aYear: "A Year off the End", lullaby: "The Second Verse",
  // Clerics
  toll: "Toll", patentCure: "Patent cure", untie: "Untie", wash: "Wash", lampLit: "Lamp in hand", shortStraw: "Go on, then",
  comeHome: "Rung In from the Fog", oneOfThem: "The Blue Bottle", notYet: "Breathe, Now", layOut: "One Last Word", behindMe: "A Light Left Burning", markedStraw: "The Short Straw",
  // Rogues
  snare: "Snare", runOn: "Straight through", politeWord: "A polite word", tunnel: "Go under", collect: "Collect", fiveNotes: "Five notes",
  lastFarm: "The Last Farm", ownGrave: "Ahead of the Date", contract: "The Outstanding Engagement", roofFall: "Pull the Props", inFull: "Called In", endPart: "Both of Us",
  // You
  halberd: "Halberd", hook: "Hook them in", breakRanks: "Break Ranks", headstone: "Headstone", fillItIn: "Fill It In", pin: "Pin", openSeason: "Open Season", bramble: "Bramble", letItBurn: "Let It Burn",
  pole: "Lamp pole", setLamp: "Set down a lamp", allLamps: "Every Lamp in the Street", oneMoreVerse: "One more verse", sourNote: "Sour note", unfinishedSong: "The Unfinished Song", lastVerse: "The Last Verse",
  wideSwing: "Wide swing", onMe: "On me", carryFlame: "Carry the Flame", bothHands: "Both Hands", highNoon: "High Noon", blueFlame: "The Blue Flame",
  // Them
  bite: "Attack", venomBite: "Poisoned bite", chill: "Freezing bite", sling: "Shot", darkBolt: "Dark bolt", touch: "Cold hand", gnaw: "Gnaw", mendAlly: "Bog medicine", web: "Web", hex: "Hex", beckon: "Beckon", hurl: "Hurl", cudgel: "Cudgel",
  charge: "Charge", slam: "Slam", sweep: "Great sweep", volley: "Volley", aimed: "Taking aim", blizzard: "Blizzard", gaze: "The gaze", warcry: "War cry", shadowstep: "Out of the dark", raiseDead: "\"Stand.\"", greatSweep: "Royal sweep",
  keepHouse: "As it was", longNight: "The Long Night", byTheHand: "By the hand",
  bury: "Bury", pourOut: "Pour it out", emberRain: "Ember rain", shortenDay: "Shorten the day", longCut: "The long cut", verse: "The verse", joinIn: "Join in", riseForMe: "\"Get up.\"", hisWord: "That voice",
  // What the great ones wind up for
  lieDown: "\"Lie down.\"", oneEach: "One for Everybody", littleMore: "A Little More", endOfDay: "The End of the Day", lastQuestion: "The Last Question", putDown: "He Puts It Down", first: "First", wholeVerse: "The Whole Verse", lookAtMe: "Look at My Face",
  // You, on the last night
  flameStrike: "The Flame", letThereBe: "Let There Be Light", getUp: "Get Up", giveMeYourFear: "Give Me Your Fear", giveYourself: "Sacrifice",
};
/** Name, and what it means. */
export const status: Record<string, [string, string]> = {
  stun: ["Stunned", "Loses their next turn. Breaks whatever they were about to do."],
  root: ["Rooted", "Cannot walk."],
  slow: ["Slowed", "Walks half as far."],
  weak: ["Weakened", "Deals 40% less."],
  mark: ["Marked", "Takes 35% more."],
  poison: ["Poisoned", "Hurts at the end of every round."],
  burn: ["Burning", "Hurts at the end of every round."],
  hidden: ["Hidden", "Nobody can choose them."],
  taunt: ["Loud", "Everyone within four steps comes for them."],
  brace: ["Braced", "Takes half."],
  roused: ["Roused", "Deals 30% more and walks further."],
};
export const ground: Record<string, [string, string]> = {
  open: ["Open ground", ""],
  rock: ["Rock", "Stops feet, arrows and spells. Shove someone into it and it hurts."],
  wall: ["Barricade", "Stops feet, arrows and spells for a while."],
  stone: ["Headstone", "Stops feet, arrows and spells for a while."],
  lamp: ["Lamp", "Whoever stands beside it mends 10% a round. The dark stays off it."],
  brazier: ["Brazier", "Solid, and it throws light."],
  bog: ["Bog", "Two steps for one. Nothing burns here."],
  thorn: ["Thorns", "Two steps for one, and they cut."],
  pit: ["Pit", "Shove someone in: a hard fall, and a lost turn. It is full after that."],
  ice: ["Ice", "Whoever is shoved on to it keeps sliding."],
  trap: ["Snare", "Goes off under the first enemy to step here."],
  fire: ["Fire", "Burns whoever steps in it. {n} more {n|round|rounds}."],
};
export const does = {
  hit: "{n} damage", pierce: "ignores armour", drain: "heals them by {n}% of it", execute: "{n}% more to anyone below 40% health",
  push: "shoves {n} {n|tile|tiles}", pull: "drags {n} {n|tile|tiles} closer",
  set: "{what} for {n} {n|round|rounds}", setSelf: "they are {what} for {n} {n|round|rounds}",
  heal: "heals {n}% of health", healSelf: "they heal {n}% of their own health", shield: "a shield worth {n}% of health", shieldAll: "a shield for every one of yours, {n}% of their health", shieldSelf: "a shield for themselves, {n}% of their health", raise: "brings the fallen back at {n}% health",
  ward: "a ward that turns the next blow aside", wardSelf: "a ward on themselves", again: "they may act again", againOther: "lets them act again", clear: "takes off everything that ails them", fleet: "may walk again", fleetSelf: "they may walk again",
  fire: "leaves fire for {n} {n|round|rounds}", lay: { pit: "opens a pit", wall: "puts up a barricade for {n} rounds", stone: "puts up a headstone for {n} rounds", trap: "leaves a snare", thorn: "leaves thorns for {n} rounds", lamp: "leaves a lamp for {n} rounds" },
  leap: "jumps there", swap: "changes places with them", ember: "gives one ember back", pay: "costs them {n}% of their health", cool: "makes their other moves ready {n} rounds sooner", call: "calls up {n} more", given: "you give your life, and it goes out with you. The night is over",
};
export const area: Record<string, string> = {
  cross: "That tile and the four beside it", square: "Three tiles by three", ring: "Everyone round them", disc: "Everyone within two steps", line: "{n} tiles in a line", path: "Everyone on the way", bolt: "The first one in line", row: "The whole row",
  arc: "Three tiles in front", foes: "Every enemy", few: "The {n} weakest enemies", party: "The whole party", dark: "Every tile the light does not reach", rest: "Everywhere outside the rings",
};
export const fightUi = {
  reach: "Reach {lo} to {hi}", close: "Up close", cd: "Every {n} rounds", once: "Once a fight", free: "Does not use their turn", key: "Key {key}", used: "Used", low: "Only once it is below half",
  end: "End the round", undo: "Take it back", auto: "Let them", autoTip: "They fight on their own, each for themselves. Your embers, your bottles and whatever is lying there wait for you, and nobody thinks about who stands next to whom. They win what can be won like that, and more of them come home hurt. Press again to take over.", skip: "Skip to the end", won: "Won. End it", wonTip: "They have it from here. Nobody goes down, nothing of yours is spent, and at the end of it they have {n}% of their health between them. The way home is another matter.", retreat: "Fall back", stay: "Stay after all",
  retreatTip: "They take one more round of blows, and then everyone still standing goes home. The job is lost.",
  tollTip: "Everyone gets away at once, except one. You will have to say who.", tollTitle: "Somebody has to be the last one on the road", tollText: "The rest will be over the hill before anybody is past them. Whoever you say will not be coming home.", tollNo: "Nobody. We stand", mark: "Only one of them has to fall: {name}", dark: "No star here. Stay in the light",
  mend: ["Mend", "Spend an ember: one of yours heals 40% and is rid of whatever ails them."], again: ["Again", "Spend an ember: someone who has had their turn gets another one."],
  shade: "What looks like {name}", round: "Round {n}", theirs: "Their turn", hold: "Hold out for {n} more {n|round|rounds}", holdLast: "Last round. Hold", door: "The door must stand", doorStill: "The door can still fall", impatient: "They have lost patience. They hit 15% harder with every round", waves: "{n} more {n|wave|waves} on the way",
  hp: "{n} of {of}", onWhom: "{move}, on {who}", onGround: "{move}, on the marked ground", nothing: "Can do nothing next round", tooFar: "Will not get there this round", lantern: "The lantern: {n} of 3 wicks.", lanternOut: "The lantern is out. No embers here.",
  bandage: "{n} of it is only bandage",
  great: ["{move}: at the end of the next round, everywhere outside the rings. {n} more damage to it, and it never comes.", "{move}: at the end of this round, everywhere outside the rings. {n} more damage to it, and it never comes."],
  greatAll: ["{move}: at the end of the next round, everywhere. {n} more damage to it, and it never comes.", "{move}: at the end of this round, everywhere. {n} more damage to it, and it never comes."],
  ring: ["Inside a ring", "{move} does not reach whoever stands here when it lands."],
  steps1: "Footsteps", stepsWhy: "In {n} {n|round|rounds} the {foe} comes in here. Whoever of yours is on it then holds it back for a round, once, and takes its blow. Fire, thorns, a hole, a snare or one of their own will hurt it, but it still comes in.",
  stepsHeld: "The {foe} has been held back once, and will not be again: {n} {n|round|rounds}.",
  left: "Something is lying over there, for {n} more {n|round|rounds}.", leftLast: "After this round nobody will find what is lying there.",
  lying: { chest: "Somebody's strongbox", bottle: "Somebody's pack, and a bottle that is still full", ember: "Somebody's pack, and a lamp that is not quite out" },
  lyingWhy: "They were here before you, and did not get away. Have one of yours on it when the round ends, having done nothing that takes a turn, and it goes home with you if you win. After round {n} the snow has it.",
  wicks: "{n} of 3 wicks burning", wicksWhy: "Whoever cannot get to one of yours goes for it. Any blow puts out one wick. When the last goes, it is dark here, no ember can be used, and one ember will be missing at home.", snuffed: "It is out. For a moment nobody moves, on either side.",
  steps: "{n} {n|step|steps}", armor: "{n}% off blows up close", dodge: "{n}% off arrows and spells", shield: "{n} shield",
  smart: { near: "Goes for whoever is nearest", alone: "Goes for whoever stands alone", frail: "Goes for the weakest", hurt: "Goes for whoever is hurt worst", door: "Goes for the door" },
  lastOfThese: "That is the last of these. There are more behind them.",
  flanked: "from two sides", with: "with {name}", who: "Whose turn?", where: "{move}: choose where", onSelf: "{move}: press the lit square", whoMend: "Who needs it?", whoAgain: "Who goes again?", whoDrink: "Who drinks it?", doneAll: "Everyone has had their turn", noTarget: "Nobody in reach",
  class: { warrior: "Nobody walks past a warrior.", mage: "A mage who has not moved hits 25% harder.", cleric: "Whoever stands beside a cleric mends a little every round.", rogue: "A rogue may walk again after striking, and a kill gives them their legs back." },
  clean: "Beautifully done, so far", stillTurn: "{n} can still act. End?", willFall: "{name} falls. End?", begin: "To it",
};
/** One at a time, the first time each of them matters. */
export const coach: Record<string, string> = {
  walk: "Choose someone, then a blue tile. Everyone walks once and acts once a round, in any order you like.",
  strike: "Choose a move below, or click an enemy to walk up and strike. The number is exactly what it will do. Nothing here is left to luck.",
  intent: "The red lines show whom they are after, and the red numbers what it will cost. Point at a blue tile and they change, before you have taken a step.",
  dark: "Where there is no light, everyone of yours loses a little at the end of every round. Fires and lamps are light.",
  marked: "Red ground is where a heavy blow will land. Step off it. Or shove whoever is winding up, and it never comes.",
  great: "This one is for all of you at once. It strikes everyone of yours who is not standing in a ring when it lands, and there are never rings enough. Hurt it badly enough before that, the pale part of its bar, and it never comes. Or decide who can bear it.",
  bandage: "What is tied up out here holds until they are home. Half of it has to heal again there: the pale end of the bar. An ember or a bottle mends for good.",
  steps: "Footsteps. The number is how many rounds until somebody comes in there. Stand on it and you hold them back once, for the price of a blow. Or leave them something to step on.",
  left: "Somebody was here before you, and what they had with them is still lying there. Leave one of yours standing on it until the round is over, doing nothing else, and it is yours. It costs you what they would have done.",
  lantern: "Whoever cannot get to one of yours goes for the lantern. Three blows put it out, and your embers are in it. Get out of the way, or stand in it.",
  end: "Everyone has had their turn. End the round, and it goes the way it says.",
  shove: "Shove them into rock, into each other, into fire or down a pit. It hurts more than the blow.",
  flank: "Two of yours beside the same enemy hit it 25% harder.",
  set: "Whoever has not taken a step this round strikes back at the first one to hit them up close. The brackets at their feet say who. Stand and pay for it, or step away and stay silent.",
  own: "A gold number is what they are about to do to each other. A heavy blow lands where it was aimed, whoever is standing there by then.",
  ends: "The mark over that one's head: somebody has begun something there that {name} can end. Point at it to see what comes of it.",
  ember: "A skull is somebody who falls if you end the round now. Walk them away, stop whoever is after them, or spend an ember to mend them.",
};
export const mod: Record<string, string> = {
  str: "{n} Strength", dex: "{n} Dexterity", con: "{n} Constitution", int: "{n} Intellect", fai: "{n} Faith", cha: "{n} Charisma",
  hpPct: "{n}% health", dmgPct: "{n}% damage", armor: "{n}% off blows up close", dodge: "{n}% off arrows and spells", crit: "{n}% from the flank", critDmg: "{n}% from the flank",
  hungry: "A kill makes ready whichever move has longest to wait", oath: "While they are Braced, whoever stands beside them is too", candle: "The dark keeps off whoever stands beside them", deadkin: "The dead and the Hollow go for somebody else if they can", alone: "{u}% more damage, and {u}% less taken, with none of yours within two steps", paid: "Once a fight, a killing blow is paid for instead: 60 gold",
  warded: "The first blow of a fight does not land", holds: "Nobody walks past them", light: "May walk after acting", move: "{n} {n|step|steps} a round", lifesteal: "Heals by {u}% of what they deal", regen: "Heals {u}% of their health every round", thorns: "Gives back {u}% of blows up close",
  healPct: "{n}% healing", startShield: "Starts with a shield worth {u}% of their health", mana: "Moves come back a round sooner", stunResist: "Cannot be stunned, and is harder to shove",
  shieldBreak: "Every hit knocks off armour", rage: "Up to {n}% damage as their health falls", payback: "Strikes back a little at everyone who hits them up close, whether they have stepped or not", execute: "{n}% damage to anyone below 40% health", opening: "{n}% damage to anyone still unhurt",
  burn: "Hits set enemies on fire", poison: "Hits poison", slow: "Hits slow, if they have not taken a step", cleave: "Blows also catch a second enemy for {u}%", taunt: "Enemies within three steps go for them first", lastStand: "Survives one killing blow each fight",
  dive: "Walks through enemies, and always strikes from the flank", healShield: "Healing also leaves a shield, {u}% as big", revive: "Once a fight, stops someone from falling", soloPct: "{n}% damage and health when sent alone",
  vsUndead: "{n}% damage to the undead and the Hollow", vsBeast: "{n}% damage to beasts and things of the frost", vsBoss: "{n}% damage to bosses", still: "{n}% damage if they have not walked", jolt: "{n}% hurt from shoving people into things",
  partyRegen: "The whole party heals {u}% every round", partyDmg: "The whole party deals {u}% more", partyDodge: "The whole party takes {u}% less from arrows and spells", freeOrder: "One free ember each fight", frenzy: "Up close, catches friends beside them too",
  pack: "{n}% damage for every friend beside the same target", guards: "Whoever stands beside them takes {u}% less", ghost: "Walks through anything", rises: "Gets up again, unless an enemy stands over them or it was fire",
  nimble: "{u}% less from every blow, in a round that they end somewhere else than they began it", quick: "What lies on the field is theirs as soon as they step on it, and they can still act", firm: "What they mend in a fight is mended for good", partyShield: "The whole party starts with a shield worth {u}% of their health",
  goldPct: "{n}% quest gold", xpPct: "{n}% experience", wagePct: "{n}% wages", check: "{n} to dice rolls", corruptPct: "{n}% corruption taken", loyaltyDay: "{n} loyalty a day",
};
/** What one of yours begins and another ends: see content/ends.ts. */
export const ends = {
  fell: { who: "{a} holds, {b} fells", said: "Down it goes", what: "Whatever somebody else has Rooted or Slowed, their blow brings down hard, and it loses its next turn, if it can be stunned." },
  fan: { who: "{a} lights, {b} spreads it", said: "It spreads", what: "Whatever somebody else has set Burning, their blow fans, and the fire leaps to everybody beside it." },
  burst: { who: "{a} poisons, {b} sets it off", said: "It goes up", what: "Whatever somebody else has Poisoned, their blow sets off all at once." },
  spare: { who: "{a} finds the gap, {b} uses it", said: "A breath back", what: "When their blow lands on what somebody else has Marked or Weakened, whoever of yours is worst off heals {n}%." },
  once: "Once on each enemy, and it comes off with it.", then: "A {path} can end what this begins.", can: "{name} can end it.", board: "Between them:",
};
/** What a move of theirs has grown into: see content/deep.ts. */
export const turn: Record<string, [string, string]> = {
  through: ["Through", "It does not stop at the first one."],
  drive: ["Drive them back", "One step is enough, if you know what is behind them."],
  open: ["Leave them open", "The next one does not have to look for the place."],
  round: ["All round", "It comes all the way about."],
  one: ["Only one", "All of it, on one of them."],
  far: ["Farther", "They thought they were out of reach."],
  near: ["Up close", "Near enough to see who it is."],
  lit: ["Leave it lit", "It has done its work, and it goes on burning."],
  back: ["Take it back", "Some of what goes out comes home."],
  show: ["Show them", "For a moment everybody can see where to strike."],
  twice: ["Twice", "The second one is already on its way."],
  tendon: ["Behind the knee", "They will still come. Slower."],
  deep: ["Deeper", "For those who are nearly there already."],
  long: ["Longer", "It is still there when they have stopped counting on it."],
  soon: ["Sooner", "Less time between one and the next."],
  hard: ["Harder", "The same thing, and meant."],
  set: ["Feet set", "And then they do not move."],
  wide: ["Wider", "Nobody is standing far enough away."],
  weak: ["Out of their arms", "It takes the strength with it."],
  ward: ["And a ward", "The next one does not land."],
  them: ["One of theirs", "The door opens from that side as well."],
  row: ["The whole line", "Everybody who is standing in it."],
  stay: ["Stay there", "Where they are put, they stay."],
  push: ["Farther back", "It is the second step that finds the edge."],
  heal: ["Mend as well", "A little, while the hands are there."],
  bold: ["Put heart in them", "They go out harder than they came in."],
  heavy: ["Thicker", "It takes more to get through."],
  warm: ["Still warm", "It was carried inside the coat."],
  cheap: ["For less", "It costs almost nothing by now."],
  theirs: ["For the others", "Whoever is still standing gets something of it."],
  alone: ["All of it", "Nothing is kept back, and nothing is left over."],
  reach: ["From a step away", "They do not have to touch them any more."],
};
/** How they go in, when there is more than one way: a name, and what it does and costs. */
export const entry = {
  ask: "How do you go in?", shut: "Nobody here has {n} {stat} of their own.",
  walk: ["Walk in", "As you are. It costs nothing."],
  quiet: ["{hero} goes round first", "The two at the back lose their first turn. {hero} starts behind them, alone, and takes 35% more in the first round."],
  break: ["{hero} goes straight at them", "Their front goes back a step, and yours deal 30% more for a round. Everyone within four steps of {hero} comes for them, and they take 35% more."],
  read: ["{hero} reads the ground", "Two snares where they mean to step. Nobody of yours walks in the first round."],
  pray: ["{hero} prays first", "A ward on your two weakest. {hero} can neither walk nor strike in the first round."],
  talk: ["{hero} talks to one of them", "One goes home: {foe}. The rest deal 30% more for two rounds."],
};
