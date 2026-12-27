/**
 * What the notice says, and what they tell you when they come home.
 * The first line promises something and the second one keeps it, or takes it back.
 * [on the board, once it is done], in the order of the titles in en.world.ts.
 */
type Job = [string, string];
export const jobs: Record<string, Job[]> = {
  marsh: [
    ["The goblins have stopped eating what they steal. They carry it to a pit behind the camp every evening, and come back without it.", "The pit behind the camp was full of bread, and nothing had touched it. The goblins had been told to leave a place laid."],
    ["The barley is still standing at Low Sallow, black, under the snow. There are goblins in the barn. There is nobody in the house.", "The goblins are out of the barn. On the farmhouse door there was a note for the carter, about the milk. None after Monday, it said."],
    ["People have seen lights moving under the ice, in a line, going north. The goblins have begun to follow them.", "It was marsh gas, they tell you. All of them say so, one after another, without being asked."],
    ["The ferry has been tied up since the ferryman walked out last winter. Ring the bell on this side, and something on the other side still rings back.", "Goblins had been pulling the rope of the far bell. That explains most of the nights."],
    ["The miller left, and the wheel has been frozen for a month. After dark you can hear the stones going round.", "Goblins, grinding bones. They had not freed the wheel from the ice. They swore that nobody had."],
    ["Under the mud a low voice sings, and it only knows the one song. The goblins have fenced the place round.", "There was a hole in the mud with warm air coming out of it. They filled it in. It took all day."],
  ],
  wood: [
    ["A wolf goes along the village street at night and stops at every door. It has never tried one. Last night one house was dark, and it waited there longer.", "It was old, and lean, with a wire round its foot. They found the place where it slept. From there you can see your chimney."],
    ["The widow at Ashing has left her woodpile alone for a week. She says it breathes, and stops when she does.", "Something had made a nest in there to keep warm. The widow has asked for a little of the wood to be left standing."],
    ["Five pairs of boots were found at the charcoal burners' clearing, side by side, toes to the trees. The fires were still burning. Since then the beasts have come up close.", "They drove off the beasts, and followed the bare footprints as far as the stream. On the other side there were none."],
    ["There is blood at the height of a hand on every tree along the path, as though somebody had been feeling their way home.", "The beast that bit them is dead. Whoever was feeling their way had got as far as the last tree."],
    ["A cow went into the trees at Harl. They found it hanging, wrapped, as high as a roof. Now the path to the well is white with silk from side to side.", "They burned it back as far as the well. It was thickest on the north side, where there was nothing to catch."],
    ["The huntsman set thirty traps, and has come back from all but one. He will pay somebody else to look in the last one.", "It had closed on a boot. The beasts had seen to the rest. The huntsman counted out the money without looking at the boot."],
  ],
  road: [
    ["The tollhouse has been empty for two winters. There is a light in the upper window, and somebody is taking the toll.", "Bandits. They swore that the lamp was burning when they came, and that they had never once filled it."],
    ["Six wagons, burned down to the iron. The doors were tied shut, and the knots were on the inside. Men have been seen picking over what is left.", "The scavengers have been driven off. Nobody can say what the drivers had been trying to keep out."],
    ["Sixty guests went into the chapel at Marrow Cross for a wedding, and their coats are still there. There are men in the yard, selling their horses.", "The horses are home. In the chapel somebody had cut the cake, and there was a slice on every plate, and nobody had touched theirs."],
    ["A robber takes travellers' money, lays them straight and closes their eyes. He told one who lived that it was so that they would not have to see what they feared.", "He talked the whole way down. He had only robbed people that he found lying there already, he said. There had been a great many."],
    ["Eleven carts of salt came down the pass road by themselves, in good order, and stopped where the drivers always stop. Others have noticed that nobody is guarding them.", "The salt is safe. The mules will not be turned to face north, by anyone, for anything."],
    ["The sheriff hanged nine at the crossroads, and put up nine ropes. There is a gang under the tree now, and they will not let anybody near enough to count.", "They had been paid to keep people away, and not told who was paying. The tenth rope was new, and there was a name on it. Your people burned it before you could ask."],
  ],
  barrows: [
    ["One of the old doors is standing open, and the snow in front of it is trodden flat. All of the prints come out.", "They put back all the dead they could find, and shut the door, and stood there for a while to hear whether anyone would try it."],
    ["The sexton went up to dig on Monday, and came down without his spade. He says that someone had already started, from inside the grave.", "The spade was standing in the turf, quite clean. They brought it home to him. He has asked them to keep it."],
    ["Every morning there are bones on the road, laid end to end. Every morning they come a little further down.", "They gathered up all that would lie still, and broke the rest. The line had been pointing at your door."],
    ["The man who robs the barrows has put everything back: the rings, the cups, the combs. It has not helped. The dead still come to his house.", "They were not after the rings. They had wanted to ask him something, he says, and he had pretended not to be in."],
    ["There is a slab over the oldest grave, and something under it knocks, with great patience. The shepherds have stopped going up.", "It is quiet now. They had to lift the slab to do it. On the underside somebody had been keeping count."],
    ["The ground has moved on the big hill. The sheep all lie down facing the same way, and the dead have started to get up early.", "They laid them down again. From inside the hill, very far in, somebody said thank you."],
  ],
  pass: [
    ["The dogs brought the sled home by themselves. The furs were still warm, and the reins had been let go of, not cut.", "They killed what had been following the sled. It had not been chasing the driver. It had been keeping its distance from him."],
    ["There is smoke from the high shelter, and nobody up there to make it. Something is sitting round it, in a ring.", "What was sitting round the shelter has been driven off. There had been no wood in the fire. They looked at each other, and then agreed to tell you."],
    ["The snow came down off the shoulder of the pass and took the trees with it. Under it there is a road, and a row of doors.", "What had been sleeping against the doors is dead. Behind them there was only snow. Each had two nail holes on the inside, at the height of a hand."],
    ["White wolves sit on the ridge above the village all day, and at dusk there are fewer of them. The village has four nights of lamp oil left.", "The ridge is empty. The village put the lamps out, and then lit them again, and nobody wants to say why."],
    ["Eleven people are snowed in at the high shelter, with a good stove and a bad door. Something up there has found out about the door.", "All eleven came down. One of them keeps turning round to see who is last."],
    ["At the inn under the glacier the windows mist over every night, as high as a mouth. It is on the outside.", "They waited up for it, and it came. In the morning there was one more window to wipe, on the second floor."],
  ],
  deep: [
    ["A choir is singing under the rock, in four parts, and has not stopped for breath since Tuesday.", "They stopped it. It took them most of the way home to notice that they were humming."],
    ["Every mirror in the village has been turned to the wall. The people are very well, they say, and would you like to come in.", "They did not go in. What was standing behind the doors came out to them in the end."],
    ["On the road up from the last village there are the prints of a great many bare feet. None of them has come back down.", "They went as far up as the prints did. At the top everybody had turned to face your chimney."],
    ["People kneel round a well every night and ask it to take back what they are afraid of. Last night it answered.", "The well is covered. Some of those who were kneeling still had names, and got up, and asked the way home."],
    ["There was a lamp at the edge of the dark, and a man whose work it was to fill it. It went out on Sunday.", "They lit the lamp again. The man who used to fill it was sitting under it with the oil in his lap, and he was not cold."],
    ["Something has stopped three travellers to ask after you: whether you sleep, and whether the fire is kept in. It was very civil.", "It will not ask again. It had known the names of your people too, and it used them, right to the end."],
  ],
  delve: [
    ["The cellar at the mill has flooded. The water is as warm as a bath, and there is a stair under it.", "The water had gone down by the time they came out. There was a tide mark on the ceiling."],
    ["A mine nobody dug. No company, no spoil heap, and nobody remembers any men. All of the props are new wood.", "They brought out what they could carry. Every pick down there had been made for a left hand."],
    ["The library at Saint Orrin's went under the hill a hundred years ago. A page came up the well this week, and the ink came off on people's hands.", "The desks were empty, and one of the chairs was warm. They did not read what was on the desk."],
    ["Under the burned inn at Marrow Cross there is a stair with forty steps. Count them coming up, too.", "They counted forty going down and forty-one coming up, and agreed not to talk about it."],
    ["A collector bought things out of dead houses and put a label on each. One room he locked, and gave the key to somebody he would never see again.", "All the labels in there were in order. The last one was blank, and it was tied to an empty chair."],
    ["Halfway down the well there is a door, with a step in front of it, and the step has been swept.", "Nobody was in. There were two cups out. They were careful to shut the door behind them."],
  ],
};

