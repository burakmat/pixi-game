# The Thirteenth Flame: design

A tactical role-playing game with a deadline. You are an old adventurer with a bad leg and a song about you, and you now
run the guild for the new ones: that was the first dream of this game, and everything else serves it. Four winters ago you and
your friends killed something in the Vale, and nobody has asked what it was. The year has thirteen months of six nights, and on the last
of them the Long Night comes to your door. Take in strangers, sit up with them, make them into people worth losing, and fight beside them.

## Pillars

1. **People, not units.** Everyone has a drawn face, a past, quirks, and friends. They sit in your
   tavern and talk about what happened to them.
2. **Losses come back.** Whoever the dark takes returns as an enemy, with their own face, skills and gear.
3. **Every fight is a board you can read.** Turns, on nine by five tiles. Enemies say what they mean to do before
   they do it, and the numbers shown are the numbers dealt. So a round is a question: who moves out of the way, who
   gets shoved into whose blow, and what is worth an ember. Nothing happens because a bar filled up.
4. **Always a visible clock.** The night counter, regional threat and payroll are never hidden.

5. **The story opens the game.** Nothing is on screen before somebody has given you a reason to use it.
   The plot, the people and the ending are in `docs/story.md`; when that and a feature disagree, the story wins.

6. **You are in it.** You choose who you were and what you look like, and both are remembered. You
   walk about your own hall, speak to people, learn one thing from somebody who trusts you, and go out with a party
   when it is not more than a night away.

## The first night

The game opens four winters ago, in a farm kitchen in the Vale, with you and your old party at full strength on the night before the job. A boy asks who
you are, and that is where the character is made. The wolves at the shutters are the first fight. Then the player strikes the last blow in the dark, with
one button, and is not told what it hit. The people of that farm come to the door on night 57.

## Seven pasts

| Past | Fights by | Brings to the house |
|---|---|---|
| Sellsword (the default) | a swing wide enough for three, from the front | hard to put down, and knows what to say about pay |
| Deserter | reach: strikes at two tiles, hooks in, throws out | whoever goes with them hits harder |
| Sexton | ground: pits, stones, and shoving people into both | nobody who dies beside them turns |
| Poacher | distance: pins, snares, slips away | more gold, and beasts fear them |
| Hedge witch | fire and thorns: nobody walks where they want to | embers burn out more corruption |
| Lamplighter | mending, and lamps that go on mending | the hearth holds one more ember |
| Fiddler | giving turns away | loyalty rises by itself |

Each of the twenty-four has a kit of their own as well (`src/content/moves.ts`), and the last move of a kit is only theirs.
Places fight differently too: bog, ice, pits, thorns and braziers (`src/rules/field.ts`).

## The old party

Five friends run the house with you, and each of them is a system (`src/content/staff.ts`, `src/rules/company.ts`):

| Friend | Looks after | What the ranks buy |
|---|---|---|
| Kirel | the bar | closer guesses at strangers, hidden faults, a calling to look for, more people, a lower price |
| Aeris | the taproom | gold every night, and loyalty |
| Braneth | the wounded | quicker healing, a shield for the rested, fewer dead |
| Mavren | the shop | more and rarer goods, lower prices, better ones for yours |
| Solira | teaching | experience for whoever is at home, and more corruption out of each ember |

Ranks go bronze, silver, gold, diamond, platinum. Until Kirel is good at it, a stranger's numbers are a range with his name on it,
and a fault shows as a question mark: hiring is judging people, which is what an old adventurer is for. On the Long Night
the three who can still fight come out before anybody else. Aeris is the one friend with a cost that is not written on the card: the better she is
at it, the more the house darkens, and the reason is the story.

Whoever goes out with the keeper learns a quarter more. The black in the keeper's leg never goes below twelve.

## The guild

Taken from the first design file and its board, so that the house is a guild and not only a roof (`src/content/guild.ts`, `src/rules/lodge.ts`):

- **Levels and a tree.** Renown makes the guild level up, nine levels in all. From the second one on (day 7) each gives one choice out of
  three branches: the house, the road, the name. Nobody can have all of it before the Long Night.
- **Over the fire.** Bosses and rings leave something to hang up, and it helps whoever walks past it on the way out.
- **Five points a level, three at most into one thing.** The player shapes a person, and cannot make a one-number one.
- **The yard.** Three can train at a time, one thing each, four nights for a point or more. It teaches only so much per level.
- **Six places for gear**: weapon, helm, armour, boots, two trinkets.
- **Bottles.** Braneth makes one every fourth day, three at most. In a fight, one a round, for no turn and no ember.
- **How they stand with you.** Four steps of loyalty. Over 75 they ask for a tenth less, under 50 for more, under 26 they stay in, at 0 they leave.
- **Corruption is a trade.** Every ten of it is +2 to their best and -1 Constitution. It grows by itself, clouds the aim from 40, and costs
  you with Saint Orrin's from 50. At 100 they walk out.
- **How well it went.** Nobody down and hardly a scratch is worth more gold and renown. Everybody down costs renown.
- **Kirel's people** look into another house, or do it harm, for gold and at a risk.
- **Callings part in two at level 3**, promises have a day on them, and the house talks (`src/content/paths.ts`, `src/content/promises.ts`).

## A year

