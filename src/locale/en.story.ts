import type { events } from "./en.events";

/** The main story. Read docs/story.md before changing a word: some of these lines are clues. */
type Scene = (typeof events)[string];

export const storyEvents: Record<string, Scene> = {
  // ---- Marra opens the house ----
  marraFire: { title: "Someone was already here", text: "The wood catches. The room comes up out of the dark a piece at a time: a bar, a long table, a door. \"I looked in every room,\" says Kirel. \"There was nobody.\" A woman is standing by the door with a ring of keys. \"Good,\" she says, as if you were late. \"I'm Marra. I come with the house. There are thirty-six notches in that post. On the last night something will knock, and there has to be a fire.\" \"That is over,\" says Kirel. \"We finished it.\" Marra looks at your leg, and not at him. \"Two came in off the road ahead of you,\" she says, and nods at the long table, where {first} and {second} have not taken their coats off. \"There are three more at the bar. The first one is on me.\"", c: [
    ["\"How long have you been here?\"", "\"Since last week,\" says Marra. The dust on the keys is thicker than that."],
    ["Go and look at them", "\"Take the one who looks at you when they talk,\" says Marra. She does not sit until you have your back to her."]] },
  marraBoard: { title: "What the house burns", text: "Marra carries in what is left of the wood. It does not take her long. \"Three nights,\" she says. \"The rest is in the marsh, and so are the goblins that took it. The village pays for the road to be clear. Wages are due every night, and they will only stay unpaid for so long.\" She chalks one line on the board by the wall. \"Send them. I'll keep the fire. That is how it works: they carry the swords, and you carry this.\"", c: [
    ["\"What can I do from here?\"", "\"Look into it while they fight,\" she says, nodding at the hearth. \"If one of them is going under, reach. It costs you an ember. It always costs something.\""],
    ["Take the chalk", "Her left hand is burned across the palm, an old burn, in the shape of something she had held."]] },
  firstKnock: { title: "Three knocks", text: "They are slow, and evenly spaced. Nobody in the hall moves. Then a voice, on the other side of the wood, no louder than it needs to be. It is a woman's voice. She sounds tired, and well brought up.\n\n\"I am sorry, it is so late. I saw your light. Have you seen her?\"", c: [
    ["Say nothing", "You count to a hundred. When you open the shutter there is new snow on the step, and no mark in it at all. \"We killed it,\" says Kirel. He says it twice, and nobody answers him. Marra is still holding the same cup."],
    ["\"No. There's nobody here.\"", "\"Thank you,\" says the voice, and means it. \"I will ask again.\" Kirel is standing with his good hand round the bad one. \"We killed it,\" he says. Marra is still holding the same cup."]] },
  marraBook: { title: "Write them down", text: "Marra puts a book in front of you. The first pages have been cut out, neatly, with a small knife. \"Names, wages, who is hurt, what they have learned,\" she says. \"The houses that kept a book lasted longer.\" She turns to the back, where someone has already written a question. \"And that. You would have got there by yourself.\"\n\nWho put out the thirty-nine hearths?", c: [
    ["\"What do you think?\"", "\"I think that everyone who worked it out did it too late,\" says Marra, \"and that it is better to be paid on time.\""],
    ["Pick up the pen", "The ink is fresh. She must have mixed it before you came."]] },
  marraBeds: { title: "The shut rooms", text: "Marra has scrubbed the long table twice since they came home. She looks at the stain that will not come out, then at the ceiling, and walks upstairs. You hear five locks, one after another, and she does not try a wrong key once. There are beds up there, and blankets folded in a way that nobody folds them now.\n\nAt noon there is a goat at the gate, and Braneth is behind it, shouting. \"Kirel wrote to me! He writes as if somebody were robbing him!\" He has got fat. He lifts you off the ground, leg and all, and puts you down again rather carefully. \"Now,\" he says. \"Who is bleeding? Somebody is always bleeding.\"", c: [
    ["\"You know this house well.\"", "\"They are all built the same,\" says Marra. \"The same man built the forty of them. You learn one and you have learned the road.\""],
    ["Carry the mattresses down", "Under one of them is a small wooden bird. She takes it off you without a word, and it goes into her apron, and that is the last you see of it."]] },
  marraSmith: { title: "A trade for a roof", text: "There is a cart in the yard, and Mavren is already asking what you paid for the house. He carried the packs for you once, for a wage, in advance. \"I heard that you were back in business,\" he says. \"I have brought stock. I have also brought him.\"\n\nBehind the cart is a man with an anvil on a sledge and no horse. He has pulled it himself. \"I had a forge at the thirty-fourth,\" he says. \"I went to my sister's for the longest night. When I came home, the coals had been lifted. There was no ash. Do you understand me? A fire that dies leaves ash.\" He looks past you into the hall. \"I will work for a place near that one.\"", c: [
    ["Give him the cart shed", "By evening there is hammering. It is the first sound this house has made that could be heard from the road."],
    ["\"Who would lift a fire?\"", "\"Someone who needed to carry it,\" says the smith. Marra goes to see about his supper."]] },
  marraShrine: { title: "A hand on the bar", text: "You wake because it is colder than it was. {hero} is standing at the front door in the dark, barefoot, with both hands under the bar, lifting it slowly so that it will not scrape. {Their} eyes are open. When Marra says the name, twice, and then a third time, {hero} lets go of it and looks at {their} hands as if somebody had left them there. \"She only wanted to ask me something,\" says {hero}.", c: [
    ["\"How do we get it out of them?\"", "\"With that.\" Marra looks at the fire. \"An ember, held close. It goes in like a hook.\" She explains it very exactly. She will not do it herself, or say how she learned."],
    ["Open the chapel", "There is a cupboard with a lamp in it, and a place on the floor worn hollow by knees. Marra finds the key at once. \"Some of them will want a place to go and not listen,\" she says."]] },
  marraLine: { title: "How they stood at the thirty-first", text: "Marra has put cups out on the table: four in front, two behind. \"The thirty-first lasted until almost morning,\" she says. \"It was because of how they stood. Heavy ones here, in the gaps. The ones who sing or throw fire, here.\" She lifts a live coal out of the hearth with the tongs and drops it into one of the cups, and the cup rings. \"And when somebody had nothing left, they carried the fire out to them. You can do that too. It works. It just costs you the fire.\"", c: [
    ["\"You were at the thirty-first?\"", "\"I heard about it,\" says Marra, and washes the cups, although nobody has drunk from them."],
    ["Learn it by heart", "You move the cups about until the candle is down. She corrects you twice. Both times she reaches for the cup before you have made the mistake."]] },
  marraStair: { title: "Behind the shelves", text: "The cellar shelves have been moved, and not by anyone who will admit to it. There is a stair behind them that goes down further than a cellar should. The air that comes up is not foul. It smells of snow. \"There is one under every house,\" says Marra. \"People used to put things down there that they could not keep and could not burn. Some of it is worth having.\" She does not come closer than the third shelf.\n\n\"I felt it from the bend in the road,\" says somebody behind you, in a voice that you know. Solira has snow on both shoulders. She must have been standing there for some time. \"I thought that I had better come. Is it still winter?\"", c: [
    ["\"What is at the bottom?\"", "\"Whatever you brought with you,\" says Marra. Then: \"Get out while you are still pleased with yourselves. That is all there is to know.\""],
    ["Put a door on it", "The smith makes one, with a good lock. In the morning it is standing open, and there are two knocks' worth of dents in it, from below."]] },
  marraAgain: { title: "One name too many", text: "Marra reads the wages out loud, as she does every night, name by name. In the middle of the list she says, \"{before},\" and waits for somebody to come up to the table. Nobody does. There is nobody here called {before}. There was, in another house. You have never told her about that house.\n\nShe looks at the page for a while. \"An old list,\" she says.", c: [
    ["\"The ink is still wet.\"", "\"It is a damp room,\" says Marra. She counts out the money for {before} all the same, and leaves it on the corner of the table by the fire. In the morning it is gone, and the fire has burned better than it should."],
    ["Take the coins for {before}, and say thank you", "She pushes them across to you without looking up. \"I would have liked them to get home,\" she says. You did not ask her to say it. The room goes on eating, a little more quietly."]] },
  marraTower: { title: "What the watchman wrote", text: "There is a room at the top of the house with a window on all four sides, and a logbook, and the last watchman's coat. He had good handwriting. It is all weather and wolves until the final page, which is four winters old. \"Longest night. I have been watching the thirty-ninth, down the road. Three knocks, you could hear them from here. Then their windows went, one at a time. Quarter of an hour after, one small light leaving by the front, carried low, at the waist. Two people. Holding hands. Coming this way.\" There is nothing written after that.", c: [
    ["Man the tower again", "With somebody up there the roads feel shorter. You keep the logbook where people can read it, and then, after a day, you put it in a drawer."],
    ["Ask Marra whose coat it is", "She puts her hand flat on the collar for a moment. \"He whistled,\" she says. \"I am told.\""]] },
  lastEveningAlone: { title: "The night before", text: "There is nobody to cut the last notch, so somebody else does it, badly. Marra's chair is where it was. Nobody has gone to bed. They have pulled the benches round the fire, and left a space without talking about it. Outside there is no wind. They look at you, one after another, and it seems that you are supposed to say something.", c: [
    ["Ask each of them for a name to remember", "Some of them give you one. More than one of them says Marra. At the end of it the fire is burning higher than the wood can account for."],
    ["Tell them they can still leave", "There is a long silence. Somebody gets up, goes to the door, checks the bar, and comes and sits down again."],
    ["Say nothing. Bring out the good bottle", "It goes round twice. The last cup is poured and put down in front of the empty chair. They sleep where they are."]] },
  lastEvening: { title: "The night before", text: "Marra cuts the last notch and puts the knife away. Nobody has gone to bed. They have pulled the benches round, and there is room at the fire for everyone, which there never is. Outside there is no wind. It would be easier if there were wind. They look at you, one after another, and it seems that you are supposed to say something.", c: [
    ["Ask each of them for a name to remember", "Some of them give you one. Some give you four or five. It takes half the night, and at the end of it the fire is burning higher than the wood can account for."],
    ["Tell them they can still leave", "There is a long silence. Somebody gets up, goes to the door, checks the bar, and comes and sits down again."],
    ["Say nothing. Bring out the good bottle", "It goes round twice. By the second time people are leaning on each other. They sleep where they are, and they sleep well."]] },

  // ---- What the Whisper offers. She never lies, and she always names the price. ----
  bargainRoad: { title: "The first kindness", text: "\"You have such a long road to look after, and so few of you. I could look after a little of it. They listen to me out there. Nothing would move on it for a week. Your people could sleep.\"\n\nA pause. You can hear the snow land.\n\n\"I would want to stand a little nearer to the fire. Only a step. I will wipe my feet.\"", c: [
    ["\"One step, then.\"", "In the morning the worst of your roads is as quiet as a church. Inside your front door, on the dry boards, there is the print of one bare wet foot."],
    ["\"No.\"", "\"No,\" she agrees. \"You do not know me. It was only that you looked so tired.\""]] },
  bargainBorrowed: { title: "Somebody who would like to come back", text: "\"There is someone here who misses work. They are not unhappy. But they talk about it, the way people do. I could lend them to you. They would not want wages, and nothing much could hurt them. They would sit at your table and you would hardly know.\"\n\n\"On the longest night they would come home to me, of course. And I would like to stand one step nearer.\"", c: [
    ["\"Lend them to me.\"", "They are at the bar when you come down, with their hands round a cold cup. They remember the way to the latrine and the name of the horse. They ask, politely, whether the fire has to be so bright."],
    ["\"Let them rest.\"", "\"That is kind,\" she says. \"I will tell them that you asked after them. Did you ask after them?\""]] },
  bargainLight: { title: "All of it, at once", text: "\"I can hear them, you know. All night. It is my fault, I speak too near to them, and it gets in. I could take it back. All of it, from all of them, tonight. They would wake up and be only themselves.\"\n\n\"It has to go somewhere. It would go into your fire. There would be one coal that never caught again. And I would take a step. You would not begrudge me the step.\"", c: [
    ["\"Take it out of them.\"", "They come down to breakfast like people after a fever, hungry and foolish and kind. In the hearth there is one black coal that nothing will light. The footprints have reached the end of the bar."],
    ["\"They'll carry it.\"", "\"Yes,\" she says. \"They will. Everybody is always so sure what the others can carry.\""]] },
  bargainWoman: { title: "The only thing she has ever asked for", text: "\"There is a woman in your house. She has been in every house. I do not know why. She is always gone in the morning, and I think that if she had stayed, somebody would have told me something. Give her to me. I only want to ask her. Then, on the longest night, I would come with half of my people and not all of them. You know that I do not lie.\"\n\nMarra is in the doorway. Her bag is packed. She has heard every word of it. \"It would work,\" she says to you. \"She keeps her promises. It's the worst thing about her.\"", c: [
    ["Give her up", "Marra nods as though you had told her the price of flour. She puts her keys on the table one at a time, and says what each one is for. She lifts the bar herself. From the road you hear a polite voice begin to ask a question, and then the door shuts."],
    ["Tell her to run", "\"I'm good at it,\" says Marra. She is gone before the kettle boils. On the hook where her keys were she has left a small wooden bird, and it is unfinished."],
    ["\"Stay. Tell me who she is to you.\"", "Marra sits down with her back to the fire, for the first time. She holds out the burned hand and looks at it. \"I was nine,\" she says. \"I had gone out to look at the snow. When I came home there was no fire, and there was no one there. I waited for three days. She had gone out to find me.\" And then: \"She doesn't know me. I told her once. She said that her daughter was smaller.\""]] },

  // ---- The question ----
  answerRight: { title: "You wrote it down", text: "\"Yes,\" she says, through the door, quite close to where the book is lying. \"They did it themselves. I never touched a fire. I only asked, and each of them thought of someone, and went and got their coat. They were so kind. They all brought the light with them, so that we could see.\"\n\n\"You are the only one who wrote it down before I came. I wonder what you will do.\"", c: [
    ["\"Who are you looking for?\"", "She does not answer for so long that you think she has gone. \"She has a brown coat,\" says the voice. \"She will be cold by now.\""],
    ["Bar the door, and tell the others", "You read it to them standing up. Nobody says a word, but that night, without being asked, they agree that none of them will ever stand at the door alone."]] },
  answerWrong: { title: "A line through it", text: "\"No,\" says the voice, a little sadly, on the other side of the wall from the book. \"I would have liked that. It would have been somebody's fault.\"\n\nIn the morning there is a wet line drawn through what you wrote, as though by a finger.", c: [
    ["Leave the page open", "You can always write something else. It is not as if anyone is asleep."],
    ["Close the book", "It takes some time to dry. You put it near the fire and the pages curl."]] },

  // ---- Bosses, afterwards ----
  shamanFire: { title: "The table in the thirty-seventh", text: "He had been sleeping in the kitchen. Behind the bones and the stolen wood it is still a house. There are nine places laid at the table. The food in the bowls went hard a long time before any goblin came. What your people want to talk about, when they come home, is the front door. The bar was leaning beside it, quite undamaged, on the inside. \"Found it open,\" the goblin had said to them, before the end. \"Found it cold. Nobody home. Nobody to fight.\"", c: [
    ["Burn what he built, and leave the table", "They closed the front door when they left. It seemed important, they say, although there was no one to keep warm."],
    ["Take the hoard", "There are coins in it from every house on the road. That week everyone at your own table eats without looking up."]] },
  memoryMarsh: { title: "On the kitchen sill", text: "In a row on the sill, where a person washing up could see them, stand seven small wooden birds. They have been carved with a short knife by someone with patience. Each one is a little better than the one before. {hero} picks up the last of them, then puts it back, then picks it up again. \"It's warm,\" says {hero}.", c: [
    ["Bring it home to the fire", "You set it on the mantel. Marra comes in with the wood, sees it, and stops. \"Someone was bored,\" she says. The fire burns well that night."],
    ["Let {hero} keep it", "It hangs on a string from then on. On bad nights you see {hero} holding it in a closed hand, and on those nights nobody walks to the door."]] },
  ledgerBook: { title: "Thirty-nine closed accounts", text: "She kept the book chained to her wrist, and she was proud of it. \"You think that I starved them?\" the Red Ledger had said. \"Read it.\" So you read it. Every hearth on the road is there, and nearly every debt has been paid, on time, to the last coin. At the foot of each final page, in the week before the longest night, someone has balanced the house's books and drawn a line under them, as you would for someone who will not be needing them.", c: [
    ["Burn the debts", "By nightfall there are people on the road with lanterns, from farms you had thought were empty. They stand a while outside your window. They do not ask to come in."],
    ["Collect what is still owed", "The people who still owe are the ones who had nothing. Yours carry the money in, put it on the table, and go upstairs early."]] },
  memoryRoad: { title: "The same hand", text: "It is {hero} who sees it, with the two books open side by side. Nine of those last pages, from nine dead houses, years apart, are in the same handwriting. It is small and upright, and it crosses its sevens. {hero} turns your own wage book round and lays a finger on last week.\n\nThe sevens are crossed. Marra keeps your accounts.\n\nIn the kitchen, somebody is putting plates away.", c: [
    ["Ask her, alone", "She dries her hands for a long time. \"I was in all of them,\" she says. \"I leave before the night. I have never harmed anyone in those houses, and I have never saved one either. If you want me gone, say so in daylight.\" You find that you do not say it."],
    ["Cut the page out, and say nothing", "There is a small knife in the drawer that fits the job exactly. You think of the pages missing from the front of the book, and of who had cut those."],
    ["Read it aloud at supper", "Nobody shouts. They only move, one after another, until there is nobody on her side of the table. They thank you for telling them. She clears the plates as usual, and after that night she does not meet your eye again."]] },
  kingsCrown: { title: "The people under the hill", text: "Behind the king's chair there is a hall, and in the hall they are all sitting down: farmers, cooks, children, a man with a dog. Thirty-eight households, in rows, with their hands in their laps. They face the entrance. Nobody has harmed them. \"They walked in,\" the king had told them, almost gently. \"One house each winter. They had been left sitting up, and had grown tired of it. I gave them somewhere to sit.\"", c: [
    ["Close the doors on them, softly", "One by one, as the crown breaks on the stone, their eyes close. Something goes out of the hill, and it is a good deal quieter than you had expected."],
    ["Take what the king has no use for", "It is good work, and it is very old. Your people carry it past the rows of faces. All the way to the door they have the feeling of being waited for."]] },
  memoryBarrows: { title: "Who is not there", text: "{hero} walks the rows twice, counting under the breath, and comes back frowning. There are cooks. There are smiths. In every house there is one who carried the keys and one who carried the wood. \"There are no keepers,\" says {hero}. \"Not one. Thirty-eight houses.\" An old woman at the end of a bench has her mouth a little open, as if she had been about to call somebody back. In her lap is a piece of slate, and on it in chalk: went out by the hand.", c: [
    ["Write it in the book", "You write it under the question. There are not many answers left. Marra sharpens the pen for you, and then has something to do outside."]] },
  firstHearth: { title: "The first house", text: "It is only a house. The ash in the hearth has been swept up and carried away. There is one bed, and a very small one beside it, and that one has been slept in, in the cold, in a coat, for longer than one night. There are notches on the doorpost at the height of a child, and a name cut beside them with a knife that was too big for the hand.\n\nWREN.\n\nOn the stone lies a flint. The last keeper had been guarding it. \"She came home,\" he says, before he goes out. \"She came home, and nobody was in.\"", c: [
    ["Take the flint", "It is the size of a bird. It fits into a palm so exactly that you look, for a moment, for the burn that ought to go with it."],
    ["Make the small bed first", "Somebody straightens the blanket. Somebody else finds the pillow. Then you take the flint, and the air in the room lets go of something it had been holding for forty-three years."]] },

  // ---- The keeper before you ----
  oldCaptain: { title: "The keeper before you", text: "There is a name cut under the bar: {hero}. The old regulars look into their cups when you ask. {hero} kept this house for twenty years and went out one night, four winters ago, to look for somebody, in good boots, carrying a light. Last night a shepherd saw {hero} on the ridge above Thornwood, walking. \"I called out,\" says the shepherd. \"It turned round, too. It was ever so polite. But it was as if it had to think what a face was for.\"", c: [
    ["Put it on the board", "The nail goes in crooked. So that is what becomes of them. They keep their name, and their sword, and the way they walk, and they are not cold any more."],
    ["Tell the hall what this means", "\"Then nobody goes out alone,\" someone says at last. They shake hands on it, the whole length of the table.", "Nobody speaks. A few of them move their chairs, so as not to have their backs to the door."]] },
  captainYours: { title: "A name you know", text: "There is a name cut under the bar: {hero}, of {guild}. You do not have to ask the regulars about it. You know the face, and which chair, and how that house ended. Last night a shepherd saw {hero} on the ridge above Thornwood, walking, quite alone, in good order, as if the watch had never been called in. \"I shouted,\" says the shepherd. \"It asked me whether you had got home all right.\"", c: [
    ["Put it on the board", "The nail goes in crooked. You owe {hero} better than that ridge. You owed it then."],
    ["Tell the hall who {hero} was", "You talk for an hour. At the end somebody pours a cup and sets it at the empty place, and nobody drinks from it.", "It comes out wrong. You sit down again. They have understood one part of it, which is that you have done this before."]] },

  // ---- At your own door ----
  raid: { title: "They knock first", text: "It is the middle of the day, and the light is going. Three knocks, evenly spaced. Then, when nobody answers, the shutters. Whatever has been let loose on your roads has found its way to the end of them. {hero} is already on the stairs with a boot in one hand and steel in the other. \"How many are we?\" says {hero}. \"Who is home?\"", c: [
    ["Everyone who can stand, to the door", "Somebody drags the long table round. Somebody lights every lamp in the house. Then the bar comes down off its hooks, because they would rather that than wait."],
    ["Throw out the strongbox and hold your breath", "You hear them count it. You hear them go. For days, people on the road look at your chimney a moment longer than they used to."],
    ["Feed the fire until it roars", "You put in two embers and the hall goes white. Nothing with a shadow can stand in front of that. When it is over there are marks scorched into the yard, facing away."]] },
  raidAgain: { title: "The bar is off its hooks", text: "This time nobody knocks. The bar is leaning against the wall, quite neatly, and the door is open, and snow is coming in. Nobody saw who did it. {hero} is standing nearest, and holds out both hands to show you that there is nothing in them. \"I was asleep,\" says {hero}. Then the lamps in the yard go out, one after another, from the gate inwards.", c: [
    ["Everyone who can stand, to the door", "Nobody asks who it was. That will come later. They go out through the open door in a line, because there is no longer a door to hold."],
    ["Throw out the strongbox, and bar it after", "It splits when it lands. You hear them pick up every coin. Then the bar goes back on its hooks. That night two people sit up to watch it, and a third sits up to watch them."],
    ["Feed the fire until it roars", "The light goes down the yard all at once. Where it stopped there are footprints in the morning, and they had been very close to the step."]] },
  firstGrave: { title: "A cup turned over", text: "Marra takes {hero}'s cup down from the shelf. She washes it, and dries it, and puts it back upside down. There are other cups on that shelf standing upside down. You had thought it was how she kept the dust out.\n\n\"You should say something,\" she says. \"It does not much matter what. They like to be able to say afterwards that something was said.\"", c: [
    ["Say the name, and what {hero} did here", "You say it plainly. Somebody adds a thing that you had not known. Somebody else laughs, once, and is ashamed of it, and then there is work to do."],
    ["\"How many cups is that?\"", "\"In this house?\" says Marra. She looks along the shelf as though it went on for longer than it does. \"I have washed a good many shelves,\" she says. She puts another log on, for {hero}, and it burns until morning."]] },
  carriedHome: { title: "Somebody carried you", text: "You wake on your own step, in the dark, with your coat done up to the chin. There is one set of tracks in the snow, coming and going. They are barefoot. Inside they have seen you, and somebody is already lifting the bar.\n\n\"You fell,\" says a voice, close to your ear. \"I could not leave you lying there. You would have been cold.\"", c: [
    ["\"Thank you,\" you say, before you can stop yourself", "\"You are welcome,\" she says. She sounds so pleased. She has never stood as near to the door as this."],
    ["Get inside, and hold your hands in the fire", "You hold them there for longer than you should. It takes days before you stop feeling where her arms were. The footprints have come one step nearer, and they stay."]] },
  thirtyNinth: { title: "The household of the thirty-ninth", text: "They come up the road in the last light, in their shirtsleeves, carrying nothing. There are fourteen of them. You know Birgit, who made the soup. You know old Bertram with his axe, and Tobias, who did the lamps. They sold a cow once, so that you would sit with them through one night. They stop where your light stops and they stand facing your door, and they wait, as they waited for you then. \"{you},\" says Tobias, very kindly. \"We stayed up.\"", c: [
    ["Go out to them, with everyone", "You take the bar down with your own hands. Your hands seem to know how."],
    ["Tell your people who they are, and then go out", "You say it plainly. It is a bad thing to have to hear, and nobody looks away. They go out in front of you, and not behind."],
    ["They know. You told them at breakfast, weeks ago", "You do not have to say anything. Somebody has put your coat round your shoulders, and somebody else has hold of the back of it. Kirel is counting under his breath, as far as fourteen. \"All of them,\" says Kirel. \"Then all of us.\""]] },
  whatYouDid: { title: "Two sets of footprints", text: "Afterwards you sit on the step. Marra sits down one step higher. \"You don't remember it,\" she says. \"I do. It knocked, and it asked, and you thought of someone. You put your coat on. You had the bar up, and you were halfway into the snow, on that leg, and you were smiling.\" She looks at her burned hand. \"I'm not brave. I have watched it happen thirty-eight times. I took what was left of the fire, and I put it in your hands, and turned you round.\"", c: [
    ["\"Why me?\"", "\"I was tired,\" says Marra. After a while she says, \"You had fixed the step. At the thirty-ninth. Nobody had asked you to.\""],
    ["\"I left them sitting there.\"", "\"Yes,\" says Marra. \"So did I. Every year.\" She does not tell you that it is all right. She stays on the step until you go in."]] },

  // ---- The end of the night ----
  reckoning: { title: "On the step", text: "The dark has stopped moving. In the middle of it a woman is kneeling in the snow in front of your door, in an old-fashioned coat. She is not large. There is ash in her hair, and in her hands she is holding a fire that went out a very long time ago, and shielding it from the wind.\n\nShe looks up at you. \"I am sorry,\" she says. \"It is so late. Have you seen her?\"", c: [
    ["Put her out", "It takes a single ember. She looks at it with great interest as it comes down, as if it might be a light in a window. Then there is only snow. All along the road, in the dark, people who had been walking for years lie down."],
    ["\"She came home. She is here.\" Strike the flint", "You let your own fire go out. In the black of the hall there is one spark, and then a small, plain light, the kind you would leave in a window. By that light the woman in the snow sees Marra standing in the door. \"I came home,\" says Wren. \"There was no fire.\" It is quiet for a long time. \"Were you cold?\" her mother says."],
    ["Fetch your coat, and help her look", "\"Oh,\" she says. \"That is kind.\" Her hand is not as cold as you expected. Behind you someone is shouting your name, and there is a good fire, and the door is shut. You will find her. You have a feeling about it. It cannot be much further."]] },
};

