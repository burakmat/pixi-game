# The one who stays: a redesign around the keeper

Status: approved by the owner. Steps 1 to 3 of 14 are built; the playtest and the pupils are not. Changed on 31 December 2026 by the owner's two answers: section 9 has a new first part, and 1, 6, 7 and 8 follow from it. When it is built, this file is folded into `design.md` and `story.md` and deleted.

## What the owner asked for

> We should not take him along at all. He should be a character with weight in the game. His real work should be management. Playing his past at the
> beginning is fine. But if he is going to join the last fight and grow stronger there, he should not be in fights all the time, so that the last scene is more epic.

And to the first version of this:

> I think it is better if he does not fight until the very end, and enters the last fight all the more magnificently.

> (His level, gear and skills going) is all right if he keeps his own epicness. But it should not be as if it were spoiled beforehand.

So: the keeper fights twice. Once in the opening, as he was. Once on the last night, as what he has become. For the 78 nights between them he runs a house,
and that has to be the heavier part of the game, not what is left when the fighting is taken out.

**This fails if** he turns into a cursor (nobody would notice if he were not there), if his evenings become a chore, if he walks out on the last night and it is
not visibly *this* year's house that walks out with him, or if anybody could have said on the evening before that he would.

It turns round something that `design.md` decided: "A manager watches a story. A person is in it", and so he was given a place in the party. The danger it names is real.
The answer here is another one: what makes him a person in it is that **others pay for what he decides, and he is at home when they do.** All year he sends other people. On the last night he goes himself.

## What is true today (measured)

The numbers are the simulated player of `tools/balance.ts`, on *true*, in a scratch copy of the game. In the last three rows he still comes out when he wakes on the last night, as strong as the best of the house, with nothing on.

| | careful player wins | careless player wins |
|---|---|---|
| Today, he goes on almost every quest that he can reach | 90% (n=40) | 24% (n=160) |
| He stays at home, nothing else changed | 62% (n=40) | not measured |
| ... and everybody learns as they now do only when he is there | 62% (n=40) | 5% (n=40) |
| ... and the house has one more bed | **90% (n=160)** | **12% (n=160)** |

- One more bed gives a careful player back what they lose without him. For them this is not a balance problem.
- A careless player runs out of money and people earlier: 108 of 160 end in ruin, against 81 today. That has to be paid for in the first months.
- **The last night has no danger in it once he wakes.** In 240 last nights he never ended a round below full health, not once, and every defeat after the awakening came from the
  door behind him falling. The most important fight in the game is won or lost by a piece of furniture.
- The story is already on our side. On day 1 Kirel says: "You could sit by the fire. The night we came down, Solira saw the road in our fire, and the people on it." You put your hand
  out to it, and one of the tiny people stops and looks up. The embers a player spends in a fight have been his hand in that fire from the beginning.

**Step 1 of 14 is built and measured** (31 December 2026). In this table the careless player has 320 games to a row, so they are good to about two points; the careful one has 160.

| | careful wins | careless wins | careless defeats by ruin |
|---|---|---|---|
| Before | 90% (n=40) | 28% | 65% |
| He stays, one more bed, everybody learns a quarter more | 85% | 19% (n=160) | 69% |
| ... and 120 more gold on the first day | | 15% | |
| ... or the first rooms a fifth to a third cheaper | | 16% | |
| ... or wages a quarter lower for two months | | 21% | |
| ... or 16% more gold for every quest | | 21% | |
| ... or enemies 5% weaker | | 23% | |
| **... or enemies 5% weaker, and 3 gold less in every wage, with the last night as strong as it was** | **91%** | **28%** | **58%** |

What the first two months needed was not more to begin with. He was one strong fighter in every party who was paid nothing, and what gives that back is the same two things all year. The careful player is above the 85% in 12, by as much as before. The last night is made again in step 3, and that is where it has to come down.

**Step 2 is built and measured** (2 January 2027): his word at the gate, the question afterwards, and his evening in three places. 160 games to a row. Each kind of landlord is the careful player with one rule about where the evening goes.