Thirteen months of six nights: 78, and about two hours. Every month has a page (`MONTHS` in the text files), a named enemy on its fourth night, and a count
of the ladder at its end. Bosses stay on the board until they are beaten and the story does not wait for them.

- **The question at the back of the book.** Twelve clues can be found: in quests, at the fire, in people's own stories. With five of them the player may write
  an answer down, one a day. The right one makes the last night a little weaker and opens choices.
- **Three wishes.** On some nights the player may say a thing in that voice, and it happens: a quiet road, somebody back from the dead, the dark out of
  everybody at once. All three really work, and are worth having. Each makes the flame stronger, which is counted (`flame` in `src/rules/story.ts`): it
  feeds what is coming, and it is also exactly as strong as you will be when it is your turn.
- **Lights on the hills.** From the tenth month the stars go out, and what gold is for is twelve fires, one hill after another. Each weakens the last night.

## Beyond the door

- **Three powers** (Crown, temple, college) seal some of the quests. Each has a favour from 0 to 100: at 60 it sends somebody, at
  80 it stands behind you, under 20 it is cold. A wish pleases the college and costs you the temple.
- **Four rival guilds** are counted against yours, and the Crown pays by place on the last night of each month. A notice left too long is
  taken by the Red Wolf, and so are people who are not happy with you: you meet them again in the ring.
- **The ring at Harl** (nights 12, 25, 39) is a fight against people with your own kinds of moves. Nobody dies, and some renown changes hands.

## Kept from the old projects

From the first design file: the old party and their jobs, ranks, the scout's guess, the bard at the bar, the round man
from the Crown, Lucan, the tournament, the powers. From the code: four classes and six stats, wages against loyalty, corruption, banners with conditions, the quest
board, the map, travel by days, Grubfang and its shaman, warrior skills (Shield Break, Rage, Waiting).

## Changed, and why

| Old | Now | Why |
|---|---|---|
| Fight is only watched | Turns on a board, with every enemy blow announced | Watching gets dull by the third fight, and pressing a button when a bar fills up is still watching |
| Everything open at once | One new thing every day or two, each opened by a scene | A new player had no idea what to do, or why |
| Random names and faces | 24 written people, each with a quirk, a move, a secret and an ending | A person you cannot tell from the next is not worth losing |
| Eight units taking turns, one by one | Your whole side, in any order, then theirs all at once | Turns are only slow when they are waited for |
| You are a cursor | You are the keeper, with a face, a past and a place in the party | A manager watches a story. A person is in it |
| Every quest is a fight | Hunts, and delves that push your luck | Gives Dexterity, Faith, Charisma and the rest a use |
| Open-ended, by months and years | The one year of thirteen months that the first file has, and a last night | An ending gives every day weight |
| Health, damage and hit formulas from the file | Its ideas (steps, places, points), with numbers of our own | Theirs were written for lines that hit each other by turns, and these fights are on a board |
| The guild is run by one helper | Kirel explains, and has a secret; Aeris is one | The first file's guide is a friend, and the bard at the bar was already there |
| 9 gear slots | Six: weapon, helm, armour, boots, two trinkets | Nine was busywork, three was nothing to look for |
| Broke = nothing happens | Three unpaid days in a row ends the guild | Clear stakes, with room to recover |
| Corruption 100 = TODO | They walk out at night and become the Hollow | See pillar 2 |

## Shape of a run

The night-by-night table is in `docs/story.md`. In short: one ember and three strangers on day 1, a new tool every
day or two until day 14, a boss a month, four raids if the roads are bad enough (13, 23, 37, 57), and the Long Night on day 78. Each boss beaten, the right answer in the book,
each power that stands by you and each fire on the hills weakens the last night; each region lost and each wish strengthens it.

People tell their own stories on the night they come home from a quest, not only when they are idle, because good
players never leave their best people idle. A run should hear about six confessions and finish about four personal quests;
a test guards this.

## The last night

Up to six fight. Every two who stay inside give one more ember, so a big guild matters without a crowd on screen.

It is meant to feel lost. Two waves come first, and then the World's Fear, which cannot be killed: it gets up whole every round it is cut
down, and the people at the door say so out loud. The forecast tells the truth as far as anybody there knows it, so the numbers say that you are going to lose.
When two rounds of that have gone by, or when everybody is down, or the door is, the player says "Get up", once, with a button of its own
(`awaken` in `src/rules/battle.ts`). Everybody gets up. The keeper is a god, with four moves nobody has seen before, and the thing takes the keeper's own shape and can bleed.
From then on only the keeper matters: if the keeper falls, it is over, and this half can be lost.

- Under half its health a fifth move opens, **Sacrifice**, which ends the fight and the keeper. That is the first ending, and it is a move, not a menu.
- Whoever wins without it is asked what they are going to be: the thirteenth god; the one who gives the flame back to the god it was taken from;
  or, if Aeris was told and six people love the house, the first name on a list of people who take it in turns.
- Whoever loses may fight that one night again from the evening before (`keepDusk` in `src/rules/save.ts`). Seventy-eight nights are too many to pay for one mistake.

## Between runs

The best adventurer of a guild that got past day 10 comes back in the next run as "the landlord before
you", the Hollow of day 13, with the same name and face. Nothing else carries over: a new run
should be won by playing better, not by having played longer.