export const story = {
  /** The opening, one page at a time. */
  /** Title, and what it says under it. Nothing is said over the first one. */
  chapter: [
    ["The Last Hearth", ""],
    ["Chapter Two: The Question", "Somebody lifted those fires out of their hearths and carried them away. The book has room for an answer."],
    ["Chapter Three: The Same Hand", "Half of the nights are gone. The voice at the door has begun to use your people's names."],
    ["Chapter Four: Longest Night", "The sun is a hand's width above the hills at noon. Marra has started to count the notches aloud."],
  ],
  begin: "Light the fire", skip: "Skip", next: "Go on", enter: "Go inside", dark: "Dark, and not taken back: {names}.",
  now: "Now", seen: "What you know", hint: "Ask Marra",
  goal: {
    light: "The hall is dark. Put your ember in the hearth.",
    hire: "Someone has to stand at the door with you. Speak to the strangers at the bar. Marra pays the first one.",
    send: "There is work in the marsh. Read the board, and send everyone you have.",
    end: "They are on their way. End the day, and be here when the night comes.",
    coming: { grukthak: "Drums, some nights, from the marsh. Something will come out of it in {n} {n|day|days}.", redLedger: "Riders have been seen on the King's Road, counting chimneys. They will be here in {n} {n|day|days}.", barrowKing: "There is a bell under the barrows, and it is getting louder. {n} {n|day|days}, at this rate.", whisper: "" },
    party: "A party of four comes home more often. There are still people at the bar.",
    boss: { grukthak: "Gruk'thak has made a den of the thirty-seventh hall. End him before the marsh falls.", redLedger: "The Red Ledger holds the King's Road, and the last pages of the dead houses.", barrowKing: "The bell is ringing under the hill. The Barrow King has company." },
    truth: "Under Whisperdeep there is a house that was never lit again. Go and see who still keeps it.",
    captain: "The keeper before you is still walking in Thornwood. Bring it to an end.",
    main: "Keep the fire until the longest night. Find out who put out the thirty-nine hearths.",
    last: "Rest them. Heal them. Nothing you send out now would be home in time.",
  },
  /** The page at the back of the book. */
  question: {
    title: "Who put out the thirty-nine hearths?", empty: "Nothing written yet.", answer: "Write an answer", yours: "You wrote:", ask: "She reads what you write. A wrong answer costs you nothing but the night. The right one might stop her for a moment, when it counts.", wait: "The ink is still wet. She will have read it by morning.", left: "{n} more {n|thing|things} to find out.", early: "You do not know enough yet to write anything down. Not with her reading it. {n} more {n|thing|things} first.",
    options: { beasts: "Beasts broke in", greed: "Someone starved them", dead: "The dead called them out", cold: "The cold did it", her: "The woman at the door", keepers: "Their own keepers" },
    clue: {
      knock: "It knocks three times. It is a woman's voice, and she asks one thing: have you seen her?",
      ash: "The smith: a fire that dies leaves ash. There was none. Somebody lifted it out.",
      log: "The watchman saw one small light leave the thirty-ninth, carried low. Two people, holding hands.",
      captain: "Whoever goes out to her keeps their face, and their name, and is not cold.",
      den: "The thirty-seventh was open and cold before the goblins came. Its bar was on the inside, and whole.",
      birds: "Small wooden birds on the sill. They turn up in the empty houses.",
      debts: "The dead houses had paid what they owed. Nobody starved them.",
      hand: "Nine last pages in one hand. It is Marra's.",
      hill: "Thirty-eight households under the hill. Not one keeper with them. \"Went out by the hand.\"",
      door: "I had the bar up. Marra turned me round.",
      house: "Wren came home. The fire was gone, and nobody was in.",
    },
  },
  /** Said into the dark while the day turns. */
  murmur: {
    any: ["It is so late to be out.", "I saw your light.", "I knocked at thirty-nine doors.", "I only want to ask you something.", "Are they all in? Did you count?", "There was a light in my window too.", "You bar the door very well. They all did.", "I do not come in unless I am asked."],
    dead: ["{dead} is not cold any more.", "{dead} asked me whether you had eaten.", "You have not said {dead}'s name today."],
    unpaid: ["You could not pay them. I never asked anyone for money.", "They are being very nice about the wages."],
    corrupt: ["{hero} is such a good listener.", "{hero} was at the door again. I said to go back to bed."],
    wounded: ["{hero} is in pain. I can hear it from here.", "It does not hurt out here. Tell {hero}."],
    away: ["There are some of yours on the road tonight. I am near them.", "I walked beside your people for a while. They did not look round."],
    late: ["Not long now.", "I have such a good feeling about your house.", "You look tired. I will not keep you long, when I come.", "Everyone is always so kind on the last night."],
    steps: ["Your floor is warm.", "I am only just inside. You would hardly notice.", "I can almost see the fire from here."],
    child: ["What was she called? You have not said her name to me.", "Yours was six. I remember that you told me."],
    brother: ["I look for your brother, when I am out.", "He had your gloves on. You told me that."],
    pupil: ["You told her that she was ready. You told me that.", "I look for yours as well, when I am out. The one you were teaching."],
    mother: ["You told her that you would be home before the spring.", "She will have kept your bed made. We do."],
    truth: ["You have been in my house.", "Was it tidy? I left in such a hurry.", "There was a small bed. Did you see a small bed?"],
  },
  /** Who they are, and what they say when you meet. */
  boss: {
    grukthak: ["Gruk'thak Bone-Eater", "He sleeps in the thirty-seventh hall", "\"Found it open. Found it cold. Mine now.\""],
    redLedger: ["The Red Ledger", "She holds the last page of every house", "\"I never took a coin from a dead man. Sit. We will go through it.\""],
    barrowKing: ["The Barrow King", "He gave them somewhere to sit", "\"Lower your voices. They have only just settled.\""],
    warden: ["The Last Keeper", "He went out by the hand", "\"You cannot light it. She will see it, and she will think...\""],
    whisper: ["The Whisper", "Thirty-nine doors", "\"I am sorry, it is so late.\""],
  },
  /** One line for each time a boss changes the fight. */
  phase: {
    grukthak: ["\"More! Wake up, more!\"", "\"MINE NOW.\""],
    redLedger: ["\"Then we will add interest.\"", "\"You are in the book. Everyone is in the book.\""],
    barrowKing: ["\"Stand. We have guests.\"", "\"Let them sleep. LET THEM SLEEP.\""],
    warden: ["\"I was only gone an hour.\""],
    whisper: ["\"Is she with you?\"", "\"Somebody must have seen her.\"", "\"She will be so cold.\""],
    hollow: ["\"...is that you?\""],
  },
  rally: "The door opens. Everyone comes out.", rallyOld: "The door opens. The Flamebearers come out.",
  end: {
    burn: ["Morning", "It is grey, and late, and nobody has ever seen anything so good. The fire is still lit. All day people come up the road to look at it, and nobody can say who it was that used to knock."],
    name: ["Wren", "In the morning there are two chairs pulled up to the hearth, and nobody in them. The snow in front of the door is covered in footprints. They come from everywhere, and they all lead home. That night, far down the road, somebody lights a window. Then somebody lights another."],
    dark: ["By the hand", "They kept the hearth without you. It burns there still. On the longest night the people of the house sit up, and leave the bar on its hooks, and put a light in the window low enough for a child to see. Sometimes there are two sets of footprints in the yard."],
  },
  epilogue: "What became of them", marra: "Marra",
  steward: "She looks after the house",
  fate: {
    you: {
      burn: "Still goes round the shutters every night, and puts one hand flat on the door. It is cold, in the way that wood is cold.",
      dark: "Walks a little way in front, and holds the light. They ask at every house. They only ever ask one thing, and they always thank people.",
      name: "Keeps the fortieth house. The step is mended. There is a light in the window all night, and it can be seen from the whole of the road.",
      lost: "Was not in the house in the morning. The bar had been lifted from the inside.",
      ruin: "Hung the keys on their hook, and shut the door, and went on down the road with one ember in both hands.",
    },
    lived: "Stayed the winter, and the one after it. Nobody ever did find out their first name.",
    died: "There is a stone for them by the road, with a lamp on it. It is somebody's job to light it.",
    left: [
      "Stayed one night longer than the others, and swept the floor.",
      "Took nothing. Left the cup washed and turned over on the bar.",
      "Went south. Wrote once, to ask whether the fire was still in.",
      "Stopped at the bend in the road, and looked back at the smoke until there was none.",
      "Left owed nine nights' wages, and never mentioned it to anyone.",
      "Was seen on the longest night, going the other way, carrying a lamp.",
    ],
    walks: "Was seen once more, a long way off, walking north with the others.",
    marra: {
      burn: "Kept the books. In spring she cut a small wooden bird and put it on the sill, facing out. She never said who it was for, and she never cut another.",
      name: "They found the ledger closed, and thirty-nine names in it, and hers at the end in a child's hand: Wren. The chair by the fire was still warm.",
      dark: "Holds the keys now. Every evening at the same hour she looks up the road, as if she were expecting two people.",
      gone: "Nobody saw which way she went. Her knife was on the table, and beside it a small wooden bird, not quite finished.",
    },
  },
};