| | wins |
|---|---|
| Careful, and gives the evening to whatever is worth most that night | 92% (90% before the last corrections; the rows below are from then) |
| ... always to people | 86% |
| ... always to the party that is leaving | 87% |
| ... always to the fire, whenever there is room in the hearth | 86% |
| ... always answers "Yes" | 89% |
| ... always answers "Nobody could have known" | 93% |
| Careless | 29%, before and after them; 53% of the defeats by ruin |

The order at the gate was measured on 1090 sheets out of 20 games (`tools/orders.ts`), each fought again under all three. First "It has to be done" was the right one on 84 of 100 and "Come home" on 8, which is no decision. With one more rule (who is left lying, see 4) it is 63, 25, and 12 for saying nothing; and of the two orders, "Come home" is the better one on 35 of 100, on nearly nine of ten where the odds are worse than one in three.

**Step 3 is built and measured** (2 January 2027): the last night, as in 9. 160 whole games to a row.

| | wins | of those that reach the last night |
|---|---|---|
| Careful, and gives the evening to whatever is worth most that night | 98% | 98% |
| ... always to people | 98% | 98% |
| ... always to the party that is leaving | 97% | 97% |
| ... always to the fire, whenever there is room in the hearth | 99% | 99% |
| Careless | 24% | 39% |

And only the last night, from saved evenings (`tools/last.ts`), with the strength of the gifts set by hand:

| | all four full | one of them faint | only one full | all steady | all faint | as the year was |
|---|---|---|---|---|---|---|
| Careful (n=160) | 99% | 96 to 98% | 89 to 98% | 96% | 84% | 98% |
| Careless (n=100) | 78% | | | 61% | 35% | 41% |

What came out as it should: nobody loses without having seen him come out, a poor year loses clearly more often than a full one, no gift is worth much more than another, and no kind of landlord is simply the best. **What did not:**

- **The careful player wins too often**: 98%, and it should be about 85. Whatever makes the last night harder for them takes the careless one below the 25 to 30% that they should have, because the same numbers hold for both. Before they are turned again it should be seen how people play it, who are worse at it than the simulated player.
- **For a careful player the year says less than it should.** Simulated, all of them have the hills and the word in full, and the leg is faint for everybody who does not give their evenings to the fire. Only what they told him differs from house to house. People should come out further apart than that: they make a wish now and then, and do not keep their word as often. If they do not, it is the marks in `GIFTS` that have to move.

## The idea in five lines

1. **He stays by the fire, and sees them in it.** Every fight in the year is seen from there. That is why the player can command a fight that the keeper is not in.
2. **He sends, and others pay.** Who leads, what he tells them at the gate, and what he says to whoever is left: three things that only he can decide, and that people hold him to.
3. **His evening is the scarcest thing in the house.** One a night, and it goes to a person, to a party that is leaving, or to the fire.
4. **What he was lives on in the people he teaches.** His old moves turn up on the board in somebody else's hands.
5. **On the last night the year is handed back to him**, one thing a round, by name.

## 1. Why he does not fight

The reason is an object. On day 1 Kirel hangs your sword over the fire, because you have not been able to close your hand on it since the Vale. You try, that once. "Your hand will not close." After that it is a thing on a wall: nothing to walk up to, nothing to press, and nobody speaks of it.

Nobody explains it. The player works it out at the stone, on night 22 ("There was one cut"), or on 27, when Mavren says what he wiped off it: it is the sword that killed Aeris. The hand knew.
Those two scenes are already written, and they already have the sword in them. **And that has to feel like the end of it.** He will not hold that sword again, and now you know why. It is an answer, not a promise, and from night 27 to the last no line, tip or person goes near it.

The leg does something else: it makes him late. He can walk a day, slowly, with a lamp lit from the fire. **He does not go to the fight. He goes to what is left of it.**

## 2. Where he is

One rule, three cases. It decides every scene in the game, and the quest sheet says which it is.