/**
 * What the fight is about, when it is about something else than killing everybody (see content/goals.ts).
 * [on the notice, what it is called on the board, what must not happen to it].
 */
export const aim: Record<string, string[]> = {
  "marsh:1": ["One of them gives the orders, from behind a barn door. When it falls, the rest will run.", "The one with the barn door"],
  "marsh:3": ["The ferry is coming across by itself, along the rope. Stand on the bank until it lands."],
  "wood:0": ["It is the old one you want. The others only follow.", "The old wolf"],
  "wood:1": ["The widow would not stay indoors. She must live.", "The widow", "The widow must live"],
  "road:3": ["He has company now. Without him they are only men on a road.", "The one who closes their eyes"],
  "road:4": ["The mules will not be hurried, and the others are at the carts already.", "The salt", "The salt cart must stand"],
  "barrows:3": ["He has shut himself in, and his door will not hold by itself.", "His door", "His door must hold"],
  "barrows:4": ["It takes time to lift the slab. Keep them off whoever is lifting."],
  "pass:0": ["One of them walks behind the rest, and keeps its distance. That is the one.", "What followed the sled"],
  "pass:4": ["Eleven people have to come down by the rope. Give them the time."],
  "deep:3": ["Only one of them answers. The others are people who knelt down.", "What answers from the well"],
  "deep:4": ["Somebody has to fill the lamp and light it, and that takes as long as it takes."],
  owed: ["{name} is owed this one. The rest will run when it falls.", "The one that killed {name}"],
  hill: ["Stand by the fire until it has caught."],
  reclaim: ["Light a fire on the hill, and stand by it until it catches."],
  "tale:halla": ["Sergeant Pell leads them. When he goes down, the rest will stand down.", "Sergeant Pell"],
  "tale:yorick": ["The others do what the big one does. It has always been so.", "The big one"],
  "tale:shautha": ["Shautha wants a word with Oghul. The rest are only there for his sake.", "Oghul"],
  "tale:sylvar": ["One of them was paid, and he pays the others.", "The one who was paid"],
  "tale:vola": ["The one with the book is Perrin. The others only carry the money.", "Perrin"],
  "tale:edmund": ["Edmund means to stand his ground this time. Stand there with him."],
  "tale:vaelis": ["The gate has to be shut, and the hinges are old. Hold it until it is."],
  "tale:elowen": ["The steps have stopped a little way ahead. Keep the wolves off her until she gets there."],
  "tale:krusk": ["Nineteen people are asleep in the loft. The door must not burn.", "The mill door", "The mill door must hold"],
  "tale:torga": ["One plot has only boards over it. Keep them off it.", "The plot by the wall", "The boards must hold"],
  "tale:leof": ["They have brought the girl along on her rope. She must live.", "The girl", "The girl must live"],
  "tale:norri": ["Osk and Dree and Bettan cannot get out of the way.", "Osk, Dree and Bettan", "Nothing may reach the three"],
};

