# The Last Hearth: design

A tactical role-playing game with a deadline. You are an old adventurer with a bad leg and a song about you, and you now
run the guild for the new ones: that was the first dream of this game, and everything else serves it. Four winters ago you
stood in the last house, and lost it. In 36 nights the Long Night comes to the next door. Take in strangers, sit up with them, make them into people
worth losing, and fight beside them.

## Pillars

1. **People, not units.** Everyone has a drawn face, a past, quirks, and friends. They sit in your
   tavern and talk about what happened to them.
2. **Losses come back.** Whoever the Whisper takes returns as an enemy, with their own face, skills and gear.
3. **Every fight is a board you can read.** Turns, on nine by five tiles. Enemies say what they mean to do before
   they do it, and the numbers shown are the numbers dealt. So a round is a question: who moves out of the way, who
   gets shoved into whose blow, and what is worth an ember. Nothing happens because a bar filled up.
4. **Always a visible clock.** The night counter, regional threat and payroll are never hidden.

5. **The story opens the game.** Nothing is on screen before somebody has given you a reason to use it.
   The plot, the people and the ending are in `docs/story.md`; when that and a feature disagree, the story wins.

6. **You are in it.** You choose who you were, what you look like and whom you lost, and all three are remembered. You
   walk about your own hall, speak to people, learn one thing from somebody who trusts you, and go out with a party
   when it is not more than a night away.

## The first night

The game opens in the thirty-ninth house, four winters ago, with you and your old party at full strength, and the player plays the night it was lost: the talk by the
fire is where the character is made, the wolves at the shutters are the first fight, and the knock is the story. The
household of that night comes back on day 31.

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
the three who can still fight come out before anybody else.

Whoever goes out with the keeper learns a quarter more. The black in the keeper's leg never goes below twelve.

## Beyond the door

- **Three powers** (Crown, temple, college) seal some of the quests. Each has a favour from 0 to 100: at 60 it sends somebody, at
  80 it stands behind you, under 20 it is cold. A bargain pleases the college and costs you the temple.
- **Four rival guilds** are counted against yours, and the Crown pays by place every ninth day. A notice left too long is
  taken by the Red Wolf, and so are people who are not happy with you: you meet them again in the ring.
- **The ring at Harl** (days 12, 20, 29) is a fight against people with your own kinds of moves. Nobody dies, and some renown changes hands.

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
| Open-ended | 36 nights and a final siege | An ending gives every day weight |
| 9 gear slots | Weapon, armour, trinket | Less busywork, same choices |
| Broke = nothing happens | Three unpaid days in a row ends the guild | Clear stakes, with room to recover |
| Corruption 100 = TODO | They walk out at night and become the Hollow | See pillar 2 |

## Shape of a run

The day-by-day table is in `docs/story.md`. In short: one ember and three strangers on day 1, a new tool every
day or two until day 14, three bosses (days 8, 17, 26), three raids if the roads are bad enough (13, 22, 31),
and the Long Night on day 36. Each boss beaten weakens the last night, each region lost strengthens it. About
an hour.

People tell their own stories on the night they come home from a quest, not only when they are idle, because good
players never leave their best people idle. A run should hear about six confessions and finish about four personal quests;
a test guards this.

## Bargains

The Whisper offers real help at a price she always names: a step nearer to the fire. Every step makes the last
night stronger. She never lies, so the player can always do the sum.

## Between runs

The best adventurer of a guild that got past day 10 comes back in the next run as "the keeper before
you", the Hollow captain of day 12, with the same name and face. Nothing else carries over: a new run
should be won by playing better, not by having played longer. Marra, though, seems to remember.

## The last night

Up to six fight. Every two who stay inside give one more ember, so a big guild matters without a crowd on screen.
