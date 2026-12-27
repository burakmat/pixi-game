import type { events } from "./en.events";

/** The old party, the three powers and the other guilds. Who they are is in docs/story.md. They may be funny. The narrator may not. */
type Scene = (typeof events)[string];

export const companyEvents: Record<string, Scene> = {
  oswald: { title: "The Office of Roads", text: "A round man is standing in the hall, out of breath, holding a leather case over his head against the snow. He has forgotten to put it down. \"Oswald,\" he says, \"of the Office of Roads. You are keeping armed persons for hire on the King's Road without a licence. It is a very serious matter. Is that soup?\"\n\nHe has the soup. He also has the licence, stamped already, and three letters. The Crown would like its road back. The brothers of Saint Orrin would like the dead to lie down. The Winter College would like to borrow your fire, and has left the date of its return blank. \"They will each send you work,\" he says. \"I should try to please all three. I have not met anybody who managed it.\"", c: [
    ["Sign it", "There is a line for the name of the house, and a line for whom to tell. He blots both. \"You are now the fifth guild in the realm,\" says Oswald. \"There are five.\""],
    ["\"Who had this one before us?\"", "He looks in the case for some time. \"There were eleven inns on this road,\" says Oswald. \"I have all of them down as open. Nobody has sent in the form.\" He pays you the road grant for the year, in small coins, and counts it twice, and does not look at the door."]] },
  lucanComes: { title: "The Red Wolf", text: "The shield comes in first. It was painted this week: a red wolf, and under the wolf a motto, and under the motto some room for another one. The man behind it waits until the whole hall has looked. \"Lucan Verros,\" he says. \"You will have heard. And you are the Flamebearer. I learned my letters from that song.\"\n\nHe sits down without being asked. He is good company, and by the second cup your people are laughing at something. \"I have sixty swords, and a roof with all of its tiles,\" he says. \"You have an old house and a bad leg. But the Crown has you on its list, so we are rivals, and I like to know mine by their faces. There is a ring at Harl. Blunt edges, a good crowd. Do come. People will pay to see something out of a song.\"", c: [
    ["\"We will be there.\"", "\"Splendid,\" says Lucan. He means it, and that is the annoying part. When he has gone Kirel goes on looking at the door for a while. \"He will be good,\" says Kirel. \"He is frightened of something. They always are.\""],
    ["\"How far up the road have you been?\"", "The cup stops, for a moment. \"As far as the Vale,\" says Lucan. \"There is a farm. I went in. I thought that there might be somebody. The table was laid.\" Then he laughs, and slaps the table, and leaves more money on it than the beer cost."]] },
  crownSends: { title: "On the Crown's behalf", text: "Oswald is on the step with a rope in his hand, and there is somebody on the other end of it. \"The Crown is grateful,\" he says. \"The Crown has very little money. It does have a prison. This one opened all of the doors in it, on a Tuesday, for practice, and was found sitting in the governor's chair. It was felt that you might have a use for that.\"", c: [
    ["Untie the rope", "\"You will want to count the spoons,\" says Oswald, and gives you a form about the spoons."],
    ["\"I would sooner have the money.\"", "\"So would the Crown,\" says Oswald. But he has a purse with him, in case, and it seems to be a relief to him to hand over something that does not talk."]] },
  templeSends: { title: "On Saint Orrin's behalf", text: "Someone has walked up from Saint Orrin's with a bundle, a bad cough and a letter. The letter is from the abbot. It says that the order has watched what you do with the dead, and approves, and that it has thirty brothers who are good at praying and one who is good at being told where to stand. He is sending you that one.", c: [
    ["Find a bed", "The cough is gone by the end of the week. It had been the abbey, apparently. \"It is a very cold house,\" they say. They have not yet taken their hands away from the fire."],
    ["Ask for a blessing on the hearth instead", "It takes until dark. There is a bell in the bundle no bigger than an egg. When it has been rung the coals settle, and draw closer together, and there are more of them than you had thought."]] },
  collegeSends: { title: "On the College's behalf", text: "The Winter College has sent you a student, a trunk, and a list of the things in the trunk that must not be put next to each other. \"They said that it would be good for me to see one,\" says the student, and then sees that the whole hall is listening. \"A fire,\" says the student. \"I meant to say a fire.\"", c: [
    ["Carry the trunk in, carefully", "It hums a little on the stairs. By evening the student has been told by four people which chair not to sit in, and has written it down."],
    ["Keep the trunk, and send the student home", "They are very relieved, and trying not to be. At the bottom of the trunk, under the list, is something worth a good deal more than the postage."]] },
  lucanBeaten: { title: "The better part of a legend", text: "Lucan comes over with a handful of snow held to his jaw and sits down on your side of the ring. The crowd are still shouting. For once he does not turn round to them. \"Nobody has done that since my brother,\" he says. He takes the snow away and looks at it, and puts it back.\n\n\"I had offered for that job, you know,\" says Lucan. \"The one in the Vale. I asked for fifty. They did not have fifty, so they sold a cow and got you. I have told people that it was not worth my while. I used to lie awake and think that it ought to have been me.\"", c: [
    ["\"Come and stand with us.\"", "He begins to laugh, and does not finish. \"Would there be a good view?\" says Lucan. Then he holds out his hand, the one without the snow in it. His grip is not at all steady. You do not mention it, and neither does he."],
    ["Take the prize, and buy him a drink", "He tells the story of the fight to the whole tent, twice, and comes out of it a good deal better the second time. He has paid what was owed on the wager, to the last coin. When you leave he is still looking at the road north."]] },
  lucanWins: { title: "A gracious winner", text: "Lucan makes a short speech about you. It is generous, and it goes on for a quarter of an hour. Then he comes and sits down beside you with two cups, and gives you the full one. \"You let the left side drop when the leg goes,\" he says quietly. \"I did not do anything about it. I thought that you should know that I saw.\"\n\nHe turns his own cup round. \"I had offered for that job, you know,\" says Lucan. \"The one in the Vale. I asked for fifty, and they could not find it. It ought to have been me.\"", c: [
    ["\"Be glad that it was not.\"", "He does not say anything for so long that the noise in the tent seems to go further off. \"You had better show me what to do about the left side,\" says Lucan, \"in case it is catching.\" He gives you his hand on it.", "\"One day,\" says Lucan warmly. He pats your shoulder, and goes back to where the light is, and you hear him begin the speech again."],
    ["Drink to him", "You find something true to say. It takes you a moment. Your own people bang on the table for it, harder than they need to, and they walk home as though it had gone the other way."]] },
  wolfsLetter: { title: "On good paper", text: "There is a letter for {hero}, sealed with a wolf. {hero} has left it open on the bar, where you could not help seeing it. The Red Wolf would pay twice the wage. There would be a bed by a window, and a cloak, with lining. There is a drawing of the cloak.\n\n\"I have not answered it,\" says {hero}.", c: [
    ["Pay {hero} what the letter says", "You put it down on top of the drawing. {hero} looks at it, and then puts the letter into the fire without folding it. \"It was a stupid cloak,\" says {hero}."],
    ["Say that you would be sorry", "You had not planned to say more than that, but you do. {hero} listens to all of it. In the morning the letter has been used to light the lamps.", "{hero} listens to all of it, and thanks you, and seems to mean it. By noon the bed has been stripped and the blankets folded. The boots go last."],
    ["\"Go. It is a good offer.\"", "{hero} had not expected that. There is a purse by the next post, for your trouble, with a note in Lucan's own hand. He says that he is looking forward to showing you at Harl."]] },
  silverBox: { title: "Two people about a box", text: "Somebody has left a silver box on the step, and there is a finger in it. By noon two people have come about it. The brother from Saint Orrin's says that it was a holy man's, and belongs in the ground. The gentleman from the Winter College says that this may very well be so, but that it moves. They have been given chairs at opposite ends of the table. The box is in the middle.", c: [
    ["Give it to the brother", "He carries it out under his cloak, against his ribs, like something that has fallen out of a nest. The gentleman from the College watches him all the way to the gate, and writes down which way it was pointing."],
    ["Give it to the College", "He pays you at once and asks for a receipt. The brother does not raise his voice. He only asks for the name of the house again, and how you spell it."],
    ["\"What box?\"", "They both go away offended. You put it at the back of the hearth. At night you can hear it, very faintly, tapping on the inside of the lid. The fire seems to like the company."]] },
  elevenNames: { title: "Eleven names", text: "Oswald has a list. \"I would rather not,\" he says, before he has even sat down. There are eleven names on it, of men who walked off a wall in the autumn, and the Crown would like them back in order to hang them. Four of the eleven are asleep in your stable. A sister from Saint Orrin's has been seeing to their feet. She is standing in the kitchen door, with the basin, looking at Oswald, and Oswald is looking at his soup.", c: [
    ["Give him the names", "He takes them down, and thanks you, and leaves the soup. They go quietly. The sister washes out the basin and puts it back on its hook, and she does not come to the house again."],
    ["\"There is nobody in the stable.\"", "\"Then I need not look,\" says Oswald, and picks up his spoon. He will have to put something in the report. The sister has gone out by the back, quickly, with four pairs of boots."],
    ["Ask to see how the list is spelled", "You find the first mistake yourselves. After that Oswald finds them faster than you do. By the time the soup is cold it is quite clear that no such men have ever existed. He seems lighter, going down the steps.", "He lets you look. He is not a fool, and he waits until you have finished. \"I shall have to say that you asked,\" says Oswald. In the stable they have heard the voices, and there is nobody there by then."]] },
  twoStudents: { title: "They would like to measure the fire", text: "Two students have come up from the Winter College with a ladder, a box of candles and a letter of introduction. They would like to sit beside your hearth for a night with a pair of scales. They have brought a list of questions for it. The first is, \"What do you weigh?\" The second is, \"What are you burning?\" and somebody has underlined that. They are about nineteen, and they have not brought warm enough coats.", c: [
    ["Let them", "In the morning the page is full on both sides, and there is a hole in it. \"It weighs nothing at all until you come downstairs,\" says one of them. \"Then the table breaks.\" The other asks, very politely, if you would mind going out of the room and coming in again."],
    ["Send them home before dark", "They argue, and then the light starts to go, and they stop. You watch the ladder all the way to the bend. The brother who brings the candles from Saint Orrin's has seen it too, and nods to you."],
    ["Give them the watchman's page instead", "You let them copy it, by day, at the long table. A second light, smaller, that did not go out. They write down the hour, and look at each other, and pay you a coin for each line. They leave the candles."]] },
  goat: { title: "The goat has eaten the licence", text: "\"Not all of it,\" says Braneth. He is holding what is left. The goat stands behind him with its chin on the bar and a corner of the royal seal on its lip. Its name is Dawn, he says, because he had hoped for better. Oswald's man is waiting in the yard to look at the licence, and countersign it.", c: [
    ["Show him what is left", "He turns it over. He looks at the goat for a time, and the goat looks at him. \"Damaged in service,\" he writes at last. All day afterwards, whenever two people meet on the stairs, one of them says it to the other."],
    ["Have Mavren draw up a new one", "It takes him no time at all, and you decide not to ask why. The seal is rather better than the old one. Oswald's man countersigns it without a word, and buys a belt from Mavren on the way out."]] },
  aerisWindow: { title: "You talk in your sleep", text: "It is the middle of the night, and Aeris is sitting up at the window with her knees under the blanket. \"You talk in your sleep,\" she says. \"I never told you. It is the same every time. You say, 'Get up.'\" She does not turn round. \"You say it so kindly. And I sit up. Every time, before I know that I am awake. I lie there afterwards and hold on to the back of your shirt.\"", c: [
    ["Tell her about the leg. All of it", "She has known for four winters. She lets you tell her anyway. Towards morning she says that she will tie the shirt to the bed if she has to, and that she can do nine kinds of knot. You both sleep after that, and it seems to go through the house."],
    ["Ask her to go south until the spring", "\"I married somebody who went into strangers' houses at night so that they could sleep,\" says Aeris. \"I did not like it then either. You do not get to be the only one.\" She goes down and opens the taproom early, and she sings while she does it, and people come down to listen."]] },
  kirelRoof: { title: "Who snores", text: "Kirel has been on the roof again. He likes to know what a house sounds like from the outside. \"Three of them snore,\" he says. \"One of them says prayers, and gets the words wrong. The new one goes down to check the bar, and thinks that nobody has noticed.\" He warms his good hand, and then, out of habit, holds the other one up to the fire as well. \"I could teach them to go up the stairs without telling the whole road about it.\"", c: [
    ["Have him teach them", "He puts dried peas on the stairs, and makes them go up in the dark. For two nights nobody in the house sleeps. On the third you wake, because you have heard nothing at all."],
    ["\"What does it sound like, from out there?\"", "He thinks about it. \"Like people,\" says Kirel. \"You could hear it a long way off, if you had been out for a while.\" That night he goes round and stops the shutters with wool."]] },
};