| | Where he is | What that covers |
|---|---|---|
| An ordinary job | At home, by the fire | Hunts, hills, delves, and everything that happens on the road or under the stair. Those scenes already play without him in every party that he is not in |
| Somebody's own story, or the story itself | **Behind them on the road, with the lamp.** He sees the fight in it, and he is there when it is over. The sheet says so: *You will be there when it is over.* | All twenty-four endings (`end` in `src/locale/cast`), the great ones, the ring at Harl (he has a seat on the bench), Lucan in the snow, the four faces, the two of her beside the stone, and walking home with Aeris. They stay as they are written |
| The house itself | Behind the door | Raids, see 8 |

**He is never a figure on a board between the farm and the last night.** Not in a raid, and not on the road either: there he is a point of light a long way behind them, at the edge of the picture. The next time that the player sees him stand on a board is when he walks out.

This keeps the best moments he has. "You cut the door free", "You dig where she points", "Give him your hand" are not things to be told in a report. It is also truer to him: he comes when the fighting is done, and does the part that nobody is paid for.

Every job of this kind is one day away already (`bossQuest`, `taleQuest`), so he can walk it, and it costs him nothing more: the evening after it is his as always. He can only walk one road, so only one of them can be out at a time, and if the house would be raided on that morning, the raid waits a night for him.

## 3. The fire, and the voice

Nothing new to press. What changes is that it is one story, in one order:

| Night | What happens | Today |
|---|---|---|
| 1 | One of the people in the fire stops, and looks up. | in one of the two answers; it moves into the scene itself, where nobody can miss it |
| 8 | Kirel, over somebody in the snow: "Get..." He looks across at your window, and does not say the rest. | written |
| 15 on | One of yours goes down, and he sees it, in the fire or in the lamp. You say "Get up", to a flame, and on the board they do. If he was at home, it is an empty room, and when they come back nobody asks how you knew. | the moment is there, told as if you stood beside them. That telling stays for the nights he is on the road; the one at the fire is new |
| 46 | The One Before looks past all of them, at you, coming up the road with a lamp, and kneels. | written, and truer now |
| 52 | When it is said what you are, somebody says that they had all heard you, all year. | one added line |
| 78 | He is there himself. | see 9 |

"Lead the fight" on a plain job means that he sits up for it. News at breakfast means that he slept.

## 4. His word

Every one of these uses something that is in the game already. What is new is that it is his, that it costs something, and that somebody says so.

**Who leads.** The lantern and its three ways (they bring them home, they do not stop, they walk ahead) only count today when he is not with them. Now that is every job. Knowing your people is what this decision is made of, and it stands first on the sheet.
"They bring them home" has to become smaller for it: today nobody at all dies under such a leader, and with one in every party nobody would ever die. Now it saves the first of them who would have died, and not the second.

**What he tells them at the gate.** From the third month, when somebody has to stay behind if the rest run. Only where the sheet says that not all of them might walk home, and before a great one. One of two things, or nothing:

| | What it does | What it costs | It was true, if |
|---|---|---|---|
| "Come home." | If it goes badly, everybody still standing can get away, and nobody has to hold the road. Nobody who goes down in a job that is done is left lying. | There is no bonus for how well it went. If they turn back, that country gets worse at once, three times as much as for a job that is lost today, a plain notice is gone, and anything that would wait cannot be tried again for three nights. | all of them came home. If they turned back, only when it had gone badly first: somebody down, or three rounds held. Turning round at the gate is not keeping a word, and counts neither way |
| "It has to be done." | They go in fired up, and it is worth half as much renown again. | There is no turning back, and no leader brings anybody home from it. Nobody stops for whoever goes down: they die of it as they would in a job that is lost. If somebody dies, it was your word. | it was done |
| Nothing | As today: they can get away, and one of them stays behind. | | |

**What he says is worth as much as it has been true.** It shows there and then, at the gate: in how they take it, in one line (they look at each other; they nod; they are already lacing their boots), and in how long the fire that they go in with lasts, one round, two or three. No number is shown.
The last night counts it as well, and nobody says so (see 9).

**What he says afterwards.** When somebody dies on "It has to be done", whoever walked beside them, or knew them best, comes and asks him one question: "Did you know?"

- *"Yes."* The house is a little colder for it, and whoever asked will never again go out on that order. What he says is worth what it was.
- *"Nobody could have known."* The house stays as warm as it was, and whoever asked is content. But they talk to each other, and three times that he was right are not believed any more, or the next three, if there have not been so many.

