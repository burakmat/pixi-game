import type { CastText } from "./types";

export const clerics: Record<string, CastText> = {
  maud: {
    story: "She sits side-on to you, with her hands pushed up inside her sleeves. \"Say it to this ear,\" she says, a little too loud. \"The other is spent. I rang the bell at Saint Orrin's.\" Out in the yard the wind stirs the rope on your well, and she moves to a chair where she cannot see it.",
    arrive: "\"Is there a bell in this house? Good. Do not get one.\"",
    quirk: ["Saint Orrin's Ringer", "+18% healing, +20% damage to undead and the Hollow."],
    heroic: ["Rung In from the Fog", "Brings back the last friend to fall with 40% health, heals everyone for 20%, and hits every enemy lightly, stunning them for a moment."],
    confide: {
      title: "The rope from the well",
      text: "Maud has brought the well rope indoors, and she has done it with a stick so as not to touch it. \"We had fog,\" she says. \"You ring for fog. One stroke a minute, so that anyone out on the moor can walk to it. I began at four, and they came in. I could hear the pews filling up under me.\" She turns her good ear to the wall. \"About six o'clock I remembered that everyone was at home that day. There was nobody out there to ring for.\"",
      c: [
        ["Carry the rope out for her", "She stands at the door and listens to you go all the way to the well and back. In the morning there is a cloth over your porridge, to keep it warm."],
        ["Ask her who came in", "\"Families,\" says Maud. \"Hand in hand, down the aisle. And the front one of each had the other arm out, like this, as if somebody had hold of it.\" She looks at her own hand, and puts it back up her sleeve."],
      ],
    },
    ask: {
      title: "A note she knows",
      text: "\"That is my bell,\" says Maud, loudly enough to stop the talk at the table. Nobody else can hear anything. \"Up in the Barrows. She has a crack in the lip, and she drops at the end of the note.\" From her sack she takes an iron clapper as long as her arm. \"I had this out of her so that she could never be rung again. When they got up to leave that night, my parish went with them. Sixty-one. I stayed up in the tower and counted them out by the click of the gate.\"",
      c: [
        ["Go up there with her", "She straps the clapper across her back with two belts. There is a coil of good rope by the door, and she walks round it."],
        ["Not now", "\"What?\" says Maud. You say it again, to the other ear. \"No,\" she says. \"I heard you.\""],
      ],
    },
    quest: "The bell from Saint Orrin's",
    end: {
      title: "What was owed to sixty-one",
      text: "They had slung her from a beam across the passage, and the floor is littered with the finger bones they struck her with. Maud lays her palm against the bronze. \"When somebody dies, you ring,\" she says. \"Nine strokes for a man, six for a woman, three for a child. That lets them go. I came down from the tower and I ran, and nobody was ever rung for.\" There is a rope on the bell already. Maud has stopped in front of it.",
      c: [
        ["Hang the clapper, and stand by her", "She takes hold of the rope. It lasts until evening, and she never loses her place. After the last stroke she puts both arms round the bell to still it, and on the hill there is only wind."],
        ["Help her bury the bell", "You dig where she points. The clapper she keeps. Twice on the way home she stops to listen, and from that day nothing dead comes near her without her head turning first."],
      ],
    },
    barks: ["Say that again. This side.", "That was ten o'clock. I do not need to look.", "Who left a rope lying there?", "Fog coming. Keep your voices down.", "Somebody is humming. Stop it, please.", "You can feel a bell through a floor, you know."],
    late: ["If the fog comes in, nobody call out.", "I would ring for you. You should know that."],
    battle: ["On my stroke.", "Come in out of the fog!", "Up. I have not rung for you."],
    whisper: "The ringer kept such good time. One stroke a minute. I had so many out there with me that evening, and none of us could see the path.",
    epilogue: "Maud went back to Saint Orrin's and lives at the foot of the tower. On foggy days she stands at the gate and calls out across the moor herself. She asks each one for a name before she lets them by.",
    lost: "It took two people to carry Maud's clapper home. It hangs over the bar. When a door slams it gives out a note, very low, and the whole room waits for it to finish.",
  },
  leof: {
    story: "\"Friend, that is a bad knee, and I can tell you so from here,\" calls the man at the end of the bar. Then he shuts his mouth as if it had burned him. His coat is sewn with rows of little pockets, and all but one are empty. He puts down a coin for his beer, considers it, and puts down a second. \"In case anybody is counting,\" he says, with a glance at the ceiling.",
    arrive: "\"No refunds, friend. That was a joke. You may have it all back.\"",
    quirk: ["One Good One in the Batch", "+8% healing, +1 to dice rolls, +1 luck. A won fight now and then turns up something extra."],
    heroic: ["The Blue Bottle", "Clears stuns, burns, poison, slowing and weakness from everyone, then heals them for 42% of their health."],
    confide: {
      title: "What was in it",
      text: "Leof is polishing a small blue bottle with a finger of something black in the bottom. \"Ditch water,\" he says. \"Honey, so that it tasted dear. Lamp-black, for the look of it. Twenty years I sold that, friend, up and down the road, and it never cured a hiccup. I was easy in my mind about it. Then I sold one to a woman whose girl had stopped breathing at noon.\" He holds the glass up to the candle. \"At four o'clock the girl asked me for bread.\"",
      c: [
        ["Ask what he is afraid of", "\"The bill,\" says Leof. \"I never gave a thing away in my life without meaning to come back for the money. Why should He?\" He moves his stool a little nearer to yours."],
        ["Tell him that the girl was only asleep", "\"I would pay well for that,\" he says. \"Say it again, slower. No. No, friend, I know the trade too well.\""],
      ],
    },
    ask: {
      title: "Two coins a cup",
      text: "\"There is a crew by the old toll on the King's Road, selling water,\" says Leof. For once he keeps his voice down. \"A girl has washed her hands in it. The girl who got up, they call her. They keep her on a rope, and they say friend to everybody.\" He goes through his empty pockets one after another. \"That is my pitch, word for word. I went round her whole village the next morning and sold them the rest of the batch. They were burying each other by the week's end. Nobody else got up.\"",
      c: [
        ["Go and get her", "\"What do I owe you?\" he asks. Nothing, you tell him. You can see that it is the worst answer you could have given."],
        ["Not now", "\"Of course, friend, of course, take all the time you like,\" he says, smiling at everyone. His supper goes back to the kitchen with nothing gone from it."],
      ],
    },
    quest: "The girl who got up",
    end: {
      title: "What Annis remembers",
      text: "Her name is Annis, and she is thirteen now. While Leof cuts the rope from her ankle she looks hard at his face. \"You are the one who stayed,\" she says. \"Three nights. You kept the fire up when my mother could not stand, and you told me every town on the road.\" Leof has never mentioned three nights. He says that it was the bottle, he is nearly sure that it was the bottle. \"I never drank it,\" says Annis. \"It smelled of ditch.\"",
      c: [
        ["Say nothing, and let him hear it", "He draws the cork and empties the bottle into the road, where it makes a small black puddle. Then he walks her home to her mother, naming the towns in order, and Annis puts him right when he misses one."],
        ["Ask him who did it, then", "Leof has looked up before he can stop himself. He buttons the bottle back into its pocket. From that day he works as if somebody were standing over him with a slate."],
      ],
    },
    barks: ["Did anybody bless this bread? No? Good.", "I paid for that. I paid twice. Write it down.", "Never trust a man who calls you friend, friend.", "Thunder, in winter? No. It was a barrel.", "Who has honey? I can smell honey.", "It is free? Then what does it cost?"],
    late: ["I have started praying. I keep it short, to be polite.", "Friend, if I get up again after, do not sell it."],
    battle: ["Step up, friends, step up.", "Please. One more that works.", "No! I can fix that, friend."],
    whisper: "The pedlar thinks that somebody is coming to collect from him. I told him that it was not me. I do not believe it helped.",
    epilogue: "Leof keeps a shop at a crossroads, and sells honey and clean bandages. The sign over the door says that nothing inside works miracles. He repaints it every spring, and looks at the sky when he has finished.",
    lost: "There was a queue at Leof's grave, and nobody had arranged it. Some of them had bought ditch water from him once. They had walked a long way to say that they had known.",
  },
  kelda: {
    story: "Before you can speak, a broad old dwarf in a clean apron has felt your forehead and told you to eat something. A red string goes four times round her wrist, knotted all along its length. \"One for every child I have caught,\" says Kelda. \"Three hundred and two.\" Her thumb runs down the knots while she talks. It jumps over the first.",
    arrive: "\"Good. Boil some water. No, nobody is having a baby. Boil it.\"",
    quirk: ["Wrapped Tight", "Her healing also leaves a shield, worth 35% of what she healed."],
    heroic: ["Breathe, Now", "Brings back the last friend to fall with 55% health, heals everyone for 16%, and shields everyone for 12% of their health."],
    confide: {
      title: "The knot she skips",
      text: "\"Hold this end. Do not pull,\" says Kelda. A letter has come, and she is undoing a knot over it. A baker in the south, sixty years old. \"Feet first, that one, and he shouted the house down.\" The knot gives, and she smooths the place flat with her nail. You are holding the oldest of them. It has gone black with handling. \"Leave that be,\" she says. \"That is my own girl, Brenna. I have been told that she is gone. I have not heard it.\"",
      c: [
        ["Keep hold of the string", "She does not ask for it back. She tells you about the baker instead, everything she has, down to the colour of his mother's curtains, and you go up to bed missing him."],
        ["Ask her what the difference is", "\"I have stood outside a great many doors, child,\" says Kelda. \"When you hear it, you know.\" She winds up the string and sends you to bed, in your own house, and you go."],
      ],
    },
    ask: {
      title: "Four pieces of paper",
      text: "The note has been folded so often that it has come apart. Kelda fits the four pieces together on the table and holds them down with her thumbs. Come when you can, Mother, it is early. \"Brenna's man burned charcoal in Thornwood,\" she says. \"I had a breech in my hands when that came, and a stranger screaming. I said I would go at first light. By first light the snow had shut the road. And when it opened, I found that I had a great many other calls to make.\"",
      c: [
        ["Go with her", "\"Wool next to the skin,\" she orders. \"And eat first.\" She packs her birthing bag, the whole of it, down to the little blanket. Nobody says a word about it."],
        ["Not now", "\"No. It never is,\" says Kelda, and goes to see about somebody's bad tooth. The four pieces lie on the table until dark, and people eat round them."],
      ],
    },
    quest: "Come when you can, Mother",
    end: {
      title: "The burner's hut",
      text: "The wolves had the yard, but the door had held, and the shutters are still pegged. Brenna is in the bed with her hair combed and the child in the crook of her arm. Kelda turns back the blanket. For a long time she looks at the cord, which is tied off in two places and cut clean between. \"There was nobody to help her,\" she says. \"And look at that. That is my knot. She did every bit of it right. It was only the cold.\"",
      c: [
        ["Hold the string for her", "She ties a new knot first, because the child was born and ought to be counted. Then she unties two. It takes until the light goes, and in all that time she does not give you a single order."],
        ["Tell her that she may leave them in", "\"Then you tie the little one,\" she says, and you do it, badly. Both knots stay on the string. Ever since, when somebody is bleeding, Kelda is beside them before they have called out."],
      ],
    },
    barks: ["Sit. Boots off. When did you last eat?", "You came early, I would say. You have the look.", "Boil that cloth, child. Now boil it again.", "No letters before breakfast, thank you.", "A woman looked in at a birth once. Too small, she said.", "Three hundred, and they all have your cough."],
    late: ["Eat. Nobody holds a door on an empty stomach.", "I bring them in. I will not stand here and see you out."],
    battle: ["Get behind me, child.", "Breathe! Breathe, I said!", "None of that. Open your eyes."],
    whisper: "The midwife ties a knot for each one, so that she will always know how many there are. It is such a sensible idea. I wish that somebody had told me.",
    epilogue: "Kelda opened a house for mothers on the King's Road, with a red door and too many blankets. The string goes five times round her wrist now. When she is sent for, she puts down whatever is in her hands and goes.",
    lost: "The string was still on Kelda's wrist when she came home. Five grown people sat up all night over it with one candle, and added a knot at the end for her. It is a bad knot. It has held.",
  },
  holga: {
    story: "The half-orc at the bar has rolled up her sleeves and is washing her arms to the elbow, in a basin that she brought with her. \"I do the dead, love,\" she says. \"Wash them, comb them, see them right. It is company. The last one was on about his brother-in-law until I had finished both his feet.\" She dries between her fingers. \"Do yours talk much?\"",
    arrive: "\"Lovely. Where can I warm some water? They do hate it cold.\"",
    quirk: ["On Speaking Terms", "+25% damage to undead and the Hollow. She takes 30% less corruption."],
    heroic: ["One Last Word", "Brings back the last friend to fall with 35% health, damages and slows every enemy, and heals everyone for 10%."],
    confide: {
      title: "The one who said nothing",
      text: "For want of anybody to work on, Holga is combing out a wool scarf with a bone comb. \"This was my mother's,\" she says. \"She had the trade before me. I asked her once what hers talked about while she did them. She put the cloth down, and she went and stood in the yard. I was seven. I thought, well, hers must be rude.\" The comb goes through the wool. \"Then it was her on the table, love, and I did her hair nicely, and she never said one word to me. I must have upset her.\"",
      c: [
        ["Ask what her mother was like", "\"Quick,\" says Holga. \"Never a drop on the floor.\" She talks until the candle is done. Then she combs your hair as well, since she has the comb out, and her hands are very warm."],
        ["Tell her that nobody else hears them", "\"What, nobody?\" says Holga. She thinks about it for some time, with the scarf in her lap. \"Then who have they been telling?\""],
      ],
    },
    ask: {
      title: "What the carter heard",
      text: "\"The carter says that there is a woman talking at night, up in the Old Barrows,\" says Holga. \"He says that she sounds like me. Well, my mother is up there, love. East side, under a good stone.\" She has scrubbed one patch of your table quite white. \"Eleven years, and not a word to her own daughter. Now she is chatting to a carter. I would like to know what I did.\"",
      c: [
        ["Go up and ask her", "Holga packs the basin, a clean sheet and the good soap. After some thought she puts in a second towel, for you."],
        ["Not now", "\"Oh, she can wait,\" says Holga. \"They are very good at it.\" She goes over the white patch once more."],
      ],
    },
    quest: "A word with her mother",
    end: {
      title: "Warm water",
      text: "The stone has been dragged aside, and ghouls have been sleeping in the grave. She is there underneath their litter, with her hands folded the way that Holga folded them. Holga builds a fire and warms the basin, and washes her all over again from the forehead down. She gives her the news from the village. Now and then she stops with her head on one side. \"Nothing,\" she says at last, and wrings out the cloth. \"That was never her talking, up here.\"",
      c: [
        ["Say that perhaps she had nothing left to say", "\"The ones who talk all want something,\" says Holga slowly. \"I never thought of that. She was all right, then. She was only finished.\" She cries a little without stopping work, and sets the stone back straight."],
        ["Ask who the carter heard, then", "\"Somebody who wanted me to come,\" says Holga. She empties the basin and looks down the dark end of the passage. \"And I came, love, did I not?\" She has stopped answering the first time that she is called."],
      ],
    },
    barks: ["You have nice hands, love. I notice hands.", "He is not cross. He only wants his boots back.", "Who moved my basin? No, not you. Him.", "They all say it is cold. Not the ones off the road.", "Not one of them ever told me he was pushed.", "It is so quiet, with only you lot in here."],
    late: ["I have put the good sheets by, just in case.", "If it is you, love, I will warm the water first."],
    battle: ["Evening. Who is first, then?", "You can tell me after, love!", "Oh, love. Not on that floor."],
    whisper: "The big one is so careful with them. She always warms the water. I did that too, at first. Then I saw that they had stopped minding.",
    epilogue: "Holga has the end house in a village that took a while to get used to her. She washes their dead, and afterwards she goes round and tells the family what was said. A good many quarrels have been settled that way.",
    lost: "They did for Holga what they had seen her do for others, and they talked to her all the while. Somebody asked if the water was too hot. Everyone waited a moment, to be polite.",
  },
  elowen: {
    story: "It is noon, and the lamp at her elbow is lit. \"You favour your left boot,\" she says, turning to you. Her eyes are pale, and they settle a little to one side of your face. You ask about the lamp. \"Oh, that is no use to me,\" says Elowen. \"It is for whoever is behind me.\" You look at the door. It is shut, and nobody came in after her.",
    arrive: "\"How kind. Might I have a window on the road side? It is for the lamp.\"",
    quirk: ["She Hears It Coming", "Everyone in her party has +5% dodge."],
    heroic: ["A Light Left Burning", "Heals everyone for 22%, shields everyone for 20% of their health, and speeds everyone up for a short while."],
    confide: {
      title: "Forty paces from the step",
      text: "Midnight, and she is out on the step filling the lamp, with one finger hooked over the rim to feel the oil rise. \"He stops when I stop,\" says Elowen. \"There. Did you hear? He has a nail loose in the right heel. It wants seeing to.\" The yard is empty as far as the light goes. \"Nineteen years, and he has never come closer than forty paces. I believe he does not want me to see what he looks like now. I have been wondering how to put it to him.\"",
      c: [
        ["Sit down and listen with her", "It takes a long time. Then, out past the gate, leather creaks, as it does when a tired man shifts from one foot to the other. Elowen moves along the step to leave a space."],
        ["Ask if you should bar the gate", "\"If it would help you to sleep,\" she says. \"He has never once tried a gate.\" She holds up the lamp, so that you can see to do it."],
      ],
    },
    ask: {
      title: "Nobody on the road",
      text: "\"The steps have stopped,\" says Elowen. She has come down without her stick, and the lamp is shaking. \"Somewhere back in Thornwood, on the stream path. I have always let people think that I did not know whose they were. His name is Taren. We were lodging at the twenty-first hearth on the longest night, and when I heard the bar go up I climbed out at the back. I called to my husband to follow me. I did not wait to hear if he could.\"",
      c: [
        ["Go back for him", "She trims the wick by feel and fills the lamp to the brim. \"Would you walk ahead of me?\" she says. \"I should like to be the one behind, for once.\""],
        ["Not now", "\"No, you are worn out. I heard you on the stairs,\" says Elowen. She sets the lamp in the window and sits down beside it, with her cheek against the glass."],
      ],
    },
    quest: "The steps have stopped",
    end: {
      title: "A nail loose in the right heel",
      text: "He is standing on the stream path with his back against a tree, and there are more dead wolves round him than you fought. There is frost on his shoulders, and it does not melt. He turns his face to the lamp like a man coming in from a field. Elowen walks the forty paces. She puts her hand to his cheek, and then she finds his collar and sets it straight. \"You have got thin,\" she tells him. \"You might have said.\"",
      c: [
        ["Tell her that he can stop now", "She puts out the lamp with two wet fingers. In the dark there is the click of a nail, and then the sound of someone sitting down. When you strike a light his eyes are shut, and she has his coat round her."],
        ["Fill the lamp, and start for home", "She goes in front. After a mile there is a step behind you, and a nail clicks on a stone. Elowen lifts her head. From that night on there is nothing in the dark that she does not hear before you do."],
      ],
    },
    barks: ["You have changed your boots. I liked the others.", "Is it lit? I can smell it, but I like to be told.", "Would you leave that curtain open? How kind.", "Somebody is standing very still over there.", "They have no light out there. Nobody thinks of that.", "He was always polite about doors."],
    late: ["A lamp in every window, please. I will buy the oil.", "There are a great many feet on the road tonight."],
    battle: ["On your left. Breathing.", "This way! Come to the light!", "Whose step just stopped?"],
    whisper: "The blind woman leaves a lamp out for us. It is a very small one. You would be surprised how many of us walk by it.",
    epilogue: "Elowen looks after the lamps on the King's Road, one to every mile. She walks the whole of it at dusk with a can of oil. When she has lit the last, she stands beside it for a while, in case somebody is still catching up.",
    lost: "The lamp was alight beside Elowen when they reached her, and they kept it in all the way home. It stands in the road window. Whoever goes up last fills it, and nobody has had to be asked.",
  },
  yorick: {
    story: "Three carters are drawing straws for who pays. A big man in a brown habit gets up from the next table, takes the straws out of the fist that is holding them, and breaks the lot. \"I will pay,\" he says. \"Do not do that near me.\" Then he comes over and names you his wage, and it is a high one. \"It is not all for me,\" says Yorick. You wait, but that is the end of it.",
    arrive: "\"Brother Yorick. Drop the Brother. I will take the first week now.\"",
    quirk: ["A Rough Sort of Blessing", "+20% damage."],
    heroic: ["The Short Straw", "Gives up 30% of his own health to heal everyone for 40%, and brings everyone's heroic move 25% closer."],
    confide: {
      title: "Eight long and one short",
      text: "There is straw on the floor from somebody's boots. Yorick is picking it up and snapping every stalk. \"Nine of us in that house,\" he says. \"Something used to come to the gate at night and ask for help. That was its word. Very civil. The prior reckoned that one man would settle it, and God could do the choosing. So. Eight long, one short.\" Snap. \"Anselm was seventeen. He looked at what was in his hand and he said, Oh, it is me. As if he had won something.\"",
      c: [
        ["Get down and pick up straw with him", "Between you the floor is clear as far as the door. \"Ask me who cut them,\" he says then. You ask. He gets up off his knees and goes to bed."],
        ["Say that somebody had to go", "\"Somebody did. Fair is fair,\" says Yorick. \"That is what I said, and I said it louder than anyone.\" He throws the straw on the fire and stands too close to it."],
      ],
    },
    ask: {
      title: "Brown habits, rope belts",
      text: "\"There is a gang robbing carts on the King's Road, dressed as monks,\" says Yorick. \"They are monks. I know the big one by how he stands.\" He lays a straw in front of you. Near the end is a nick, the sort that a thumbnail makes. \"I cut the lots. I marked the short one, so that I would not be the one to pull it. I did not think about who would. I was gone before morning, and I left them the rest of the bundle.\"",
      c: [
        ["Go with him", "\"Nobody draws for who goes in first,\" he says. \"I go in first.\" He cuts off his rope belt and leaves it on the bar, so that you will be able to tell him from the others."],
        ["Not now", "\"Then pay me on time,\" says Yorick. \"The half of it goes to Anselm's mother. She thinks that the order sends it.\""],
      ],
    },
    quest: "The brothers at the toll",
    end: {
      title: "The rest of the bundle",
      text: "One of them is still breathing, propped against a cart wheel in his brown habit. \"We went on using your straws,\" he says. \"Night after night, until there were only the four of us who knew where to feel for it.\" He gets the bundle out of his sleeve. \"Anselm knew, Yorick. He had watched you cut it. He told me so at the gate. He said to leave you be about it, because you had looked so frightened.\"",
      c: [
        ["Burn the straws with him, here on the road", "While they burn he says what he did, out loud, to anyone on the road who will stand still. Then he says the prayers for Anselm from beginning to end. His voice goes once, and he starts that line again."],
        ["Let him keep the short one", "He finds it with his thumb, without looking, and puts it up his sleeve. Since then, when there is something bad behind a door, Yorick is through it before anyone can ask who is going."],
      ],
    },
    barks: ["I will have the small piece. Do not argue.", "Pay me first. Then tell me what the job is.", "Nobody tosses a coin in this house.", "Fair is fair. God, I hate that saying.", "It asked for help. That was the word it used.", "Whose turn is it? No. Sit down. I will go."],
    late: ["If it wants one of us, nobody draws. I go.", "Settle up with me tonight. I like to be square."],
    battle: ["Me first. Fair is fair.", "Take it out of me!", "That one was meant for me!"],
    whisper: "They sent me the youngest of the nine. He said that he was sorry he was not somebody more useful. I had only asked who was free to help.",
    epilogue: "Yorick took his pay and walked south, to tell a woman where her money had been coming from. He was there a week before he managed it. She set him to mending the roof, and nobody has told him to stop.",
    lost: "There was very little in Yorick's purse, for a man who charged so much. There was a list of sums sent to a woman in the south. The guild sends them now, and signs them from the order, as he did.",
  },
};
