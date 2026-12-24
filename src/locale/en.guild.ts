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
  home: ["Brings them home", "Nobody who goes down is left there. A quarter less gold: they drop what is heavy."],
  on: ["Does not stop", "A third more gold. Everybody comes back the worse for it."],
  alone: ["Walks ahead", "Now and then there is something extra. Nobody gets to know anybody."],
  unknown: "You have not seen {name} lead anybody yet.",
};
export const led = {
  home: { win: "{name} turned them round as soon as it was done. Everybody is here. Some of the gold is not.", loss: "{name} would not leave anybody. It took all night." },
  on: { win: "{name} did not stop when it was done. They are all limping, and the purse is heavy.", loss: "{name} gave the word to go on, and then gave it again." },
  alone: { found: "{name} came in by the other door, with something that nobody had asked about.", quiet: "{name} walked a hundred steps ahead the whole way. Nobody talked." },
};
export const agent = {
  look: ["Have somebody look", "If it goes well you meet them better prepared in the ring at Harl, and once Kirel is silver, somebody of theirs may be willing to change houses."],
  spoil: ["Have something go wrong", "If it goes well they lose renown. If it does not, you do, and the Crown hears about it."],
  odds: "{n}% that it goes well. Costs {cost} gold.", wait: "Kirel's people are busy for {n} more {n|day|days}.",
  hint: "Kirel knows people who will look into another house for you, or do it some harm.", out: "Somebody is on the way there. You will hear in the morning.",
  over: "Has worn the colours of {rival} until last week, and has cut the badge off with a kitchen knife. You can see where it was. \"I would like to be asked nothing about it,\" they say, \"and to start tomorrow.\"",
};
export const ui = {
  doing: { idle: "At home", out: "Away", rest: "Mending", train: "In the yard" },
  standing: ["Has had enough", "Restless", "Content", "Devoted"],
  standingTip: ["Will not go out for you, and asks for 15% more.", "Asks for 15% more than was agreed.", "Works for what was agreed.", "Asks for 10% less than was agreed."],
  enough: "No more than three of each level's five may go into one thing.",
  yard: "The yard", yardPlaces: "{n} {n|place|places} free", yardFull: "The yard has nothing more for them until they go up a level.", yardTip: "+{n} for every {nights} nights at home. Whoever trains also learns more. Not while they are hurt or away.",
  short: { str: "Str", dex: "Dex", con: "Con", int: "Int", fai: "Fai", cha: "Cha" },
  month: "Month {n}", monthDay: "night {n} of 6",
  potionTip: "Braneth's bottles. In a fight one gives somebody back {n}% of their health, and nobody loses a turn. He makes one every fourth day, and there is room for three.",
  drilled: "{who}: +{n} {stat}, out of the yard.", brewed: "Braneth has put another bottle on the shelf.",
  owed: "What killed {name} has been seen.",
  stained: "{who} has the dark in their hands, and has not once left the house.",
  kirelPays: "Hire. It is paid for",
  loyalTip: "At zero they pack and leave. Wins, evenings with you and a good bar raise it. Nights with nothing to do wear it away.",
  restless: "{n} nights at home", lantern: "Who carries the lantern?", tidy: "Let them see to it", tidyTip: "Everybody works on what their trade needs, and takes the best there is in the chest. Skills and paths stay yours to choose.", sellRest: "Mavren sells the {count} that nobody would wear, for {n}", orrin: "He was raised to be a month. He folds his blanket square every morning, and asks whom he should give it back to.",
  taintTip: "For every 10 they have 2 more of what they are best at, and 1 less Constitution. It grows by one a day until something is done about it. From 40 they sometimes hit friends, and Saint Orrin's takes it badly from 50. At 100 they walk out into the dark, and come back as something else.",
};
export const outcome = {
  great: "Beautifully done", greatWhy: "Nobody went down, and there is hardly a scratch on them. People will talk: more renown, and more gold.",
  ruin: "A disaster", ruinWhy: "Every one of them went down. People will talk about that as well.",
};
export const drink = ["Bottle", "Gives one of yours {n}% of their health back and clears poison. One a round. Costs no ember and no turn."];
export const door = ["The guild itself", "In the hall, press R. Every level gives you something to choose, and what you have won hangs over the fire."];
export const beacons = {
  title: "Fires on the hills", lit: "{n} of twelve lit",
  tip: "Twelve hills from the Vale down to Harl, two to a country. Send people to stand on one until the fire has caught. When both are lit, nothing more creeps into that country, and it can be seen again when you fight there. Whatever comes on the last night has to come past every one of them first.",
};

