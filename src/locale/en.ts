import { clerics } from "./cast/clerics";
import { mages } from "./cast/mages";
import { rogues } from "./cast/rogues";
import { warriors } from "./cast/warriors";
import type { CastText } from "./cast/types";
import { events } from "./en.events";
import { jobs } from "./en.quests";
import { story, storyEvents } from "./en.story";
import { world } from "./en.world";

const cast: Record<string, CastText> = { ...warriors, ...mages, ...clerics, ...rogues };
const theirs = Object.fromEntries(Object.entries(cast).flatMap(([id, c]) => [[`${id}Confide`, c.confide], [`${id}Ask`, c.ask], [`${id}End`, c.end]]));

export const en = {
  title: "The Last Hearth",
  tagline: "Thirty-nine doors have been opened from the inside. Yours is the last.",
  ui: {
    newGuild: "Found a new guild", continue: "Return to {guild}", continueSub: "Day {day}", nameLabel: "Name your guild", start: "Open the door",
    defaultGuild: "The Lantern Company", back: "Back", close: "Close", settings: "Settings", music: "Music", sounds: "Sounds", chronicle: "Chronicle",
    quit: "Save and quit to title", abandon: "Abandon this guild", abandonSure: "Really abandon? This deletes the save.", overwrite: "Starting a new guild replaces {guild}.",
    day: "Day {day}", nights: "{n} {n|night|nights} left", tonight: "The Long Night is here",
    gold: "Gold", wages: "Wages tonight", embers: "Embers", rep: "Renown", guildLevel: "Guild level {n}", nextLevel: "{n} renown to the next level", topLevel: "As famous as it gets",
    endDay: "End the day", waiting: "Something needs you", board: "Quests", bar: "Hire", book: "Guild book", hall: "Hall", banners: "Banners",
    cantPay: "You are {n} gold short of tonight's wages. {left} {left|day|days} unpaid and the guild folds.",
    idle: "{n} {n|person is|people are} idle and could be on a quest.", tithe: "Tithes in {n} {n|day|days}",
    skip: "Skip", speed: "Speed", recall: "Recall", continueBtn: "Continue",
    difficulty: "How dark should it get?", past: "Hearths before this one", pastWin: "saw the morning, {d}", pastLoss: "lasted until day {day}", or: "or", wearing: "Wearing now", beaten: "beaten",
    mishap: "The candle went out",
    mishapText: "Something broke on this screen. Your guild is saved.",
    mishapGo: "Light it again",
    turnPhone: "Turn your phone on its side. The hall is wider than it is tall.",
    something: "Something is coming on day {day}", longNight: "The Long Night, on day 36", wagesTip: "You pay {n} gold in wages at the end of today.", emberTip: "Embers let you step into a fight, or burn the Whisper out of someone. The hearth makes more.",
    choose: "Choose who stands", endAnyway: "End it anyway", unpaid: "Nobody was paid. {left} {left|day|days} left.", paid: "{n} gold paid in wages.", tithed: "{n} gold in tithes from the safe roads.", healed: "{names} can walk again.", away: "{n} {n|party is|parties are} on the road.",
    boardTitle: "The blackboard", partyLabel: "Party", posted: "Work going", boardEmpty: "Nothing is posted today. The road is quiet, or there is nobody left on it to ask.", threatHint: "The bar under a place is how near it is to being lost. Work done there brings it down.", onRoad: "On the road", questLine: "Level {level}, {days} {days|day|days} away", expires: "gone in {n} {n|day|days}",
    allQuests: "All quests", arrives: "Arrives in {n} {n|day|days}", awayTag: "Away", hpLine: "{n} of {of} health", taintLine: "{n} corrupted. Stronger, and harder to trust.", friendsWith: "Friends with {name}",
    lostText: "Lost. No tithes, and it feeds the Long Night. Take it back.", deepText: "Nobody lives here to be threatened.", threatText: "Threat {n}, rising {d} a day. At 100 it is lost. Safe, it pays up to {gold} in tithes.", threatLabel: "Threat {n} of 100",
    siegeText: "Up to six, and nobody gets called home. Every two who stay inside keep the fire up, and give you one more ember.", siegeSum: "Regions lost: {lost}. Enemies of yours already in the ground: {won}. Faces you know, out there: {hollow}.",
    asDeep: "as deep as you dare", lootOf: "{r} find", pickParty: "Pick up to {n} from the row below the map.", pickForMe: "Pick for me", beforeEmbers: "before any embers", delveBest: "Best at:", tooLate: "They would not be back before the Long Night on day {day}.", stand: "Bar the door", sendThem: "Send them",
    plainMove: { warrior: ["Hold", "Shields everyone, draws every blow, and stuns them all."], mage: ["Blaze", "Burns every enemy at once."], cleric: ["Not Tonight", "Brings back the last friend to fall, and heals everyone."], rogue: ["Five Cuts", "Five quick strikes at one enemy."] },
    stranger: ["Will not say where they are from. Has eaten everything put in front of them.", "Came in out of the snow and has not taken the coat off.", "Knows how to hold a weapon, and does not like to be asked who taught them.", "Says that any house will do, as long as there is a light in it."],
    barTitle: "Looking for work", beds: "{n} of {of} beds taken", whoIs: "{Race} {cls}, level {n}", levelClass: "Level {n} {cls}", fightLine: "{hp} health, {dps} damage a second", fightLine2: "{crit}% critical, {dodge}% dodge, {armor}% armour",
    marraPays: "Hire. Marra pays", hireFor: "Hire for {n}", aNight: "{n} gold a night", barEmpty: "The bar is empty tonight.", full: "Every bed is taken. Raise your renown for more room.", newFaces: "New faces in {n} {n|day|days}.",
    bookTitle: "{guild}", tab: { people: "People", stash: "Stash", fallen: "Gone", chronicle: "Chronicle", question: "The question", rooms: "Rooms", smith: "Smith", banners: "Banners" },
    hpTip: "Heals about {n}% a day at home.", xpTip: "{n} more to the next level.", xpTop: "Nothing left to teach them.", loyalTip: "At zero they pack and leave. Pay, wins and a good bar raise it.", taintTip: "At 100 they walk out into the dark, and come back as something else. From 40 they hit harder and sometimes hit friends.",
    health: "Health", experience: "Experience", loyalty: "Loyalty", corruption: "Corruption", lv: "Level {n}", abilities: "Abilities", points: "{n} to spend", raise: "Raise {stat}", gear: "Gear", emptySlot: "No {slot}", takeOff: "Take off", nothingFits: "Nothing in the stash fits.",
    skills: "Skills", pickSkill: "Pick one. The other is gone for good.", friends: "Friends", noFriends: "Nobody close yet. Send them out together.", sworn: "Sworn", friend: "Friends", know: "Getting on", swornTip: "Fight harder together. Once a fight, one takes a killing blow for the other.", friendTip: "4% more damage when they fight together.", knowTip: "Not friends yet.",
    pay: "Pay", payName: ["Thin", "Fair", "Generous"], payTip: ["A quarter less. Loyalty drops 2 a day.", "What was agreed.", "A third more. Loyalty rises 2 a day."],
    cleanse: "Burn it out", cleanseTip: "Spend one ember to take away 22 corruption.", dismiss: "Let go", dismissSure: "Say goodbye?",
    stashText: "Give gear to people on their own page.", stashEmpty: "Empty. Quests, delves and the smith fill it.", sellFor: "Sell for {n}", noFallen: "Nobody yet. Keep it that way.", isHollow: "Out there, wearing their own face", didLeave: "Left on day {day}", atRest: "Laid to rest", didFall: "{region}, day {day}",
    hallTitle: "The hall", ofThree: "{n} of 3", next: "Next:", improve: "Improve, {n}", build: "Build, {n}", finished: "Finished", noSmith: "The smith has an anvil, and nowhere to put it. Build the forge, under Rooms.", forSale: "For sale", buyFor: "Buy for {n}", shopEmpty: "Sold out.", shopNext: "New stock in {n} {n|day|days}.",
    temper: "Temper", temperFor: "{tier}, {n}", temperMax: "As good as this forge gets", nothingToTemper: "Bring something to work on.", bannerText: "{n} of {of} hung. Renown gives you more wall.", noBanners: "No banners yet. Big wins and odd bargains bring them.", hang: "Hang", takeDown: "Take down",
    checkLine: "{who} tries, {stat} +{bonus} against {dc}", needsCls: "takes a {cls}", against: "against", leaveWith: "Climb out with {n}", carryOut: "Carry them out with {n}", xpEach: "experience each",
    wavesLeft: "{n} more {n|wave|waves}", siegeOpen: "They stop at the edge of the firelight. Three knocks, evenly spaced.", arrived: "They have reached {region}.", fight: "Fight", aimMend: "Who needs it? Click one of yours.", aimSmite: "Who burns? Click an enemy.", costsEmber: "Costs one ember. Key {key}.",
    taleTheirs: "This is {name}'s business. They are going, whoever goes with them.", taleNeeds: "This one waits for {name}. Nobody else will do.",
    who: "Who they are", kit: "How they fight",
    auto: "Auto", pause: "Pause", goOn: "Go on", paused: "Held breath", heldFor: "The fight is waiting. Space goes on without it.", space: "Space", heroicTip: "Fills as they fight and get hurt. Key {key} when it glows.", linesHint: "Click one of yours to move them between the front and the back.", raidOpen: "They are in the yard. There is nowhere to fall back to.",
    fullscreen: "Full screen", keys: "Keys", keyList: ["Space: end the day, continue, or pause a fight", "Arrows: move about, Enter to press", "Q: quests", "H: hire", "B: guild book", "R: hall", "1 to 6: choices, and heroic moves", "Q W E R: Mend, Smite, Ward, Recall", "Tab: next enemy", "A: heroics on their own", "F: fight speed", "Esc: close, or settings", "Gamepad: stick to move, A to press, B to go back, X Y and bumpers for the rest"],
  },
  fight: { miss: "miss", stun: "stunned", laststand: "Last stand", notyet: "Not yet", sworn: "{name} takes the blow", wave: "More of them", recall: "Fall back", broken: "Broken!", perfect: "Turned aside", rise: "Not tonight" },
  /** One at a time, the first time each of them matters. */
  coach: {
    heroic: "{name} is ready. Press {n}, or click their card, for the one thing only they can do.",
    windup: "{name} is winding up. Smite it before the bar fills and the blow never lands. Or ward in the last moment, and turn it aside for free.",
    mend: "Someone is going under. Mend them with an ember, before they fall.",
    focus: "Click an enemy, or press Tab, to send everyone after it.",
  },
  difficulty: { gentle: "Gentle", true: "True", grim: "Grim" },
  difficultyText: { gentle: "Weaker foes, better pay. The fallen usually get back up.", true: "The way it was meant to be told.", grim: "Stronger foes, and half your fallen stay down." },
  stat: { str: "Strength", dex: "Dexterity", con: "Constitution", int: "Intellect", fai: "Faith", cha: "Charisma" },
  cls: { warrior: "Warrior", mage: "Mage", cleric: "Cleric", rogue: "Rogue" },
  race: { human: "human", elf: "elf", dwarf: "dwarf", halforc: "half-orc" },
  skill: {
    shieldbreak: ["Shield Break", "+60% damage to shielded enemies, +10% to everyone else."], bulwark: ["Bulwark", "Enemies go for this warrior first. +12 armour."],
    rage: ["Rage", "Up to +60% damage as health runs out."], waiting: ["Waiting", "After being stunned, the next three hits do +80%."],
    laststand: ["Last Stand", "Once a fight, survives a killing blow behind a shield."], cleave: ["Cleave", "Every swing also hits a second enemy for 40%."],
    kindle: ["Kindle", "Hits set enemies on fire."], frost: ["Rime", "Hits often slow enemies."], focus: ["Focus", "Fireball comes round 35% sooner."],
    glass: ["Glass Heart", "+38% damage, −15% health."], conflagrate: ["Conflagrate", "Fires burn twice as hot. Fireball comes sooner."], emberheart: ["Emberheart", "One free ember in every fight."],
    mending: ["Mending", "+35% healing."], censure: ["Censure", "+40% damage, and another 40% to undead and the Hollow."], aegis: ["Aegis", "Healing also leaves a shield."],
    hymn: ["Hymn", "The whole party slowly heals through the fight."], notyet: ["Not Yet", "Once a fight, puts a falling friend back on their feet."], purity: ["Purity", "Takes in far less corruption. Starts shielded."],
    backstab: ["Backstab", "Goes straight for the back row. +14% critical chance."], venom: ["Venom", "Hits poison."], evasion: ["Evasion", "+16% dodge."],
    sticky: ["Sticky Fingers", "+20% quest gold and better finds."], executioner: ["Executioner", "+70% damage to enemies on their last legs."], smoke: ["Smoke", "The whole party dodges 8% more."],
  },
  ability: {
    slam: "Slam", fireball: "Fireball", prayer: "Prayer", shadowstep: "Shadowstep", guard: "Shield wall", mendAlly: "Bog medicine", howl: "Howl", warcry: "War cry", web: "Web",
    volley: "Volley", drain: "Drain", blizzard: "Blizzard", hex: "Hex", gaze: "Gaze", raiseDead: "Rise", longNight: "The Long Night",
  },
  item: {
    sword: "Sword", axe: "Axe", hammer: "Hammer", dagger: "Dagger", staff: "Staff", tome: "Tome", censer: "Censer", plate: "Plate", mail: "Mail", leather: "Leathers", robe: "Robe", cloak: "Cloak",
    ring: "Ring", amulet: "Amulet", charm: "Charm", boots: "Boots", lonesoul: "Necklace of the Lonely Soul", gravetooth: "Gravetooth", lastcandle: "The Last Candle", oathplate: "Oathplate",
    wolfmantle: "Mantle of the Grey Mother", paidcoin: "The Coin That Pays", goblincrown: "Gruk'thak's Crown",
  },
  tier: ["", "Rusty", "Honest", "Fine", "Masterwork"],
  affix: { keen: "of the Keen Eye", brutal: "of Brutality", burning: "of Embers", venomous: "of the Adder", thirsty: "of Thirst", swift: "of Haste", stout: "of the Ox", spiked: "of Thorns", warded: "of Warding", blessed: "of the Hearth", gravebane: "of Quiet Graves", slayers: "of Giantkilling" },
  rarity: { common: "Common", uncommon: "Uncommon", rare: "Rare", legendary: "Legendary" },
  slot: { weapon: "Weapon", armor: "Armour", trinket: "Trinket" },
  mod: {
    str: "Strength", dex: "Dexterity", con: "Constitution", int: "Intellect", fai: "Faith", cha: "Charisma",
    hpPct: "% health", dmgPct: "% damage", armor: " armour", crit: "% critical chance", critDmg: "% critical damage", dodge: "% dodge", haste: "% speed", lifesteal: "% of damage healed back", regen: "% health a second",
    stun: "% stun chance", thorns: "% of blows returned", healPct: "% healing", startShield: "% health as a starting shield", mana: "% faster ability", stunResist: "% stun resistance",
    shieldBreak: "% damage to shields", rage: "% damage as health falls", payback: "% damage after a stun", execute: "% damage to the dying", opening: "", burn: "% burn", poison: "% poison", slow: "% chance to slow", cleave: "% cleave",
    taunt: "", lastStand: "Survives one killing blow each fight", dive: "Attacks the back row", healShield: "% of healing as a shield", revive: "", soloPct: "% damage and health when sent alone", vsUndead: "% damage to undead and Hollow", vsBeast: "% damage to beasts", vsBoss: "% damage to bosses",
    partyRegen: "", partyDodge: "", partyDmg: "", freeOrder: "One free ember each fight", frenzy: "", goldPct: "% quest gold", xpPct: "% experience", wagePct: "% wages", healDay: "", check: " to dice rolls", corruptPct: "% corruption taken", loyaltyDay: " loyalty a day", luck: " luck",
  },
  region: { marsh: "Grubfang Marsh", wood: "Thornwood", road: "The King's Road", barrows: "The Old Barrows", pass: "Frostfell Pass", deep: "Whisperdeep" },
  enemy: {
    goblin: "Goblin", goblinShield: "Goblin shieldbearer", slinger: "Goblin slinger", shaman: "Bog shaman", wolf: "Wolf", boar: "Tusked boar", spider: "Thorn spider", skeleton: "Skeleton", boneArcher: "Bone archer", ghoul: "Ghoul", wraith: "Wraith",
    bandit: "Bandit", crossbow: "Crossbow", brute: "Brute", iceWolf: "Ice wolf", raider: "Raider", yeti: "Yeti", frostWitch: "Frost witch", cultist: "Whisperer", hollow: "Hollow knight", gazer: "Gazer",
    grukthak: "Gruk'thak Bone-Eater", barrowKing: "The Barrow King", redLedger: "The Red Ledger", whisper: "The Whisper", warden: "The Last Keeper",
  },
  danger: { sure: "They will manage", good: "Good odds", even: "Even odds", bad: "Poor odds", doom: "Hopeless" },
  order: {
    mend: ["Mend", "Heal one friend for almost half their health, and clear what ails them."], smite: ["Smite", "Burn and stun one enemy, and break whatever it was winding up. Everyone turns on it."],
    ward: ["Ward", "A shield over the whole party. In the last moment before a big blow lands, it costs nothing and holds far better."], recall: ["Recall", "Everyone still standing runs for home. The quest is lost."],
  },
  goal: { learn: "{name} has something to learn. Open the guild book.", build: "There is gold in the box. Put some of it into the hall." },
  change: {
    gold: "gold", pot: "gold in the pot", embers: "{n|ember|embers}", rep: "renown", days: "{n|day|days} on the road", threat: "threat in {region}", loyalty: "loyalty, {who}", corruption: "corruption, {who}", heal: "{who} healed", wound: "{who} wounded",
    xp: "experience, {who}", bond: "They are closer now", trait: "{who} is now {trait}", item: "Found: {item}", banner: "New banner: {banner}", recruit: "{who} joins the guild", full: "No bed free, so they carry your name down the road instead", left: "{who} is gone",
    turned: "{who} walks out into the dark", returned: "{who} is home", nothing: "Nothing changes.", all: "everyone", party: "the party", open: "New: {door}", clue: "Written in the back of the book, under the question", quiet: "Nothing will move in {region} for a week", lightened: "Nobody is corrupted. The hearth holds one ember less", step: "She is one step closer to the fire",
  },
  jobs,
  outcome: {
    win: "They did it", price: "At a price", taken: "They took {n} gold, and broke what they could", loss: "It went badly", recalled: "Called home", delveWin: "Out, and richer", delveLoss: "Carried out", died: "Dead", down: "Badly hurt", hurt: "{n}% hurt", fine: "Unhurt",
    level: "Level up!", dealt: "{n} damage", healed: "{n} healed", corrupt: "+{n} corruption", loot: "Loot", banner: "New banner",
  },
  delve: { depth: "Room {n} of 5", pot: "In the pot", deeper: "Go deeper", leave: "Climb out", hurt: "Someone cannot walk. You have to leave, and leave half of it behind.", hint: "The next room is harder, and pays more.", end: "This is the bottom." },
  roll: { need: "{who} needs {n} or more", odds: "{n}%", success: "Success", fail: "Failure" },
  /** Named when the story opens them, with where to find them. */
  door: {
    bar: ["The bar", "Click it, or press H, to see who wants work."], board: ["The blackboard", "Click it, or press Q, to choose a job and who goes."], book: ["The guild book", "Everyone's skills, gear, pay and friends. Press B."], question: ["The question", "At the back of the guild book. What you find out is kept there."],
    hall: ["The hall", "Spend gold on the house. Press R."], "room-beds": ["Beds", "The wounded heal faster."], "room-hearth": ["The hearth", "Hold more embers."], "room-bar": ["A better bar", "Better strangers."], "room-forge": ["The forge", "Buy and temper gear."], "room-yard": ["The yard", "People at home train."],
    "room-shrine": ["The shrine", "Corruption fades faster."], "room-tower": ["The watchtower", "Threat rises more slowly."], cleanse: ["Burning it out", "In the guild book, spend an ember to take corruption out of someone."], rows: ["Battle lines", "Before a fight, click one of yours to move them to the front or the back."],
    delve: ["The stair in the cellar", "Delves are on the board now. Go down as far as you dare."], banners: ["Banners", "Hang them in the hall. Each one changes how a party fights."],
  },
  ...world,
  end: { ...world.end },
  story,
  cast,
  events: { ...events, ...storyEvents, ...theirs },
};
export type Locale = typeof en;