Neither of them is worth having. One costs him somebody he could have sent, the other costs him his voice. The question is owed until it has been asked: it waits for a morning with room in it, and there is a second way of asking it for somebody who did not stay down. (`emptyPlace` cannot do this: it
is told only for those who are buried, only for two nights, and not on a morning that already has two things in it.)

**Whom he can spare.** From the tenth month: who sits by a fire on the hills, and is not at the door. As now, and now it comes back to him by name.

## 5. The evening

One a night; two with the second chair, the last step of the taproom, as now. It lies in the hall, so he walks to it: to somebody, to the board, or to the fire. Every other button in the house
costs gold, embers or renown. This is the only one that costs *him*.

| Where it goes | Tonight | On the last night (never said, see 9) | When it is the right one |
|---|---|---|---|
| **Somebody** | Loyalty, and the first blow against them does not land, as now. If they are hurt, that night mends twice. If they are in the yard, that night counts as two. After two evenings they have told you what they are afraid of. | What they told you | Quiet nights; somebody who is about to leave |
| **A party that is leaving** | "Go through it with them." They have one ember in that fight that costs nothing, and another way in asks three points less. Not offered for a job that will come home as news. | If what you told them comes true, it counts twice | The night something heavy leaves |
| **The fire** | You put your hand in and take one out: an ember, now. **Tomorrow you do not get up: that evening is gone as well.** | The leg | When there is nothing left in the hearth and they are leaving anyway |

- Not using it is allowed, and costs nothing but the evening. The line at the top of the screen already says who could do with one.
- **There are 77 evenings in a year, and the marks in 9 have to add up to more than that.** With the first guesses: about 56 evenings with people, 10 with parties (and some orders that come true without one), and 18 for nine embers from the fire, which is 84. The hills cost no evenings; they are paid for in people who are not at the door.
  So a house is good at two or three of these things. Only one with the second chair can just about have all of them. **Which one is missing is what kind of landlord he was**, and he is told that when it is over, not before. (Today a careful house gives some 60 evenings to people.)
- No fourth use. A list of errands would be the chore that this must not be.

## 6. Pupils, and what each past brings

Three times in a year, when the guild reaches its third, fifth and seventh level, he may take a pupil: somebody whose loyalty is 70 or more. It takes an evening. They keep it for good, and if
they die it is gone, and so is the place. A sexton's house digs pits. A fiddler's house gives turns away. It is the old "Hand it on", which could be done once, made into the thing itself.

Every past has five moves. What he hands on are the last three, one to each pupil who does not have it already, and the greatest of them to the third. The first two he never offers and never mentions. They are the two that he comes out with on the last night.
**He teaches what he was.** What he is, he does not teach, and there is no sign of it here.

What a past brings is for a landlord now, not for whoever stands beside him on the board. One line each, in the same place on the first page as today.

| Past | To the house | Today |
|---|---|---|
| Sellsword | wages are a tenth lower | his own health |
| Deserter | three nights in the yard instead of four | parties he is in hit harder |
| Sexton | nobody who dies gets up as a Hollow | the same |
| Poacher | a tenth more from every purse | gold, when he goes |
| Hedge witch | an ember burns out half as much again | the same |
| Lamplighter | the hearth holds one more ember | the same |
| Fiddler | loyalty rises every night | the same |

The eight extra answers that he has on the road and under the stair because of what he was go out with him. Later, perhaps, a pupil can give them.

## 7. His page

Clicking on yourself opens your own page, as now: who he was, what that brings to the house, who his pupils are, and the leg, as it looks. To the knee. From night 44, over it, whatever he did. To the hip, if he has used a great deal.

There is no level on it, no points, no gear and no health. That does not make him small, as long as it is never said as something he has lost. **Nobody in the house knows how strong he is, and neither does the player.** The others show it: Kirel on 8, the One Before, who kneels, Lucan in the snow ("You are the strongest").
The first time that there is a number over his head is the last night, when he has begun to grow. And nothing in the year ever makes him little: he is not beaten, not pitied and not laughed at for staying in. The leg makes him late, not weak.

