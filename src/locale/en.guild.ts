import type { events } from "./en.events";

/** The guild as a guild: what it learns, what hangs on its wall, whom it watches, and the fires it lights on the hills. */
type Scene = (typeof events)[string];

export const tree = {
  points: "{n} to choose", take: "Choose", wall: "Over the fire", bare: "A nail, and nothing on it yet",
  branch: { house: "The house", road: "The road", name: "The name" },
  table: ["One long table", "Wages are 12% lower. They eat together, and nobody counts the bread."],
  coals: ["A second fire", "The hearth holds one more ember."],
  rest: ["The quiet room", "One more bed, and everybody heals faster at home."],
  maps: ["Good maps", "One more notice on the board, and jobs pay 10% more."],
  horses: ["Horses of your own", "Nothing is more than a day away."],
  five: ["A fifth place", "Five can go on a job, and not only four."],
  crest: ["A crest", "Every job brings 20% more renown."],
  word: ["Word of mouth", "One more stranger at the bar, and better ones."],
  glory: ["Old glory", "What hangs over the fire counts twice."],
};
export const trophy = {
  grukthak: "Gruk'thak's jaw", redLedger: "The Ledger's scales", barrowKing: "The Barrow King's crown",
  salt: "The Salt Road cup", bell: "The Ninth Bell cup", wolf: "The painted shield", widow: "The Widow's cup",
};
export const way = {
  home: ["Brings them home", "The first who would have died is carried home instead. A quarter less gold: they drop what is heavy."],
  on: ["Does not stop", "A third more gold. Everybody comes back the worse for it."],
  alone: ["Walks ahead", "Now and then there is something extra. Nobody gets to know anybody."],
  unknown: "You have not seen {name} lead anybody yet. Whoever goes in front decides how they all come home.",
};
export const led = {
  home: { win: "{name} turned them round as soon as it was done. Everybody is here. Some of the gold is not.", loss: "{name} would not leave anybody. It took all night.",
    price: "{name} turned them round as soon as it was done, and left a quarter of the gold on the road to be quicker. It was not quick enough for all of them.",
    lost: "{name} went back for each of them, all night. Not every one of them could be brought home." },
  on: { win: "{name} did not stop when it was done. They are all limping, and the purse is heavy.", loss: "{name} gave the word to go on, and then gave it again." },
  alone: { found: "{name} came in by the other door, with something that nobody had asked about.", quiet: "{name} walked a hundred steps ahead the whole way. Nobody talked." },
};
export const agent = {
  short: { look: "Look in", spoil: "Do harm" },
  look: ["Have somebody look", "If it goes well you meet them better prepared in the ring at Harl, and once Kirel is silver, somebody of theirs may be willing to change houses. If it does not, you lose renown, and the Crown hears about it."],
  spoil: ["Have something go wrong", "If it goes well they lose renown. If it does not, you do, and the Crown hears about it."],
  odds: "{n}% that it goes well. Costs {cost} gold.", wait: "Kirel's people are busy for {n} more {n|day|days}.",
  hint: "Kirel knows people who will look into another house for you, or do it some harm.", out: "Somebody is on the way there. You will hear in the morning.",
  over: "Wore the colours of {rival} until last week, and has cut the badge off with a kitchen knife. You can see where it was. \"I would like to be asked nothing about it,\" they say, \"and to start tomorrow.\"",
};
export const ui = {
  doing: { idle: "At home", out: "Away", rest: "Mending", train: "In the yard", fire: "On a hill, by the fire", down: "On the way down from the hill" },
  standing: ["Has had enough", "Restless", "Content", "Devoted"],
  standingTip: ["Will not go out for you, and asks for 15% more.", "Asks for 15% more than was agreed.", "Works for what was agreed.", "Asks for 10% less than was agreed."],
  enough: "No more than three of each level's five may go into one thing.",
  yard: "The yard", yardPlaces: "{n} {n|place|places} free", yardFull: "The yard has nothing more for them until they go up a level.", yardTip: "+{n} for every {nights} {nights|night|nights} at home. Whoever trains also learns more. Not while they are hurt or away.",
  short: { str: "Str", dex: "Dex", con: "Con", int: "Int", fai: "Fai", cha: "Cha" },
  month: "Month {n}", monthDay: "night {n} of 6",
  goldShort: "{n} gold short", nightly: "−{n} a night", bookShort: "Book", twice: "Tap again to choose.",
  undo: "Take it back", soldOne: "Sold for {n} gold: {item}.", soldMany: "Sold {count} for {n} gold.", spare: "Nobody would wear it",
  lastStep: "Last step", lastTurn: "Change it",
  yardNow: "{stat}, {n} of {of} nights", yardSend: "Send to the yard", yardChange: "Change or stop", yardBusy: "There is no room in the yard.",
  tonightTag: "Tonight", sendAnyway: "Send them anyway", sideAll: "Side by side: {pairs}", pairOf: "{a} and {b}",
  potionTip: "Braneth's bottles. In a fight one gives somebody back {n}% of their health, and nobody loses a turn. He makes one every fourth day, and there is room for three.",
  /** What he tells a party at the gate. The count behind "how" is never shown as a number. */
  gate: {
    title: "What do you tell them at the gate?",
    none: ["Nothing", "As always: if they have to run, one of them stays behind and does not come home.", "Nothing changes. If they have to run, one of them stays behind to hold the road while the others get away, and does not come home. When the job is done, most of those who went down are got up again."],
    home: ["\"Come home.\"", "If it is done, nobody who falls is lost. If they turn back, none stays behind, for triple the threat.", "If it is done, all who went down come home. If they turn back, those standing get away and none stays behind; whoever is down may be lost. No reward for doing it beautifully. Turning back raises threat there three times as much as a lost job. A plain job is gone, a greater one shut for three nights."],
    done: ["\"It has to be done.\"", "Half as much renown again. No turning back, and nobody stops for whoever goes down.", "They go in fired up, and it brings half as much renown again. There is no turning back, and no leader can bring anybody home from it. Nobody stops for whoever goes down: done or lost, they are as likely to die."],
    firedUp: "Fired up for {n} {n|round|rounds}.",
    how: ["They look at each other before they look at you.", "They nod, one after another, and go.", "They were lacing their boots before you had finished."],
    refuses: "{name} will not go out on that word again.",
    noHome: "On that word, {name} cannot bring anybody home.",
    shut: "They turned back from this. Nobody can try it again for {n} {n|night|nights}.",
    shutTag: "shut for {n} {n|night|nights}",
    sure: "They will all come home from this whatever you say. There is nothing to tell them.",
  },
  through: ["Go through it with them", "One ember in this fight costs nothing, and every way in needs three points less.", "Your evening is already spent."],
  hand: {
    title: "Your hand in the fire",
    does: "Take one ember out of the hearth with your own hand, now. It costs this evening and the next: tomorrow you do not get up. The black in your leg comes up a little.",
    go: "Put your hand in", full: "The hearth is full. There is no room for another.", spent: "This evening is already spent.", abed: "Your hand was in the fire last night. Tonight you do not get up.",
  },
  told: "One evening they told you:", wontAgain: "Will not go out again on \"It has to be done.\"",
  drilled: "{who}: +{n} {stat}, out of the yard.",
  owed: "What killed {name} has been seen.",
  robbed: "They came to the door last night, and there was nobody to send out to them. {n} gold is gone.",
  stained: "{who} has the dark in their hands, and has not once left the house.",
  kirelPays: "Hire. It is paid for",
  loyalTip: "At zero they pack and leave. Wins, evenings with you and a good bar raise it. Nights with nothing to do wear it away.",
  restless: "{n} nights at home", lantern: "Who goes in front?", tidy: "Let them see to it", tidyTip: "Everybody spends their points on the ability you last raised, or, if you never raised one, on what their trade needs, and takes the best gear in the stash. Skills and paths stay yours to choose.", sellRest: "Mavren sells the {count} that nobody would wear, for {n}", orrin: "He was raised to be a month. He folds his blanket square every morning, and asks whom he should give it back to.",
  taintTip: "For every 10 they have 2 more of what they are best at, and 1 less Constitution. It grows by one a day until something is done about it. From 40 they sometimes hit friends, and Saint Orrin's takes it badly from 50. At 100 they walk out into the dark, and come back as something else.",
};
export const outcome = {
  great: "Beautifully done", greatWhy: "Nobody went down, and there is hardly a scratch on them. People will talk: more renown, and more gold.", greatCold: "The cold takes nothing from them on the way home.",
  ruin: "A disaster", ruinWhy: "Every one of them went down. People will talk about that as well.",
  /** Under the result of a job he gave a word to. */
  word: {
    home: ["You told them to come home, and they all did.", "You told them to come home, and not all of them did.", "They turned round at once. That proves nothing either way."],
    done: ["You said that it had to be done, and it was.", "You said that it had to be done, and it was not."],
  },
};
export const drink = ["Bottle", "Gives one of yours {n}% of their health back and clears poison. One a round. Costs no ember and no turn."];
export const door = ["The guild itself", "In the hall, press R. Every level gives you something to choose, and what you have won hangs over the fire."];
export const beacons = {
  title: "Fires on the hills", lit: "{n} of twelve lit",
  tip: "Twelve hills from the Vale down to Harl, two to a country. Send people to stand on one until the fire has caught. When both are lit, nothing more creeps into that country, and there is light to fight by there again. Whatever comes on the last night has to come past every one of them first, and past whoever is sitting there.",
  ask: "Once it has caught, one of those who went can stay with it.",
  sitTitle: "Somebody has to sit with it",
  sitText: "It has caught. Left to itself it will be down to embers before the year is out. Whoever stays beside it goes nowhere else from now on, and will not be at the door on the last night. They will not take any pay for it. Their bed is kept.",
  warms: "And for as long as somebody is up here, the cold takes nothing from anyone who goes to {region}.", warm: "Where somebody is sitting, the cold takes nothing from anyone who goes to that country.", road: "One of yours is by a fire there. The road to it is not cold.",
  more: "+{n}%", left: "{n} of you can still go anywhere.", nobody: "Nobody. We need them all",
  worth: "The fires take {n}% off whatever comes on the last night.", worthTip: "A fire counts for as much as the level of whoever sits by it. With nobody there it counts as level 3.",
  sits: "By a fire on a hill here: {names}.",
  call: "Call them down", callSure: "Sure? Nobody goes up again", callTip: "They are home by tomorrow. The fire is left to itself, and nobody goes up to it again.",
};