export const staff = {
  title: "Old friends", intro: "They followed you up here, and they do not want paying. What they need is something to work with. Two of them can go past gold, and no more than two.",
  rank: ["", "Bronze", "Silver", "Gold", "Diamond", "Platinum"], raise: "{rank}, {n}", top: "There is nobody better", crowded: "Two of them are past gold. There is no room up there for a third.", away: "Not here yet",
  job: { kirel: "Scout", aeris: "Taproom", braneth: "Healer", mavren: "Merchant", solira: "Teacher" },
  who: {
    kirel: "He finds people, and has a look at them before they have a look at you.",
    aeris: "She runs the taproom. Travellers stop for the soup, and stay for the second song.",
    braneth: "He patches up whoever comes home, loudly, in the name of the noon.",
    mavren: "He buys, he sells, and he has never once told you what he paid.",
    solira: "She teaches whoever is at home, whether or not they had asked.",
  },
  does: {
    kirel: ["", "A rough guess at strangers. He cannot vouch for their habits.", "A closer guess, and he vouches for them. Ask him to look for one calling.", "He is hardly ever wrong. One more stranger at the bar.", "Exact numbers, much better strangers. They ask 30% less.", "The best on the road. They ask 45% less."],
    aeris: ["", "4 gold a night. People at home grow a little fonder of the house.", "8 gold a night, and a warmer house.", "13 gold a night, and a warmer house still.", "35 gold a night. Nobody wants to leave. 1 renown a night.", "70 gold a night, and your name travels: 4 renown a night."],
    braneth: ["", "The wounded heal 4% faster a day. He brews a bottle every fourth day.", "Heals 8% faster. Those who sleep at home unhurt start their next fight with a small shield. Fewer of the fallen die.", "Heals 12% faster. A better shield. One in five of the dying lives.", "Heals 22% faster. A good shield. Two in five of the dying live.", "Heals 32% faster. A strong shield. Three in five of the dying live."],
    mavren: ["", "One more thing on the smith's table. He sells yours for 10% more.", "5% off, and sells for 20% more.", "Two more things on the table, 10% off, and sells for 30% more.", "Three more things, 20% off, rarer stock, and sells for 45% more.", "Four more things, 30% off, the rarest stock, and sells for 60% more."],
    solira: ["", "Whoever is at home learns a little every night.", "They learn more every night.", "And more. The yard gives 2 at a time. An ember burns out 6 more corruption.", "They learn twice as much. An ember burns out 14 more.", "Nobody teaches better: more than three times what they learned at gold. An ember burns out 22 more."],
  },
  last: "On the last night Kirel, Braneth and Solira come out and fight. The higher their rank, the stronger they are.",
  seek: "Whom should he look for?", seekOn: "He is looking for a {cls}. New faces in {n} {n|day|days}.", hidden: "Kirel says: \"There is something about this one. I have not got to the bottom of it.\"", guess: "Kirel's guess",
};