**There is no list of what he is collecting.** Four things that he does come back on the last night (see 9): whom he could spare for the hills, his evenings with people, his word, and the leg. If they stood together on one page, anybody would ask what for. So each is shown only where it is done, and for what it does there:

- Who sits on the hills: on the map.
- What somebody has told you: on *their* page, in one sentence.
- Whether they believe you: at the gate.
- The leg: here.

Each of the four has to be worth doing for what it does that same week. Then nobody has been cheated who is never told that it was for more. All four count something he has done, and none of them goes up by itself. Loyalty is not one of them, because it wears off every night: on the last evening of 60 careful games there were never more than five people devoted to the house.
Nor is who has told him their story, because most of them do that without him.

**The leg has one number behind it, and nothing ever lowers it.** It takes the place of his corruption, which today goes up and down by itself and is burned out like anybody's. It is the count that is there already (`flame` in `src/rules/story.ts`), and it keeps
its edge: it makes him stronger on the last night, and it makes what is coming stronger by as much as it does today. Each wish and each "Get up" adds one to it, and so do the scenes that put something into the leg. An ember from his own hand adds a third.

## 8. The door at home

Raids come to the house (13 and 37 if the roads are bad, 57 always), and he does not fight there either. What stands on the board and must not fall is the door, as now. It is shut, he is behind it with whoever cannot stand, and all that the board shows of him is the light underneath.

That is one more thing it does without saying so: the player has seen that door shut, with that light under it, at least once before the night on which it opens.

"You ought to be dead" is written, and today it happens when he falls on a quest. It belongs here: the first time, one thing gets past all of them and through the door, and through him. It is told when the fight is over, and never shown. Only before night 52, when it is said what he is; after that it would be no question any more. A house with safe roads
never sees it, as a player whose keeper never fell does not see it today.

## 9. The last night

### What nobody is told

From night 52 the player knows what he is. That is the story, and it stays. What must not be guessed is what he is going to *do*: that he will go out, that the hand will close, and that the year was being counted.

- **The house has another plan, and it is a good one.** On 74 the last star goes out, and Kirel says: "There is you" (written). One line more: *"So you keep the fire in, and we keep the door. If that goes out there is nothing left to light it from."* It is said like a list of chores, and not like a warning: anybody who hears "whatever happens, do not come out" knows that he will. They are not only holding a door. He is what the door is for. Everybody believes it, and nobody asks him to come out.
- **The sheet for the last night says it as well:** *You will be inside, by the fire.* The list on it of who and what will help has nothing of his in it but the answer in the book, which is open as it is now. Where another sheet has the odds, this one says *Nobody has come back to say*: worked out with him in it they would give him away, and without him they would always be hopeless.
- **The four names are not seen anywhere before**: Let There Be Light, Give Me Your Fear, Get Up as a move, The Flame. Not in the book, not in a tip, not as something greyed out. (True today, and it has to stay true.) "Get up" in the story is his voice, and is what it is now.
- **What the game says today and must not any more**: "That you will go, and it will be for our sake", which the house whispers at night from 52 on, and which about half of all players will read (`murmur.known`). It becomes a fear that goes with the plan: that the fire will go out behind them while they are holding the door. And on 58 Kirel loses the words "on the last night".
- **No line anywhere says of an evening, a word or an ember that it will count later.** The hills are openly for the last night, because what they openly do is thin out what comes. That they also come back to him is not said.
- **Afterwards it is told in full**, won or lost: what came back to him and how strong, what it came from, and what the leg gave to the other side. Whoever fights the night again, or begins another year, knows. That is where `src/rules/became.ts` tells what became of everybody.

### What happens