export const guildEvents: Record<string, Scene> = {
  firstFire: { title: "It takes", text: "You put the ember down in the grate and look round for the wood. By the time that you have looked back, the fire is up. The room comes out of the dark a piece at a time: a bar, a long table, a stair, a good deal of dust. Aeris has already found a cloth. \"The house has been waiting for somebody,\" she says.\n\nKirel nails a sheet of paper to the wall, one-handed. There are four guilds on it. \"You go up by doing what others will not,\" he says. \"We start under the bottom.\" He nods at the long table. \"{first} and {second} came up behind us. There are three more at the bar, and I have paid for one.\" He pulls out a chair, and turns it, so that it faces the room.", c: [
    ["\"Which would you take?\"", "\"The one who looks at you when they talk,\" says Kirel. He is not looking at you when he says it. He is looking at Aeris, who is wiping down the bar and singing something, not quite to the end."],
    ["Warm your hands", "It is a good fire. It leans towards you a little, as if you had said something quietly. The wood is still stacked by the door, where it was left four years ago. Nobody has touched it."]] },
  theBoard: { title: "What there is to do", text: "Kirel chalks one line on the board by the wall. \"The marsh, a day from here,\" he says. \"Goblins have come down out of the Vale, and the village pays to have the road clear. How far it is. How hard it is. What it pays. You look at those, and then at who is fit to go. I only find the work.\"\n\nThen he unwraps your sword. You have not seen it since the Vale. He holds it out to you, and your hand will not close on it. You both look at the hand. Kirel hangs the sword over the fire, as if that was what he had brought it for. \"They go,\" he says. \"You stay, and you send them.\"\n\nThere is a road in the fire, and people going along the road, very small. You put your hand out, to feel how hot it is, and one of them stops, and looks up.", c: [
    ["\"Has it always done that?\"", "\"Solira saw it the night we came down,\" says Kirel. \"The road, and the people on it. It was gone when we carried you to bed.\" He is watching the one who looked up. \"If one of them is going under,\" he says, \"do that.\""],
    ["Take the chalk", "It is a long time since anybody handed you one. Your hand closes on it without any trouble. Kirel steps back from the board to make room, and watches the hand, as if it might write something else."]] },
  kirelBook: { title: "Write them down", text: "Kirel puts a book in front of you. He has ruled the lines himself. \"Everybody goes in here,\" he says. \"What they are good at. When they have learned something out there, you tell them what to work on next. That is what we are for.\" He turns the page. \"And whether they like us. The ones who do will ask for less. The ones who do not will stop going out, and one morning you will be a cup over.\"\n\nThe book has fallen open at the back. There is a question there already, in small letters.\n\nWhat did we kill?", c: [
    ["\"That is your hand.\"", "\"I cannot sleep,\" says Kirel. \"The song has given the thing teeth. You went in there alone, and you have never once told me that it had teeth.\" From the kitchen Aeris asks whether anybody wants the end of the loaf. He shuts the book."],
    ["Pick up the pen", "You hold it over the page for a good while. You write: small. Then you cross it out, and write that it had no shape of its own, and took ours. Kirel reads both of them upside down, and seems to be waiting for you to go on."]] },
  secondRank: { title: "The ink that does not wash out", text: "Kirel has a new sheet for the wall. He has carried it inside his shirt, so that it is dry and somewhat bent. \"They have put us on the list,\" he says. \"In the proper ink. We are a guild now, and not some people in a house.\" He puts three things on the table: a horseshoe, a spoon, and a bit of painted wood. \"So we should be good at something. Not at everything. I have seen houses that wanted to be good at everything.\"\n\nHe turns the horseshoe over. \"Lucan Verros will have read it by now. He reads that list as other people read who has died. I should think that he will come and look at you.\"", c: [
    ["Pin up the sheet", "It goes over the old one. You can still see the other names through it, if you hold a candle to the side. People stand in front of it all evening with their hands behind their backs."],
    ["\"What were we good at?\"", "He thinks about it properly. \"Coming back,\" says Kirel. Everybody at the table has stopped eating. He sees it, and picks up the spoon, and asks who wants soup."]] },
  pleaScar: { title: "What is left of it", text: "{hero} has been coming down late, when the hall is empty. Tonight you were on the stair. You saw how long it takes now, and they saw you see it. \"Tell them,\" says {hero}. \"At the table, all of it, so that nobody counts on me for what I have not got. I have tried to say it twice. Or say that you saw nothing, and I will go on.\"", c: [
    ["Tell the table", "You say it between the soup and the bread. Nobody looks up. The next time they go out, somebody is standing on {hero}'s bad side, and {hero} does not thank them for it."],
    ["\"I saw nothing.\"", "{hero} nods, and takes the stair again, both ways, faster. You hear the breath go in at the turn. Nobody else in the hall lifts their head."]] },
  pleaSong: { title: "The wrong verse", text: "There is a song about {hero} in Harl. It is a good one. It has everything in it that happened, but in the song the others run. \"They did not run,\" says {hero}. \"They sit across from me and hear it hummed. You know what a song does to people. Pay the singer to stop.\"", c: [
    ["Pay him to stop", "The singer is sorry, because it was going well. By the next market nobody in Harl can say what {hero} did. {hero} asks you once whether it is gone, and sleeps."],
    ["Let it be sung", "\"Then it is sung,\" says {hero}. People come up the road to see which one it is. The others have begun to leave a space on the bench, and {hero} sits in it."]] },
  pleaCold: { title: "Leave it in", text: "{hero} has moved their bed to the north wall, where the frost is. \"I am not afraid out there any more,\" they say. \"I know what is in me. I know where it goes.\" They put both hands flat on the table, so that you can see the nails. \"You will want to burn the dark out of me. I am asking you not to. Not this week, and not later.\"", c: [
    ["Give your word", "{hero} thanks you, and their breath does not show when they do. Somebody has already moved the bed next to theirs."],
    ["Burn it out tonight", "It takes two to hold them. {hero} says please the whole time, very quietly, and not in their own voice. In the morning they are warm, and they do not sit where you sit."]] },
  pleaBeside: { title: "Only one", text: "{hero} has waited until {other} is asleep. \"We said that neither of us would ask you this,\" they say. \"There will be a night when you can bring one of us home, and not two. When it comes, bring {other}. Do not look round to see what I think about it.\" Upstairs a board creaks. You both wait until it has stopped.", c: [
    ["\"I will bring {other}.\"", "{hero} shakes your hand, as if something had been sold. From then on they stand half a step in front. {other} has noticed, and has not been told why."],
    ["\"I will bring both.\"", "\"That is not an answer,\" says {hero}. \"That is what people say.\" In the morning they eat two bowls without a word, like somebody who has been left with the work."]] },
  pleaStone: { title: "While I can read it", text: "{hero} has been to the stonecutter, and has brought back a price. \"Ninety, with the name,\" they say. \"Where I was born you see your own stone before you go under it. Then it is only a place you have not been to yet. The dead who have none walk.\" They would like it in the yard, by the wall, where there is room for more.", c: [
    ["Pay for the stone", "It stands by the wall with snow on it. {hero} goes out and reads it, and comes in and eats. The others walk round by the gate now."],
    ["Not in this yard", "\"No,\" says {hero}. \"You have enough of them to look at.\" They fold the paper with the price on it, and keep it. After that they fight like somebody with nowhere to lie down."]] },
  pleaHearth: { title: "The bench", text: "{hero} says the evening words every night, toward Saint Orrin's, as they were taught. Last night somebody had moved the bench, and they said them toward the hearth. \"My hands were warm until morning,\" says {hero}. \"I do not know what I was talking to. I would like to do it again, and I would like you to say that I may.\"", c: [
    ["\"Say them where you like.\"", "That evening {hero} turns the bench round. The flames lean a little, the way they do when you come in."],
    ["\"Not to this fire.\"", "{hero} puts the bench back, and asks why you said it so quickly. You have no answer. They say the words to the wall. Their hands are cold again, and clean."]] },
  pleaDead: { title: "Nobody of that name", text: "Two men are at the gate with a lantern, asking for {hero} by a name you have not heard before. {hero} is standing behind the door with their boots in their hand. \"Tell them that I am dead,\" they say, very low. \"Tell them where. They will believe you.\" The men have taken their hats off. They are waiting in the snow, quite patiently.", c: [
    ["Say that {hero} is dead", "You tell them which bend of the river. The elder one asks whether it was quick, and you say that it was. {hero} does not come in for supper."],
    ["Open the door", "You stand beside {hero} while they ask. It is settled in the yard, and it takes a while. Afterwards {hero} sits down in the snow, and says the other name once more, to hear it."]] },
  pleaRoad: { title: "The spade", text: "{hero} has put a spade on the table. It is yours, from the shed, and they have cleaned it. \"Somebody has to be last on the road,\" they say. \"One night it will be me, and I do not mind that. I mind what gets up afterwards, and comes here with my face on.\" They turn the handle towards you. \"Come back for me, the same night. Or say that you will not, so that I know.\"", c: [
    ["Take the spade", "Two men and a mule will be kept ready from now on. {hero} watches you count out the money. The spade goes up by the door, and nobody asks whose it is."],
    ["\"I cannot promise that.\"", "\"No,\" says {hero}. \"I do not think that I would have believed you.\" They take it back to the shed. After that they fight as though there were nobody behind them."]] },
  pleaBlade: { title: "Who gets it", text: "{hero}'s weapon has a name now. \"They look at it, and then at me,\" says {hero}, \"and they are working out how long.\" They have laid it on the table between you. \"When I go, put it in with me. I do not want to be somebody that it came from.\"", c: [
    ["\"It goes where you go.\"", "{hero} picks it up again, and it sits differently in their hand, like something that is no longer lent. One of the others had already asked Mavren what it would take."],
    ["\"It will be needed.\"", "\"So am I,\" says {hero}, \"and nobody has said that I will be kept.\" They sleep with it on the side where the wall is."]] },
  pleaHome: { title: "What they came for", text: "There is a small bag on the bench, and it is {hero}'s. \"What I came here about is over,\" they say. \"I wake up, and there is nothing that I have to do before I die. I had forgotten that people live like that.\" They look round the hall, one table at a time. \"Let me go. Or tell me to stay, and I will, and it will be you that told me.\"", c: [
    ["Let them go", "All of them come out to the gate. {hero} is given bread, and looks round once. What they carried is on the bed, cleaned. \"If it gets as bad as they say,\" says {hero}, \"I will see it from there.\""],
    ["\"I need you here.\"", "\"All right,\" says {hero}. They unpack that evening, every single thing, and put the bag in the fire. They do not say good morning for some time."]] },
  agentCaught: { title: "A hat has come back", text: "The man whom Kirel sent to {rival} has not come back. His hat has. Somebody has pinned a note inside it, very politely worded, with a copy to the Crown. \"He was told not to use the stairs,\" says Kirel. He turns the hat round in his good hand. \"They want sixty for him. They say that he eats a lot.\"", c: [
    ["Pay them", "He is home by evening, on foot, without his boots. \"They were very nice about it,\" he says. He seems shaken. The others make room for him on the bench."],
    ["\"I have never seen that hat.\"", "\"No,\" says Kirel, after a while. \"Nor have I.\" He hangs it on the hook by the door all the same. Everybody who goes out has to go past it."]] },
  agentSpoiled: { title: "Something went wrong for them", text: "\"I hear that they have had some bad luck, at {rival},\" says Kirel. He is cutting an apple with one hand, which is worth watching. \"They had a job for the Crown. They went out on the right day to the wrong bridge. It was in writing. It was quite good writing.\"", c: [
    ["\"Does anybody know?\"", "\"Somebody always knows,\" says Kirel. \"But he would have to say how he had read their post.\" He gives you half of the apple."],
    ["\"What is that in your pocket?\"", "It is what they had on them for the toll. Kirel had hoped that you would not ask, and he had also hoped that you would. He puts it into the box."]] },
  agentLooked: { title: "In by the kitchen", text: "\"The woman I sent took them eggs,\" says Kirel. \"Nobody looks at who brings eggs.\" There is a sheet of paper on the table with little crosses on it: who stands where, at {rival}, who goes first, and who looks at whom before they do it. In one corner there is a drawing of a dog, with an arrow, and the word 'asleep'.", c: [
    ["Learn it by heart", "By evening you could walk through their hall in the dark. When you next meet them you will know which foot they start on."],
    ["Lay it out in the yard with chalk", "Yours take turns at being the others. They are rather good at it. Somebody has to be the dog."]] },
};
/** What the great ones have heard, from the fifth month on, and who they have heard it about. */
export const heard = {
  board: { after: "{foe} has heard of {who}: goes for {who} first, and {who} starts Fired up.", round: "{foe} has heard of {who}: leaves {who} for last, and {who} starts Fired up.", hollow: "{foe} remembers {who}: goes for {who} first, and {who} starts Fired up." },
  smart: { after: "Goes for {who}", round: "Leaves {who} for last" },
  line: {
    lampwright: "\"{who}. I have kept a place for you, beside the lamp.\"",
    daykeeper: "One of the strokes on the wall has {who}'s name beside it. It is today's.",
    chosen: "\"Which of you is {who}? They had me learn the name.\"",
    oldBearer: "He calls {who} by name, in the voice of somebody who has just been woken.",
    lucan: "\"{who},\" says Lucan. \"I told them all about you at Harl. I said, leave that one to me.\"",
    fourFaces: "The one with your face looks along the line, and stops at {who}.",
    choir: "They are humming. Then one of them puts {who}'s name to the tune.",
    her: "She smiles at {who}, as you would at somebody you had set a place for.",
    hollow: "{foe} looks at each of them in turn, and knows {who}.",
    ring: "\"That is {who},\" says somebody at the rope, and all of them look round.",
  },
};
/** Somebody you left at the bar. */
export const passed = {
  board: "{who} is with them. There was no bed for {who} here.",
  line: "\"You said no,\" says {who}. \"It is all right. They said yes.\"",
  back: "You sent {who} on from this stool once. Somebody else had a bed.",
  asks: "{who} has asked Kirel whether the bed is still free.",
};
/** What your people ask of you: what comes of an answer, and what they still say about it. */
export const plea = {
  then: "From then on: {what}.",
  rule: {
    cold: ["You can never burn it out of them again. The shrine can only keep it from growing."],
    song: ["Nobody out there will have heard of them.", "Everybody out there will have heard of them."],
    dead: ["Nobody out there will have heard of them."],
    road: ["If they die, the dark does not get them."],
    blade: ["Nobody else will carry the weapon. It is buried with them."],
    hearth: ["Saint Orrin's will hear of it, and think less of you."],
    home: ["They leave tonight. They will see the last night from there, and come."],
  } as Record<string, string[]>,
  mark: {
    scar: ["\"They all know. Nobody hands me what I would drop.\"", "\"You saw nothing. I have held you to that.\""],
    song: ["\"Nobody hums it any more. I listened.\"", "\"There is another verse now. I was not even there for that one.\""],
    cold: ["\"You gave your word. I still know that, most days.\"", "\"I am warm. You did not ask me whether I wanted to be.\""],
    beside: ["\"You said which one. I sleep better than I ought to.\"", "\"Both, you said. I am still waiting to hear how.\""],
    stone: ["\"I read it this morning. They have spelled it right.\"", "\"I still have the price. It will have gone up.\""],
    hearth: ["\"The fire listens. I have not told the others how I know.\"", "\"I say them to the wall. The wall is patient.\""],
    dead: ["\"I went past that bend of the river. I took my hat off.\"", "\"They only wanted to know why. Nobody had told them.\""],
    road: ["\"The spade is still on its nail. I look, when I go out.\"", "\"I have stopped looking behind me.\""],
    blade: ["\"The weapon is mine now. Before that I was only next.\"", "\"Somebody asked me again today how heavy it is.\""],
    home: ["{name} has come back up the road, with the same small bag.", "\"You told me to. I say that to myself on the stairs.\""],
  },
};
/** What they became, as far as it was your doing. No line about the living says "you": in some of the endings nobody remembers that there was one. */
export const became = {
  word: {
    scar: ["Wherever {name} sits down, somebody moves to the bad side. It is not talked about.", "Told somebody about it in the end, years late, as if it had happened that week."],
    song: ["There is no song about {name}. People who were there say that it took several of them.", "The song is still sung in Harl. It has {name} dying in it now, because it goes better."],
    cold: ["Does not own a coat. Dogs cross the road.", "Is cold in the winter like anybody else, and says so."],
    beside: ["The night when it could only be one of them never came. {other} was told about it in the spring, and did not speak until evening.", "Both, it had been said, and it was both."],
    stone: ["There is a stone by the wall of the yard with a name on it, and no year. {name} comes back to read it.", "Paid for the stone in the end. Nobody from the guild has been told where it stands."],
    hearth: ["Still says the evening words to a hearth, and leaves room on the bench.", "Says the evening words to a wall, wherever there is one. The wall has never answered."],
    dead: ["There is a stone at a bend of the river with another name on it. Two men come there once a year and take their hats off. {name} has stood behind them.", "Answers to both names now. Not many people use the other one."],
    road: ["The spade was not needed. {name} cleaned it, and put it back in the shed.", "Walks last on any road, and does not look behind."],
    blade: ["{name}'s weapon hangs over the bed now. Nobody else has held it.", "{name}'s weapon was needed, as had been said. It has not been mentioned since."],
    home: ["Went away once, with a small bag, and came back up the road for one night.", "Left in the spring with a new bag, and did not ask anybody first."],
  },
  alone: ["It was to have been {other} who lived. {name} has not asked anybody why it was not.", "It had been said that it would be both. {name} has not brought it up."],
  both: ["When the first snow comes, {name} and {other} are at the same table. Neither of them has ever written to say so.", "Ask for {name}, and people send you to {other}'s door.", "{name} and {other} took two houses side by side. One of them has never had a fire lit in it."],
  left: "Nobody sits on one side of {name}. People find that out, and move.",
  fire: ["Saw the thing go past that night, from {hill}, and put more wood on.", "Kept such a fire on {hill} that it left the road and went round.", "Came down from {hill} in the morning, black to the elbows, and asked who else was up."],
  raised: "Got up once, and has never been able to say what it was like to lie there.",
  unsettled: "There was something that {name} had meant to settle that winter. Nobody went along.",
  handed: "Can do one thing in a fight that nobody else does. Asked who taught it, {name} has to think.",
  blade: ["{Thing} hangs over the door. People ask to see it, and do not ask to hold it.", "{Thing} was {who}'s before. {name} says that first, to anybody who asks."],
  mark: {
    lastUp: "Cannot sit down in a room until somebody else has.",
    giantFeller: "Is asked how big it was, and says that it looked smaller afterwards.",
    held: "Does not step aside for carts.",
    tookIt: "Still walks on the outside, next to the road.",
    broughtBack: "Counts the people in a room before sitting down.",
    notAMark: "Has not a mark to show for it, and is not always believed.",
    limp: "The limp comes before the snow does. The neighbours go by it.",
    oneEye: "Sits where the good eye has the door.",
    badHand: "Does up every button with the one hand, and will not be helped.",
    cough: "The cough comes back every winter. So far it has gone again.",
  },
  grave: {
    scar1: "At the table somebody asked whether anyone had known how bad it had got. You did not look up.",
    stone0: "The stone by the wall was ready. It only wanted the year.",
    stone1: "The stonecutter's price was still in the pocket, folded small.",
    road0: "Two men and a mule went out the same night. {name} did not have to walk home.",
    road1: "Nobody had promised to go back for {name}. Somebody went.",
    blade0: "{name}'s weapon went into the ground too. Two people have asked where.",
    blade1: "{name} had asked to be buried with the weapon, and had been told that it would be needed.",
    beside0: "It is {other} who is left. That had been agreed.",
    beside1: "It had been said that it would be both.",
    home1: "There was no bag to put {name}'s things in. It had been burned.",
    unsettled: "There was something that {name} had meant to settle that winter. It is still out there.",
  },
  walks: {
    cold0: "{name} had asked for the dark to be left in. You had given your word.",
    road1: "{name} had asked for one thing, and had been told no.",
  },
  house: {
    sellsword: "There is a notch in the bar where somebody used to argue about pay. Nobody has planed it out.",
    deserter: "The coats by the door still hang with one sleeve out, so that they can be put on running.",
    sexton: "The row by the wall is straight, and square at the corners. Nobody since has dug one as well.",
    poacher: "There is still a snare hung in the rafters. Nobody takes it down.",
    witch: "Something grows by the back step that nobody planted. The goat leaves it alone.",
    lamplighter: "The lamp in the road window has a wick cut the way nobody cuts them now. It does not smoke.",
    fiddler: "There is a fiddle on a nail, with three strings. Now and then somebody tunes it.",
  },
};
