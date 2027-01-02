import { clerics } from "./cast/clerics";
import { mages } from "./cast/mages";
import { rogues } from "./cast/rogues";
import { warriors } from "./cast/warriors";
import { after } from "./cast/after";
import { talk } from "./cast/talk";
import type { CastText } from "./cast/types";
import { weave } from "./weave";
import { companyEvents, companyFate, companyTalk, outside, ring, staff } from "./en.company";
import { agent, beacons, door, drink, guildEvents, led, outcome, tree, trophy, ui as guildUi, way, heard, passed, plea, became } from "./en.guild";
import { houseEvents, mood, path, vow } from "./en.house";
import { events } from "./en.events";
import { area, coach, does, ends, entry, fightUi, ground, guide, mod, move, status, turn, why } from "./en.fight";
import { chat, face, opening, origin, originLines } from "./en.keeper";
import { aim, hills, jobs } from "./en.quests";
import { story, storyEvents } from "./en.story";
import { world } from "./en.world";

const cast: Record<string, CastText> = { ...warriors, ...mages, ...clerics, ...rogues };

export const en = {
  title: "The Thirteenth Flame",
  tagline: "Four winters ago you killed something. Nobody has asked what it was.",
  ui: {
    newGuild: "Found a new guild", continue: "Return to {guild}", continueSub: "Day {day}", nameLabel: "Name your guild", start: "Open the door",
    defaultGuild: "The Lantern Company", back: "Back", close: "Close", settings: "Settings", music: "Music", language: "Language", sounds: "Sounds",
    quit: "Save and quit to title", abandon: "Abandon this guild", abandonSure: "Really abandon? This deletes the save.", take: "Save to a file", takeText: "Your guild, as a file. Open it in another browser, and it goes on from there.", open: "Open from a file", openOver: "This takes the place of {guild}, and that one is gone.", openYes: "Open it", unreadable: "There is no guild in this file that can be read.", unread: "The guild that was kept here could not be read. It has been put aside.", unsafe: "This browser is not keeping your guild. In the settings you can save it to a file.", elsewhere: "This house is open in another window.", elsewhereGo: "Go on here", overwrite: "Starting a new guild replaces {guild}.",
    day: "Day {day}", nights: "{n} {n|night|nights} left", tonight: "The Long Night is here",
    wages: "Wages tonight", embers: "Embers", guildLevel: "Guild level {n}", nextLevel: "{n} renown to the next level", topLevel: "The highest level there is",
    endDay: "End the day", board: "Quests", bar: "Hire", book: "Guild book", hall: "Hall", world: "World",
    cantPay: "You are {n} gold short of tonight's wages. {left} {left|day|days} unpaid and the guild folds.",
    idle: "{n} {n|person is|people are} idle and could be on a quest.", tithe: "Tithes in {n} {n|day|days}",
    speed: "Speed", continueBtn: "Continue",
    difficulty: "How dark should it get?", past: "Guilds before this one", pastWin: "saw the morning, {d}", pastLoss: "lasted until day {day}", or: "or", itemName: "{tier} {item} {affix}", itemKind: "{rarity} {slot}", itemFor: "{rarity} {slot}, for a {cls}", wearing: "Wearing now", beaten: "beaten",
    mishap: "The candle went out",
    mishapText: "Something broke on this screen. Your guild is saved.", mishapLost: "Something broke on this screen, and this browser is not keeping your guild.",
    mishapGo: "Light it again", mishapAside: "Put this guild aside, as a file",
    turnPhone: "Turn your phone on its side. The hall is wider than it is tall.",
    something: "Something is coming on day {day}", longNight: "The Long Night, on day {day}", wagesTip: "You pay {n} gold in wages at the end of today.", emberTip: "In a fight an ember heals one of yours, or lets them act again. At home it burns the dark out of someone. The hearth makes more, and nobody knows out of what.",
    choose: "Choose who holds the door", endAnyway: "End it anyway", lent: "Mavren has paid them out of his own money. Only this once, he says.", unpaid: "Nobody was paid. {left} more {left|day|days} unpaid and the guild folds.", paid: "{n} gold paid in wages.", tithed: "{n} gold in tithes from the safe roads.", healed: "{names} can walk again.", prize: "The Crown's list: place {place}, {n} gold.", agentCaught: "{rival}: they caught our man, and have told everybody.", agentSpoiled: "{rival}: something went wrong for them.", agentLooked: "{rival}: we know where each of them stands.", joined: "Nobody went. The {foe} is with {boss} now.", waits: "Nobody went. The {foe} is waiting for the next great foe.", coldCame: "The snow should be going by now. It is not. The road takes something out of everybody who goes, and every month it takes more.", wontGo: "Will not go out for you. Loyalty is under {n}: sit with them in the evening, and make the bar a better one.", ringSoon: "The ring at Harl is open. It is on the board, for a few days.",
    boardTitle: "The blackboard", partyLabel: "Party", posted: "Work going", asking: [
      "The carter brings these up from fourteen villages. He cannot read, so he asks Kirel what they say.",
      "Thirteen villages this month. The carter says that he knocked at the other one, and waited.",
      "They used to ask for the wolves to be driven off. Now they ask if somebody could stay the night.",
      "Eleven villages. One paper is signed by everybody in the place. It is a short paper.",
      "The carter will not drive after three any more. Some of the notices reach us a day late.",
      "Eight villages. Two of them have moved in together, and sent one paper.",
      "Some of these are in a child's writing. Kirel does not tell the carter.",
      "Five villages. They no longer write what they will pay. They write what they have left.",
      "Four villages. The carter has asked if he may leave the horse here at night.",
      "Nobody asks about wolves any more. They ask where the nearest fire is.",
      "The carter came on foot. The cart is up on one of the hills, waiting to be lit.",
      "They sign with the name of a hill now, and not of a village.",
      "Nobody writes any more. They come and stand in the yard, and Kirel goes out to them.",
    ], boardEmpty: "Nothing is posted today. The road is quiet, or there is nobody left on it to ask.", drawn: {
      goes: "If nobody goes, the {foe} goes over to {boss}.", goesOn: "If nobody goes, the {foe} joins the next great foe.", full: "If nobody goes, threat in {region} rises by {n}.",
      here: "Already with it: {foes}.", next: "If you leave it, one more joins it in {n} {n|night|nights}: {foe}.", hill: "If the hill stays dark, the {foe} gets past in {n} {n|night|nights} and joins the great foe.",
      cold: "The cold. Whoever goes out leaves {n}% of their health on the road, unless it was done beautifully.", slow: "Wounds take longer to mend.", hand: "Pay {rival} {n} gold to do it", handWhy: "They ask more every time in the same month, and it is their name that is said afterwards: +{rep} renown for them.",
    }, threatHint: "The bar under a place is how near it is to being lost. Work done there brings it down.", onRoad: "On the road", questLine: "Level {level}, {days} {days|day|days} away", questNear: "Level {level}, tonight", expires: "gone in {n} {n|day|days}", expiresNow: "gone tomorrow",
    allQuests: "All quests", arrives: "Arrives in {n} {n|day|days}", arrivesNow: "There by tonight", awayTag: "Away", fireTag: "By a fire", point: ".", hpLine: "{n} of {of} health", taintLine: "{n} corrupted. Stronger, but harder to trust.", friendsWith: "Friends with {name}",
    lostText: "Lost. No tithes, and it makes the Long Night stronger. Take it back.", deepText: "Nobody lives here, so there is no threat.", threatText: "Threat {n}, rising {d} a day. At 100 it is lost. Safe, it pays up to {gold} in tithes.", threatLabel: "Threat {n} of 100",
    siegeText: "Send up to six, and nobody can be called back. Every two who stay inside keep the fire up: one more ember.", muster: {
      hills: "{n} {n|fire|fires} on the hills. Whatever is coming has had to walk past {n|it|every one}.", sat: "Not at the door, but up there with them: {names}.", crown: "The Crown's pikes are at the bridge.", temple: "The bells of Saint Orrin's have not stopped since noon.", college: "The Winter College has opened its doors, and it is not even snowing.",
      wolf: "Lucan is at the gate, with his hands bare.", word: "You know what is coming. You wrote it down.", wall: "The marsh people are behind Gruk'thak's wall. It had been facing the right way.", dark: "{n} {n|part|parts} of the land went dark. What was in {n|it|them} is on the road.", faces: "{n} of the faces out there {n|is one|are ones} that you know.",
    },
    taglineKnown: "You know what you killed.", taglineLoosed: "That was one. There are twelve more.",
    asDeep: "as deep as you dare", oneOfThree: "One of three things, and you choose", namedBy: "This killed {boss}. {who} was carrying it.", lootOf: "{r} find", pickParty: "Pick up to {n} from the row below the map.", pickForMe: "Pick for me", starGone: "There is no fire on the hill in {region}. They are asking for people.", paidOnce: "You have been paid for this once. The trouble has started again.", pct: "{n}%", grew: "Better for it: {who}.", badlyHurt: "Badly hurt: {who}.", cameBack: "Home, and nothing to tell.", cameWell: "Home, with hardly a scratch.", owned: ["They will manage. You will hear in the morning.", "When the fight begins, you give the orders."], own: ["Lead the fight", "You lead"], risky: "They should win it. Not all of them may walk home.", withAeris: "Aeris is coming with them.", noStarHill: "There is no star here. Stay in the light.", noStar: "There is no star over this place. Whoever ends a round outside the light is the worse for it.", spent: "{name} can hardly stand.", delveBest: "Best at:", tooLate: "They would not be back in time for the Long Night on day {day}.", stand: "Bar the door", sendThem: "Send them",
    stranger: ["Will not say where they are from. Has eaten everything put in front of them.", "Came in out of the snow and has not taken the coat off.", "Knows how to hold a weapon, and does not like to be asked who taught them.", "Says that any house will do, as long as there is a light in it."],
    barTitle: "Looking for work", beds: "{n} of {of} beds taken", whoIs: "{Race} {cls}, level {n}", whoWas: "{Race} {was}", levelClass: "Level {n} {cls}", fightLine: "{hp} health, {atk} damage, {move} {move|step|steps} a round", fightLine2: "{armor}% off blows up close, {dodge}% off arrows and spells, deals {flank}% more from two sides",
    hireFor: "Hire for {n}", aNight: "{n} gold a night", barEmpty: "The bar is empty tonight.", full: "Every bed is taken. Raise your renown for more room.", newFaces: "New faces in {n} {n|day|days}.",
    bookTitle: "{guild}", tab: { people: "People", stash: "Stash", fallen: "Gone", chronicle: "Chronicle", question: "The question", rooms: "Rooms", smith: "Smith", banners: "Banners", company: "Old friends", tree: "The guild" },
    ...guildUi,
    hpTip: "Heals about {n}% a day at home.", xpTip: "{n} more to the next level.", xpTop: "Nothing left to teach them.",
    health: "Health", experience: "Experience", loyalty: "Loyalty", corruption: "Corruption", lv: "Level {n}", abilities: "Abilities", points: "{n} to spend", raise: "Raise {stat}", oneMore: "One more point: {what}.", oneHp: "{b} health, not {a}", oneAtk: "{b} damage, not {a}", oneDodge: "{b}% off arrows and spells, not {a}%", oneFlank: "{b}% more damage from two sides, not {a}%", oneMove: "{b} steps a round, not {a}", gear: "Gear", emptySlot: "No {slot}", sitWith: "Sit with them", takeOff: "Take off", nothingFits: "Nothing in the stash fits.",
    skills: "Skills", pickPath: "Their calling parts here. Whichever way they go, they stay on it until level 10.", otherWay: { hint: "You can now change one choice a night in the whole house: press the one that was not picked.", done: "{name} changed a choice tonight. Somebody else can tomorrow.", tip: "Take this one instead, for nothing. One change a night in the whole house. It can be changed back." }, master: "At level {n}: {what}", daysLeft: "{n} {n|day|days}", knackAt: "At {n}, without gear", knackNow: "Without gear: {n}", suits: { more: "{n}% more damage to the foes there", owed: "Has been waiting for this one", way: "Another way in: {way}" }, lastForm: ["{move} gives every one of yours a shield as well, 10% of their health.", "{move} gets {n}% stronger, and costs {who} 10% of their health on top.", "{move} leaves {who} Fired up as well, and costs {who} 10% of their health."], canDo: "{who}, {why}. {cost}", cost: { wound: "Costs {n}% of their health.", corruption: "Costs {n} corruption.", loyalty: "Costs {n} of their loyalty.", days: "Takes a day.", rep: "Costs {n} renown." }, pickDeep: "They have made this move a thousand times. Choose what it turns into. From level 10 it can be changed.", pickSkill: "Pick one. The other waits until level 10.", friends: "Friends", noFriends: "Nobody close yet. Send them out together.", noneNear: "Nobody close yet. Sit with one of them in the evening.", sworn: "Beside them", friend: "Friends", sideBySide: "{a} and {b}, side by side", beside: "{a} and {b} sat down on the same side of the fire last night. Nobody had asked them to.", swornTip: "8% more damage and 4% off blows, when both are there. Once a fight, within three steps, one takes a killing blow for the other. Once a fight, when one hits a foe within two steps of the other, the other strikes too if that would finish it. If one falls, the other deals 30% more for two rounds.", friendTip: "If one is killed, the other starts the fight against the killer Fired up.",
    cleanse: "Burn it out", cleanseTip: "Spend one ember to take away {n} corruption.", dismiss: "Let go", dismissSure: "Say goodbye?",
    stashText: "Give gear to people on their own page.", stashEmpty: "Empty. Quests, delves and the smith fill it.", sellFor: "Sell for {n}", noFallen: "Nobody yet. Keep it that way.", isHollow: "Out there, wearing their own face", didLeave: "Left on day {day}", atRest: "Laid to rest", didFall: "{region}, day {day}",
    hallTitle: "The hall", ofThree: "{n} of 3", next: "Next:", forThem: "Now: {what}. With this, {n}%.", improve: "Improve, {n}", turnRound: "Turn it round, {n}", turnFree: "Switch to this", build: "Build, {n}", noSmith: "The smith has an anvil, and nowhere to put it. Build the forge, under Rooms.", forSale: "For sale", buyFor: "Buy for {n}", shopEmpty: "Sold out.", shopNext: "New stock in {n} {n|day|days}.",
    temper: "Temper", temperFor: "{tier}, {n}", temperMax: "As good as this forge gets", nothingToTemper: "Bring something to work on.", bannerText: "{n} of {of} hung. Renown gives you more wall.", noBanners: "No banners yet. Big wins and odd evenings bring them.", hang: "Hang", takeDown: "Take down",
    checkLine: "{who} tries, {stat} +{bonus} against {dc}", needsCls: "takes a {cls}", against: "against", leaveWith: "Climb out with {n} gold", carryOut: "Carry them out with {n} gold", xpEach: "experience each",
    siegeOpen: "They stop at the edge of the firelight, and the humming stops with them.", arrived: "They have reached {region}.", late: "It had been going well.", fight: "Fight",
    where: { home: "You will watch them from the fire.", behind: "You will be there when it is over.", taken: "You are walking behind the others tonight. This one has to wait.", siege: "You will be inside, by the fire." },
    leg: ["Your left leg is black to the knee, and warm to the touch.", "The black in your left leg has come up over the knee.", "Your left leg is black to the hip. Where you stand, the snow melts."],
    taleTheirs: "This is {name}'s own business. They go, whoever else you send.", you: "You", taleNeeds: "This one waits for {name}. Nobody else will do.",
    who: "Who they are", kit: "How they fight",
    raidOpen: "They are in the yard. There is nowhere to fall back to.",
    fullscreen: "Full screen", still: "Less movement: no shaking, no zoom", keys: "Keys", keyList: ["W A S D: walk about the hall", "E: speak to whoever is near", "Space: end the day, end the round, continue", "Q: quests", "H: hire", "B: guild book", "R: hall", "G: world", "1 to 8: choices, and moves in a fight", "Tab: next of yours", "Q W E: Heal, Act again, and a bottle", "Z: take back a step", "A: let them fight on their own", "F: fight speed", "H: what the colours in a fight mean", "Esc: close, or settings"],
  },
  lead: {
    hunt: ["One of them leads, and the rest go for whoever it goes for.", "{name} leads. They all attack one"],
    close: ["One of them leads, and has them stand shoulder to shoulder. Break them up.", "{name} leads. Shoulder to shoulder, each is harder to hurt"],
    blood: ["One of them leads, and the rest hit harder for every one that falls.", "{name} leads. Every fall makes the rest hit harder"],
    fell: "Nobody is telling them what to do.",
  },
  fight: { heldBack: "Held", taken: "Found", sunk: "Snow", paid: "Paid", own: "Their own", laststand: "Last stand", notyet: "Not yet", together: "Together", sworn: "{name} takes the blow", dead: "{name}: not this one", deadYou: "{name} takes the blow, and all you carried.", wave: "More of them", recall: "Fall back", broken: "Stopped!", late: "It waits", rise: "Not tonight", bones: "Up again", crash: "Crash", fall: "Down", warded: "Turned aside", up: "It gets up", stand: "Get up" },
  move, turn, ends, entry, status, ground, does, area, fightUi: { ...fightUi, drink }, coach, guide, why, mod,
  difficulty: { gentle: "Gentle", true: "True", grim: "Grim" },
  difficultyText: { gentle: "Weaker foes, better pay. The fallen usually get back up.", true: "The way it was meant to be told. When a fight is lost, one in three of the fallen stays down.", grim: "Stronger foes, and half your fallen stay down." },
  stat: { str: "Strength", dex: "Dexterity", con: "Constitution", int: "Intellect", fai: "Faith", cha: "Charisma" },
  cls: { warrior: "Warrior", mage: "Mage", cleric: "Cleric", rogue: "Rogue" },
  race: { human: "human", elf: "elf", dwarf: "dwarf", halforc: "half-orc" },
  skill: {
    shieldbreak: "Shield Break", bulwark: "Bulwark",
    rage: "Rage", waiting: "Riposte",
    laststand: "Last Stand", cleave: "Cleave",
    kindle: "Kindle", frost: "Rime", focus: "Focus",
    glass: "Glass Heart", conflagrate: "Conflagrate", emberheart: "Emberheart",
    mending: "Mending", censure: "Censure", aegis: "Aegis",
    hymn: "Hymn", notyet: "Not Yet", purity: "Purity",
    backstab: "Backstab", venom: "Venom", evasion: "Evasion",
    sticky: "Sticky Fingers", executioner: "Executioner", smoke: "Smoke",
  },
  item: {
    sword: "Sword", axe: "Axe", hammer: "Hammer", dagger: "Dagger", staff: "Staff", tome: "Tome", censer: "Censer", plate: "Plate", mail: "Mail", leather: "Leathers", robe: "Robe", cloak: "Cloak",
    ring: "Ring", amulet: "Amulet", charm: "Charm", cap: "Cap", greathelm: "Great helm", hood: "Hood", circlet: "Circlet", boots: "Boots", greaves: "Greaves", gourdhead: "The Gourd", gourdplate: "The Gourd's Coat", lonesoul: "Necklace of the Lonely Soul", gravetooth: "Gravetooth", lastcandle: "The Last Candle", oathplate: "Oathplate",
    wolfmantle: "Mantle of the Grey Mother", paidcoin: "The Coin That Pays", goblincrown: "Gruk'thak's Crown",
  },
  tier: ["", "Rusty", "Sound", "Fine", "Masterwork", "Twice-fired"],
  affix: { keen: "of the Keen Eye", brutal: "of Brutality", burning: "of Embers", venomous: "of the Adder", thirsty: "of Thirst", swift: "of Haste", stout: "of the Ox", spiked: "of Thorns", warded: "of Shielding", blessed: "of the Hearth", gravebane: "of Quiet Graves", slayers: "of Giantkilling" },
  rarity: { common: "Common", uncommon: "Uncommon", rare: "Rare", legendary: "Legendary" },
  slot: { weapon: "Weapon", armor: "Armour", helm: "Helm", boots: "Boots", trinket: "Trinket", trinket2: "Trinket" },
  region: { marsh: "Grubfang Marsh", wood: "Thornwood", road: "The King's Road", barrows: "The Old Barrows", pass: "Frostfell Pass", deep: "The Unlit Vale" },
  enemy: {
    lantern: "The lantern", goblin: "Goblin", goblinShield: "Goblin shieldbearer", slinger: "Goblin slinger", shaman: "Bog shaman", wolf: "Wolf", boar: "Tusked boar", spider: "Thorn spider", skeleton: "Skeleton", boneArcher: "Bone archer", ghoul: "Ghoul", wraith: "Wraith",
    bandit: "Bandit", crossbow: "Crossbow", brute: "Brute", iceWolf: "Ice wolf", raider: "Raider", yeti: "Yeti", frostWitch: "Frost witch", cultist: "One who hums", hollow: "Hollow knight", gazer: "Gazer",
    grukthak: "Gruk'thak Bone-Eater", barrowKing: "The Barrow King", redLedger: "The Red Ledger", door: "The door",
    digger: "The Digger", lampwright: "The Lamplighter", daykeeper: "The Day-Counter", chosen: "The Candidate", oldBearer: "The One Before", lucan: "Lucan Verros", fourFaces: "What wears your four faces", choir: "The Choir", her: "What wears Aeris's face", fear: "The World's Fear", you: "As you would have been",
  },
  danger: { sure: "They will manage", good: "Good odds", even: "Even odds", bad: "Poor odds", doom: "Hopeless", unknown: "Nobody has come back to say" },
  goal: { evening: "{name} is by the fire, and does not trust you yet. You have the evening. Sit with one of them.", hands: "Hardly anybody here can stand. There is a bed free, and there are people at the bar.", walk: "W A S D to walk, or point at the floor. E speaks to whoever is near.", learn: "{name} has something to learn. Open the guild book.", build: "There is gold in the box. Put some of it into the hall." },
  change: {
    gold: "gold", pot: "gold in the pot", embers: "{n|ember|embers}", rep: "renown", days: "{n|day|days} on the road", threat: "threat in {region}", loyalty: "loyalty, {who}", corruption: "corruption, {who}", heal: "{who} healed", wound: "{who} wounded",
    xp: "experience, {who}", bond: "They are closer now", trait: "{who}: {trait}", item: "Found: {item}", banner: "New banner: {banner}", recruit: "{who} joins the guild", full: "No bed free, so they carry your name down the road instead", left: "{who} is gone", poached: "{who} wears a red cloak now", joins: "{who} is here to stay", favor: "favour: {power}", word: "{who} will be there on the last night", stat: "{stat}, {who}", level: "{who} gained a level", died: "{who} is dead", lost: "Gone: {thing}", promise: "You gave your word: {thing}", mood: "All over the house: {thing}",
    heed: "{who} will not forget it",
    abed: "this evening you do not get up", refuses: "{who} will not go out on \"It has to be done.\" again", unheard: "what you say counts for less now",
    every: { warrior: "every warrior", mage: "every mage", cleric: "every cleric", rogue: "every rogue" },
    turned: "{who} walks out into the dark", returned: "{who} is home", nothing: "Nothing changes.", all: "everyone", party: "the party", open: "New: {door}", clue: "Written in the back of the book, under the question", quiet: "Threat in {region} will not rise for a week", lightened: "The dark has gone out of everybody. It has not gone far", flame: "The fire leans a little closer to you", raised: "{who} got up",
  },
  path, vow, mood,
  aim, hills, jobs, staff, companyTalk, companyFate, outside, ring,
  tree, trophy, agent, beacons, way, led, plea, became,
  outcome: {
    deed: "{name} will be known for this: {trait}.", scar: "{name} came home with something that will stay: {trait}.",
    named: "What {name} carries has a name now: {thing}.", fee: "It was paid for: {n} gold.", left: { chest: "What was in the box: {n} gold.", bottle: "The bottle was still good. It is on Braneth's shelf.", ember: "The lamp had not quite gone out. The ember in it is in your hearth now." }, out: "The lantern came home dark, and there is an ember less for it.", takeOne: "Take one. The other two go to Mavren.", ...outcome,
    win: "They did it", price: "At a price", taken: "They took {n} gold, and broke what they could", loss: "It went badly", recalled: "Called home", delveWin: "Out, and richer", delveLoss: "Carried out", died: "Dead", down: "Badly hurt", hurt: "{n}% hurt", fine: "Unhurt", stayed: "Held the road",
    level: "Level {n}", levelPick: "Level {n}. Something to choose.", levelTurn: "Level {n}. What they chose can now go the other way.", dealt: "{n} damage", healed: "{n} healed", corrupt: "+{n} corruption",
  },
  delve: { depth: "Room {n} of 5", pot: "In the pot", deeper: "Go deeper", hurt: "Someone cannot walk. You have to leave, and half of the gold and everything you found stay behind.", hint: "The next room is harder, and pays more.", end: "This is the bottom." },
  roll: { need: "{who} needs {n} or more", odds: "{n}%", success: "Success", fail: "Failure" },
  /** Named when the story opens them, with where to find them. */
  door: {
    left: ["What others left behind", "Not everybody who went out before you came home. In a fight, look at what is lying on the other side."],
    bar: ["The bar", "Click it, or press H, to see who wants work."], board: ["The blackboard", "Click it, or press Q, to choose a job and who goes."], book: ["The guild book", "Everyone's skills, gear, pay and friends. Press B."], question: ["The question", "At the back of the guild book. What you find out is kept there."],
    hall: ["The hall", "Spend gold on the house. Press R."], "room-beds": ["Beds", "The wounded heal faster."], "room-hearth": ["The hearth", "Hold more embers."], "room-bar": ["A better bar", "Better strangers."], "room-forge": ["The forge", "Buy and temper gear."], "room-yard": ["The yard", "Three can train at a time, each at one thing. Choose it in the guild book."],
    "room-shrine": ["The shrine", "Corruption fades faster."], "room-tower": ["The watchtower", "Threat rises more slowly."], cleanse: ["Burning it out", "In the guild book, spend an ember to take corruption out of someone."], again: ["Carrying the fire out", "In a fight, an ember can give someone a second turn."],
    delve: ["The stair in the cellar", "Delves are on the board now. Go down as far as you dare."], banners: ["Banners", "Hang them in the hall. Each one changes how a party fights."],
    through: ["Going through it with them", "Give your evening to a party that leaves in the morning. On a job's sheet at the blackboard, under the lantern."],
    gate: ["A word at the gate", "Tell a party to come home, or that it has to be done, or nothing. On a job's sheet at the blackboard, under the lantern."],
    hand: ["Your hand in the fire", "Take an ember out of the hearth yourself, and pay for it. On the first page of the hall: press R, or click the hearth."],
    tree: door, agents: ["Kirel's people", "They will look into another guild for you, or do it some harm. Press G."], lantern: ["The lantern", "It goes with them from now on. Whatever cannot get to one of them goes for the light."], company: ["Old friends", "In the hall, press R. Gold makes them better at what they do, and they are very good."], world: ["Beyond the door", "Who sends the work, and which guild is ahead of you. Press World, or G."],
  },
  ...world,
  story,
  cast,
  talk, after, opening, face, origin, chat, heard, passed,
  events: weave(cast, { ...events, ...storyEvents, ...companyEvents, ...houseEvents, ...guildEvents }, originLines),
};
