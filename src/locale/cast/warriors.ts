import type { CastText } from "./types";
export const warriors: Record<string, CastText> = {
  halla: {
    story: "Everyone else at the bar is sitting. She stands. She has an iron key on her belt as long as her hand, and has tried your door twice to see how it shuts. \"Halla Dorn. Captain of the gate, Harrow Keep,\" she says. \"You will have heard that it fell. You will not have heard how, or you would have asked.\"",
    arrive: "\"Accepted. I take the door. Who had it last night?\"",
    quirk: "Captain of the Gate",
    confide: {
      title: "A report, never delivered",
      text: "\"Report, landlord,\" says Halla. It is past midnight, and she is at attention. \"Harrow Keep, longest night. Gate shut at dusk. Snow from the north. Gate opened at second bell, from the inside, by the captain.\" She waits, looking at the wall over your head. \"That is where people generally leave the room.\"",
      c: [
        ["Ask her to go on", "She had not prepared any more of it. \"It was snowing,\" she says. \"There were children outside. Seven. No hats.\" She stops there, and thanks you for your time."],
        ["Ask how many were lost", "\"Eighty-four.\" She has them by barrack room, with their ages, and she gives you every one. The candle is a stub when she has finished. You had asked for a number."],
      ],
    },
    ask: {
      title: "Men in Harrow grey",
      text: "\"There is a toll on the King's Road, at the stone bridge,\" says Halla. \"It is not a lawful one. The men taking it wear Harrow grey.\" She has laid the key on the table, square to the edge. \"Eleven got out by the back stair that night. Sergeant Pell will be leading, he has the shoulders for it. They swore to my command, landlord. Nobody has ever dismissed them.\"",
      c: [
        ["Go and dismiss them", "\"Dawn,\" says Halla. \"Cold food, no fires.\" By the time you have found the chalk she has inspected everyone's boots, and sent one pair back."],
        ["Not now", "\"Understood.\" She writes it in a small book, with the hour, and your name beside it."],
      ],
    },
    quest: "Dismiss the garrison",
    end: {
      title: "Second bell",
      text: "Sergeant Pell sits against the parapet with his hands where she can see them. \"Why did you open it?\" he says. Nobody has asked her before. Halla gives it standing, as a report. Snow. Seven children, no hats. \"The smallest asked if they could put it down now. I said, put what down? I had the bar up by then. That was when I noticed that the snow was not melting on them.\"",
      c: [
        ["Relieve her, and take the key", "She holds it out before you have finished speaking. The teeth of it have left a mark in her palm. \"Relieved,\" says Halla, and Pell, from the ground, salutes. At supper that night she pulls out a chair."],
        ["Tell her to keep the key", "She hooks it back on her belt. \"Then there is still a gate,\" she says. From that night she walks the hall at every bell and puts her whole weight against the bar."],
      ],
    },
    barks: ["Bar tested at dusk. Holding.", "I will stand, thank you.", "Second bell. All quiet. Write that down.", "Who has the door? Say it out loud.", "One key. No gate. I still count it.", "Snowing. Keep away from the window."],
    late: ["If they look like children, fetch me.", "My post is the door. That is not a request."],
    battle: ["Close up. Shields. Hold.", "This one stays shut.", "One down. Close the gap."],
    fear: "Halla Dorn is afraid that it will snow, and there will be somebody at the gate again, and she will go down and open it. She is more afraid that she will not.",
    knew: "\"You stood at the gate and gave them the word,\" says Halla Dorn. \"I stood at a gate once, and I did not know. Did you know?\"",
    epilogue: "Halla Dorn keeps the night book at a hall with a stout door. Beside each date she puts the hour, the weather, and who was let in. The last column is the long one.",
    lost: "The key to Harrow Keep hangs beside the door now. Whoever has the night watch carries it, though there is nothing left that it opens. It is signed for, with the hour.",
  },
  torga: {
    story: "The mud on her boots is three different colours. Where another guest would lean a sword she has leaned a spade, and she runs her eye over you once, from your crown to your heels. \"You would want a long grave,\" says Torga. \"Do not mind me, my dear. Habit.\"",
    arrive: "\"Fair wage. Now, what is the ground like here, under the snow?\"",
    quirk: "Buries the Dead",
    confide: {
      title: "The sum",
      text: "There is a hole behind the woodpile, chest deep, and Torga is standing in it with a lamp. \"Keeps my hand in,\" she says. \"I did Dunmere by myself, you know. The cough had been through it while I was off selling onions. I came home with money for everybody.\" She trims a root with the edge of the spade. \"Four hundred and ten of them. I dug from the first thaw until the barley should have been up. Four hundred and eleven graves.\"",
      c: [
        ["Hold the lamp for her", "She tells you who lies next to whom. The baker has the gate. Two sisters who had not spoken in years are side by side, and can sort it out. She says nothing about the plot by the wall, only that the soil there is the best."],
        ["Say that the sum is out by one", "\"So it is,\" says Torga. \"I got the same.\" She climbs out, and fills the hole in again, and treads it flat."],
      ],
    },
    ask: {
      title: "The stones of Dunmere",
      text: "\"Goblins have got into my graveyard,\" says Torga. \"Down at the marsh edge. They have had the markers up to stand their pots on, and a shaman goes round at night with a light, reading out the names.\" She has cleaned the spade already. \"Most of them will put up with a bit of noise. But there is one plot with only boards over it, my dear, and boards burn. I do not like to think of it lying open.\"",
      c: [
        ["Go with her to Dunmere", "\"Bring a shovel,\" she says. \"I do not lend mine.\""],
        ["Not now", "\"Well, they are not going anywhere,\" says Torga. You hear her behind the woodpile until supper, breaking frost."],
      ],
    },
    quest: "The plot by the wall",
    end: {
      title: "Four hundred and eleven",
      text: "The last marker, by the wall, says TORGA in her own square lettering. \"I got in, when I had done the rest,\" she says. \"I thought, that is everyone. Then it snowed on me, and in the morning somebody had to sweep the others.\" She lifts the boards away. The shaman has laid a goblin child in there. It has been washed. It has a wooden bowl with it, and a spoon.",
      c: [
        ["Help her fill it in", "She does the corners by hand. Then she turns the marker about, and since nobody knows what a goblin would want on it, she cuts a bowl and a spoon. \"There,\" says Torga. \"Now it comes out right.\""],
        ["Ask where she will go, then", "She paces out a length beside the child and marks it with her heel. \"Here. It is good clay.\" She has it dug by dusk, and lies down in it to be sure of the fit. Very little frightens her after that."],
      ],
    },
    barks: ["Clay under this hall. It will hold.", "You sleep nice and straight, my dear. It helps.", "Frost is two feet down by now.", "Thirty-eight farms, and not one body to bury.", "I dug one this morning. Only a small one.", "Wipe that spade before you put it back."],
    late: ["The digging is done. I did enough for everyone.", "I have kept you the dry corner, my dear."],
    battle: ["Soft ground. Good.", "In you go.", "Lie still. I will come."],
    fear: "Torga is afraid that she will be the last again, and that nobody will be left who can dig.",
    knew: "\"I have counted {other} in with the rest, my dear,\" says Torga. \"I always count. Did you know, when you said it?\"",
    epilogue: "Torga went back to Dunmere and mended the graveyard wall. There are nine houses there again, on the dry side, and smoke from most of them. She has shown them where not to put the well.",
    lost: "Her grave was dug with her own spade. Somebody went back at the end, to get the corners square.",
  },
  krusk: {
    story: "\"I ran with Gruk'thak,\" says Krusk, before you have asked him anything. \"I say it first. Then you do not hear it from somebody else.\" He has scrubbed the warband's paint off his arms, and some of the skin has gone with it. The place he has picked is the furthest in the room from the fire.",
    arrive: "\"I will work. Do not thank me for it.\"",
    quirk: "Old Guilt",
    confide: {
      title: "The part that people skip",
      text: "Before he sits, Krusk pinches out the nearest candle. He is turning something over in his fingers, an iron door pin, black at one end. \"There was a mill,\" he says. \"Gruk'thak wanted it burned. There were people in it, up in the loft. You could hear them moving about.\" The pin goes round. \"I left him, after that.\"",
      c: [
        ["Wait for the rest", "The wait is a long one. \"Everybody hears it that way, and they think that I said no,\" says Krusk. \"I let them.\" He takes his blanket out to the yard, and sleeps in the cold."],
        ["Tell him that he did right to leave", "\"After,\" says Krusk. \"The word I said was after.\" He lights the candle again, so that you can see your way up the stairs."],
      ],
    },
    ask: {
      title: "Pitch",
      text: "\"Goblins went through Grubfang last night with a cart of pitch,\" says Krusk. \"I know the cart. I used to pull it. There is a new mill at Sallow Ford, and the marsh is up, so the whole village is sleeping in the loft.\" His hand has closed over the pin. \"I know how it is done. You do not start with the fire. You start with the door.\"",
      c: [
        ["Put it on the board", "He is in his boots before you have found the chalk. He does not sit down again until it is time to go."],
        ["Not now", "\"Then they had better sleep badly,\" says Krusk. He takes the night watch, and stands it with his face to the marsh."],
      ],
    },
    quest: "The mill at Sallow Ford",
    end: {
      title: "The one who went out by the wheel",
      text: "The door was pinned already when Krusk got to it. He took it off its hinges. Nineteen people climb down past him into the mud, and the last is an old woman with a burned neck, who stops. \"I was in the other mill,\" she says. \"I got out by the wheel. I saw you through the boards. You were crying, and you were leaning on the door.\"",
      c: [
        ["Stand beside him while he answers", "\"Yes,\" says Krusk. \"I burned it. That was me.\" He holds out the pin, and she drops it in the millrace. Then she says that there are forty sacks to be got out of the wet. He carries them until it is too dark to see her pointing."],
        ["Get him away from there", "He goes where you lead him. At the road he stops, and works the pin through the front of his belt, where anyone who likes can ask about it."],
      ],
    },
    barks: ["No candles near the flour. Move it.", "How many sleep upstairs? Is there a second way down?", "Give the warm side to somebody else.", "We found a farm once. Soup still on the table.", "Gruk'thak was good to me. That is the bad part.", "Who pinned that shutter? Open it."],
    late: ["If the roof goes, I get the people out. All of them.", "I know how to hold a door. I hate that I know."],
    battle: ["You know me. So run.", "Take it out of my skin.", "It should have been me."],
    fear: "Krusk is afraid of doors that open inward. He goes round the house in the night and pushes every one of them.",
    knew: "\"Somebody told me once that it had to be done,\" says Krusk. \"I did it. Did you know?\"",
    epilogue: "The mill at Sallow Ford has four doors, and Krusk hung every one of them. None has a lock. He used to eat outside with the carters. Somebody always came out to ask him in, and this year he went.",
    lost: "Krusk had never liked to be under a roof. They buried him in the open, with his face to the road. That night somebody went round the house and pushed every door, to see that it opened.",
  },
  edmund: {
    story: "\"Vane,\" he says, a moment late, like a man feeling for a step in the dark. \"Edmund Vane. How do you do.\" The armour is very fine, and it was made for somebody broader. He has packed the shoulders with a folded scarf, and he is hoping that you will be kind enough not to mention it.",
    arrive: "\"You are very good. I shall try to deserve it, truly.\"",
    quirk: "Borrowed Armour",
    confide: {
      title: "In general terms",
      text: "Edmund is polishing a crest that was clean an hour ago. \"Might I put something to you, in general terms?\" he says. \"Two brothers meet some men at a crossroads. One of them draws his sword. The other finds that he is lying in a ditch, a good way off, and that it has gone quiet. What would one call him, do you suppose? The second brother.\"",
      c: [
        ["Ask what the second brother did then", "\"Oh, he stayed there. It was the longest night, so there was a good deal of it. People went by. A whole household, in their house shoes, hand in hand in the snow. He did not like to call out. It looked private.\" He breathes on the crest, and rubs."],
        ["Say that you would call him alive", "\"Yes,\" says Edmund. \"I rather think that is what he cannot forgive.\" He folds the cloth in four, and thanks you for being frank."],
      ],
    },
    ask: {
      title: "A sword with a blue stone",
      text: "He has been at your elbow for some time, waiting for you to be less busy. \"I do hate to be a nuisance,\" says Edmund. \"The men who hold the crossroads below Vane Hall are offering a sword for sale. Blue stone in the pommel. It belongs to Edmund Vane.\" A pause. \"To me, that is. One ought to have gone back for it. I have twice got as far as the milestone.\"",
      c: [
        ["Go with him past the milestone", "\"Past it. Yes. Quite,\" says Edmund. He sleeps in the armour that night, in case he should think better of it by morning."],
        ["Not now", "\"No, of course. How thoughtless of me.\" He is so relieved that he cannot meet your eye for two days."],
      ],
    },
    quest: "The crossroads below Vane Hall",
    end: {
      title: "A soldier, name not known",
      text: "The fighting is over, and he is still standing where he stood for all of it. On the verge there is a mound, with a board that some carter must have put up. A SOLDIER, NAME NOT KNOWN. \"I have always told myself that my brother was shouting at me to run,\" he says. \"He was not, you know. He was only shouting my name.\" He takes off one glove. \"It is Piers.\"",
      c: [
        ["Hand him a knife for the board", "He cuts EDMUND VANE, deep, and misjudges the spacing. Then he draws the scarf out from the shoulders of the armour and leaves it on the mound. In the hall he will go on answering to Edmund for a while, he says. It is an awkward thing to bring up at supper."],
        ["Tell him that the name is his to carry", "He reads the board again, and leaves it as it is. \"Then Edmund Vane had better turn out to be brave,\" he says, and pulls every strap in by one hole. After that day he answers the first time he is called."],
      ],
    },
    barks: ["Sorry, did you mean me? Edmund. Yes. Quite.", "I do beg your pardon. Is this anyone's chair?", "It was my brother who ran, you know.", "House shoes, in all that snow. Forgive me. Nothing.", "These straps were cut for a larger man, I believe.", "Would it be a bother to sit away from the road?"],
    late: ["I should like to be in front, if nobody minds.", "If I step back, would you be so good as to shout?"],
    battle: ["Good day. I must insist.", "Still here. Do look.", "I did not run. I was here."],
    fear: "Edmund is afraid that somebody will shout for Edmund, and that he will run before he has remembered who that is.",
    epilogue: "There is a bench at the crossroads below Vane Hall, and a lantern. After dark a man in well-fitting armour will walk you as far as the next village, and apologise for the state of the road. He still has to think for a moment before he gives his name.",
    lost: "He had not moved his feet. The guild wrote to Vane Hall to say that Edmund was dead, and how well he had stood. The answer was courteous and short. It thanked them, and asked which son they meant.",
  },
  vaelis: {
    story: "Before coming in, they swept the snow from your step. The cloak is a road warden's, and nobody has cut one like it in living memory. \"Good evening, Fenn,\" says Vaelis, and then looks at you properly. \"No. It is some other landlord now. Did you pass anyone on the road, walking slowly, with a great deal to carry? They are expected.\"",
    arrive: "\"Until the one I wait for comes back, then. I may serve two at once.\"",
    quirk: "Older Than Kings",
    confide: {
      title: "It would not take the evening",
      text: "Everyone has gone up, and there is still a lantern at the gate. \"The one whose road this was asked me to keep the road until it came back,\" says Vaelis. \"I gave my oath on it. It could not stay. It had so much to carry, and more at every door. It told me that it would not take the evening.\" They raise the lantern a little higher. \"It is a long evening.\"",
      c: [
        ["Watch the road with them", "No one comes. Toward morning Vaelis mentions a child who went by on the third day, walking down the road alone with a bundle. They wished her good morning. They had been told to look out for somebody tired."],
        ["Ask which winter that was", "\"This one,\" says Vaelis. They consider the gatepost, and the height of the birches behind it. \"Those were smaller,\" they say, and are silent until it is light."],
      ],
    },
    ask: {
      title: "Merrin and Oste have not written",
      text: "\"Three of us were sworn,\" says Vaelis. \"Merrin and Oste have the barrows end of the road. They have sent no word since the harvest with the wasps.\" Nobody at the table can remember a harvest with wasps. \"It is not like them, and I should be sorry to report it. A carter tells me that their gate is open. He says that something with a bow is walking Oste's beat, and has let the dead onto the road.\"",
      c: [
        ["Go and relieve them", "From the bottom of their pack Vaelis takes two cloaks, brushed and folded, for Merrin and Oste to come home in."],
        ["Not now", "\"After the thaw, then,\" says Vaelis, who has never asked anyone which thaw."],
      ],
    },
    quest: "Relief for the barrows gate",
    end: {
      title: "The barrows end of the road",
      text: "The bowman had a clasp at its throat, and so did one of the swordsmen. Vaelis is wearing the third. They have laid the two of them straight and folded what there is of their hands. \"They kept it very well,\" says Vaelis. In the threshold of the gate there is a hollow, where two people have turned on the same spot, over and over. They put their palm in it. \"Landlord. How long does it take to do that to a stone?\"",
      c: [
        ["Tell them that the watch is over", "You say that what they are waiting for is dead, these four winters, and that you know it because you were there. Vaelis hears you out with the courtesy they would show to any traveller. Then they unpin the clasp, and set it down beside the others. On the way home they ask your name, and they keep it."],
        ["Say that somebody must still guard the road", "\"Yes,\" says Vaelis. \"I had thought so.\" They cover the two with the clean cloaks and pin all three clasps to their own. They walk home faster than they came, having three beats to cover."],
      ],
    },
    barks: ["There were more lights on this road in summer.", "Nobody has come by. I only like to look.", "Good evening, Anselm. No. Forgive me.", "They have moved the river since I last looked.", "I swept the step. Somebody is always tired.", "Which king is it at present?"],
    late: ["It is growing dark. It cannot be much longer.", "Someone is on the road. I ought to know that walk."],
    battle: ["Halt. Who walks here?", "You will turn back now.", "Their name. Quickly, tell me."],
    fear: "Vaelis is afraid that the one they are waiting for has come by already, and that they did not know the walk.",
    epilogue: "Once a year Vaelis walks the road from one end to the other, and asks at each door who lives there now. They have begun to write it down. The book is on its second volume, and most of the names are right.",
    lost: "They buried Vaelis standing, at the side of the road, as wardens used to be. People who pass the place after dark say good evening to it, and could not tell you why.",
  },
  hodur: {
    story: "A three-legged stool has been set down by the door, in the worst of the draught, though there are four better seats. The dwarf on it moves his lips now and then. You ask him his name. \"Hodur,\" he says. Then, lower, and to the wall, \"No, ma'am. Only the landlord.\"",
    arrive: "\"Near the door. Please.\"",
    quirk: "Answers the Dark",
    confide: {
      title: "Half of a conversation",
      text: "Hodur has moved his stool up against the north door, and his forehead is resting on the wood. \"Yes,\" he is saying. \"Bitter. No, ma'am, I have not. I am sorry.\" He leaves a gap, about as long as a reply. \"No, no trouble.\" Then he sees you there in your nightshirt, and gets up, and offers you the stool.",
      c: [
        ["Sit down, and listen", "You hear the wind, and Hodur being patient with it. \"Same question,\" he tells you, when the window has gone grey. \"Every night.\" It is the most that he has said to you since he came."],
        ["Ask what would happen if he stopped", "Hodur gives it some thought. His eyes go to the ceiling, and along it slowly, bed by bed. \"It would go up to them,\" he says."],
      ],
    },
    ask: {
      title: "Two knocks",
      text: "\"Hut,\" says Hodur. \"In Thornwood. Mine.\" He has been getting ready to say it since supper. \"Longest night. A knock. It asked me what I was afraid of. I said, nothing, ma'am, sorry. It went.\" His knuckles touch the table, very lightly. \"Then a knock. I said, nothing, ma'am, sorry.\" He touches the table again, and this time it is lower down, and there is no strength in it. \"Wolves there now,\" says Hodur.",
      c: [
        ["Go with him to the hut", "He ties the stool on his back, and a spade across it. \"Going out, ma'am,\" he tells the door. \"Yes. The landlord too.\""],
        ["Not now", "\"No hurry,\" says Hodur. He had hold of your sleeve. He lets go of it."],
      ],
    },
    quest: "Nobody has been to the hut",
    end: {
      title: "The second knock",
      text: "The hut is full of web and wolf hair, and its door is still shut. In the lean-to beside it, behind the stacked logs, a man's bones are sitting with a pedlar's pack held on their knees. He had been trying to keep the snow off it. Hodur sets the stool down and sits facing him for some time. \"I was polite to you,\" he says.",
      c: [
        ["Open the door of the hut", "Hodur carries the pedlar in, puts him by the stove, and lights it. \"Come in,\" he says. \"Sorry about the wait.\" They bury him when he is warm. That night, at the hall, you hear \"Good night, ma'am,\" quite early, and then snoring."],
        ["Find out where the pack was going", "There are needles in it, and ribbon, and a letter to a village that Hodur knows. He delivers it himself. Since then he answers before it has finished speaking, and nobody knocks twice at any door that he is near."],
      ],
    },
    barks: ["No, ma'am. They are asleep.", "Still here. Yes. Go on.", "Was that one knock, or two?", "Bitter, yes. It must be, out there.", "Not that one, ma'am. Talk to me.", "I have not, ma'am. I am sorry."],
    late: ["The lady has stopped asking. She is walking.", "Go to bed. I will talk to the lady."],
    battle: ["Excuse me a moment, ma'am.", "You listen to her, then.", "No, ma'am. Not them. Please."],
    fear: "Hodur is not afraid. It is very quiet where he is. Then you hear him close by, and he is talking to you: \"No, sir. Not tonight. Go to sleep.\"",
    knew: "\"{other} was afraid of those words, sir. All the night before. I heard it,\" says Hodur. \"Did you know?\"",
    epilogue: "Hodur went home to Thornwood. He owns two stools now. Pedlars say that he will not talk your ear off, and that the door is open before you have got your hand up to knock.",
    lost: "The stool came home on somebody else's back. That night the ones who slept nearest the north door all heard a voice outside it, asking very politely whether Hodur was in.",
  },
};