export const guildEvents: Record<string, Scene> = {
  firstFire: { title: "It takes", text: "You put the ember down in the grate and look round for the wood. By the time that you have looked back, the fire is up. The room comes out of the dark a piece at a time: a bar, a long table, a stair, a good deal of dust. Aeris has already found a cloth. \"It has been waiting for somebody,\" she says.\n\nKirel nails a sheet of paper to the wall, one-handed. There are four guilds on it. \"You go up by doing what others will not,\" he says. \"We start under the bottom.\" He nods at the long table. \"{first} and {second} came up behind us. There are three more at the bar, and I have paid for one.\" He pulls out a chair, and turns it, so that it faces the room.", c: [
    ["\"Which would you take?\"", "\"The one who looks at you when they talk,\" says Kirel. He is not looking at you when he says it. He is looking at Aeris, who is wiping down the bar and singing something, not quite to the end."],
    ["Warm your hands", "It is a good fire. It leans towards you a little, as if you had said something quietly. The wood is still stacked by the door, where they left it four years ago. Nobody has touched it."]] },
  theBoard: { title: "What there is to do", text: "Kirel chalks one line on the board by the wall. His letters are very small. \"The marsh, a day from here,\" he says. \"Goblins have come down out of the Vale. The village pays to have the road clear.\" He taps the line three times. \"How far it is. How hard it is. What it pays. You look at those, and then at who is fit to go. I only find the work.\"\n\nHe looks at your leg. \"You could sit by the fire,\" he says. \"The night we came down, Solira saw the road in our fire, and the people on it. It was gone when we carried you to bed.\"", c: [
    ["Look into it", "There is a road in it, and people going along the road, very small. You put your hand out, to feel how hot it is, and one of them stops and looks up. \"If one of them is going under,\" says Kirel, \"do that.\""],
    ["Take the chalk", "It is a long time since anybody handed you one. Kirel steps back from the board to make room, and watches your hand, as if it might write something else."]] },
  kirelBook: { title: "Write them down", text: "Kirel puts a book in front of you. He has ruled the lines himself. \"Everybody goes in here,\" he says. \"What they are good at. When they have learned something out there, you tell them what to work on next. That is what we are for.\" He turns the page. \"And whether they like us. The ones who do will ask for less. The ones who do not will stop going out, and one morning you will be a cup over.\"\n\nThe book has fallen open at the back. There is a question there already, in small letters.\n\nWhat did we kill?", c: [
    ["\"That is your hand.\"", "\"I cannot sleep,\" says Kirel. \"The song has given it teeth. You went in there alone, and you have never once told me that it had teeth.\" From the kitchen Aeris asks whether anybody wants the end of the loaf. He shuts the book."],
    ["Pick up the pen", "You hold it over the page for a good while. You write: small. Then you cross it out, and write that it had no shape of its own, and took ours. Kirel reads both of them upside down, and seems to be waiting for you to go on."]] },
  secondRank: { title: "The ink that does not wash out", text: "Kirel has a new sheet for the wall. He has carried it inside his shirt, so that it is dry and somewhat bent. \"They have put us on the list,\" he says. \"In the proper ink. We are a guild now, and not some people in a house.\" He puts three things on the table: a horseshoe, a spoon, and a bit of painted wood. \"So we should be good at something. Not at everything. I have seen houses that wanted to be good at everything.\"\n\nHe turns the horseshoe over. \"Lucan Verros will have read it by now. He reads that list as other people read who has died. I should think that he will come and look at you.\"", c: [
    ["Pin up the sheet", "It goes over the old one. You can still see the other names through it, if you hold a candle to the side. People stand in front of it all evening with their hands behind their backs."],
    ["\"What were we good at?\"", "He thinks about it properly. \"Coming back,\" says Kirel. Everybody at the table has stopped eating. He sees it, and picks up the spoon, and asks who wants soup."]] },
  agentCaught: { title: "A hat has come back", text: "Kirel's man has not come back from {rival}. His hat has. Somebody has pinned a note inside it, very politely worded, with a copy to the Crown. \"He was told not to use the stairs,\" says Kirel. He turns the hat round in his good hand. \"They want sixty for him. They say that he eats a lot.\"", c: [
    ["Pay them", "He is home by evening, on foot, without his boots. \"They were very nice about it,\" he says. He seems shaken. The others make room for him on the bench."],
    ["\"I have never seen that hat.\"", "\"No,\" says Kirel, after a while. \"Nor have I.\" He hangs it on the hook by the door all the same. Everybody who goes out has to go past it."]] },
  agentSpoiled: { title: "Something went wrong for them", text: "\"I hear that they have had some bad luck, at {rival},\" says Kirel. He is cutting an apple with one hand, which is worth watching. \"They had a job for the Crown. They went out on the right day to the wrong bridge. It was in writing. It was quite good writing.\"", c: [
    ["\"Does anybody know?\"", "\"Somebody always knows,\" says Kirel. \"But he would have to say how he had read their post.\" He gives you half of the apple."],
    ["\"What is that in your pocket?\"", "It is what they had on them for the toll. Kirel had hoped that you would not ask, and he had also hoped that you would. He puts it into the box."]] },
  agentLooked: { title: "In by the kitchen", text: "\"She took them eggs,\" says Kirel. \"Nobody looks at who brings eggs.\" There is a sheet of paper on the table with little crosses on it: who stands where, at {rival}, who goes first, and who looks at whom before they do it. In one corner there is a drawing of a dog, with an arrow, and the word 'asleep'.", c: [
    ["Learn it by heart", "By evening you could walk through their hall in the dark. When you next meet them you will know which foot they start on."],
    ["Lay it out in the yard with chalk", "Yours take turns at being the others. They are rather good at it. Somebody has to be the dog."]] },
};
/** What the great ones have heard, from the fifth month on, and who they have heard it about. */
export const heard = {
  board: { after: "{foe} has heard of {who}: goes for {who} first, and {who} starts Roused.", round: "{foe} has heard of {who}: leaves {who} for last, and {who} starts Roused.", hollow: "{foe} remembers {who}: goes for {who} first, and {who} starts Roused." },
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
  asks: "{who} has asked Kirel whether the bed is still free.",
};
