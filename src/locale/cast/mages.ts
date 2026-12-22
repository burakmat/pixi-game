import type { CastText } from "./types";
export const mages: Record<string, CastText> = {
  sabine: {
    story: "She has pulled her stool so close to the fire that the hem of her skirt is smoking, and she is still wearing gloves. Her eyes go round the room and stop once on every head. \"Sabine Roe. I used to teach,\" she says. \"All these people came in by the door? You saw each of them do it?\"",
    arrive: "\"I will need a list of who sleeps here. Names, and which bed.\"",
    quirk: ["Slow to Go Out", "Her hits can set enemies burning, for 35% of her damage a second."],
    heroic: ["The Shut Doors", "Strikes every enemy very hard, and sets them all burning."],
    confide: {
      title: "One more than there should be",
      text: "Sabine is standing in the passage with a candle, outside the room where the others sleep. \"Twenty-three went up to bed that night,\" she says. \"I called the register in the dark, because they liked it. Every one of them answered. Then I went down the row and put my hand on each blanket.\" The wax is running over her glove. \"Twenty-four.\"",
      c: [
        ["Walk down the beds with her", "You go along the row together, and the number is right. She does it once more by herself. After that she lets you take the candle."],
        ["Ask what she did", "\"I was the only teacher awake,\" she says. \"That hall had two doors, and I had the key to both.\" She goes back to the fire and holds her hands almost in it."],
      ],
    },
    ask: {
      title: "Iron, sold by weight",
      text: "A pedlar has left a hinge on the bar, as long as your forearm and burned black on one side. Sabine will not let go of it. \"There are thieves living in what is left of my school,\" she says. \"They have started on the doors. I locked those doors, I lit the fire, and I stood on the step until the roof came down. I have only ever seen the outside of them. I should like to see the other side before it is all nails.\"",
      c: [
        ["Go to the school with her", "She takes a key from round her neck and pushes it down inside her glove, against the palm. \"Good,\" she says. \"Dress warmly. Everyone, please.\""],
        ["Not now", "She buys the hinge from the pedlar with her own money. It goes under her pillow, and in the morning there is rust on her cheek."],
      ],
    },
    quest: "Both doors of the school",
    end: {
      title: "The other side of the doors",
      text: "The thieves had laid both doors across trestles, ready to be broken up. Sabine turns the first one over by herself. The inside is burned smooth. She takes off a glove and goes over it with her fingers, low down, where a child would reach. \"Nobody scratched at it,\" she says. \"Nobody even tried the handle.\" Behind her, in the ash, are the iron frames of the benches. Every one has been turned to face this way.",
      c: [
        ["Stay while she calls the register", "She has it by heart, and she waits a moment after each name. Then she puts her key into the lock and leaves it there. A mile down the road she unbuttons her coat."],
        ["Tell her it is finished", "\"They sat down for it,\" says Sabine. \"Whatever it was, they sat down for it.\" She locks both doors where they lie, and keeps the key. Her hands are very steady after that, and no warmer."],
      ],
    },
    barks: ["Sit nearer the fire. All of you.", "Is that everybody? Say your names.", "I can hear one too many breathing.", "My third pair of gloves since autumn.", "A door should open outward. Remember that.", "Who let the cold in? Somebody did."],
    late: ["I shall call the register tonight. Answer me.", "If I tell you to burn it, burn it."],
    battle: ["Eyes to the front.", "Stay in your seats.", "Who is missing? Who?"],
    whisper: "Your teacher holds her hands almost in the coals. I could tell her how it was for the children. They were not frightened. She has never asked me.",
    epilogue: "Sabine Roe keeps a school by the crossroads, and there is no lock on any door in it. She still calls the register after dark. One summer she was seen without her gloves.",
    lost: "When they carried Sabine Roe in, her gloves were off and her hands were warm. They stayed warm until evening.",
  },
  nimue: {
    story: "The wooden cup in front of her is her own, and she has laid the tavern spoon face down beside it. Each time somebody comes in she looks up at them, and then quickly at the floor. \"Nimue,\" she says. \"Do eat that while it is hot. No reason. I say it to everyone.\"",
    arrive: "\"I will come. A room with no glass in the window, if you have one.\"",
    quirk: ["She Knows Who Is Next", "+50% damage to enemies below 35% health, +5% critical chance."],
    heroic: ["The Day and the Hour", "Three heavy blows at whichever enemy is weakest, with 60% more damage to the dying."],
    confide: {
      title: "What she told Ysane",
      text: "Nimue has hung her shawl over the window, because the dark outside had made a mirror of it. \"I told somebody once,\" she says. \"My sister asked me on her birthday, and I had been drinking wine. I said, the first snow. Ysane thanked me, and finished cutting the cake. Before the week was out she had gone away, so that I would not have to be there for it.\"",
      c: [
        ["Ask what Ysane was like", "\"Dreadful at cards,\" says Nimue. \"She sang while she cheated.\" She talks until the candle is done, and in all that time she looks straight at you and does not flinch."],
        ["Ask how long you have", "She straightens the shawl on its nail. \"Wear the thicker coat tomorrow,\" she says, and that is all you can get out of her."],
      ],
    },
    ask: {
      title: "A day this winter",
      text: "The mirror lies between you, tied up in black cloth. \"I looked into it once,\" says Nimue. \"Mine is a day this winter. Before it comes, I want to know if I have ever been right.\" She tests the knot. \"A huntsman tells me of a hut in Thornwood, grown over with web. He says a woman used to sell him bramble jam there, and that she sang.\"",
      c: [
        ["Go and find the hut", "She packs the mirror first, and then the bread. At the door she turns back to tell you to finish your supper."],
        ["Not now", "\"Of course,\" says Nimue. \"Another day.\" You have never heard her say that to anyone. By her face, she has not either."],
      ],
    },
    quest: "A hut grown over with web",
    end: {
      title: "The year on the last jar",
      text: "They cut the door free. The hut is swept and empty, and there are no boots on the mat. Along the shelf stand jars of bramble, each with the year on it in a round hand. Nimue reads them to the end, and then she reads them back again. \"She went past it,\" she says. \"Three years past it, making jam.\" The mirror is in her hand, still tied.",
      c: [
        ["Hold the mirror for her", "She looks for about as long as it takes to breathe out. \"Oh,\" she says. \"It has moved.\" She will not tell you where to. On the way home she eats half a jar with a spoon, and looks at herself in the back of it."],
        ["Take her home before dark", "She leaves the cloth tied. \"So it can be argued with,\" says Nimue. That night she looks at everyone in the hall for longer than is comfortable, like a woman deciding where to begin."],
      ],
    },
    barks: ["Write to your mother. No reason.", "Would you cover that window, please?", "Have the last piece. Go on. Have it.", "You two should make it up tonight.", "I never say goodbye. I say, mind the step.", "People will ask. They think they want to know."],
    late: ["What knocks has one night left. The same one.", "Ask me in the morning. Please, do ask me."],
    battle: ["Stay close to me today.", "It is now. I am sorry.", "I knew. I did know."],
    whisper: "She knows the hour for every one of you, and she keeps it to herself. I call that good manners. But do notice whom she is kindest to.",
    epilogue: "Nimue sits with the dying in three villages. She always arrives in good time, and never says how she knew. In her own house there is a mirror by the door, with nothing hung over it.",
    lost: "Nimue had paid what she owed that week, and given her good blanket to the youngest. Nobody had remarked on it.",
  },
  orsik: {
    story: "Somebody has moved the lamp to the end of the bar, and there is a dwarf under it with ink in his beard. \"Orsik,\" he says. \"Firstly, I can pay my way in work. Secondly, I understand that this is the fortieth hearth. I have written about the other thirty-nine.\" He shuts the book before you can see how it ends.",
    arrive: "\"I accept. I withdraw that. I accept if there is a desk.\"",
    quirk: ["Notes in the Margin", "His ability is ready 30% faster."],
    heroic: ["Seven Footnotes", "Seven bolts of lightning, each at an enemy picked by chance."],
    confide: {
      title: "The stub",
      text: "\"Tell me what you see,\" says Orsik. The great book is open at the back. Its last page has been torn out in a hurry, and a thumb's width is still in the binding, with the beginnings of the lines on it. \"Firstly, that is my ink. Secondly, it is my hand. I have no memory of a thirdly.\" He has taken off his spectacles. \"Nineteen years of work. I have always told people that it was a thief.\"",
      c: [
        ["Read the stub with him", "Most of it is figures. The last line begins \"I am\", and there the tear runs through it. He copies those two words onto a clean sheet and leaves room after them."],
        ["Ask where he was when he wrote it", "\"In the Old Barrows, the summer before last,\" he says. \"I went in at haymaking. I came out with the book under my arm, and they were bringing in the apples.\" He clears his throat. \"I had put that down to poor note-taking.\""],
      ],
    },
    ask: {
      title: "A reference to be checked",
      text: "There is clay on Orsik's good robe, and he has not noticed. \"I have bought a pair of spectacles from a grave robber,\" he says. \"They were on a bench, in a side chamber of the Old Barrows. He thought a scholar might want them.\" He lays them next to the pair from his own nose. The same maker, and the same bend in the left arm. \"I should like to consult the bench.\"",
      c: [
        ["Go down there with him", "\"Noted,\" says Orsik. He gets as far as the stairs. \"Thank you,\" he adds, and writes that down as well."],
        ["Not now", "\"Deferred,\" he says, and makes a mark in the margin. Later he tries on the old spectacles, and takes them off again very quickly."],
      ],
    },
    quest: "A bench in the Old Barrows",
    end: {
      title: "The last page",
      text: "The benches in the side chamber are full. Orsik asks you to keep the lantern low. In the front row there is one gap, as wide as a dwarf, with a page lying in it. He holds it to the stub, and the edges meet. It is a table: thirty-eight households, the number of souls in each, and then a column of thirty-eight noughts, with its heading scratched out. Below that is the last line. \"I am not cold any more.\"",
      c: [
        ["Walk him out into the daylight", "On the grass he uncorks his ink and writes under the last line, \"I withdraw that.\" His hand shakes so much that he has to sign it twice. He asks you to witness it, and you do."],
        ["Tell him to put the page back in", "He sews it in that night with black thread, and reads it every morning with his thumb over the end. \"Something down there was kind to me,\" says Orsik. \"I intend to establish what.\""],
      ],
    },
    barks: ["That is conjecture. I like it, but it is.", "Firstly, who has moved my ink?", "Thirty-nine chapters. They all end the same way.", "The wood was always stacked. Nobody remarks on it.", "I lost a summer once. I have looked everywhere.", "I withdraw what I said about the soup."],
    late: ["I have left room for one more chapter.", "Firstly, stay alive. There is no secondly."],
    battle: ["Firstly.", "See notes one to seven.", "Strike that out. Strike it."],
    whisper: "Your scholar spent a summer sitting with some people of mine. He was good company, and he asked before he touched anything. They have kept his place.",
    epilogue: "Orsik finished his book in the spring. It has forty chapters, and the last is the longest, because nothing in it went out. He has begun on the corrections.",
    lost: "Orsik's book came back without him. On a clean page he had written the date, the weather, and the word \"Firstly\".",
  },
  ulric: {
    story: "\"Pour it slower. You are not putting out a fire,\" says the old man, and then he looks sorry that he said it. He reaches past you for the poker and banks the hearth, better than you had, without once looking at his hands. He tells you his name is Ulric Fenn. A minute later he asks whether he has told you his name.",
    arrive: "\"Any work you like, landlord. Nothing with keys.\"",
    quirk: ["An Old Hand at Fires", "The whole party recovers 1% of their health every second."],
    heroic: ["One Coal Kept Back", "Gives you a free ember for this fight, sets every enemy burning, and heals the party for 12% of their health."],
    confide: {
      title: "A man he used to know",
      text: "It is long past midnight, and Ulric has let his cup go dry. \"I knew the keeper of the twentieth,\" he says. \"Big fellow. Fond of a drink. When it knocked, he was awake. His wife said his name to him, twice, and he lay there and breathed like a man asleep.\" He does the breathing for you. It is very good. \"So she went down in his place. I forget what became of him.\"",
      c: [
        ["Let him tell it his own way", "\"You would have liked her, landlord,\" he says. \"He did.\" He turns his cup over on the table, and for once he finds the stairs without help."],
        ["Say that you know who the keeper was", "\"Do you?\" says Ulric. \"Then you are ahead of me.\" Next morning he calls you by the wrong name, and waits to see whether you will put him right."],
      ],
    },
    ask: {
      title: "Smoke from the wrong chimney",
      text: "Ulric has put a brass tag on the bar, the kind that hangs from a keeper's ring. It is stamped with a twenty. \"A carter saw smoke from that chimney,\" he says. \"Lads off the road have moved in. They will have it drawing badly. The damper sticks, and you have to hit it.\" He is quite sober. \"It was my house, landlord. I went out by the back, and I never saw how she left it. Would you come with me?\"",
      c: [
        ["Go with him to the twentieth", "\"Right,\" he says. \"Right, then.\" He shaves, which nobody has seen him do, and cuts himself on the chin and lets it bleed."],
        ["Not now", "\"Forgotten already,\" says Ulric. He drops the tag into his cup. You hear it slide against the pewter every time he drinks."],
      ],
    },
    quest: "Smoke at the twentieth hearth",
    end: {
      title: "Three nails by the door",
      text: "The bandits have burned the chairs. Ulric hits the damper with the side of his fist, and the chimney draws. Then he stops by the door, where there are three nails in the wall, all bare, all thick with old dust. \"My coat hung there. She took it, then,\" he says. \"And the lantern.\" The third nail is set low, for a child. \"The boy's mittens. He had been lost two winters by that time.\" He puts his thumb on it. \"What would she want with his mittens?\"",
      c: [
        ["Ask him what they were called", "\"Anneth,\" says Ulric. \"And Tobin.\" He says it again, louder, up the stairs. Before you go he lays a fire for whoever comes next, and hangs his own coat on the first nail."],
        ["Tell him to come away", "\"I was awake, landlord,\" he says. \"Have that written down somewhere.\" He holds the tag in his fist the whole way back. He has stopped forgetting things. It makes him hard to surprise, and hard to sit with."],
      ],
    },
    barks: ["Evening, Margery. No? Suit yourself.", "It has gone clean out of my head. Good.", "Never put birch at the front. Who taught you?", "I sleep very heavily. Ask anyone.", "She took a coat. You take a coat to come back.", "We had a kitchen girl who whittled. What name?"],
    late: ["If I look asleep when it comes, I am not.", "Wake me first, landlord. Give me your word."],
    battle: ["Behind me, Margery.", "I kept one coal back.", "I was awake. I saw it."],
    whisper: "The old man breathes so evenly when he is awake. I have heard it before, through a floor. His wife made his excuses for him. She was very kind about it.",
    epilogue: "Ulric Fenn keeps the twentieth hearth again. He is on his feet at the smallest sound in the night, and he gets every traveller's name right. If you have an hour, he will tell you about his wife.",
    lost: "Ulric Fenn went out in front of the others, which nobody had asked him to do. In his pocket was a brass tag with a twenty on it, polished that morning.",
  },
  shautha: {
    story: "Two empty bowls stand at her elbow, and the half-orc is well into the third. Her face might be forty. The hands round the bowl are seventy at least. \"Shautha. Bog-witch,\" she says with her mouth full. \"The small spells come with the wage. If you want a big one, you ask me first, and you look at me while you ask.\"",
    arrive: "\"Done. You should have haggled. I would have come for the soup.\"",
    quirk: ["Paid in Advance", "+14% damage, -6% health."],
    heroic: ["A Year off the End", "She pays a fifth of her health. Every enemy is struck very hard and poisoned."],
    confide: {
      title: "One bean, one year",
      text: "Shautha shakes a leather pouch out onto the table. Black beans, dried hard, and fewer of them than you would like. \"A great spell costs me a year,\" she says. \"I eat one of these after. It keeps me honest. I started with sixty.\" She covers what is left with her hand. \"They all want to know what I get for it. Nobody asks who gets the year.\"",
      c: [
        ["Ask who gets the year", "\"Ha,\" says Shautha, and she looks at you for some time. \"Somebody who never sent word to say thank you.\" She lets you hold a bean. It is far heavier than it should be."],
        ["Tell her to save them for when it matters", "\"Easy to say, with my purse,\" she says, and sweeps them up. One has rolled under the jug. She has the whole table moved until it is found."],
      ],
    },
    ask: {
      title: "The other half of the bargain",
      text: "\"My brother had marsh fever when he was eight,\" says Shautha. \"I was eleven. I went to the black pool and sold it my years, and it has been putting them into him ever since. The spells are just the change it gives me.\" She spits into the fire. \"Oghul grew up to throw the bones for Gruk'thak. You have seen the farms down there. I bought those farms burning. I want a word with him about the price.\"",
      c: [
        ["Take her to the marsh", "She spits in her palm and holds it out, and you shake on it. \"Now I owe you one,\" says Shautha. \"I pay what I owe. Ask the pool.\""],
        ["Not now", "\"Then the price goes up,\" she says. She takes the rest of the loaf off your plate, on account."],
      ],
    },
    quest: "What Oghul owes",
    end: {
      title: "Oghul, at the black pool",
      text: "When it is over, Shautha pulls the hood off the last shaman. Her brother is five and thirty, and he has the face of a boy of nineteen. He stares up at hers. \"You got old,\" says Oghul. \"You got it,\" says Shautha. He looks at the backs of his own smooth hands, and goes on looking. Behind him the pool lies black and flat, with the rain falling on it and leaving no mark.",
      c: [
        ["Stand by her while she closes the account", "\"He has had the last of it,\" she tells the water. \"Whatever I spend now, I spend on my own side.\" Nothing answers. Oghul goes off through the reeds, and before he is out of sight he has begun to limp."],
        ["Let her collect", "She holds out her hand. Oghul had a pouch of his own all along, and it is full. She eats one of his beans on the road home, slowly, and will not say how many she left him."],
      ],
    },
    barks: ["Are you finishing that? Then I am.", "And what will you give me for it?", "My knees are older than your grandmother.", "Everything costs. Somebody else paid for yours.", "Nobody should be let trade at eleven.", "My brother has lovely skin. Ask me why."],
    late: ["I have a few left. I was saving them for this.", "Even the bog spits out what she has touched."],
    battle: ["Who is paying? Me. Again.", "There goes a year.", "No. That is too dear."],
    whisper: "The witch gives up a year each time, and you let her. I have never taken a year from anybody. The ones who come with me keep them all.",
    epilogue: "Shautha bought an eel boat and a very good stove. She has had offers for what is left in the pouch, and has turned them all down. She is getting fat, and tells people what it cost.",
    lost: "There were beans left in Shautha's pouch. Somebody counted them, and wished that they had not. They were planted behind the hall.",
  },
  ithil: {
    story: "The voice is a grown woman's, low and pleasant, and it does not belong in the thin young elf it is coming out of. \"It says good evening,\" they tell you. Then they bring a slate out from under their coat, chalk something on it, and tilt it so that only you can read. \"I am Ithil. That was not me.\"",
    arrive: "\"It would like a room of its own.\" The slate says: \"Do not give it one.\"",
    quirk: ["Somebody Else's Breath", "Each hit has a 30% chance to slow. +5% dodge."],
    heroic: ["The Second Verse", "Hits every enemy, slows them all, and stuns them for a moment."],
    confide: {
      title: "What it does at night",
      text: "Ithil is asleep on the pantry floor with a scarf bound tight across their mouth. The song comes through it all the same, slow and very tender, in a language you have never heard. In each verse there is a gap, about as long as a short name. When Ithil wakes, they reach for the chalk before they reach for the light. \"I was six when I lost mine,\" they write. \"This one was in the dark, and nobody was using it.\"",
      c: [
        ["Sit with them until it stops", "It sings for most of an hour. Once it seems to wait, as if you might be able to supply the word. Ithil sleeps through it for the first time, holding on to your sleeve."],
        ["Ask what the words mean", "\"They are to help a child sleep,\" says the voice, with great courtesy. Ithil is shaking their head. They write, \"I have asked it that for years. It never told me.\""],
      ],
    },
    ask: {
      title: "A child calling in Thornwood",
      text: "\"It would prefer not to discuss this,\" says the voice. Ithil has already filled both sides of the slate. Every dusk, the charcoal burners hear a child in Thornwood, calling for its mother. They have searched for nine nights and there is no child. You turn the slate over. \"I was lost in that wood when I was six. I called for three days, until there was nothing left to call with. They will not find anybody. That is my voice.\"",
      c: [
        ["Go with them at dusk", "Ithil breathes out, and there is no sound in it at all. They wrap the slate in the scarf and go to look for their boots."],
        ["Not now", "They wipe the slate clean. When the light goes, you see them out in the yard, facing the trees, with both hands pressed over their ears."],
      ],
    },
    quest: "The child who calls at dusk",
    end: {
      title: "Inside the split oak",
      text: "The oak is open down to the root, and the calling comes from inside it. There is nobody there. There is a hollow in the dead leaves, the length of a child of six, and a small hoarse voice saying that it is here, it is over here. Ithil kneels in the snow. \"This is unwise,\" the pleasant voice begins, and they put a hand across their own mouth to stop it.",
      c: [
        ["Tell Ithil to answer", "They lean into the tree and breathe in, and the calling stops. What comes out of them next is a croak, and half of it is air. \"Found,\" says Ithil. The other one still sings, some nights. Now it asks first."],
        ["Lead them away from the tree", "\"It is so small,\" writes Ithil. \"I would have to tell it everything.\" They pack the split with stones and moss until nothing can be heard. For days afterwards the borrowed voice is gentle with them, and does whatever they ask."],
      ],
    },
    barks: ["It says you look tired. It means it kindly.", "That was it talking. This is me.", "The song stops where a name should go.", "Wake me if I start to sing. Please.", "It knew the way to your cellar. I did not.", "Marra left the room at the second verse."],
    late: ["It has gone quiet. I think it is listening.", "It wants to answer the door. I said no."],
    battle: ["Cover your ears.", "Now it may sing.", "It is weeping. So am I."],
    whisper: "The poor child had shouted itself empty, and there was a voice lying by with nobody in it. I am glad that it was of use. Do they mind the singing?",
    epilogue: "At the first snow each year, Ithil walks through Thornwood calling out, so that anyone small who is lost there has something to walk towards. They have brought four home.",
    lost: "Ithil made no sound when they fell. The song went on for a little while without them, and stopped where it always stopped.",
  },
};
