import type { events } from "./en.events";

/** The guild as a guild: what it learns, what hangs on its wall, whom it watches, and the year after the last night. */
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
  month: "Month {n}", monthDay: "day {n} of 9", monthEnd: "The end of month {n}. The Crown pays, and counts.",
  potionTip: "Braneth's bottles. In a fight one gives somebody back {n}% of their health, and nobody loses a turn. He makes one every fourth day, and there is room for three.",
  drilled: "{who}: +{n} {stat}, out of the yard.", brewed: "Braneth has put another bottle on the shelf.",
  kirelPays: "Hire. It is paid for",
  loyalTip: "At zero they pack and leave. Pay, wins and a good bar raise it.",
  taintTip: "For every 10 they have 2 more of what they are best at, and 1 less Constitution. It grows by one a day until something is done about it. From 40 they sometimes hit friends, and Saint Orrin's takes it badly from 50. At 100 they walk out into the dark, and come back as something else.",
};
export const outcome = {
  great: "Beautifully done", greatWhy: "Nobody went down, and there is hardly a scratch on them. People will talk: more renown, and more gold.",
  ruin: "A disaster", ruinWhy: "Every one of them went down. People will talk about that as well.",
};
export const drink = ["Bottle", "Gives one of yours {n}% of their health back and clears poison. One a round. Costs no ember and no turn."];
export const door = ["The guild itself", "In the hall, press R. Every level gives you something to choose, and what you have won hangs over the fire."];
export const goal = {
  month: "This month's work is on the board. The rest can wait. It cannot.",
  after: "The year goes on. There is a ring every month, and the Crown counts at the end of each. The other houses can be lit again: press G. See out the thirteenth month.",
};
export const year = ["Thirteen months", "The Crown sends its list, as it does every year. {guild} is at number {place}, with {quests} jobs against its name. From the roof Kirel counts the windows with a light in them. There are {lit}. Down in the yard somebody whom you taught is teaching somebody else where to put their feet. You sit down on the step, with the leg out in front of you, and watch them get it wrong."];
export const hearth = {
  lit: "{n} of forty lit", light: "Open the next house, {n}",
  tip: "The others are still standing, with the table laid. It takes wood, a door, and somebody who will sit by it. Each one brings {n} renown, and the road between them is quieter.",
};
export const carryOnButton = "Keep the guild open";

export const guildEvents: Record<string, Scene> = {
  marraFire: { title: "Someone was already here", text: "The wood catches. The room comes up out of the dark a piece at a time: a bar, a long table, a door. \"There was nobody,\" says Kirel. A woman is standing by the door with a ring of keys. \"Good,\" she says, as if you were late. \"I'm Marra. I come with the house. There are thirty-six notches in that post. On the last night something will knock, and there has to be a fire.\" \"That is over,\" says Kirel. \"We finished it.\" Marra looks at your leg, and not at him.\n\nKirel nails a sheet of paper to the wall, one-handed. There are four guilds on it. \"You go up by doing what others will not,\" he says. \"We start under the bottom.\" He nods at the long table. \"{first} and {second} came up behind us. There are three more at the bar, and I have paid for one.\"", c: [
    ["Ask the woman how long she has been here", "\"Since last week,\" says Marra. The dust on the keys is thicker than that. Kirel is looking at the dust as well."],
    ["Go and look at them", "\"Take the one who looks at you when they talk,\" says Kirel. Marra does not sit until you have your back to her."]] },
  marraBoard: { title: "What the house burns", text: "Kirel chalks one line on the board by the wall. His letters are very small. \"The marsh, a day from here,\" he says. \"Goblins have been helping themselves to our firewood. The village pays to have the road clear.\" He taps the line three times. \"How far it is. How hard it is. What it pays. You look at those, and then at who is fit to go. I only find the work. They want their wages every night, whether there was work or not, and they will wait three nights for them, and no longer.\"\n\nMarra carries in what is left of the wood. It does not take her long. \"They carry the swords,\" she says, \"and you carry this.\"", c: [
    ["\"What can I do from here?\"", "\"Look into it while they fight,\" says Marra, nodding at the hearth. \"If one of them is going under, reach. It costs you an ember. It always costs something.\" Kirel has stopped writing."],
    ["Take the chalk", "It is a long time since anybody handed you one. Kirel steps back from the board to make room. Marra puts the wood down. Her left hand is burned across the palm, an old burn, in the shape of something she had held."]] },
  marraBook: { title: "Write them down", text: "Kirel puts a book in front of you. It was in the kitchen drawer. The first pages have been cut out, neatly, with a small knife. \"Everybody goes in here,\" he says. \"What they are good at. When they have learned something out there, you tell them what to work on next. That is what we are for.\" He turns the page. \"And whether they like us. The ones who do will ask for less. The ones who do not will stop going out, and one morning you will be a cup over.\"\n\nThe book has fallen open at the back. Somebody has already written a question there.\n\nWho put out the thirty-nine hearths?", c: [
    ["\"What do you think?\"", "\"I think that we finished it,\" says Kirel. \"I think that everyone who worked it out did it too late,\" says Marra, from the other end of the room. Neither of them looks at the other."],
    ["Pick up the pen", "The ink is fresh. Kirel says that it was not him. Marra is looking at the fire."]] },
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
  carryOn: { title: "The morning after that", text: "The post by the door has no more notches in it. Somebody has run a thumb down it, all the way, to be sure. It has stopped snowing. There is bread, and nobody has been told to get up.\n\nKirel has wiped the board clean, and is standing in front of it with the chalk. \"I had not planned any further,\" he says. He sounds as if he had caught himself out. \"There are nine more months in the year. There are thirty-nine houses down that road with the table laid. Everybody who can hold a sword will ask us for more, now. And there were two of them at the gate this morning, with one sword, asking whether this is where you learn it.\"", c: [
    ["\"This is where you learn it.\"", "He goes to let them in. You hear him tell them about the stair. When you come down they are sitting very straight, with their hands on the table, looking at your leg, and trying to look at something else."],
    ["Take the chalk", "You write the first line yourself. It is crooked, and it can be read from the door. Somebody behind you says that they will take that one. Then somebody else does."]] },
  monthsWork: { title: "This month's work", text: "Kirel puts one sheet on the board, by itself, and moves the others away from it. \"There is always somebody,\" he says. \"You put one down, and the name lies about in the road until somebody picks it up.\" He taps the old name. The one who wears it now has the old hall as well, and new friends. \"They will have heard what we did to the last one. So they will have thought about it.\"", c: [
    ["\"Then we should think about it too.\"", "\"By the end of the month,\" says Kirel. \"That is when people stop saying that somebody ought to do something, and begin to say who did not.\""],
    ["Tell the hall how you did it the last time", "You use the salt, and the spoons. It takes the whole evening. Somebody asks what you would do if the spoon went left. You had never thought about that."]] },
};
