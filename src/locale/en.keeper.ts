/** You: the first night, who you were, and what you say to people in the evenings. */
export const opening = {
  night: "The last farm in the Vale, on the longest night of the year. The dark figure by the fire is you. The people here have sold a cow to hire you and your three friends. In the morning you will go up into the hills and kill the thing that lives there in the dark, and has been emptying the farms one by one.\n\nYour wife, Aeris, is at home. You told her that you were going after wolves. There have been wolves going past the window since dusk. They do not even look at the henhouse. They are running from something.",
  friends: "You have fought side by side with these three for years. You are the one who leads them. People call you the Flamebearers, and there is even a song about you.",
  /** Who is in the room with you: what they do, and what they are to you. */
  bond: {
    kirel: "Your closest friend. He fights with knives, says little, and never takes his eyes off the door.",
    braneth: "A dwarf and a cleric. He heals your wounds. His voice is loud, and his heart is soft.",
    solira: "An elf and a mage, seven hundred and fifty years old. When none of you knows the answer, you ask her.",
  },
  ask: "Tobias lives on this farm. He is ten, and he knows your whole song. \"Who were you before the song?\" he asks you. \"It does not say.\" Kirel looks at the ceiling. He has heard you answer this in a good many houses.",
  mirror: "Tobias is looking at you across the fire. Whom does he see? Choose your face, your people and your name.",
  held: "After the wolves came four people with your four faces. The last to fall is the one with yours. None of them bleeds. They drop like coats sliding off a nail. \"That thing sent them,\" says Solira. \"It shows us whatever we would least like to see.\"\n\nKirel is looking at his left arm. It has gone black to the shoulder. You get up to go to him, but your left leg gives way under you.",
  broke: "After the wolves came four people with your four faces. You are on your knees when the last of them falls. It does not bleed. It drops like a coat sliding off a nail. \"That thing sent them,\" says Solira. \"It shows us whatever we would least like to see.\"\n\nKirel is looking at his left arm. It has gone black to the shoulder. You get up to go to him, but your left leg gives way under you.",
  follow: "There are prints in the snow, going away from the farm. The four of you follow them to where the thing lives. No lamp will stay lit in there. You go in alone.\n\nIt is a good deal smaller than the song will say. You kill it. It is not even very difficult. Until it dies it looks at you as if you were late.",
  face: "Then somebody else is there, behind you. She comes in out of the snow, breathing hard, in a blue dress. She has your wife's face. \"{you}?\" she says.\n\nNot long ago they showed you your own face. You know that trick by now.",
  strike: "Strike",
  blank: "You do not remember much after that.\n\nYou remember kneeling. You remember your own voice, and how loud it was.",
  road: "Your friends bring you down from the hills on a wood sledge. Aeris had walked two days in the snow to find you, and she has hold of your arm. Her hand is warm. Kirel comes last, with earth on his arms to the elbows.\n\nThere are thirteen stars burning in the sky, one for each month of the year. Before it is light somebody has counted them, and is counting them again.",
  aeris: "Four winters later, an inn at Harl. You have your bad leg up on the other stool. \"That is the one from the song,\" says somebody. \"It is not,\" says somebody else. \"The one in the song had two good legs.\"\n\nA hand on your shoulder. It is Aeris, in her blue dress. \"{you},\" she says. \"Come home. Kirel is coming to supper.\"",
  dinner: "Kirel has got thin, and he keeps his left hand under the table. He has moved his chair so that he can see the whole room, and Aeris in it. \"Young people still go up the road to the Vale,\" he says. \"They go singing our song. I want to open a guild, and teach them. I cannot do this without you.\"\n\nAeris turns your hand over and looks at the burn, which has not closed in four years. \"You have not slept since,\" she says. \"You may as well be awake for something.\"",
  title: "The farm in the Vale", fight: "Before you have finished answering, the wolves are in the yard.",
  answer: "Answer Tobias", more: "That is me", back: "Change my answer", name: "Your name", someone: "Random", closer: "Choose my face and name",
  gift: "What you bring:", unnamed: "Kael", before: "{part}, back", after: "{part}, on", you: "You",
};
export const face = { race: "People", fem: "Build", skin: "Skin", hair: "Hair", style: "Cut", beard: "Beard", brow: "Brow", eyes: "Eyes", mark: "Mark", garb: "Coat" };
/** What you say, who you were, how you fight, and what it is worth to a house (when that is not only a number). */
export const origin: Record<string, { name: string; said: string; was: string; style: string; gift?: string }> = {
  deserter: { name: "Deserter", said: "\"A soldier. Until I left.\"", was: "You left your post on a wall the night before it fell. You kept the halberd.", style: "Keeps them at arm's length. Strikes two tiles away, hooks people in, and throws them back out." },
  sexton: { name: "Sexton", said: "\"I dug the graves.\"", was: "In the year of the cough you buried half a county, and were paid by the head.", style: "Works the ground. Opens pits, raises stones, and shoves people into both.", gift: "Nobody of yours who dies gets up again as one of the Hollow" },
  poacher: { name: "Poacher", said: "\"I took what was not mine.\"", was: "Deer, mostly. You can lie in snow for a day, and you have never needed a second arrow.", style: "Stands far back. Pins one, snares the next, and is gone before the third." },
  witch: { name: "Hedge witch", said: "\"They had a word for me.\"", was: "You lived past the last farm. They came to you at night, and crossed the road by day.", style: "Sets the ground on fire, and grows thorns on the rest. Nobody walks where they want to.", gift: "An ember in your hand burns out half as much corruption again" },
  lamplighter: { name: "Lamplighter", said: "\"I lit the lamps.\"", was: "Nine hundred steps, every evening, in a town that is not there now.", style: "Keeps people on their feet. Mends them, and sets down lamps that go on mending.", gift: "Your hearth holds one more ember" },
  fiddler: { name: "Fiddler", said: "\"I played at weddings.\"", was: "And afterwards at funerals. You can tell when a room is about to turn.", style: "Gives others another turn. One more verse, and whoever hits hardest does it twice.", gift: "People are slower to leave a house with music in it. Loyalty rises every night" },
  sellsword: { name: "Sellsword", said: "\"I was for hire. I had a big sword.\"", was: "You left your father's smithy with a sword that was too long for you. After some years it was not.", style: "Stands in front and swings wide. Catches three at a time, and gets everybody else moving." },
};
/** What you still have, one of two at 4, at 8 and at 12. */
export const still = {
  way: ["I know a shorter way", "You may go on jobs two days away, and with you they take one."],
  tell: ["Sit down and tell it", "Whoever goes without you learns as much as if you had gone."],
  seen: ["I have seen this before", "When you are there, the strongest common foe loses the first turn. If there are only great ones, the strongest is Weakened for that turn instead."],
  listen: ["Listen to me first", "To go into a fight another way, whoever goes first needs three points less, even if you are not with them."],
  now: ["I will not wait", "Your last move is ready in the first round, instead of the third."],
  hand: ["Hand it on", "On an evening, one person learns {move} from you, and keeps it. You can do this once."],
};
export const chat = {
  you: "You", ask: { mood: "How are you holding up?", aeris: "What do you make of Aeris?", teach: "Show me how you do that", hand: "Let me show you something", sit: "Stay a while", book: "Look them up in the book" },
  sitTip: "In the evening. They trust you more for it, and in their next fight the first blow against them does not land.",
  sitTell: "After a few evenings they may tell you why they came.",
  sitDone: "You have sat up with somebody tonight already.", handTip: "They learn {move}, and keep it. You can do this once.", handed: "They have it on the third try. It took you nine. You do not say so.", teachTip: "{move}. You can keep one of these at a time.", teachHave: "You can do this now: {move}.", teachWait: "They would have to trust you more. Loyalty {n} of {of}.",
  bye: "Leave them to it",
  friend: { goal: "What needs doing?", work: "How is the work?", night: "What do you remember of that night?", kirel: "What do you make of Kirel?", better: "What would you need, to do it better?" },
  ofAeris: "You ask what they make of Aeris.", ofFear: "You ask what they are afraid of.",
  stranger: { aeris: "\"She brought me my cup before I had asked,\" they say. \"I have not seen her have one herself. Have you?\"", fear: "You ask what they fear. They laugh, and look at the window. \"The usual,\" they say. \"Only louder now.\"" },
  sat: [
    "You stay until the fire is low. Not much is said. It is easier to get up afterwards than it was to sit down.",
    "They tell you about a dog they had. It takes most of the evening. You would not have missed it.",
    "You mend something each, and do not look up. At some point you both notice that it has got late.",
    "They fall asleep before you do. You put a blanket over them, and stay where you are, and listen to the door.",
  ],
  mood: {
    fine: ["\"Well enough,\" they say, and sound surprised by it.", "\"Fed. Warm on one side.\" They turn round, to do the other."],
    new: ["\"I am still finding out which stair creaks,\" they say. \"Give me a day or two.\""],
    hurt: ["\"It will do,\" they say, and move so that you cannot see the bandage."],
    restless: ["\"I have learned every stair in this house,\" they say. \"Ask me one.\"", "They have sharpened it until there is less of it. \"Tomorrow, then?\" they say."],
    unhappy: ["They look at the fire and not at you. \"I have been thinking about where I would go,\" they say. \"That is all it is. Thinking.\""],
    corrupt: ["They wait a little too long before they answer. \"I am sorry,\" they say. \"I thought that you had already asked me that.\""],
    happy: ["\"I slept,\" they say, as though it were news. \"All the way through. When did that last happen to anyone here?\""],
    grief: ["\"I keep counting the table,\" they say. \"I know what the number is. I only keep counting it.\""],
  },
};
type C = [string, string];
/** What only you would think of, because of what you were. Lines up with ORIGIN_CHOICES in content/events.ts. */
export const originLines: Record<string, C[]> = {
  dice: [["You know a shaved die by the sound of it", "You pick it out of the cup and put it on the table between them. Nobody had known. It had come with the house. They play on with the other one until late, for buttons, and much more happily."]],
  brawl: [["Pick up the fiddle", "You play the thing that everybody's mother sang. You play it badly, on purpose. By the second verse {hero} has let go of the collar in order to tell you what the words are."]],
  minstrel: [["Take down your own fiddle", "He finds the key, and you find the verse. It is not finished when you stop, but there is more of it than there was. He will not take money for it. All down the road, for weeks, people hum the part that is yours."]],
  peddler: [["Sell him your furs", "He runs them through his hands the wrong way, and then the right way, and pays without a word. He knows whose woods they came out of. So do you. It does not matter now."]],
  orphan: [["Teach the child to set a snare", "It takes one morning. By evening there is a rabbit on the step, and the child is standing beside it, trying not to look at anyone. After that there is one most days. The bread stops going missing."]],
  fever: [["Boil the bark yourself", "There is a smell that you had thought you were done with. {hero} drinks it, and swears, and sleeps. In the morning the edges of the wound are pink. Somebody has crossed the kitchen to thank you. In daylight, too."]],
  nightmare: [["Answer for them", "You put your mouth to the frost and tell it that {hero} is not coming out tonight. You use the words that you used to use. The wind gets up again. {hero} asks you, quite in their own voice, what they are doing out of bed."], ["Stand a lamp against the wall", "You trim it the way you were taught, so that it does not smoke. The frost draws back from the stones in a ring. {hero} watches it, and then watches you, and then goes to bed. You leave it burning."]],
  taxman: [["Stand at attention", "You bring your heels together, and one of the two guards does the same before he can stop himself. He looks at your boots. Then he says something quietly to the tax man, who finds that he had the wrong page. \"Regiment of the wall,\" says the guard, going. \"We thought that you were all dead.\""]],
  prophet: [["Ask her who the pebbles are for", "They are from graves. You had known it as soon as you saw how she held them. You talk about frost, and depth, and how long a name lasts in soft stone. Before she goes she gives you one pebble. The fire burns up when you put it on the hearth."]],
  firstGrave: [["Fill it in yourself", "They offer to help, and you let them hold the lamp. You put the earth back, one spade after another, and make the top level. It is the one thing that you know how to do for anybody. When you come in, somebody has filled your own cup."]],
  towerLog: [["Light the tower lamp", "It has not been lit since the watchman went. You climb up with oil, and do what you did every evening. From the yard they say that you can see the whole road by it, white and empty, down as far as the bend."]],
  laidToRest: [["Say all the words", "Most people know the beginning. You know the rest. It takes some time, and nobody shifts their feet. When you have finished, {hero} has gone, and the place where it happened is only a place."]],
  raid: [["You have stood on a wall before. Place them", "You put the heavy ones in the gap and the quick ones behind, and tell each of them the one thing that they have to do. You can hear your old sergeant in it. This time you do not leave."], ["Go out by the woodshed", "You lie in the snow until they are past you, all of them, looking at the door. Then you stand up behind them. It is very like hunting deer. They even turn their heads in the same way."]],
  darkHand: [["You have a word for it too", "You take the hand out of the fire and say the old words over it, as you did for farmers' wives. They never did much. Now the black runs out between {hero}'s fingers and across the hearthstone, and into your boot. Braneth watches it go. \"That does not work,\" he says. \"That has never worked.\""]],
  raise: [["Tell {hero} what you were paid, the year you turned back", "It was very good money. You tell {hero} the sum, and then the names of the people it had been meant to be shared with. It is quiet for a bit. \"I only wanted to be asked,\" says {hero}."]],
  wolfsLetter: [["You have had letters like that. Read out the back of it", "There is always something on the back, in small writing. This one says who pays for the horse, and who pays for the burial. {hero} reads it twice. \"I had thought that was a pattern,\" says {hero}, and drops it in the fire."]],
  bridge: [["You have crossed worse, with a cart. Go first", "You take off your boots and hang them round your neck, and put the sword across you, so that it would catch on the beams. They do exactly as you do. On the far side they are all talking at once, and somebody asks what became of the cart."]],
  toll: [["Give them an order", "\"Who is the officer here?\" you say. They look at each other, and then, one after another, at their boots. They were a watch once. They were told the relief would come in the morning. That was eleven weeks ago. They wind in the chain, and give the purses back, and the eldest asks if he may stand down."], ["Put the sword on the table", "It takes up most of the table. Nobody draws anything. You ask what they are paid, and tell them what you would have asked for, and by the end of it they are quite angry, though not with you. You leave with their purse. They seem to think that it is a fair price for the advice."]],
  campfire: [["Play them something quiet", "You keep it low, so that it does not carry. {other} stops feeding the fire, and only listens. Afterwards nobody says that it was good. They have all moved a little closer together, that is all."]],
  shrine: [["Trim the wick, and fill the lamp", "You have your own oil. You always have your own oil. The flame stands up straight, and for as long as you can still see it behind you, nobody on the road looks over their shoulder."]],
  mushrooms: [["You know which these are", "You break one and taste the edge. Then you fill your hat. Birds will not touch them, and that is how people come to be afraid of them. By evening every cut in the party has closed. Nobody asks you about the shape that they were growing in."]],
  dTrap: [["You have set worse than this", "It is a good trap, and you take your time over it. You find the cord behind the leg of the table, where you would have put it yourself. The silver goes into the bag. You leave the bread."]],
  dRunes: [["Hold the lamp low, and to one side", "Light along a wall shows what light in front of it does not. Under the answers there are older answers. They all say no. The question had been rubbed out and written again, each time, by the same hand."]],
  dGhost: [["Sit down, and ask who was first", "They all begin to tell you at once. You listen in order, oldest first, which is how it ought to be done. When each of them has finished there is one fewer against the wall. They have left their packs. They would like you to have them."]],
};
