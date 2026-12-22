import type { CastText } from "./types";
export const rogues: Record<string, CastText> = {
  corin: {
    story: "He has taken the stool with its back to the wall, and he has not touched the drink he paid for. There is frost damage on three of his fingers. \"I trap,\" he says. \"I walk. I do not sleep in the room nearest the door.\"",
    arrive: "\"Where does your back door go? No. Show me.\"",
    quirk: ["Reads Tracks", "+15% damage to beasts, +8% critical chance."],
    heroic: ["The Thirty-Eighth Winter", "Five cuts at one enemy, each one slowing it."],
    confide: {
      title: "The one who was in the woodshed",
      text: "Corin is counting the logs. He has counted them twice already. \"I was at the thirty-eighth,\" he says. \"I had gone out for wood. I heard three knocks, and then I heard the bar come up. Nobody shouted. I want you to understand that. I stood in that shed until it was light, and I listened to nobody shout.\"",
      c: [
        ["Stay, and count them with him", "There are two hundred and six. He says the number aloud. After that he sits down with the others for the first time, at the end of the bench."],
        ["Ask who lifted the bar", "\"The keeper,\" he says at once. Then he frowns, because he had not known that he knew it."],
      ],
    },
    ask: {
      title: "Snares that somebody else has been emptying",
      text: "\"There is a line of snares in Thornwood that I set last winter, on the way out,\" says Corin. \"I went by this week. They have been emptied, and set again. My knots.\" He turns his cup round. \"There were eleven of us in that house. I would like to know who is hungry.\"",
      c: [
        ["Go with him", "He nods, and goes to grease his boots. He greases yours as well."],
        ["Not now", "\"No,\" he agrees. \"It will keep. It has kept a year.\""],
      ],
    },
    quest: "Somebody else's knots",
    end: {
      title: "The end of the snare line",
      text: "The last snare is tied to the door of a hide. Inside, on a bed of pine, lies the keeper's boy from the thirty-eighth, wrapped in a coat too big for him. He had lived alone out here until the first thaw. On the sill are a row of small wooden birds. \"He had good hands,\" says Corin. \"I showed him that knot once.\"",
      c: [
        ["Help him dig", "The ground is hard, and it takes until dark. Corin puts the birds in with the boy, all but one. That one he holds up to the light for a long time, as if it were a face he nearly knew."],
        ["Let him take the snares down alone", "You hear him cut every one. When he comes back he has wound the wire round his fist, and he does not unwind it that day, or ever quite again."],
      ],
    },
    barks: ["Whoever sat here last moved the chair.", "Snow by dark. I can smell it.", "Someone should oil that bar.", "I counted eleven of us once.", "You leave a light in the window. Why?", "That steward of yours. Where was she last winter?"],
    late: ["If it knocks, look at me. Not at the door.", "I will take the woodshed side."],
    battle: ["Watch the tree line.", "I heard you knock.", "No. Not again."],
    whisper: "The trapper was in the shed. I knew that he was in the shed. He looked so cold that I did not like to ask.",
    epilogue: "Corin Vale built a house at the thirty-eighth hearth, with two doors. He keeps a row of small birds on the sill, and in winter he sleeps in the room nearest the road.",
    lost: "They found Corin with his back against a tree and all his snares set round him. Whatever had come for him had been made to work for it.",
  },
  joss: {
    story: "They are drinking on their feet, with the bag still on one shoulder. Somebody has been at the almanac by the bar, and the last week of the year is folded under where it cannot be read. \"What is today? No. Wait. Do not tell me.\"",
    arrive: "\"One night. Two. Look, I will say when, all right?\"",
    quirk: ["Already Gone", "+12% dodge."],
    heroic: ["Ahead of the Date", "Six cuts, each at the weakest enemy left. Then Joss is faster for 5 seconds."],
    confide: {
      title: "A blanket on the stairs",
      text: "Joss has moved beds again. Tonight it is the stairs. \"I found a grave,\" they say. \"In Thornwood. New earth, flowers, and I thought, poor thing, and then I read it. Joss. And a day, the longest night, and no year. Who leaves off the year?\" One boot is laced already. \"So I keep moving. I have slept in six dead halls. The chairs are always turned to face the door, did you know that?\"",
      c: [
        ["Sit there until they sleep", "It takes until four. They sleep with an arm through the strap of the bag. At breakfast they are still here, and nobody is more surprised by it than Joss."],
        ["Say that it must be some other Joss", "\"I said that. I said that all the way to the coast.\" They start on the other boot."],
      ],
    },
    ask: {
      title: "What grows in the snow",
      text: "\"There is a carter,\" says Joss, going round your chair as they talk. \"He came through Thornwood and he saw it. The earth has been turned again. There are blue flowers. In this weather, so they cannot be... I only know one thing that blue. No. Never mind. Will you come? Now, I mean, before I have thought about it.\"",
      c: [
        ["Come now", "They are through the door before you have found your coat. At the gate they stop and wait for you, which is new."],
        ["Not today", "\"Good. Fine. Yes.\" They unfold the almanac, look at it, and fold it again, smaller."],
      ],
    },
    quest: "A name, a day, and no year",
    end: {
      title: "Blue flowers",
      text: "The flowers are cloth, cut from a child's blanket. Joss turns one over to look at the stitches. \"He cannot sew,\" they say. \"My father. Look at that, he cannot sew at all. I walked out when I was eleven. He had said no to something. It was the longest night, and I never wrote.\" Past the trees there is one chimney, and it is smoking.",
      c: [
        ["Walk with them to the house", "An old man opens the door with a needle stuck through his sleeve. \"You left off the year,\" says Joss. \"I was never certain of it,\" he says. Joss puts down the bag."],
        ["Let them turn back, if they must", "They pocket one flower and smooth the earth flat. All the way home they keep a little ahead of you, quick and quiet, and they do not look round at the smoke."],
      ],
    },
    barks: ["Which day is it? No, do not say.", "I could be at the coast by... no. Sit. Sit down.", "This bed is fine. The last bed was fine too.", "Nobody unpack my bag. I mean it. Thank you.", "Six cold halls, and every chair facing the door.", "Who sews here? No reason. Just, who sews?"],
    late: ["It is this one, is it not? This longest night.", "I have stopped running. Nobody has told my feet."],
    battle: ["Fast, be fast, go.", "Late! You are too late!", "No, wait. Get up. Wait."],
    whisper: "Somebody goes on laying flowers for that one, and that one goes on running. I do not believe either of them has slept. You might leave a lamp on the stairs.",
    epilogue: "\"What is today?\" said Joss, the morning after, and stayed for the answer. In spring they went to Thornwood and took up the stone. It is a doorstep now. They wipe their boots on it.",
    lost: "There was a grave ready for Joss in Thornwood. Somebody had kept the earth soft. The mason only had to add the year.",
  },
  sylvar: {
    story: "He has taken the seat that faces yours, and laid both hands on the table where you can see them. Beside them is an apple, peeled in one long piece. \"Good evening, Keeper. I have a single engagement outstanding. Until it falls due, I am at your disposal.\"",
    arrive: "\"Agreed, Keeper. I shall always knock. I make a point of it.\"",
    quirk: ["Clean Work", "+10% critical chance, +25% critical damage."],
    heroic: ["The Outstanding Engagement", "One very heavy blow at one enemy. It does 80% more damage to an enemy that is nearly dead."],
    confide: {
      title: "An apple, peeled for you",
      text: "Sylvar sets the apple on your side of the table, and the knife next to it with the handle towards you. \"Forty engagements, Keeper, and I was never once rude. The forty-first is in my coat. I am late with it.\" He folds his hands. \"The party sleeps badly, and gets up to bank the fire a second time. I have begun to look for mistakes in the paperwork.\"",
      c: [
        ["Eat the apple", "He watches until it is gone. \"You did not ask me whether it was safe,\" he says. He seems to find this very hard to forgive."],
        ["Ask whose name is on the paper", "\"That is confidential.\" He folds the peel into his handkerchief. \"I would bolt your door tonight, Keeper. Purely as a matter of form.\""],
      ],
    },
    ask: {
      title: "Overdue",
      text: "Sylvar lays a folded paper by your plate and withdraws three paces. The name on it is yours. \"My client has lost patience, Keeper, and engaged some other people. They are waiting on the King's Road. They are not careful workers. I should like to return the deposit in person, and you are entitled to attend.\"",
      c: [
        ["Hand him back the paper, and go", "He puts it away with great care. \"Walk on my left, if you please,\" he says. \"I use the right.\""],
        ["Tell him it will have to wait", "\"Then I shall go on being late.\" That night there is a chair outside your door, and he is in it until morning, facing the stairs."],
      ],
    },
    quest: "To return a deposit",
    end: {
      title: "The client",
      text: "She is an old woman in a hired cart, with a rug over her knees. Her son washed the dishes at the thirty-ninth. \"You had a whole house in there, and you walked away from it,\" she tells you. \"I went to look. I saw the tracks. Two of you.\" You remember only your own. Sylvar sets her purse on the seat. \"I had one name to give him,\" she says. \"Is it done, or is it not?\"",
      c: [
        ["Tell her about her son", "He sang at the sink, a little flat, the same song all autumn. She makes you tell her which song. Sylvar puts the paper to her lamp, and holds it until the flame has reached his glove."],
        ["Let Sylvar answer her", "\"Postponed, madam,\" says Sylvar, and bows. He keeps the paper. Some evenings he unfolds it beside the whetstone, reads it through to the end, and goes on sharpening."],
      ],
    },
    barks: ["Your window latch was loose, Keeper. I have seen to it.", "One knocks. It is only manners.", "An apple, Keeper? I have already tried it.", "There were four ways into your room. Now there are three.", "Whoever borrowed my knife, kindly return it clean.", "My client spoke of two sets of tracks. I took one name."],
    late: ["You may not die tonight, Keeper. I hold the paper.", "I have a prior claim on you. She can wait her turn."],
    battle: ["Good evening. Shall we?", "With my client's regards.", "That was never agreed."],
    whisper: "He stands outside your door between two and three, and then he goes back to bed. I thought that you would like to know who else is awake.",
    epilogue: "Sylvar bought an orchard, and is said to be a courteous neighbour. Every winter you have a letter from him regretting the delay. It is always the same letter, and there is always an apple with it.",
    lost: "In Sylvar's coat was a contract with your name on it. Across the bottom, in a very neat hand, he had written the word \"Withdrawn\". The ink was weeks old.",
  },
  norri: {
    story: "Her bowl is full, and she has put her hat over it. She raps on the post beside her, listens, and shifts her stool a yard to the left. \"Good beam, that. It is the next one along I would watch.\"",
    arrive: "\"Any hole you like, I will go down it. I eat by myself.\"",
    quirk: ["Nine Days Down", "Once each fight, a killing blow leaves her standing with 1 health and a shield."],
    heroic: ["Pull the Props", "Two blows to the enemy back row that stun. The whole party gets a shield worth 20% of their health."],
    confide: {
      title: "Four spoons",
      text: "Norri has a tin on her knee with four spoons in it, and she is polishing the third. \"Nine days,\" she says. \"Osk, Dree, Bettan, me. The roof had my legs. I could not see what anybody did.\" She breathes on the spoon. \"There was meat. Bettan fed me. I asked him, and he said it was the mule.\" She puts it back in its place. \"I have gone over it and over it. We never had a mule.\"",
      c: [
        ["Take the fourth spoon, and a cloth", "That one is Bettan's. She lets you do it. Then she pulls your cold supper across the table and eats half, where you can see her."],
        ["Tell her that she lived, and that is enough", "\"Priest said the same. He moved his chair back first.\" She shuts the tin."],
      ],
    },
    ask: {
      title: "The tunnel is open",
      text: "\"Our tunnel ran in under the Old Barrows,\" says Norri. \"Sexton says there is a way through again. Ghouls. They dig like dogs.\" She knocks on the table, twice, and listens to it. \"Osk and Dree and Bettan are down there. I will not have them eaten.\" The knuckle stays where it is. \"Not again,\" she says. \"Come, or do not.\"",
      c: [
        ["Bring a lamp and three blankets", "\"Three,\" says Norri. \"Yes. That is the right number.\" She will not let anybody else carry them."],
        ["Not yet", "She goes to look at the cellar roof instead. You can hear her down there most of the night, knocking."],
      ],
    },
    quest: "Three still under the roof",
    end: {
      title: "Written with a nail",
      text: "Osk and Dree lie side by side with their hands folded. Bettan is sitting up, because there was nobody left to do it for him. Low on the wall, where Norri's head would have been, there are scratches, and she reads them with her thumb. IF SHE ASKS IT WAS THE MULE. Below that are three names, in three hands. \"Osk signed,\" says Norri. \"That was the first day. Osk was dead by the second.\"",
      c: [
        ["Carry them up into the daylight", "She wants them on the open hillside, with no roof of any kind. A spoon goes in with each. That evening she sits down at the long table and eats, slowly, until the bowl is empty."],
        ["Let her bring the tunnel down", "Norri knocks out the props herself, and stands nearer than she has to. The tin comes home with all four spoons in it. She sleeps with a palm flat to the wall now, and is up before anything falls."],
      ],
    },
    barks: ["Knock on it. If it sounds full, sit under it.", "Osk would have this lock open by now.", "Bread is fine. No meat. Bread is fine.", "I robbed a dead hearth once. Not one lock was forced.", "Boot prints into the barrows. Small ones. None out.", "Whoever is leaving that, wrap it up. Do not waste it."],
    late: ["When the roof goes, get under the stairs. Not the gallery.", "One night. I have done nine."],
    battle: ["Mind your heads.", "Roof is coming down!", "Keep breathing. I will dig."],
    whisper: "There are four pieces of bread behind the loose stone by her bed. She is still sharing it out. Please do not be cross with her. I would have gone down to them, if I had known.",
    epilogue: "Norri props other people's mines, and no roof of hers has moved. The crews like her. At dinner she walks the length of the table before she sits, and makes sure that everybody has a plate.",
    lost: "Norri fell in the open, with nothing over her but weather. Her tin was still in her coat. At supper the plates were filled and passed along, and nobody could be the one to start.",
  },
  vola: {
    story: "The exact price is on the bar before you have let go of the mug. She wears the strap of a ledger across her chest, and there is no ledger in it. \"You held the door for me,\" she says. \"What does that come to?\"",
    arrive: "\"Half now, half after. Do me no favours. I cannot afford them.\"",
    quirk: ["To the Last Copper", "+15% quest gold, +6% damage."],
    heroic: ["Called In", "Six cuts at one enemy. She heals for 45% of the damage."],
    confide: {
      title: "An entry marked settled",
      text: "Vola is adding up a column on the back of a bill. The column has one line in it. \"Fourteen years I collected for the Red Ledger,\" she says. \"There was a cooper who came up short, so I took his boy as surety. One month, I told him. We shook on it. He paid on the day, every copper. I went to fetch the boy, and she had sold him on.\" She rules a line under the sum. \"So I wrote it down as settled.\"",
      c: [
        ["Ask what the boy was called", "\"Perrin.\" She writes it where the figure should go. Then she puts a coin by your hand, for the listening. In the morning the coin is gone, and she nods to you across the room."],
        ["Say that the debt is the Ledger's", "\"The money was hers. The hand was mine.\" She turns the bill over and charges herself for the candle."],
      ],
    },
    ask: {
      title: "A receipt from the King's Road",
      text: "\"There is a gang taking tolls,\" says Vola, \"and they give receipts.\" She lays one in front of you and squares it to the edge of the table. It is signed Perrin. \"He was twelve. I said a month. That makes it seven years and eleven months over.\" Next to the receipt she stacks some coins, for your time. It is far too much.",
      c: [
        ["Push the money back, and get your coat", "She looks at the coins for so long that you wonder if she has understood. \"Then I owe you,\" says Vola. It costs her something to say it, and she lets it stand."],
        ["Not this week", "\"Seven years, eleven months and a week,\" says Vola, and writes it down."],
      ],
    },
    quest: "Surety for a cooper's debt",
    end: {
      title: "What it comes to",
      text: "The one who signs the receipts is sitting in the road beside an empty crossbow. \"You said a month,\" he tells Vola. \"I had a stick, and I cut the days in it. They saw I could count, so they gave me the book.\" Vola holds out her purse, the whole of it. Perrin does not take it. \"What do you think it comes to?\" he asks her. He sounds as though he would like to know.",
      c: [
        ["Take him to the cooper's door", "\"Your surety,\" says Vola. \"Returned.\" The old man gets hold of his son's sleeve and does not let go of it. She waits on the step to hear the charge. After a time somebody asks her in out of the cold, and she goes."],
        ["Let Perrin name his terms", "\"Owe it,\" says Perrin. He writes her a receipt with the sum left blank, and walks away up the road. She carries it in the empty strap, and touches it before she draws."],
      ],
    },
    barks: ["You gave me the bigger bowl. What is it for?", "The till is two coppers out. I will find them.", "Cold hearths left tidy books. All with crossed sevens.", "Never shake on a thing with a child in it.", "I sat in your chair an hour. I left a copper.", "Everybody pays. I used to say that as a threat."],
    late: ["I have been through the books. Nobody here owes me.", "Put tonight on my account."],
    battle: ["Payment is due.", "All of it. Now.", "That was mine to pay."],
    whisper: "I wished her good night, and she left a coin on the sill, so as not to be beholden to me. Nobody has done that before. I have kept it.",
    epilogue: "Vola keeps the books for five villages, and none of them checks her sums. Last winter a cooper sent her a barrel. She turned it over twice, looking for the bill. In the end she kept it.",
    lost: "Vola had left instructions for her purse. There was a sum against every name in the hall, with the date, and what it was for. A door held. A bigger bowl. A blanket, returned warm.",
  },
  tamsin: {
    story: "\"We will have the soup,\" she says, and then, \"I will. One soup.\" She is nineteen at the most, with a red mitten on her left hand and nothing on her right. She has pushed open the window beside her, and it is snowing on the table.",
    arrive: "\"Can we have a room with a window? Can I, I mean.\"",
    quirk: ["They Always Raced", "+8% speed."],
    heroic: ["Both of Us", "Eight quick cuts at random enemies. Everyone's heroic move comes 15% closer."],
    confide: {
      title: "Five notes",
      text: "Tamsin leans out into the dark, whistles five notes, and waits. \"Wil does the end part,\" she says. \"He got up one night last winter. He said there was somebody out there who had lost someone, and he would only be a minute. And at home we have a rule. After dark you do not open, whatever it says.\" She tries the five notes again. \"He was gone an hour,\" says Tamsin. \"Then there was a knock.\"",
      c: [
        ["Listen with her", "There is only the wind in the gutter. She falls asleep against your shoulder with the snow settling on you both, and you leave the window as it is."],
        ["Shut the window", "\"All right,\" says Tamsin. She waits until she thinks you are in bed. Then you hear the latch."],
      ],
    },
    ask: {
      title: "The goblins know the tune",
      text: "\"The ferryman heard it in the marsh,\" says Tamsin. \"The end part. Goblins were whistling it, and they can only have got it from Wil.\" She has the mitten balled up in her fist. \"He came back, that night. He knocked on the shutter and he said, Tam, it is me. And I told him the rule. I said it to him through the wood. So we have to go. You do see that we have to go?\"",
      c: [
        ["Go with her", "She packs two of everything. When the bag will not close, you take the second blanket and carry it yourself."],
        ["Not until the roads are better", "\"He was always the patient one,\" says Tamsin, and goes up to see to the window."],
      ],
    },
    quest: "The end part of a tune",
    end: {
      title: "A light across the ice",
      text: "Wil is sitting under a roof of reeds with a red mitten on his right hand. The cold has kept him. The goblins have not touched him, except that somebody has put a bowl in his lap, and gone on filling it. Tamsin gets down next to him to see what he was looking at. Across the ice, very small, is the window of their own house. \"I had the lamp lit,\" she says. \"He could see me the whole time.\"",
      c: [
        ["Help her carry him home", "She whistles while you walk, all of it, his part and hers. Back at the hall she closes the window with her own hand, and stands there until the glass has cleared."],
        ["Let him stay where he can see it", "They change mittens, her left for his right. The window at the hall stays open. She sleeps so lightly now that a cat on the stairs will have her on her feet with a knife out."],
      ],
    },
    barks: ["Leave that window. We like it open.", "Did somebody whistle? Just now, in the yard?", "Wil likes the crusts. I will just leave them here.", "Has anyone seen a red mitten? A right one?", "He only went because it sounded so sad.", "If it says it is me, how would you know? Truly?"],
    late: ["If he knocks, I will ask him things. Only Wil things.", "We were born on the longest night. He was first."],
    battle: ["Race you!", "Now, Wil!", "Please. Please, it is Tam."],
    whisper: "Her brother is not with me. I did look, and I would have told her. Do see that she has another blanket, with that window.",
    epilogue: "At the edge of the marsh there is a house with a lamp in every window. Tamsin opens to anyone who knocks, at any hour. She asks them who they are, and she believes them.",
    lost: "Nobody could bring themselves to shut Tamsin's window. Towards morning the whole hall heard five notes whistled out in the yard, and then the end part.",
  },
};