/** Two hills to a country. What they are called, who is asking, and what came of it. */
export const hills: Record<string, [name: string, ask: string, lit: string][]> = {
  marsh: [
    ["The hill above the ferry", "It is the only dry ground for miles. The people from the ferry have carried up five doors and a cradle, and they cannot get them to light.", "From the water it looks like a window. Somebody has hung the ferry bell back up."],
    ["The hill by the black barley", "They have cut what was left of the barley and stacked it. The goblins will not go near it. They stand round the foot of the hill and wait for it to be dark.", "It gave a great deal of smoke, and smelled of bread. People came to their doors for that."],
  ],
  wood: [
    ["The charcoal burners' hill", "They have come back for their boots, and they know how to build a fire that lasts a week. They ask for somebody to stand between them and the trees.", "It has a roof of turf on it, and would burn for a week if nobody touched it. They have stayed with it anyway."],
    ["The hill behind the stone", "There is a grave in Thornwood that people have begun to walk to. They want a fire on the hill behind it, to find the way back by. Nobody has told them whose it is.", "There were fourteen people up there by the end. Not one of them asked whose stone it was."],
  ],
  road: [
    ["The hill by the quarry", "The quarrymen have stacked their own carts. Somebody comes by night, and offers them money to leave it dark.", "The carts burned until morning. Those who had taken the money gave it to the next hill."],
    ["The gallows hill", "There were nine men here, and ten ropes. They have taken down the beam, because it is the driest wood on the road.", "It is the first time that anybody has been glad to see something burn there."],
  ],
  barrows: [
    ["The sexton's hill", "He has carried up the bier, and the frame of the bell, and the bench that he used to sit on. He says that the ones below do not mind a light. It is something else that minds.", "The dead kept to their own side of it. The sexton said good night to all of them, by name."],
    ["The hill with a door in it", "It is a king's hill, and he is at home. They mean to build the fire on his roof. They have asked him first, through the door.", "Nothing knocked. When it caught, something inside was heard to pull its chair closer."],
  ],
  pass: [
    ["The hill above the high shelter", "Eleven people came down from there once, on a rope. Four of them have gone back up with the rope, to burn it.", "You can see it from both sides of the pass. Before it was light, somebody on the far side had lit one back."],
    ["The hill that the wolves sit on", "They sit in a ring at the top every night, and look at where the stars were. They will not want to give it up.", "The wolves went a little way off, and sat down again. They are watching that instead."],
  ],
  deep: [
    ["The hill above the farm", "You slept in the kitchen of that farm once. What is left of the table has been carried up there, and the chairs. Nobody can say who carried them.", "It lights the whole Vale. There are forty houses in it. In one of them, somebody drew the curtains."],
    ["The farthest hill", "From the top you can see the place where the four of you stood. Nothing grows on it. Somebody has to sit with their back to that until morning.", "They sat with their backs to the place where the four of you stood, until morning. They have asked not to be sent there again."],
  ],
};