/** What they say when you go over to them. `own` is a question only for them. `about` is Aeris, before you have seen the stone and after. She is asked about Kirel. */
export const companyTalk: Record<string, { greet: string[]; about: [string, string]; night: string; own: [string, string]; barks: string[]; /** Only Kirel: who paid for that night, before the one table and after. */ paid?: [string, string, string]; /** What the winter does to an answer, or to how they greet you: the last of these that is true (`holds` in screens/say.ts) is what they say. */ later: Record<string, Partial<Record<"greet" | "about" | "night" | "own", string>>> }> = {
  kirel: {
    greet: ["\"Sit where you can see the door,\" says Kirel. He has already left you that chair.", "\"Nobody new,\" says Kirel. \"I looked twice.\"", "He nods, and goes on watching the room in the back of a spoon."],
    about: ["\"She makes a good stew,\" says Kirel. He thinks. \"She has made it exactly the same for four years,\" he says. \"I could not do that. Could you do that?\"", "\"I still count the plates,\" says Kirel. \"And she still darns my socks. I have stopped trying to make it come out even.\""],
    night: "\"I would rather talk about my arm,\" says Kirel, \"and I would rather not talk about my arm.\"",
    paid: ["\"Has she found out who paid?\"", "\"No strongroom from here to Harl paid it out,\" says Kirel. \"She has seen one of the coins. There is no head on it. She did not like that, and she has seen a good deal of other people's money.\"", "\"I have crossed everybody off,\" says Kirel. \"I do not like a list with nobody left on it, when the thing has been done.\""],
    own: ["\"Whose idea was this, again?\"", "\"Mine,\" says Kirel. \"They go up that road every spring with a borrowed sword, and nobody has told them anything. I did not want to be the one who stood by. I have been that one.\""],
    later: {
      "seen:theGrave": { night: "\"I could not find anything to put under her head,\" says Kirel. \"So I used your scarf. You asked me for it all that winter.\"" },
      "seen:oneTable": { about: "\"I still count the plates,\" says Kirel. \"Braneth says that it would be cruel to tell her. He held her hand, and said nothing. I held the spade, and said nothing. Four years. I do not know what he calls that.\"" },
      "seen:oneTable told": { about: "\"She came to find me, after you had told her,\" says Kirel. \"She asked if the ground had been very hard. I said that it had. She said that she was sorry.\"" },
      "out": { about: "\"I have counted the plates,\" says Kirel. \"It comes out even.\" He looks at the door. \"I do not like it.\"" },
      "back": { about: "\"She says that I cut the A crooked,\" says Kirel. \"On the stone.\" He thinks about it. \"It is not crooked,\" he says." },
      "mourning": { greet: "He has washed his hands, and he goes on looking at them. \"It is deep enough,\" says Kirel, before you have asked him anything." },
    },
    barks: ["Two by the bar, one on the stairs.", "That one is left-handed. Good to know.", "I do not like how quiet that window is.", "It is only an arm. I have another."],
  },
  aeris: {
    greet: ["\"You are standing on it again,\" says Aeris, meaning the leg, and pushes a stool out with her foot.", "\"Taste that,\" says Aeris. It is better if you do not ask first.", "She is singing something under her breath. When she sees you she changes it for another one."],
    about: ["\"He never sits with his back to me,\" says Aeris. \"I thought at first that it was the arm. I asked him once if I had done something. He said no. He said it so quickly.\"", "\"He sat down next to me this morning,\" says Aeris. \"Next to me. He was shaking like a leaf, and he asked for the salt.\""],
    night: "\"I walked for two days, being furious with you,\" says Aeris. \"I remember that I was cold. I remember a sort of doorway, and you with your back to me. Then you said my name.\" She frowns. \"I do not remember walking home. I expect that I was tired.\"",
    own: ["\"Do you miss the road?\"", "\"I miss the towns,\" says Aeris. \"I miss a room full of people who have paid to be quiet.\" She looks round at yours, who have not paid, and are not quiet. \"These will do.\""],
    later: {
      "told": { night: "\"I walked for two days, being furious with you,\" says Aeris. \"There was a sort of doorway, and you with your back to me.\" She stops there. \"I do not remember the rest. I used to say that I had been tired.\"" },
      "back": { night: "\"All of it, now,\" says Aeris. \"I had two days of shouting ready. Then you turned round, and I saw your face, and I thought, no, that can wait.\"" },
      "mourning": { greet: "\"I had poured {dead}'s before I thought,\" says Aeris. The cup is standing by itself at the end of the bar, and it is full." },
    },
    barks: ["Whoever took the good ladle, I know.", "One more verse, and then bed. All of you.", "That is soup, not a discussion.", "Mind the leg. Not you. The table."],
  },
  braneth: {
    greet: ["\"There you are! Show me the leg,\" says Braneth, so that the whole hall can hear it.", "\"Sit, sit. My next patient is a goat. She can wait.\"", "He is combing his beard. It takes two combs. He finishes before he looks up, because one does."],
    about: ["\"Never a day ill!\" says Braneth. \"Not a cold! I tell her that she will put me out of business.\" He laughs, and rubs his thumb on his apron, as if there were something on it.", "\"I have prayed about it,\" says Braneth. \"I asked if it was a sin. There was a silence. Then your chair creaked upstairs.\""],
    night: "He puts his hand flat over his ribs, and then sees that he has done it. \"It is the cheese,\" says Braneth, much more quietly than he says anything else.",
    own: ["\"Why the noon?\"", "\"Because it is the one hour when nothing can stand behind you,\" says Braneth. \"In the summer it lasts for ages. At this time of the year you have to be quick.\""],
    later: {
      "seen:oneTable": { about: "\"Kirel says that she ought to be told,\" says Braneth. \"I have sat with the dying for sixty years. You tell the ones who ask. She has not asked.\" He rubs his thumb on his apron.", night: "\"I have told you about her hand,\" says Braneth. He has his own flat on his ribs, and he leaves it there. \"And it is not the food,\" he says." },
      "seen:oneTable told": { about: "\"I would not have told her,\" says Braneth. \"She came to me in the morning and held out her wrist. Well? she said.\" He looks at his thumb. \"I said that I had lost count.\"" },
      "clue:name": { night: "\"We stand up, to pray to him,\" says Braneth. \"It is only manners.\" He looks for some time at the stool that he is on." },
      "seen:greatTable": { own: "\"Ask me in the summer,\" says Braneth. He has gone out into the yard at noon every day this week, and stood there for a while, and come in." },
      "out": { about: "\"She will catch her death out there,\" says Braneth, so that the whole hall can hear it. Then he hears it too." },
      "back": { about: "\"I held her hand for an hour,\" says Braneth. \"I did not count anything.\"" },
      "mourning": { greet: "\"If they had only got {dead} as far as this table,\" says Braneth. He has scrubbed it all the same." },
    },
    barks: ["Who has fed the goat a candle?", "Breathe in. No. Properly.", "It is nearly noon somewhere.", "That is not a wound, that is an opinion."],
  },
  mavren: {
    greet: ["\"I can do you a price,\" says Mavren, out of habit. Then he sees that it is you, and does not do you one.", "\"Do not lean on that. It is sold.\"", "He is writing in a very small book. He closes it, though not as if he were hiding anything."],
    about: ["\"Honest,\" says Mavren. \"She pays what I ask. I have stopped asking for more than it cost, it is not sporting. Are there four of you or five? For the supper, I mean.\"", "\"I have written her into the book,\" says Mavren. \"I had left a line open. One does not like to leave a line open for four years.\""],
    night: "\"I was holding the horses,\" says Mavren. \"I have told that as a joke in a good many towns. I still had them at noon the next day. Nobody had thought to come and tell me that it was over.\"",
    own: ["\"What did you pay for that cart?\"", "\"Now you are being personal,\" says Mavren."],
    later: {
      "seen:oneTable": { night: "\"I tell people that nobody came to say it was over,\" says Mavren. \"It gets a laugh. You had all gone past me. But by my count there was one still in there. So I held the horses until noon, in case.\"" },
      "out": { about: "\"I have not closed her line,\" says Mavren. \"People go out. One does not cross them off for that.\"" },
      "back": { about: "\"Five,\" says Mavren, without looking up from the book. \"For the supper. I have stopped asking.\"" },
      "mourning": { greet: "\"{dead} owed me for a pair of boots,\" says Mavren. He turns the book round, so that you can see it. He has written: paid." },
    },
    barks: ["Two for the price of nearly two.", "Everything is for sale but the horse.", "I had a buyer for that. He went north.", "Count it again. I shall wait."],
  },
  solira: {
    greet: ["\"You have got older,\" says Solira. She says it with interest, and not unkindly. She had said it yesterday.", "She is reading with the book held off to one side. \"The middle has gone,\" she says. \"One learns to look past things.\"", "\"Remind me,\" says Solira, \"which of these is ours?\" She means the people."],
    about: ["\"Of course I know her,\" says Solira. \"She is... it is on the tip of my tongue.\" She shuts her eyes. \"How odd. It is not a word for a person.\"", "\"I have remembered the word,\" says Solira. \"I think that I shall forget it again. She is singing. Listen.\""],
    night: "\"It is quite all right to be afraid of it,\" says Solira. \"I am, and I am a great deal older than it is.\" She stops. \"I think that I am.\"",
    own: ["\"What is the first thing you remember?\"", "\"A blue door,\" says Solira at once. \"My brother had painted it, and got it on the dog.\" It was seven hundred and forty-six years ago. She cannot tell you what there was for supper."],
    later: {
      "seen:whatYouKilled": { night: "\"It is quite all right to be afraid of it,\" says Solira. Then she looks up, and sees whom she has said it to. \"I beg your pardon,\" she says." },
      "out": { about: "\"Who?\" says Solira. Then she puts the book down. \"No. I know who. I was only hoping that I did not.\"" },
      "back": { about: "\"That is Aeris,\" says Solira at once. She has written it on the back of her hand, in ink. \"I have decided to keep that one.\"" },
      "mourning": { greet: "\"Do not tell me the name,\" says Solira. \"I have it. I should like to see how long I can keep it.\"" },
    },
    barks: ["No. The other left.", "I taught your grandmother. She was better.", "It is only fire. It wants what anybody wants.", "Have we had supper?"],
  },
};
/** What became of them. `lived` is for any morning that has none of its own. */
export const companyFate: Record<string, { lived: string; given?: string; risen?: string; shared?: string; loosed?: string; lost: string; ruin: string }> = {
  kirel: { ruin: "Walked in front, as he always does. He came back once, for the book, and tore out the page at the back, and would not say what he had done with it.",
    lived: "Runs the guild, and says that he does not. There are houses with lights in them again, all the way up to the Vale. He has sat in every one of them with his back to the window.",
    given: "Goes to Thornwood on that day every winter, with a spade, to clear the snow. He takes his time. He talks the whole way there.",
    risen: "Has a feeling, some nights, that there were four of them and somebody else. He sets a fifth cup, and cannot say why, and nobody asks.",
    loosed: "Went with you. He walked in front, and did not once turn round to see who was behind him.",
    lost: "Went out with a lamp in his good hand. He walked in front, so that you would not have to see his face." },
  aeris: { ruin: "Went home with you. She has not once complained of the cold in that house.",
    lived: "Runs the taproom, burns her tongue, has had two colds. She has a second grey hair, and shows it to people.",
    given: "Eats like a horse. Sings it all the way through now, once a year, in the wood, to a stone. She takes two plates with her, and brings both of them home empty.",
    risen: "Keeps the house. She is the only one who remembers that you had a bad leg, and that you took up most of the bed. She tells the lamp what sort of day it was.",
    loosed: "Is up there, by a small flame, with a child's hand in hers. She has begun a new song. It is about people coming up a hill.",
    lost: "Was at the door when it was opened. She had hold of the back of your shirt." },
  braneth: { shared: "Has the god that he used to pray to at his own table, and tells him to finish his soup.", loosed: "Went with you. He has prayed to Noon for sixty years, and has some things to say to his face.", ruin: "Walked home with the goat, and wept at every milestone. He says that it was the wind.", lived: "Has a chapel now, with a window that faces south. He prays there at noon, and does not say to whom. The goat has its own chair.", risen: "Prays at midnight, on one night of the year, as well as at noon. The rest of the clergy think that it is eccentric. He says that it is only manners.", lost: "Stood in the doorway with the hammer until there was no more of the night left, or of him." },
  mavren: { loosed: "Held the horses, as far as the road goes. Then he tied them to a tree, and came too.", ruin: "Bought the benches, for less than they were worth. He keeps them in a barn, and will not sell them.", lived: "Counted them out in the morning. It came to the right number. He sat down on the step of his cart and wept, and then he sent somebody a bill.", given: "Counted them out in the morning, and was one short, and counted again. He has held the horses at the bend every year since, until noon.", lost: "Was holding the horses. In the end he let them go." },
  solira: { ruin: "Went last. She left a lamp burning in the cellar, at the head of the stair, for whoever comes next.", lived: "Has started to write things down. It is a long book. On the first page it says: this happened, and I was there, and I am not to forget it.", loosed: "Went with you. She says that she was there the last time somebody tried it, and that until now she had managed to forget.", lost: "Burned until morning. It was the last light on the road, and it was blue." },
};

