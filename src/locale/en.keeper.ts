/** You: the first night, who you were, and what you say to people in the evenings. */
export const opening = {
  night: "The thirty-ninth house on the road, on the longest night of the year. Fourteen people live here. Their keeper died in the autumn, and they have sold a cow to pay for you. You are the Flamebearers. There is a song about you.\n\nThe wood is stacked. The bar is on its hooks. This morning you mended the front step, though nobody had asked you to.",
  wolves: "Since dusk the wolves have been going past the window. They do not look at the house. They are not hunting. They are running from something, and it is behind them on the road.\n\nBy the door, Kirel has stopped counting them.",
  ask: "Tobias does the lamps. He is seventeen, he knows the whole song, and tonight he has filled your lamp three times. \"It does not say what you were,\" he says. \"Before there was a song.\" Kirel looks at the ceiling. He has heard you answer this in a good many houses.",
  mirror: "What does the boy see, across the fire?",
  shutters: "\"That isn't in it,\" says Tobias. You can see him looking for the rhyme. Braneth, who had been asleep, sits up. The flame on Solira's staff leans towards the window, and there is no draught. Then the shutters come in.",
  held: "The last of them to fall is the one with your face. None of them bleeds. They fold up, like coats sliding off a hook, and there is nothing on the floor but the wet.\n\nKirel is looking at his left arm. It is black to the shoulder, and it does not move when he asks it to. You get up to go to him, and your leg does not come with you.",
  broke: "You are on your knees when the last of them falls, and you do not see who did it. It does not bleed. It folds up, like a coat sliding off a hook, and there is nothing on the floor but the wet.\n\nKirel is looking at his left arm. It is black to the shoulder, and it does not move when he asks it to. You get up to go to him, and your leg does not come with you.",
  sledge: "Kirel will not wake. \"It is only cold,\" says Braneth. He says it three times, to three different people. They take Kirel down on the wood sledge, with Solira's blue flame in front. Somebody has to sit out the night with the fourteen, so you do. You cannot walk, and it is over. You tell them all that it is over.\n\nYou watch the light as far as the bend.",
  knock: "Three knocks. They are slow, and evenly spaced.\n\nNobody moves. Then a voice, on the other side of the wood, no louder than it needs to be. It is a woman's voice. She sounds tired, and well brought up.",
  her: "\"I am sorry, it is so late. I saw your light. Have you seen her?\"",
  think: "She does not say who. It makes no difference. You have already thought of someone.",
  blank: "You do not remember what you did then.",
  road: [
    "There were forty hearths on this road once. Each winter, on that one night, something knocks at a door, and in the morning there is one fewer.",
    "That winter it was the thirty-ninth. The wood was stacked. There was soup on the table. The bar had been lifted from the inside.",
    "You remember the knock. You remember walking down the road, alone, with one ember in your hands, and that it burned. Your friends found you at noon. They did not ask, and you did not say.",
    "That was four winters ago. The song has a new verse now, in which you kill it. Nothing has knocked since, so people suppose that it is true.",
  ],
  inn: "An inn at Harl, in the autumn, late. The bad leg is up on the other stool. \"That is the one from the song,\" somebody says behind you. \"It is not,\" says somebody else. \"The one in the song had two good legs.\"\n\n\"Drink up, the pair of you,\" says the innkeeper, \"or go and say it outside.\"",
  aeris: "There is a hand on your shoulder, and a blue sleeve. Aeris has the lute on her back already. She married you before there was a song, and she has never once sung it at home.\n\n\"{you},\" she says. \"That is enough for tonight. Come on. Let us go home.\"",
  letter: "There is a letter under your door. It has been written with the wrong hand, and it takes you a while.\n\n\"I am coming to dinner. Make the stew. K.\"",
  dinner: "Kirel has got thin. He eats with his right hand, and keeps the other one under the table, where he thinks that you have not seen it. You talk about the bridge at Low Sallow. You talk about Braneth and the goose. Nobody talks about the thirty-ninth.",
  offer: "\"They go up that road every spring,\" says Kirel. \"Children. They have their father's sword, and our song, and most of them do not come down again. There is one house left up there. The fortieth. It is cheap, and you know why.\" He puts his cup down. \"I want to open a guild in it, and teach them. Nobody would come for me. They would come for you.\"",
  hand: "You look at your leg. Nobody says anything. Then Aeris takes your hand, and turns it over, and looks at the burn.\n\n\"You have not slept a night through in four years,\" she says. \"You may as well be awake for something.\"",
  buy: "It takes all the money that there is. The man who sells it to you will not come further than the gate.\n\nThe fortieth house. There is no other after it.",
  title: "The thirty-ninth house", fight: "The longest night, four winters ago. The Flamebearers, and what came in after the wolves.",
  answer: "Say so", more: "That is me", back: "Something else", name: "They call you", someone: "Someone else", skipNight: "Skip the fight", go: "To the window",
  gift: "What you bring.", unnamed: "Kael", before: "{part}, back", after: "{part}, on",
};
export const lost: Record<string, [string, string]> = {
  child: ["Your daughter", "She was six. It was a fever, and a fast one."],
  brother: ["Your brother", "He went out for the doctor, in the snow, and you let him."],
  pupil: ["The girl you were teaching", "There were six of you, that summer. You had told her that she was ready."],
  mother: ["Your mother", "You had said that you would be home before the spring."],
};
export const face = { race: "People", fem: "Build", skin: "Skin", hair: "Hair", style: "Cut", beard: "Beard", brow: "Brow", eyes: "Eyes", mark: "Mark", garb: "Coat" };
/** What you say, who you were, how you fight, and what it is worth to a house (when that is not only a number). */
export const origin: Record<string, { name: string; said: string; was: string; style: string; gift?: string }> = {
  deserter: { name: "Deserter", said: "\"A soldier. Until I left.\"", was: "You walked off a wall the night before it fell. You kept the halberd.", style: "Keeps them at arm's length. Strikes two tiles away, hooks people in, and throws them back out." },
  sexton: { name: "Sexton", said: "\"I dug the graves.\"", was: "In the year of the cough you buried half a county, and were paid by the head.", style: "Works the ground. Opens pits, raises stones, and shoves people into both.", gift: "Nobody who dies beside you gets up again as something else" },
  poacher: { name: "Poacher", said: "\"I took what was not mine.\"", was: "Deer, mostly. You can lie in snow for a day, and you have never needed a second arrow.", style: "Stands far back. Pins one, snares the next, and is gone before the third." },
  witch: { name: "Hedge witch", said: "\"They had a word for it.\"", was: "You lived past the last farm. They came to you at night, and crossed the road by day.", style: "Sets the ground on fire, and grows thorns on what is left. Nobody walks where they want to.", gift: "An ember in your hand burns out half as much corruption again" },
  lamplighter: { name: "Lamplighter", said: "\"I lit the lamps.\"", was: "Nine hundred steps, every evening, in a town that is not there now.", style: "Keeps people on their feet. Mends them, and sets down lamps that go on mending.", gift: "Your hearth holds one more ember" },
  fiddler: { name: "Fiddler", said: "\"I played at weddings.\"", was: "And afterwards at the other thing. You can tell when a room is about to turn.", style: "Gives turns away. One more verse, and whoever hits hardest does it twice.", gift: "People are slower to leave a house with music in it. Loyalty rises by itself" },
  sellsword: { name: "Sellsword", said: "\"I was for hire. I had a big sword.\"", was: "You left your father's smithy with a sword that was too long for you. After some years it was not.", style: "Stands in front and swings wide. Catches three at a time, and gets everybody else moving." },
};
export const chat = {
  you: "You", ask: { mood: "How are you holding up?", marra: "What do you make of Marra?", knock: "What do you think it is, at the door?", teach: "Show me how you do that", sit: "Stay a while", book: "Look them up in the book" },
  sitTip: "Once a night. They trust you more for it, and some nights they tell you things.",
  sitDone: "You have sat up with somebody tonight already.", teachTip: "{move}. You can keep one of these at a time.", teachHave: "You can do this now: {move}.", teachWait: "They would have to trust you more. Loyalty {n} of {of}.",
  bye: "Leave them to it", byeMarra: "Let her get on", 
  marra: {
    goal: "What needs doing?", learn: "Where did you learn to keep a house?", hand: "What happened to your hand?", bird: "What are you carving?", lost: "Tell her who you lost",
  },
  /** She says a little more once you have seen the ledger, and again once she has told you about the footprints. */
  marraSays: {
    learn: ["\"In one,\" says Marra. She waits, to see whether that will do.", "\"You have seen the books,\" says Marra. \"First you learn which stair creaks. The last thing you learn is how to pack.\"", "\"My mother kept a good one,\" says Marra. \"Everything had its own hook. I could still find you anything in it, in the dark.\""],
    hand: ["\"I picked up something hot.\" She has turned it over before you have finished looking.", "\"I picked up something hot,\" she says, exactly as she said it the last time. Then she says, \"More than once.\"", "\"That one is yours,\" says Marra. \"Four winters old. I took it out of the grate, and put it in your hands, and shut them. You never felt it. I did.\""],
    bird: ["\"Kindling,\" says Marra. It has a beak.", "\"It keeps my hands still.\" There are three more on the sill behind her. She has forgotten about them, or she would have put them away.", "\"The small brown one,\" says Marra. \"It stays, in the winter. It only goes quiet. People see an empty hedge, and think that it has gone.\""],
    child: "\"How old?\" says Marra. You tell her. She does not say anything for so long that you think she has not heard. \"That is a good age,\" she says. \"They still believe that you will come.\"",
    brother: "\"You let him,\" says Marra. \"Yes. And he would have gone anyway. They are both true, and you have to carry both of them. It is easier with two hands.\"",
    pupil: "\"Ready,\" says Marra. \"Nobody is. You say it so that they will go through the door.\" She moves your chair a little nearer to the fire, as if it had been in her way. \"You have some more of them now. Say it later.\"",
    mother: "The knife stops. \"And did she wait up?\" says Marra. Then she goes on carving, quite quickly, and it does not seem that she wants to know.",
  },
  stranger: { marra: "\"She is good with a broom,\" they say. \"I have not seen her sit down. Have you?\"", knock: "\"My gran said that you must never count the knocks. Everybody counts them.\"" },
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
  nightmare: [["Answer for them", "You put your mouth to the frost and tell her that {hero} is not coming out tonight. You use the words that you used to use. The wind gets up again. {hero} asks you, quite in their own voice, what they are doing out of bed."], ["Stand a lamp against the wall", "You trim it the way you were taught, so that it does not smoke. The frost draws back from the stones in a ring. {hero} watches it, and then watches you, and then goes to bed. You leave it burning."]],
  taxman: [["Stand as he was taught to stand", "You bring your heels together, and one of the two guards does the same before he can stop himself. He looks at your boots. Then he says something quietly to the tax man, who finds that he had the wrong page. \"Regiment of the wall,\" says the guard, going. \"We thought that you were all dead.\""]],
  prophet: [["Ask her who the pebbles are for", "They are from graves. You had known it as soon as you saw how she held them. You talk about frost, and depth, and how long a name lasts in soft stone. Before she goes she gives you one pebble. The fire burns up when you put it on the hearth."]],
  firstGrave: [["Dig it yourself", "They offer to help, and you let them hold the lamp. You cut the corners square. It is the one thing that you know how to do for anybody. When you come in, somebody has turned your own cup the right way up and filled it."]],
  marraTower: [["Light the tower lamp", "It has not been lit since he went. You climb up with oil, and do what you did nine hundred times a night. From the yard they say that you can see the whole road by it, white and empty, down as far as the bend."]],
  laidToRest: [["Say all the words", "Most people know the beginning. You know the rest. It takes some time, and nobody shifts their feet. When you have finished, {hero} has gone, and the place where it happened is only a place."]],
  raid: [["You have stood on a wall before. Place them", "You put the heavy ones in the gap and the quick ones behind, and tell each of them the one thing that they have to do. You can hear your old sergeant in it. This time you do not leave."], ["Go out by the woodshed", "You lie in the snow until they are past you, all of them, looking at the door. Then you stand up behind them. It is very like the other thing. They even turn their heads in the same way."]],
  marraShrine: [["You know what kind of hook that is", "You take the ember from her and do it, there, with {hero} sitting on the kitchen stool. It comes out in one piece. Marra watches your hands. \"Who taught you that?\" she says. You ask who taught her. Neither of you says."]],
  toll: [["Give them an order", "\"Who is the officer here?\" you say. They look at each other, and then, one after another, at their boots. They were a watch once. They had the relief coming in the morning, for eleven weeks. They wind in the chain, and give the purses back, and the eldest asks if he may stand down."]],
  campfire: [["Play them something quiet", "You keep it low, so that it does not carry. {other} stops feeding the fire, and only listens. Afterwards nobody says that it was good. They have all moved a little closer together, that is all."]],
  shrine: [["Trim the wick, and fill the lamp", "You have your own oil. You always have your own oil. The flame stands up straight, and for as long as you can still see it behind you, nobody on the road looks over their shoulder."]],
  mushrooms: [["You know which these are", "You break one and taste the edge. Then you fill your hat. Birds will not touch them, and that is how people come to be afraid of them. By evening every cut in the party has closed. Nobody asks you about the shape that they were growing in."]],
  dTrap: [["You have set worse than this", "It is a good trap, and you take your time over it. You find the cord behind the leg of the table, where you would have put it yourself. The silver goes into the bag. You leave the bread."]],
  dRunes: [["Hold the lamp low, and to one side", "Light along a wall shows what light in front of it does not. Under the answers there are older answers. They all say no. The question had been rubbed out and written again, each time, by the same hand."]],
  dGhost: [["Sit down, and ask who was first", "They all begin to tell you at once. You listen in order, oldest first, which is how it ought to be done. When each of them has finished there is one fewer against the wall. They have left their packs. They would like you to have them."]],
};