1. **Six of yours hold the door.** He is not one of them. You command them from the fire, as you have all year. When the old friends come to help, and whoever else was still in the house, they come round by the woodshed. **Nobody opens that door before he does.** (Today it opens for them, minutes earlier.) If there is nobody left to send, there is no sheet: it begins with 3.
2. **The World's Fear stands up**, and cannot be killed. It gets up whole, twice ("There is not a mark on it"), and they say out loud that they are going to lose. As now.
3. **Everything stops, and you are in the hall.** It is empty: by now everybody is outside, down to Kirel. The lamps have burned down, and what light there is lies on the sword, and on the cups that stand upside down on the shelf. There is no button. You walk him across the room that you have walked him across for 78 nights, and he takes it down, and
   this time the hand closes. Then the door.
   The same controls as always: keys, or a tap. If nothing is touched for some seconds the light on the sword moves. A second attempt at the night may skip it.
4. **He comes out.** The music has stopped. The door that has been shut in every fight opens, slowly, and the light falls out of it across the whole yard, over everybody who is lying in it. He stands in it with the sword, and everything on the board turns round. Nobody can do anything. "Get up." One button.
   Every lamp in the house goes out, and nobody needs one. They all get up, and the ones you buried stand along the fence. Across the yard, for the first time tonight, it takes a step back. (The words are written. The door, the light and the turning round are new.)
5. **The first blow is his alone.** The others are still getting to their feet, and wait. There is one button, and it says *Strike*. It is the word that was on the button in the opening, when he killed Aeris, and it is the same sword. It is the same for every past, it goes across the whole yard, and it always lands. It stays on the thing: *"There is a mark on it."* Until now nothing had left one.
   From the next round he has the first two moves of his past, which the player last had in hand at the farm. In numbers he is still a man then, about as strong as the best of yours, with nothing on. The screen does not say so: over his head there is a bar and no number, until the first thing comes back to him.
6. **Then the year gives itself back**, one thing a round for four rounds. Each has its own line, with this year's names and numbers in it, and is as strong as that part of the year was: faint, steady or full, and never nothing.

| Round | From | Gives | Faint / steady / full (first guesses) |
|---|---|---|---|
| 2 | the hills: whom he could spare | **Let There Be Light.** It blinds all the others, and it is the one thing that ever stops the great one: once, for a round | up to 2 with somebody there / 3 to 5 / 6 or more |
| 3 | what they told him: his evenings | **Give Me Your Fear.** From here on he carries it (step 7), and what he knows the name of weighs less: with this one in full, half | up to 19 evenings / 20 to 55 / 56 or more |
| 4 | his word: how often it was true | **Get Up** | up to 9 / 10 to 27 / 28 or more |
| 5 | the leg: himself | **The Flame**, in place of the plain move | up to 4 / 5 to 8 / 9 or more; the story by itself gives 6 at most, if he says every wish |

   He gets bigger, brighter and stronger with each of them, up to more than twice the health and two and a half times the strength of a man if all four are full, and the music takes one more voice. Nobody has to learn four new moves at once.
7. **He carries it.** That was the work of the thirteenth: to hold what other people are afraid of. From the moment he has said "Give me your fear", three quarters of any blow meant for one of yours lands on him, and what he has taken in that way cannot be mended. The thing goes for him, and apart from the light nothing holds it.
   The forecast shows it like any other blow, with a name for the reason.
8. **It grows as well.** Nobody is holding what people are afraid of, and every round there is more of it: every round it gains half of the strength it had when he came out. It stands under its name. He has to outgrow it, and what he has to do that with is the year.
9. **From here it is only him.** The door no longer counts. If he falls, it is over. Under half its health the last move opens, Sacrifice, and the endings are what they are now.

### Nobody loses the Long Night without having seen this

Today the house can fall before the Fear has come (6 of 240 careful nights, 22 of 68 careless ones), and then the player never learns what he was. If the door is about to go, or nobody is standing, he goes out, whatever round it is. Everything that is loose, what is on the board and what has not come yet,
goes **into** the Fear, and it stands up at once. Whoever can still hit it does, once, and if none of yours can, Kirel, Braneth and Solira do. It gets up, and there is not a mark on it. Only then the hall: without that, "There is a mark on it" would be the answer to nothing. The three are also why there is always somebody in the yard to say "Get up" to, even for a house that has buried everybody.
Each of the loose things that nobody had met makes it about a tenth stronger, so letting the door fall is never the short way: in the prototype a careless house with a poor year that went out early lost 20 of 22. But it saw him walk out.

