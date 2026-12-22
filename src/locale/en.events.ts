/** `c` lines up with the choices in content/events.ts: [what you do, if it goes well, if it goes badly]. */
interface EventText {
  title: string;
  text: string;
  c: [string, string, string?][];
}
export const events: Record<string, EventText> = {
  dice: { title: "Loaded dice", text: "{hero} and {other} have been at the same table since noon. The pile of coins has moved back and forth so often it is getting warm. {hero} looks up at you. \"One throw. For the house.\"", c: [
    ["Throw for the house", "The dice stop, think about it, and roll over. {other} swears, then laughs, then buys the round.", "Snake eyes. {other} is unbearable for a week, and somehow better company."],
    ["Tell them to stop", "{hero} puts the dice away one at a time, slowly, so you notice."]] },
  brawl: { title: "A disagreement", text: "It started over a chair. {hero} has {other} by the collar, {other} has a stool, and everyone else has moved their drinks to safety.", c: [
    ["Let them finish", "It takes a while. Afterwards they are on the floor with their backs to the same table, sharing a jug and comparing teeth."],
    ["Let {hero} talk it down", "{hero} says something quiet. {other} puts down the stool and starts laughing. Nobody else hears what it was.", "{hero} says something quiet. It is the wrong thing."],
    ["Buy everyone a drink", "It is very hard to hit someone while holding two mugs."]] },
  letter: { title: "A letter from home", text: "{hero} has read the same page eleven times. The harvest failed. There is a sister, and she would never ask, so she has not asked. She has only described the weather in great detail.", c: [
    ["Send the money", "{hero} does not say anything. The next morning your boots are polished."],
    ["Say you are sorry", "\"It is fine,\" says {hero}, and folds the page very small."]] },
  minstrel: { title: "The minstrel's price", text: "A minstrel with a missing string offers you a choice: a song for the room, or a song about the guild, to be carried from town to town. \"The second one costs more. I have to make you sound taller.\"", c: [
    ["A song for the room", "It is a stupid song about a goose. By the third verse everyone knows it. By the fifth, they are standing on things."],
    ["A song for the road", "You hear it again weeks later from a stranger, and in his version there was a dragon."],
    ["No songs", "The minstrel bows, and plays one sad note on the way out."]] },
  peddler: { title: "The peddler with one eye", text: "He unrolls a blanket on your best table. \"Everything here belonged to someone brave,\" he says. \"I would not ask what happened to them. It is bad for the price.\"", c: [
    ["Buy something decent", "He wraps it in newspaper from a city that burned down."],
    ["Ask what is under the blanket", "\"Ah,\" he says. \"You are that sort of guild.\""],
    ["Send him off", "He leaves behind a button. Nobody wants to touch it."]] },
  orphan: { title: "Small footprints", text: "Bread has been going missing. Tonight you find the thief asleep behind the woodpile: nine years old, maybe, holding a kitchen knife the right way round.", c: [
    ["Set another place", "By morning there is a name on the wall by the kitchen door, at knee height, and a rota for who teaches what."],
    ["Pay for a home in the village", "The miller's wife takes one look and starts running a bath."],
    ["Turn them out", "Nobody says anything. Nobody finishes supper either."]] },
  orphanGrown: { title: "The one from the woodpile", text: "The child you took in has learned to pick every lock in the hall, including the one you had not told anyone about. Now they are standing by the quest board, in boots that are far too big. \"I am ready.\" They are not. But they are quicker than half the people you pay.", c: [
    ["Give them a contract", "They sign with an X, then admit they can write, then sign again."],
    ["Not yet. Tend the fire", "They take it very seriously. The hearth has never burned so high."]] },
  taxman: { title: "A man with a wax seal", text: "He has a hat, a list, and two guards who will not look at you. \"The Crown is glad to hear you are doing well,\" he says, looking at your new chairs.", c: [
    ["Pay the man", "He stamps something. For a moment you are an official institution."],
    ["Have someone explain things to him", "He leaves having somehow paid you for your trouble.", "\"I see,\" he says, and writes for a very long time."],
    ["Lose him on the road", "He does not come back. Neither do the patrols he was going to send."]] },
  nightmare: { title: "Standing at the north wall", text: "It is past midnight. {hero} is out of bed, forehead against the cold stone, listening. \"It says it could be over quickly,\" {hero} tells you, quite calmly. \"It says you would not even wake up.\"", c: [
    ["Burn an ember over them", "The light goes in like a hook. {hero} coughs up something grey, and then asks, in their own voice, what time it is."],
    ["Let them face it", "{hero} says one word to the wall. You do not catch it. The wall does not answer, and that seems to be the point.", "{hero} says something to the wall. The wall laughs. You both hear it."],
    ["Take them back to bed", "They go easily. They smile at you from the pillow. You lock the door, and wonder which side to stand on."]] },
  raise: { title: "A bag by the door", text: "{hero} has packed. It is not a big bag. \"I wanted to tell you myself. I am not angry. I just do not think anybody here would notice before breakfast.\"", c: [
    ["Pay what they are worth", "{hero} counts it, then stops counting. \"All right,\" they say. \"All right.\""],
    ["Ask them to stay", "\"You are a terrible liar,\" says {hero}, and unpacks.", "\"That is what you said last time,\" says {hero}."],
    ["Let them go", "They shake your hand. They leave their mug on the hook, in case."]] },
  fever: { title: "The wound goes bad", text: "{hero} is talking to people who are not in the room. The cut has gone the colour of plums, and the smell has reached the bar.", c: [
    ["Send for the apothecary", "He is drunk, but he is a drunk who knows what he is doing."],
    ["Let the cleric sit with them", "All night, one hand on {hero}'s chest, counting out loud. In the morning they are both asleep and both alive."],
    ["Bite down on this", "It is over quickly. {hero} keeps the scar and tells a better story about it.", "It is not over quickly."]] },
  wedding: { title: "They have something to ask you", text: "{hero} and {other} are standing very straight. It takes them four tries to say it. Then there is a silence, and someone at the back drops a tray.", c: [
    ["Throw them a feast", "There is dancing. There is a speech, which goes wrong. The fire burns all night, and for one night nobody listens to the dark."],
    ["Give them your blessing", "{other} cries first. {hero} will bring that up for the rest of their lives."]] },
  training: { title: "Sticks in the yard", text: "{hero} and {other} are hitting each other with broom handles in the rain, and arguing about footwork between blows.", c: [
    ["Tell them to do it properly", "By dusk they are both limping, and both better."],
    ["Bring them soup", "They sit on the step with one bowl and two spoons, and for once agree on something: it needs salt."]] },
  prophet: { title: "The woman who counts nights", text: "She is barefoot in the frost and knows how many days are left. She knows it to the hour. \"I can bring your fire up,\" she says, \"but you will all have to look at it with me.\"", c: [
    ["Look into the fire", "Nobody tells the others what they saw. The flames stand a hand higher than they should."],
    ["Pay her to sing at the barrows", "For three nights there is singing from under the hill. Two voices. She went in alone."],
    ["Send her away", "\"I know,\" she says, already leaving. \"I saw.\""]] },
  recruitDrifter: { title: "Out of the rain", text: "A stranger comes in, drips on the floor, looks at the quest board for a long time, and then at the empty chair. \"Anyone sitting there?\"", c: [
    ["Pour them a drink", "They drink it standing. Then they hang up their coat, on a hook that turns out to have been free for months."],
    ["The chair is taken", "They nod, as if they had known, and go back out into it."]] },
  bannerFound: { title: "Behind the plaster", text: "The damp has brought down half the back wall, and behind it is a roll of cloth as long as a man. Someone hid it here in a hurry. When you open it, the dust smells of smoke and horses.", c: [
    ["Hang it where they can see it", "Everyone finds a reason to walk past it. Everyone stands up a little straighter."]] },
  bannerSecond: { title: "The widow's cloth", text: "\"My husband carried this,\" she says. \"I want it to hang where someone is still fighting. But I also want to eat this winter.\"", c: [
    ["Buy it from her", "She strokes it once, and does not look back."],
    ["Help her sell it to a collector", "He pays well, and she insists on splitting it. You feel you got the smaller half of something."]] },
  cat: { title: "An applicant", text: "A grey cat has walked in, inspected every table, rejected most of them, and sat down in front of the hearth with its back to you all.", c: [
    ["The cat stays", "Nobody votes. It was never a question."],
    ["No cats", "It leaves when it is ready. It takes the good mood with it."]] },
  bridge: { title: "No bridge", text: "There is a rope, and then there is a gap, and then there is the other half of the rope. The water below is brown and in a hurry.", c: [
    ["Haul everyone across", "One at a time, swearing, soaked, and very pleased with themselves.", "The rope holds. The bank does not."],
    ["Pay the ferryman", "He says nothing the whole way. He looks at each of you as though he is learning it by heart."],
    ["Go round", "It is a long walk, and a dry one."]] },
  toll: { title: "A new toll", text: "Four men and a log. The log is across the road. The men are explaining that it has always been there.", c: [
    ["Pay up", "They even lift the log for you."],
    ["Talk them out of it", "By the end of it they are apologising, and one of them is crying, and somehow you have their takings.", "They have heard that one before."],
    ["Move the log. Through them", "The log was the smartest one there.", "There were not four of them. There were four of them on the road."]] },
  campfire: { title: "The first night out", text: "The fire is small, and the dark is large. {hero} has the first watch, and nobody else is sleeping either. {other} pokes at the coals. There is time for one thing before dawn.", c: [
    ["Tell stories", "The one about the bishop gets longer. Nobody minds. Someone laughs hard enough to wake a bird."],
    ["Rest", "They sleep back to back, like people who have done it before."],
    ["Go over the plan", "They draw it in the dirt until even the slowest of them could do it blind.", "They argue until sunrise, and set off tired."]] },
  shrine: { title: "A lamp, still burning", text: "There is no village for miles, but somebody has filled the oil. The saint's face has been worn smooth by hands. There are coins in the bowl.", c: [
    ["Kneel", "It is only a little warmth. It goes a long way in.", "The lamp gutters. Something else was listening."],
    ["Take the coins", "They are cold, and they stay cold all day, whichever pocket you put them in."],
    ["Walk on", "Behind you the lamp keeps burning, for whoever is next."]] },
  lostChild: { title: "Crying, off the path", text: "It is a child's voice, and it is calling a name. It comes from the left. Then, a little while later, it comes from the right.", c: [
    ["Search until you find them", "She was in a hollow tree, and there was only ever one of her. You carry her home. It costs you a day, and nobody counts it."],
    ["Send your quickest ahead", "Gone for a hundred breaths, then back, with a small boy riding on their shoulders.", "They come back with no child, and will not say what they found instead."],
    ["Keep walking", "It stops after a while. That is not better."]] },
  merchantWagon: { title: "The wagon in the ditch", text: "The merchant is up to her knees in mud, and the horse has given up on both of them. \"There is something in it for you,\" she says. She does not see that the back has come open.", c: [
    ["Put your shoulders to it", "It comes out with a sound like a kiss. She pays in coin, and tells everyone she meets.", "It comes out. It also comes back."],
    ["Help, and help yourself", "Nobody saw. It was only going to get wet.", "\"I counted those,\" she says."],
    ["Wish her luck", "\"Luck,\" says the merchant, to the horse."]] },
  whispers: { title: "It knows the way", text: "The wind has been saying the same four words since noon. {hero} is the first to understand them. It is giving directions. They are good directions.", c: [
    ["Sing over it", "It is a drinking song, and they do not know the second verse. They sing the first one nine times. The wind gives up.", "It joins in. It knows the second verse."],
    ["Let {hero} listen", "You arrive by a road that is on no map, and catch them sleeping. {hero} does not look back at the way you came."],
    ["Light an ember", "The flame stands straight up in the wind, and the words come apart into weather."]] },
  deserter: { title: "The man in the ditch", text: "He still has the uniform, but he has cut off the badge. \"If you are going to take me back,\" he says, \"do it now, while I am too tired to run.\"", c: [
    ["Offer him work", "He looks at the hand for a long time before he takes it."],
    ["Ask what he saw", "He tells you everything: numbers, tracks, where they sleep. Then he starts to shake.", "He only wants to talk about the snow."],
    ["Turn him in at the next post", "They pay you by weight, like meat."]] },
  mushrooms: { title: "Blue mushrooms", text: "They are growing in a perfect ring. {hero} is almost sure they are the good kind.", c: [
    ["Trust the book", "They are the good kind. Old aches fade, and the marsh smells of cake.", "They are the other kind. It is a long afternoon, and everyone says things they mean."],
    ["Leave them", "The ring is one mushroom smaller when you look back. You decide not to look back again."]] },
  duel: { title: "Someone waiting at the crossroads", text: "She has a long sword and an old grudge, though not with you. \"I have beaten every fighter between here and the sea,\" she calls. \"I am so bored. Is any of you any good?\" She is looking at {hero}.", c: [
    ["Step forward", "It lasts until noon. When {hero} finally takes the blade out of her hand, she looks happier than anyone has a right to.", "It does not last until noon. But she helps {hero} up, and shows them what they did wrong. Twice."],
    ["Decline", "\"No,\" she says sadly. \"They never are.\""]] },
  frozenCamp: { title: "The camp under the ice", text: "Five of them, sitting round a dead fire, all looking the same way. The frost has kept them perfectly. Their gear is better than yours.", c: [
    ["Take what they do not need", "The buckles are frozen shut. You have to break fingers. You say sorry each time."],
    ["Bury them", "The ground is like iron. It takes all day. Someone finds the right words."]] },
  dTrap: { title: "A floor that sounds wrong", text: "Every seventh stone is hollow. Beyond them there is a table laid for dinner, with silver on it.", c: [
    ["Dance across", "Left, left, skip, left. The silver is real.", "Left, left..."],
    ["Take it at a run", "The darts are old, and mostly miss.", "The darts are old. The poison has kept."]] },
  dRunes: { title: "Writing on the door", text: "It is one sentence, over and over, in nineteen languages. The last one is yours, and the paint is wet.", c: [
    ["Read it all the way through", "It is a warning about the lock, not the room. It opens like a book.", "By the time you know what it says, you have said it out loud."],
    ["Break the door down", "The hinges were never the clever part.", "The door was never the dangerous part."]] },
  dIdol: { title: "It has too many hands", text: "The idol is as tall as a child, and each of its hands holds out something gold. It has been waiting a long time for someone to accept.", c: [
    ["Accept", "It is heavier than gold ought to be. When you look back, the hands are closed."],
    ["Break its hold on this place", "The prayer is short. The crack runs from the crown to the floor, and the air starts to move again.", "The prayer is short. So is the answer."]] },
  dChest: { title: "A chest, all alone", text: "It is in the middle of an empty room. The lid is open just enough to be polite.", c: [
    ["Pick it from behind", "It was a mimic once. It is mostly furniture now, and what it swallowed is still good.", "It was waiting for someone clever."],
    ["Hit it first", "It makes a noise that no chest should make, and then a lot of coins.", "It hits back."]] },
  dGhost: { title: "The previous party", text: "Four pale shapes sit against the wall, passing round a bottle that is not there. One of them shuffles over to make room.", c: [
    ["Sit down with them", "They only wanted to tell someone how it ended. They tell you where they hid it, too.", "They will not let you get up again. Not for some time."],
    ["Say the words for them", "Three go at once. The last one stays to press something warm into your hand.", "They do not want to hear it, and they say so with everything in the room."]] },
  dRiver: { title: "Black water", text: "The passage goes under. There is a rope along the wall. Somebody has tied knots in it, one for each breath. There are a lot of knots.", c: [
    ["Hold your breath", "Nineteen knots. On the other side there is a dry room and a dead man's savings.", "Twenty-three knots."],
    ["Work out where it drains", "It takes an hour, a crowbar and some shouting, but the water goes down and leaves its treasures lying in the mud.", "It drains all right. Through the room you are standing in."]] },
  dCollapse: { title: "The ceiling has an opinion", text: "A groan, then a trickle of dust, then a pause, as if it were waiting for you to go first.", c: [
    ["Hold the beam", "Everyone goes under, and then you have to let go and run. The far side has not been touched in a century.", "Nobody is that strong for that long."],
    ["Drop the bags and run", "You are out, and lighter."]] },
  dHeart: { title: "The bottom", text: "There are no more stairs. There is a round room and, in the middle of it, a flame the size of a fist, burning on nothing at all. Around it is everything that anyone ever brought here to trade for it.", c: [
    ["Take the treasure", "The flame watches you go. It does not seem offended."],
    ["Take the flame", "It climbs into your lantern like a cat getting into a box. The gold behind you turns to leaves."]] },
  turning: { title: "The door is open", text: "It is the hour when nobody is awake. {hero} is standing in the doorway with their boots on, and the dark outside is standing there too, quite close, like someone waiting to take an arm. \"It is all right,\" {hero} says. \"It is not cold any more.\"", c: [
    ["Hold them to the fire until morning", "It takes everyone, and everything the hearth has. {hero} screams until cockcrow, and then sleeps for a day, and then asks for eggs."],
    ["Let them go", "They do not close the door behind them. You will see them again. You both know it."]] },
  laidToRest: { title: "What is left of {hero}", text: "The dark runs out of {hero} like water out of a boot. For a moment the face is just a face, and tired. There is a little breath left in it. There is not much time.", c: [
    ["Light the pyre", "Everybody comes. Everybody says one true thing. The fire takes {hero} gently, and gives something back."],
    ["Call them back with the flame", "Three embers, one after another, into the cold mouth. Nothing. Nothing. Then a cough, and {hero} says, very annoyed, \"I was nearly there.\"", "Three embers, one after another. The last one goes out. You sit with them until it is light."]] },
  captainYours: { title: "A name you know", text: "There is a name scratched under the bar: {hero}, of {guild}. You do not need the regulars to tell you who that was. You remember the face, and the laugh, and which chair. {hero} went into Thornwood one night to look for someone, and last night a shepherd saw {hero} again, on the ridge, walking. The shepherd says there was nobody in the eyes.", c: [
    ["Put it on the board", "The nail goes in crooked. Whoever the Whisper takes, it keeps, and sends back. You owe {hero} better than that."],
    ["Tell the hall who {hero} was", "You talk for an hour. Somebody lifts a mug to {hero}, and then they all do, for a stranger.", "It comes out wrong. You sit down again. A few of them move their chairs closer to the fire."]] },
  oldCaptain: { title: "The keeper before you", text: "There is a name scratched under the bar: {hero}. The old regulars go quiet when you ask. {hero} kept this hearth for twenty years, went into Thornwood to look for someone, and never came back. Last night a shepherd saw the captain on the ridge, in full armour, walking. The shepherd says there was nobody in the eyes.", c: [
    ["Put it on the board", "The nail goes in crooked. Whoever the Whisper takes, it keeps, and sends back. Now you all know."],
    ["Tell the hall what this means", "\"Then nobody gets left behind,\" someone says. Somebody else bangs a mug, and then they all do.", "Nobody says anything. A few of them move their chairs closer to the fire."]] },
  lender: { title: "Mister Pell can help", text: "You could not pay them last night. This morning there is a small, neat man at your best table who has already heard. \"One hundred and seventy, today,\" says Mister Pell. \"Two hundred and thirty, in eight days. I never forget a face.\"", c: [
    ["Take the money", "He counts it out in stacks so straight they look poured."],
    ["Show him the door", "\"We would rather starve,\" someone tells him, and it gets a cheer. You make a note to buy bread."]] },
  lenderReturns: { title: "Mister Pell is back", text: "He is exactly on time. He has brought two very large nephews. \"Two hundred and thirty,\" says Mister Pell, and smiles with only the lower half of his face.", c: [
    ["Pay him", "He gives you a receipt. The nephews look disappointed."],
    ["Bargain", "Something in the way your people are sitting makes him do the sum again.", "\"No,\" says Mister Pell. The nephews put down their hats."],
    ["Refuse", "It costs him one nephew and you a great deal of furniture. By evening every rat on the King's Road works for Mister Pell."]] },
  shamanFire: { title: "The shaman's circle", text: "By morning Grubfang is ash and tent poles. Gruk'thak burns with his skull still on his shoulder. But the shaman's circle of bones is untouched, and the shaman is nowhere. In the middle of it a small green fire is still whispering.", c: [
    ["Put it out", "It takes three buckets, and it calls you something as it goes. Afterwards the marsh sounds like a marsh."],
    ["Sell it to the apothecary", "He pays without haggling, and that should have been a clue. All week, people dream in green."]] },
  ledgerBook: { title: "The book itself", text: "She kept it chained to her wrist. Every farm, every widow, every soldier from here to the coast is in it, with a number beside the name. There are a great many people who would pay to see it, and a great many who would weep to see it burn.", c: [
    ["Burn it", "By nightfall the road is full of people with lanterns. They do not say anything. They just stand outside for a while, and leave pies."],
    ["Collect a few of the bigger debts", "It is only the rich ones. It is only this once. Your people carry the money in and do not look at you."]] },
  kingsCrown: { title: "A crown with nobody under it", text: "The king folds up like a coat. The crown rolls to a stop against your boot. It is warm, and it fits. You know that it fits, although nobody has tried it on.", c: [
    ["Break it on the anvil", "It rings once, like the bell. All over the hill, things lie down."],
    ["Keep what is in his other hand", "It is a fine thing, and nobody argues. That night everyone hears the bell, very faint, under the floor."]] },
};