export const outside = {
  title: "Beyond the door", powers: "Who sends the work", ladder: "The Crown's list", you: "You", favor: "Favour {n} of 100", ranks: ["Cold", "Known", "Trusted", "Sworn"],
  power: {
    crown: ["The Crown", "Wants its road back, and names in ledgers.", "At 60 it sends you somebody out of its prison.", "At 80 the safe roads pay a third more.", "Under 20 the tithes shrink, and rogues grow uneasy in your house."],
    temple: ["Saint Orrin's", "Wants the dead laid down, and no wonders but its own. It hears about yours.", "At 60 it sends you a cleric.", "At 80 an ember burns out 10 more corruption.", "Under 20 clerics grow uneasy in your house."],
    college: ["The Winter College", "Opens only when it snows. Wants to know how the fire works.", "At 60 it sends you a student.", "At 80 your hearth holds one more ember.", "Under 20 mages grow uneasy in your house."],
  },
  last: "Whoever stands behind you at 80 also sends what help they can on the Long Night.",
  rival: { wolf: ["The Red Wolf", "Lucan Verros, sixty swords, one mirror"], bell: ["The Ninth Bell", "Nobody knows what happened to the other eight"], salt: ["The Salt Road Company", "They charge by the mile, both ways"], widow: ["The Widow's Lantern", "Small, old, and never late"] } as Record<string, string[]>,
  prize: "The Crown pays by place in {n} {n|day|days}: {list}.", ring: "The ring at Harl in {n} {n|day|days}, against {rival}.", ringNow: "The ring at Harl is open. It is on the board.", ringDone: "There is no other ring at Harl before the Long Night.", noLucan: "Nobody from the other guilds has come to look at you yet.",
  oswald: ["\"I have put you down as 'promising',\" says Oswald. \"There is only that and 'deceased'.\"", "\"All three of them have written to me about you,\" says Oswald. \"I keep the letters in separate pockets.\"", "\"The Crown has asked me how you spell your name,\" says Oswald. \"I have told them that I should have to look.\"", "\"Somebody has complained,\" says Oswald. \"I am not permitted to say who. It was the one with the bell.\"", "\"The College has sent back your last letter,\" says Oswald. \"It has corrected it.\"", "\"It is very nearly full,\" says Oswald. He means the list. \"There was one door over, on the Vale road. I have put myself down.\""],
  lucan: { ahead: "\"Do not take it to heart,\" says Lucan. \"Somebody has to be the one who tried.\"", behind: "\"I have asked them to count it again,\" says Lucan.", first: "\"First,\" says Lucan. \"I see. And how is the leg?\"", gone: "There is a card with a wolf on it, stuck in the edge of the list. It says: whenever is convenient.", stands: "\"I do not look at it any more,\" says Lucan. He has looked at it.", left: "Somebody has found his shield beside the King's Road. The wolf has been rubbed out, down to the wood." },
  sponsor: "Asked for by {power}. It will be noticed either way.", sealed: "Sealed: {power}",
};
export const ring = { quest: ["The ring at Harl: the Salt Road Company", "The ring at Harl: the Ninth Bell", "The ring at Harl: the Red Wolf"], open: "A rope ring, trodden snow, a brazier at each end. Somebody has painted your names on a board, and got one of them right.", win: "They are carrying you out", loss: "The crowd was kind about it" };