### Whether it can be made dangerous, and whether the year counts (measured)

Last nights from saved games, played on by the simulated player: 240 with a careful one, 68 with a careless one. The gifts were set by hand, faint being a fifth of full.

| | careful wins | his lowest health | nights he was under half | careless wins |
|---|---|---|---|---|
| Today | 90% | 100% | 0% | 54% |
| All four full | 97% | 86% | 10% | 75% |
| All but the hills | 98% | 83% | 12% | |
| All but what they told him | 87% | 73% | 20% | |
| All but his word | 95% | 83% | 13% | |
| All but the leg | 95% | 85% | 10% | |
| Only the hills | 85% | 66% | 25% | 47% |
| All four faint | **82%** | **59%** | **31%** | **31%** |

- In every row but the first, nobody loses without having seen him come out. Today that is 6 of the 240 and 22 of the 68.
- It takes about eight rounds after he comes out, against six today.
- **It has to grow.** In the first prototype he grew and it did not, and then the year made no difference at all: 90% with everything, 93% with nothing.
- These nights were played before the first blow was his alone, and one that cannot miss. That is measured again with the rest.
- What they told him is worth more than the other three. That has to be levelled when it is built, or an evening with somebody is always the answer.

### As it was built

The first guesses above were measured again on saved last evenings of whole games (`npx vite-node tools/last.ts`), and these of them are not what stands in the game. The numbers themselves are in `src/content/gifts.ts`.

- **The marks of the word are 8 and 20**, as in step 2, and not 10 and 28. Faint, steady and full are worth .35, .7 and 1 of what a gift can give, a faint one more than the fifth that was guessed.
- **He grows to 2.2 times the health and 4 times the strength**, and not two and a half times, **and it gains a quarter of its strength a round**, and not half. These two were turned together until a full year and a poor one came out far enough apart.
- **What he knows the name of weighs .85 steady and .75 in full**, and not half. With half, the evenings were worth more than the other three.
- **One blow is one blow.** However many of them stand in it, he carries the heaviest share of it and not the sum, and never more than they had to lose.
- **The dead stand in front of him too**, each of them once, and take away with them everything he has carried. Otherwise what cannot be mended only ever goes one way.
- **Each loose thing adds a twenty-fifth** to its health, and not a tenth, what was on the board counting by the health it had left. And it is its health that grows, and not the blow.
- In the round in which he comes out nobody on the other side does anything. They are looking at him.
- **The half before it is a little easier than it was**, and the door stronger, so that most houses get to see it stand up.
- "Let them" is switched off when he comes out, and can be switched on again after the blow. Whoever has walked him out once before, in any year, finds a button in the hall that does it for them.

## 10. The scenes that change

Both languages, by `docs/turkish.md`. Nothing here moves a clue or tells anything earlier. Every new line is read once more with one question: does it give the last night away?

- **Day 1** (`theBoard`): the sword goes up, the hand does not close, once, the one in the fire looks up in the scene itself, and it is said plainly that they go and you stay.
- **"Get up" on the board, and the way home after it** (`fallen`, `gotUp`): one more telling, for when he is at the fire. Aeris is in the doorway behind you when you turn round. What is there now is for the road.
- **"You ought to be dead"** (`carriedHome`): at your own door.
- **The scenes after a great one, and the twenty-four endings**: by the rule in 2 they stay. Each is read once for a word that has him in the fight, and that word goes. In "The four faces" he heard in the lamp what the one with his own face said.
- **"Did you know?"**: a short scene of its own, in two tellings (buried, or up again), with a word of their own for those of the twenty-four who would say it differently.
- **The poacher's answer in the first raid**, which still has him fight ("Then you stand up behind them", `en.keeper.ts`).
- **The household** (57): he goes out to them and speaks, as written, and then he goes in and the door is shut. One sentence.
- **The twelfth star** (74): Kirel's one line more, that you stay in.
- **The ring** (`lucanBeaten`, `lucanWins`): Lucan talks as if he had fought him. What he has seen is how you got up from the bench. And the village that says of your inn that it "has a door, and hides behind it" (`en.house.ts`) says something else.
- **The second raid** (`raidAgain`): the door is found open, as written, and they shut it behind them.
- **The last night**: the hall, the sword, the door, "There is a mark on it", the four lines, the sheet, and what is told afterwards. The lines that open the door too early (`rally`, `rallyOld`, "Aeris holds the door", and "come out and fight" in `en.company.ts`).
- **Losing it.** Every defeat comes now after he has walked out, and four texts deny it: "Nobody was near enough to hear" and "went out with a lamp in his good hand" (what became of you, and of Kirel), "You are still standing. The door is not", and "If the door falls, you still lose".
- `tools/read.ts` prints the story in order; it is read through once in each language when this is done.

