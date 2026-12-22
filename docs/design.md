# The Last Hearth: design

A guild manager with a deadline. You are the keeper of the last lit hearth. In 36 nights the
Long Night comes to your door. Hire strangers, make them into people worth losing, and hold.

## Pillars

1. **People, not units.** Everyone has a drawn face, a past, quirks, and friends. They sit in your
   tavern and talk about what happened to them.
2. **Losses come back.** Whoever the Whisper takes returns as an enemy, with their own face, skills and gear.
3. **You fight through the flame.** The party swings on its own. You choose when each person spends
   their heroic move, whom everyone goes for, who stands in front, and when to burn an ember to mend,
   to break an announced blow, or to turn it aside. Embers are scarce, so timing is the skill.
4. **Always a visible clock.** The night counter, regional threat and payroll are never hidden.

5. **The story opens the game.** Nothing is on screen before somebody has given you a reason to use it.
   The plot, the people and the ending are in `docs/story.md`; when that and a feature disagree, the story wins.

## Kept from the old projects

Four classes and six stats, wages against loyalty, corruption, banners with conditions, the quest
board, the map, travel by days, Grubfang and its shaman, warrior skills (Shield Break, Rage, Waiting).

## Changed, and why

| Old | Now | Why |
|---|---|---|
| Fight is only watched | Heroic moves, focus, two rows, and embers | Watching with no input gets dull by the third fight |
| Everything open at once | One new thing every day or two, each opened by a scene | A new player had no idea what to do, or why |
| Random names and faces | 24 written people, each with a quirk, a move, a secret and an ending | A person you cannot tell from the next is not worth losing |
| Turn-based fight | Real-time ticks | Eight units taking turns is slow to watch |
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
