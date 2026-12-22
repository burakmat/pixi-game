/** You: the first night, who you were, and what you say to people in the evenings. */
export const opening = {
  night: "The thirty-ninth house on the road. Fourteen people are asleep under its roof, or say that they are, and you keep the fire.\n\nThe wood is stacked. The bar is on its hooks. This morning you mended the front step, though nobody had asked you to.",
  wolves: "Since dusk the wolves have been going past the window. They do not look at the house. They are not hunting. They are running from something, and it is behind them on the road.",
  ask: "Old Bertram does the wood. Tonight he has kept the axe by him, and he is standing on the other side of the fire from you. \"Half a winter,\" he says, \"and you have never told us what you were. Before you kept a fire.\"",
  mirror: "What does he see, across the fire?",
  shutters: "\"Well,\" says Bertram. \"That will be of some use.\" He is getting up as he says it. Then the shutters come in.",
  held: "Then they go. All of them at once, the way birds leave a field. The snow is filling in their tracks before you have put the bar back.\n\nBirgit, who cooks, finds that she is laughing. Tobias goes round and lights the lamps again. Nobody is dead. Somebody remembers that there is soup.",
  broke: "You are on your knees in the snow when they go. All of them at once, the way birds leave a field. Somebody gets you under the arms, and in, and puts back the bar.\n\nBirgit is holding a cloth to her head, and laughing. Nobody is dead. Somebody remembers that there is soup.",
  knock: "Three knocks. They are slow, and evenly spaced.\n\nNobody moves. Then a voice, on the other side of the wood, no louder than it needs to be. It is a woman's voice. She sounds tired, and well brought up.",
  her: "\"I am sorry, it is so late. I saw your light. Have you seen her?\"",
  think: "She does not say who. It makes no difference. You have already thought of someone.",
  blank: "You do not remember what you did then.",
  road: [
    "There were forty hearths on this road once. Each winter, on that one night, something knocks at a door, and in the morning there is one fewer.",
    "Last winter it was yours. The wood was stacked. There was soup on the table. The bar had been lifted from the inside.",
    "You remember the knock. You remember walking away, alone, with one ember in your hands, and that it burned.",
    "It is autumn. This is the fortieth house. There is no other after it.",
  ],
  title: "The thirty-ninth house", fight: "The longest night, last winter. Hold the door until they are gone.",
  answer: "Say so", more: "That is me", back: "Something else", name: "They call you", someone: "Someone else", skipNight: "Skip the first night", go: "To the window",
  gift: "What you bring.", unnamed: "Rowan", before: "{part}, back", after: "{part}, on",
};
export const lost: Record<string, [string, string]> = {
  child: ["Your daughter", "She was six. It was a fever, and a fast one."],
  brother: ["Your brother", "He went out for the doctor, in the snow, and you let him."],
  spouse: ["The one you married", "You had been arguing. It was about nothing."],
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
};
export const chat = {
  you: "You", ask: { mood: "How are you holding up?", marra: "What do you make of Marra?", knock: "What do you think it is, at the door?", teach: "Show me how you do that", sit: "Stay a while", book: "Look them up in the book" },
  sitTip: "Once a night, with one of them. Loyalty rises, and you grow closer. If there is something they have been meaning to tell you, this is when they do.",
  sitDone: "You have sat up with somebody tonight already.", teachTip: "{move}. You can keep one of these at a time.", teachHave: "You can do this now: {move}.", teachWait: "They would have to trust you more. Loyalty {n} of {of}.",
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