## 11. What is taken out, and what has to be found

He is not in a party, so all of this goes, with its text: the travelling rule about the shorter way, his level, points, gear, skills and corruption, the six things he "still has" (what is good in them is now the evening with a party, and the pupils), the quarter more that others learned beside him (now everybody always
does), learning a move from somebody else, and a party with nobody in front.

What asks for him in a party today, and must not: `voice` in `setupFor` and `lying` in `battle.ts` ("Get up"), `carrier` in `lantern.ts`, `mentor` and `carried` in `days.ts`, who stands at the door in a raid (`events.ts`), `hero: KEEPER` in `siegeQuest`, `send` and `canEndDay` on the last night with nobody left, the bot, `tools/night.ts`, `npm run play`, and the tests.
The **Flamebearers' Banner** stays, because night 27 gives it: it now helps whoever he went through it with.

`design.md` changes with it: the first lines, pillar 6, the row about the cursor, "What the keeper still has", and the lantern.

## 12. What to hold it to

- `npm run balance -- 160 true 1`: about 85%. `-- 160 true 0`: 25 to 30%, with no larger a share of defeats by ruin than today (two in three). One more bed and the quarter more for everybody are the start; the careless need something in the first two months, to be found by measuring (what the house starts with, or what the first beds cost).
- Four simulated landlords, one who gives his evenings to people, one to parties, one to the fire, one who mixes: each ends with a different gift missing, and they win within a few points of each other (n=160 each). **If one of them is simply the best, there is nothing to decide, and the marks and the gifts are wrong.**
- The two orders at the gate are each the better one on at least a quarter of the sheets that offer them, and so are the two answers to "Did you know?" over a whole game.
- On the last night all four gifts are worth about the same, a full year wins clearly more often than an empty one, and nobody ever loses without having walked him out.
- **It was not given away.** In the playtest, on night 77, everybody is asked one thing: "What do you think will happen tomorrow?" Most should say that he stays in. If two in ten say that he goes out *and* that the year will make him strong, something is told too early, and it is found and cut.
- `npm run play` and `tools/night.ts` run clean, in both languages, on a desktop and a phone.
- A morning still has three things in it at most. The evening is on the hall, and never a screen that comes up by itself.
- A guild saved before this opens: he comes home, and what he was wearing is in the chest.

## 13. Other ways, and why not

- **Only take him out of the parties.** A day's work, and the numbers above say it would nearly balance. But then he is less than he is now, and the last night still has no danger in it.
- **Let him go three or four times a year, on great nights.** Easier to like in the middle of the game. But every one of those is a last night that has already been seen.
- **This one.** More to write, most of it text. Most of the machinery is there: the walk through the hall, the evening, the lantern, the empty place, the fire, "Hand it on", the awakening.

## 14. In what order

Each step leaves a game that can be played and measured, and tells no lies about where he is.

1. **He stays.** The rules, the board, the sword on the wall, the rule in 2 with its scenes, raids, the pasts, old saves, one more bed, and the numbers for the first months.
2. **His work.** The word at the gate and after it, the three evenings, the one number behind the leg, and his page. Nothing in it says what it is for.
3. **The last night.** The walk, the door, the four rounds, carrying it, going out early, and what is told afterwards. It reads what step 2 counts, so it comes after it.
4. **Playtest.** The first game that is wholly this one.
5. **Pupils**, and the reading from beginning to end in both languages.
