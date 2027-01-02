# The Thirteenth Flame: design

A tactical role-playing game with a deadline. You are an old adventurer with a bad leg and a song about you, and you now
run the guild for the new ones: that was the first dream of this game, and everything else serves it. Four winters ago you and
your friends killed something in the Vale, and nobody has asked what it was. The year has thirteen months of six nights, and on the last
of them the Long Night comes to your door. Take in strangers, sit up with them, make them into people worth losing, and send them out. You do not go. You have not been able to close your hand on a sword since the Vale.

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
   walk about your own hall, speak to people, and sit up with one of them every evening. You fight twice: at the beginning, when you were
   the best there was, and on the last night. In between you are the one who stays (`docs/the-one-who-stays.md`).

## The first night

The game opens four winters ago, in a farm kitchen in the Vale, with you and your old party at full strength on the night before the job. A boy asks who
you are, and one answer is enough: how you look can be changed there too, and nobody has to. Before he asks, the page has said which of them is you, who the
other three are to you, and what you told your wife. Somebody who had never played could not tell, and it does not spoil anything to say it. What comes into the
yard is the first fight, three pages into the game. Then the player strikes the last blow in the dark, with one button that no key presses for them, and is not told what it hit. The people of that farm come to the door on night 57.

The last of the first fight is four people who come up the road one at a time, and you know how each of them walks. They stop opposite whoever they are.

**It teaches one thing at a time.** Somebody who has never finished it before (`school`) gets walking and one plain blow in the first round and not a number
more, what the enemy means to do in the second, a second move each in the third, embers in the fourth and the rest from the fifth. Nobody strikes back in it,
the four are weaker, and there is no button that plays it for them, only the one that skips it. Whoever does nothing but click what lights up still wins, and a test
holds it to that. Everybody else gets the fight as it always was.

## Seven pasts

| Past | Fights by | Brings to the house |
|---|---|---|
| Sellsword (the default) | a swing wide enough for three, from the front | wages are a tenth lower |
| Deserter | reach: strikes at two tiles, hooks in, throws out | a night less in the yard |
| Sexton | ground: pits, stones, and shoving people into both | nobody who dies beside them turns |
| Poacher | distance: pins, snares, slips away | a tenth more from every purse |
| Hedge witch | fire and thorns: nobody walks where they want to | an ember burns out half as much again |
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

Ranks go bronze, silver, gold, diamond, platinum, and only two of the five can go past gold (`FIRST_RATE`): the last two ranks do twice what they did, and which two they are is what kind of house it is. When all five could have them, nobody noticed that they had. Until Kirel is good at it, a stranger's numbers are a range with his name on it,
and a fault shows as a question mark: hiring is judging people, which is what an old adventurer is for. On the Long Night
the three who can still fight come out before anybody else. Aeris is the one friend with a cost that is not written on the card: the better she is
at it, the more the house darkens, and the reason is the story.

**Where the keeper is** while others fight is one rule with three cases (`walksBehind` in `src/rules/keeper.ts`), and the sheet for a quest says which. On an ordinary job, at home by the fire. On somebody's own story, and on the story itself (the great ones, the ring), on the road behind them with a lantern: he is
there when it is over, which is what the scenes at the end of those need, and he can only walk one road at a time. When the house is raided, behind the door. He is never a figure on a board between the farm and the last night. In a fight he is a point of light at the edge of the picture, or the light under a door.
His sword hangs over the hearth from the first day. Nothing in the hall says what it is, and it cannot be pressed.

**What the keeper does** (`src/rules/work.ts`, `WORD` in `src/content/keeper.ts`). Three things are his, and each of them costs him something.

- **A word at the gate**, from the third month, where not everybody may come home. "Come home.": nobody who goes down in a job that is done is lost, and everybody still standing can get away; but nothing is added for a job done beautifully, and turning back costs the country three times as much and shuts the job for three nights.
  "It has to be done.": they go in fired up, and it is half as much renown again; but nobody turns back, and nobody stops for whoever goes down. Or nothing, which is as it was.
  How long the fire they go in with lasts, and how they look at him, goes by how often what he said has been so. It takes most of a year to be believed without a question, and no number for it is ever shown.
- **An answer.** Whoever was closest to somebody who died on "It has to be done" asks whether he knew. "Yes" costs the house some warmth, and that one never goes out on those words again. "Nobody could have known" costs what his word is worth.
- **His evening**, one a night. To somebody (loyalty, a first blow that misses, wounds that mend twice, a night in the yard that counts double), to a party that is leaving (one ember in that fight costs nothing, and another way in asks three points less), or to the fire: he takes an ember out with his own hand, now, and the evening after is gone as well.

Whether that is something to decide is measured: `npx vite-node tools/orders.ts` fights the same fights under each of the three, for every party that could have been told something.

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
  It is easy to win over and hard to keep (`warm` in `src/rules/people.ts`): the higher it is, the less a good night adds, and a tenth of what is over fifty goes again
  every night. After three nights at home with nothing to do it wears away faster. Mending and the yard are something to do. There is no pay to set: whom you take, and whom you sit up with, is the pay.
- **Who carries the lantern** (`src/content/lantern.ts`). Somebody has to lead, and everybody has one of three ways of doing it: they bring them home (the first who would have died does not, a quarter less gold),
  they do not stop (a third more gold, and everybody hurt), or they walk ahead (sometimes a find, and no friendships). You see which after they have led once, or after they have told you who they are.
- **An evening with one of them**. The first is about Aeris, the second about what they are afraid of, and after that they may tell you the rest. The first blow of their next fight does not land.
- **Nobody goes on as if it had not happened.** Once somebody's own story is over, how it ended is what they say (`after` in `src/locale/cast`), what they have settled is not said again (`SPENT` in `src/content/cast.ts`), and the book has the last you know of them in place of the first.
  They also step into other people's scenes, and the main ones, by `story.echo`: a line for somebody who is there, or who did a certain thing (`did:<event>.<choice>`). Three at most in a letter, and two under a sky, where they have a page of their own: the choice must stay on the screen.
- **The hall is the first thing that changes.** Every step of a room is something more to see in it (`ROOMS` in `src/scenes/tavern.ts`), trophies are nailed up by the chimney, and those who walk beside each other sit beside each other.
  For six days they talk about the newest big thing in the chronicle (`TOLD`), and about a country that is lost for as long as it is. A new thing that lasts should be seen or heard here.
- **The empty place.** The morning after one of the twenty-four dies, their last lines are read out, and you say what happens to the weapon and the bed. Their cup stands upside down on the table for six nights. After that it is on the shelf under the banners, with the others, for good.
- **Let them see to it**: one button puts every point and the best of the chest where it belongs, or where you put that person's last five by hand. Skills and paths are never chosen for you.
- **Corruption is a trade.** Every ten of it is +2 to their best and -1 Constitution. It grows by itself, clouds the aim from 40, and costs
  you with Saint Orrin's from 50. At 100 they walk out.
- **How well it went.** Nobody down and hardly a scratch is worth more gold and renown. Everybody down costs renown.
- **Kirel's people** look into another house, or do it harm, for gold and at a risk.
- **Moves grow.** At level 5 the plain move turns into one of three things, and at level 9 the move that is theirs turns into one of two (`src/content/deep.ts`). It takes the place of the old one, so nobody ever has more buttons than before.
- **What one begins, another ends** (`src/content/ends.ts`, `src/rules/pairs.ts`). Four of the eight ways a calling can go finish what somebody else has put on an enemy, and take it off: a berserker brings down whoever is held or slowed, a trickster spreads a fire,
  a stormcaller sets off a poison, a preacher gives a breath to whoever is worst off when a marked or weakened one is hit. Once on each enemy for each of the four, never by the one who began it, and the preview says it before it is pressed. So who they became matters most by who goes with them. The board names only the pairs that are really in the party, and "Pick for me" does not look for them.
- **From level 10 nothing on that page is settled** (`turnRound` in `src/rules/guild.ts`). After level 9 there was nothing left to choose, for almost half of the year. Now one choice a night, in the whole house, can go the other way, for nothing, and back again: a skill, a way, or what a move turned into. Before that a choice still has to be lived with.
- **What nobody taught them.** A cleric with a strong back stands their ground, and a warrior with a quick eye sees it first. At 8 and at 14 of their own in something their calling does not live by, somebody can do a thing that has nothing to do with their calling (`src/content/knacks.ts`). Rings, the dark and "Let them see to it" never get anybody there: only the player does.
- **The way in.** Before the fights that are somebody's story, a boss, a debt or a lost country, there are up to two other ways than walking in, and the country says which (`src/content/entries.ts`, `src/rules/entry.ts`). One of yours has to have 8 of their own in it, and more of it the worse the place is. There are no dice: the button says what it does and what it costs, and walking in has to stay the right answer often enough.
- **Fewer things, each with a story.** After day 12 nobody picks up what is only better than nothing: half as many things, no common ones, the difference in the purse. Something great leaves three things behind, and one of them can be carried home (`threeThings` in `src/rules/days.ts`). Every legendary does something that nothing else does. A weapon that has been through twelve of them and then through a great one gets a name (`NAMED` in `src/content/items.ts`), learns something from it, and keeps both when its bearer is dead.
- **Deeds and scars.** Nobody chooses these. The last one standing, whoever brought down a great one, whoever took somebody else's blow: it is remembered and it changes them a little, at most two for anybody and not every night. Now and then somebody who went down comes home with something that stays (`src/rules/deeds.ts`). Each of the twenty-four has one of their own from the end of their own story. Whoever loses an eye wears a patch over it from then on.
- **The one beside them.** Two who have been through enough together begin, one morning, to walk beside each other (`bind` in `src/rules/days.ts`). It is only ever the one, and nobody chooses it for them: the player chooses who is sent out with whom. Being friends is worth nothing in a fight by itself: it is worth something when one of them is killed. Together they hit harder, one takes a killing blow for the other, and once a fight they end something between them. The one who is left does not take another.
- **Events know who is there.** In fourteen of them, on the road and underground, there is one more thing to do if the right person is standing there: a dwarf at a broken bridge, somebody with a scar beside a deserter (`race`, `trait`, `stat` and `deed` on a `Choice`). There is no roll, the button says who, why and what it costs, and it is never for nothing. Nobody is told that it would have been there.
- **Who knows this kind of thing.** The board says what is already true: who hits harder at what is there, who has been waiting for this one, and who could go in first (`src/rules/suits.ts`). It changes nothing.
- **How their own story ended** is how the last thing they can do goes from then on (`ENDED` in `src/content/moves.ts`): something of it for everybody, or a fifth more of it, and it costs them. It is said on the two answers before either is given.
- **They have heard of them.** From the fifth month the one in charge over there knows the best known of whoever comes, and goes for them first, or leaves them for last if they are known for not falling over (`src/rules/heard.ts`). Whoever is known starts Fired up. A name is made of a named weapon, a finished story, deeds and scars. The board says it before anybody is sent.
- **The ones you did not take.** One of those left at the bar is remembered, at most four of them, and turns up in the ring of the second or the third guild, or beside Lucan (`src/rules/passed.ts`). If you win, they ask again.
- **What they ask of you.** Ten things that somebody who has earned it may ask, each once a game and one to a person (`src/content/pleas.ts`, `src/rules/pleas.ts`): to be let go, to be buried with what they carry, not to be burned clean, to have a song stopped. They come in place of something that happens to the house, so there are no more scenes in a morning than there were. Both answers cost something, both are on them for good, and what they say about it stays on their page.
- **What they became.** After the last night everybody has their own ending, and under it what of it was your doing: a word given or not given, the one beside them, a weapon with a name, what they were known for (`src/rules/became.ts`, two lines at most). Over a grave it is one line, and it is read out the morning after. Living people never speak of "you" there, because in some endings nobody remembers that there was one.
- **Callings part in two at level 3**, promises have a day on them, and the house talks (`src/content/paths.ts`, `src/content/promises.ts`).

## A year

Thirteen months of six nights: 78, and three to four hours. Every month has a name that passes over the night, a named enemy on its fourth night, and a count
of the ladder at its end; the three that turn the year (5, 10, 13) have a page of their own. Bosses stay on the board until they are beaten and the story does not
wait for them, but what only a dead boss could have told you is told when it is dead.

- **Your embers are yours**: when they are left to fight by themselves they never spend one, open no bottle and go for nothing that lies about, and the button says so. They still win what can be won like that, but they bring more of it home. Playing it yourself is what a clean fight is for: "Nobody badly hurt so far" stands on the screen for as long as it is true, and whoever comes home like that has lost nothing to the cold. Ending a round in which somebody will fall asks once, by name.
- **What is won is won** (`settled` in `src/rules/battle.ts`). When yours would win from here by themselves, with nobody down and nothing of yours spent, four times out of four, the button to the end is lit and says so, and does exactly that. Two rounds in three used to be like this. A fight that is like it before it has begun is too easy:
  measure how many are after changing the enemies (44% before the bosses of months 8, 9 and 12, the hollows, the raids and people's own quests were made harder, 22% now, and 31% of people's own quests).
- **Three things a morning, at most** (`endDay` in `src/rules/days.ts`). Fights, the story, and one person who wants to talk. Everything else gives way, waits a
  night, or is a line in the morning's news. A stair is an evening by itself: only the story may stand beside it. After any change to the days, count how many screens a morning has.
- **A plain hunt comes home as news.** Once the player has seen four jobs through and been in a country before, a hunt that the party would win every time without
  them is a line at breakfast. If somebody would not have come home from it, it is not news: the player comes in at the last moment before that (`startLate`), so those fights are
  short and already bad. The quest sheet says which it will be (they will manage; they would win, but not all of them might walk home; or the odds), and "Lead the fight" keeps it. So a fight on the screen is always a new place, somebody with a name, or a close thing.

- **Not every fight is about killing everybody** (`src/content/goals.ts`). Some notices are about one of them, who hangs back, and the rest run when it falls. Some are about standing
  somewhere for five rounds while more keep coming. Some are about a widow, a door or a cart that cannot fight and must not fall. The notice says so, the board shows it, and most
  people's own quests have one. The place the notice named stands on the skyline (`src/pixel/landmarks.ts`): a mill is a mill.
- **One of them leads.** From the fourth month a plain hunt is a smaller crowd with somebody in front of it, and one order stands for as long as they do: all of them on one,
  shoulder to shoulder, or harder for every one that falls. It is written under the name of the fight. When whoever gave it goes down, the rest lose that round. So "who first?" has a different
  answer every time (`LEADS` in `src/content/goals.ts`).
- **They can be made to hit each other.** A heavy blow lands where it was aimed. If one of theirs is standing there by then, a gold number says so, and rock, fire and thorns keep up with how strong
  they have become (`bruise` in `src/rules/battle.ts`).
- **What killed somebody comes back.** If a fight is lost and one of yours is buried from it, what did it has taken their weapon. A few nights later a farmer has seen it, and there is a notice (`owedQuest`).
  Their friends come to that fight ready for it, and the weapon comes home.
- **Somebody has to be the last one on the road.** From the third month, on a quest, everyone can still get away at once, except one, and the player says who. That
  person is dead, or worse. In the first two months falling back costs a round and nothing else.
- **The dark is a place.** Once the stars go out, a country without its two fires on the hills is fought over by the light of three braziers, and whoever ends a round
  outside it loses a twentieth. It never kills by itself. So the hills are worth lighting before the last night.
- **The question at the back of the book.** Twelve clues can be found: in quests, at the fire, in people's own stories. With nine of them (about night 30, after the temple's lamp) the player may write
  an answer down, one a day. The right one makes the last night a little weaker and opens choices.
- **Three wishes.** On some nights the player may say a thing in that voice, and it happens: a quiet road, somebody back from the dead, the dark out of
  everybody at once. All three really work, and are worth having. Each makes the flame stronger, which is counted (`flame` in `src/rules/story.ts`): it
  feeds what is coming, and it is also exactly as strong as you will be when it is your turn.
- **Once, on the board.** From day 15, the first time somebody goes down in front of you, the fight stops and you know what to say. "Get up", or say nothing: it is
  asked once in a game. They do get up, with everything that comes with it, and it takes the place of the second wish. Whoever you called outlives one killing blow in every fight after it. The odds never count on any of this (`callUp` in `src/rules/battle.ts`).
- **The answer is said out loud.** On the night the friends tell what they kept, the player says what they killed, and wrong answers push something across the
  table instead of failing. That night, the grave and the end of month twelve have places of their own
  (`src/screens/Staged.tsx`, `src/scenes/reveal.ts`) and not a letter over the hall.
- **Two of her.** After the fight on the grave there are two, and the player takes one of them by the hand. Nothing says how to tell them apart: one of them breathes, and Aeris
  has never been cold. Both ways she comes home. If you took the wrong hand she saw it, and says so on the last evening.
- **The board is as bright as whoever is standing on it** (`src/scenes/shine.ts`). One layer is multiplied over the ground and the
  people: a dim colour for the country, darker every month, and a pool of light for each of yours, each brazier and each fire. Theirs is
  smaller and cold. A fight opens in the dark with yours lit one by one, and closes with only what your people are carrying. There is more light
  round you than round anybody else, and more of it every month. Nobody in the game says so.
- **The music looks at the board.** A fight begins on its drums. The low strings come in with the first blood, the horns when somebody is
  about to die or a boss is on its last strength, and when one of yours is left there is only the drum and a heart (`heat` in
  `src/audio/audio.ts`). Some rooms get no music at all (`SILENT` in the store).
- **Lights on the hills are the work of the last act.** From the tenth month the stars go out, plain hunts stop, and for every star that goes there is a hill where they would like to have a fire (`raiseHills` in `src/rules/quests.ts`): two on the
  first night, the twelfth by night 74, the worst country first. Lighting one is a fight in the dark: stand by it for five rounds, and when it catches the whole field can be seen. Two of them, and the country has its light back and nothing more creeps into it.
  Nothing else holds the countries down any more, so one that is left waiting may fall. Each fire weakens the last night. The map goes dark as the country does. A hill that they would manage alone comes home as news.
- **Nothing is added to a great fight.** On the night a party reaches the one the month was about, nobody else drops in, and Kirel's people wait until tomorrow (`big` in `endDay`). The sheet of a great fight never says that it will go well: nobody
  has come back to say. It can only be skipped once you have seen it change.
- **Fewer notices, and each worth more, from the fourth month** (`HEAVY`). One that comes round again says so. They come three on one night and keep until the next (`AT_ONCE`), so that taking one is letting another go: a careful player lets one in four run out, and before this it was one in twelve.
- **What a stranger does to it.** Every change is saved, and a fight is saved at the start of each round, so closing the page is neither a loss nor a second try. The guild can be taken along as a file and opened elsewhere (Settings). A second window
  covers the first. If the browser keeps nothing, the hall says so. Space, Enter and the digits do nothing on a screen that has only just come up (`UNREAD` in `ui.tsx`), so nobody ends a day they have not seen.

## What has to be given up

A good player used to lose nothing: every round had an answer that cost nobody anything, and every notice could be left to run out. These
are the prices. `tools/depth.ts` measures them: it plays the same fights as somebody who presses the first button, as "Let them", and as
somebody who tries everything against the forecast (`HARD=1.5` for stronger enemies, where there is more to be seen).

- **The lantern** (from day 5, opened by Mavren; not in a siege, a raid, the ring, or a job with somebody to keep). A light stands on the board with three wicks. Whoever cannot get to one of
  yours goes for it, and any blow puts out one wick, however hard. When it is out it is dark, the embers in it are gone, one more is
  missing at home, and nobody calls the fight a great one. So stepping back from a blow is no longer free: somebody has to stand somewhere.
- **Whoever has not taken a step strikes back** at the first who comes at them each round, in full (brackets at their feet, and the number in gold beside
  whoever is going to get it). Enemy blows grow by 0.7 a level and not by 1, so that one can be borne. An enemy that cannot reach the one it wants takes the nearest it can.
- **Something was left there** (from the first great enemy on, in the plain hunts where nobody else is on the way: one thing more to think of, and never two). Behind them lies what whoever was here before you had with them: a box, a
  bottle, or a lamp with an ember in it. One of yours who is on it at the end of a round, and has done nothing else, has it. After round 3
  it is gone. It comes home only with a win, and never from a fight that came home as news.
- **What a great one does to everybody** (`src/content/great.ts`; nine of the twelve, from the third month).
  It says so two rounds before, and marks the only places it will not reach: always two fewer than there are people, and each of them in its own way (where they came in, close beside it, round the lantern).
  Take a fifth of its health off it in time and it never comes; stunned, it waits a round. So for two rounds the question is whom to leave alone: the great one, its guards, or the two of yours who have no ring.
  Before this a careful player could walk round a great enemy for thirty rounds and nobody was hurt.
- **A bandage is not a cure.** Half of what one of them mends in another during a fight comes home as a wound: the pale end of the bar (`bandage` in `src/rules/battle.ts`).
  An ember, a bottle, a lamp and whatever closes by itself are real. So a blow that was taken for a box is paid for by somebody's night at home.
- **Footsteps** (`hear` and `arrive` in `src/rules/battle.ts`; everywhere but on the last night). Nobody drops in any more. Whoever is
  coming, be it a wave, somebody called, or one more of the least of them (from the third month, in half of the plain hunts, at the end of the second round), is heard first, and the
  board shows where. One of yours who stands there holds them back for a round, once, and takes their blow. A hole, a snare, fire, thorns or one of their
  own on the spot is what they step on. Whoever was called does not come if whoever called is down. If the rest are down they only hurry.
- **What nobody goes to, goes to it** (`src/rules/drawn.ts`). Once one great enemy is down, a hunt that runs out sends its hardest creature to stand beside
  the month's great one. There are three places, and a harder one takes a weaker one's. A great one left standing, or a hill left dark, draws one
  more every third night, and says which. After the last of them they wait for the last night. The board says all of it beforehand.
- **Another house can have it.** For one and a half times its purse, and one purse more each time in the same month. They get three times
  the renown for it.
- **The cold.** From the fourth month the road takes 2% of everybody's health for every month after the second (not after a clean fight), a win no longer mends anybody, and
  beds and Braneth do half as much. One party cannot do everything any more.
- **No half of a choice is worth nothing.** Every either-or of growing up is compared by swapping the one for the other in two hundred real fights (`PAIRS=1 npx vite-node tools/depth.ts`).
  Three of them had been settled before anybody saw them: armour and dodge stopped at 60, and nine rogues in ten were past it. Now the first 40 count in full and the rest by half, up to 75.
  Evasion is for those who keep moving (the strike-back is for those who do not), Sticky Fingers do not have to stop for what lies there, and what Purity mends is mended for good.
- **The last step of a room is one of two** (`third` in `src/rules/rooms.ts`): two embers a night or the first one free in every fight, winter kept off the beds or off the road, five in the yard or three who learn twice as fast.
  Gold used to run out of things to do in the second month of the winter. Both halves serve whoever goes out, and neither is better: a house with all the first ones won 52 of 60 games, one with all the others 49.
  What each is worth changes with the year, so a room can be turned round for half of what the step cost.
- **Somebody has to sit with the fire** (`stayBy` in `src/rules/lodge.ts`). When a hill has been lit, one of those who went may stay by it. A fire is worth the level of whoever sits there, and level 3 with nobody (`BEACONS`).
  Whoever stays is on no quest, in no story and not at the door, takes no pay but keeps the bed, keeps what they had on, and nothing that happens in the house reaches them. They can be called down, and then nobody goes up again. For as long as one of yours is
  up in a country, the cold takes nothing from whoever goes there, so the first one in each country is worth something the same night. The last act asks who can be spared every time a hill is lit, and it is not the same question for the third as for the eighth:
  with nobody up there 69% of careful houses see the morning, with three 78%, with six 87%, with seven 79%, and with ten hardly any.
- **A bad autumn does not settle it.** The year counts in full only for a house that did nearly everything in it: above `WORN` in `src/rules/quests.ts` whatever went well or badly weighs a third, and a house three levels behind the time of year is always shown one smaller hunt until the stars go (`BEHIND`).
  Before that, a player who had fallen behind sat at home with nothing that could be won until the money ran out.

### What a fight has to say, and how

- **It never just refuses.** Whatever a click will not do, a small note on that tile says why, with the number: too far by how many steps, a move that only goes
  in a straight line, somebody who has already acted. All of them are in `src/rules/can.ts`, and a test walks every tile. Where it is likely that somebody meant it,
  pointing is enough.
- **Who can be struck is lit before anybody points at them** (four orange corners), how far a move gets is pale ground, and each portrait has a boot and a sword for
  what is left of the turn.
- **A number that will be lost has a minus and a reason.** Red is yours, yellow is theirs, and under it is what does it: struck back, its own friend, fire. What an
  enemy means to do has no minus, it has the name of whoever it is for.
- **Rules and story are two voices.** The rules are slate with a cold edge, in the letters of the buttons. People and the story are vellum, or the bare dark, in the
  letters of a book, and whoever speaks has their name on it.
- **One lesson in a round**, after walking, striking, playing the others and ending the round. What the colours mean is behind the question mark (H) at any time.

## Beyond the door

- **Three powers** (Crown, temple, college) seal some of the quests. Each has a favour from 0 to 100: at 60 it sends somebody, at
  80 it stands behind you, under 20 it is cold. A wish pleases the college and costs you the temple.
- **Four rival guilds** are counted against yours, and the Crown pays by place on the last night of each month. People who are not happy
  with you are taken by the Red Wolf: you meet them again in the ring.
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
| Eight units taking turns, one by one | Your whole side, in any order, then theirs all at once, overlapping, and faster still if you press anything | Turns are only slow when they are waited for |
| You are a cursor | You are the keeper, with a face, a past and a place by the fire | A manager watches a story. A person is in it, and has a reason not to go |
| Every quest is a fight | Hunts, and delves that push your luck | Gives Dexterity, Faith, Charisma and the rest a use |
| Open-ended, by months and years | The one year of thirteen months that the first file has, and a last night | An ending gives every day weight |
| Health, damage and hit formulas from the file | Its ideas (steps, places, points), with numbers of our own | Theirs were written for lines that hit each other by turns, and these fights are on a board |
| The guild is run by one helper | Kirel explains, and has a secret; Aeris is one | The first file's guide is a friend, and the bard at the bar was already there |
| 9 gear slots | Six: weapon, helm, armour, boots, two trinkets | Nine was busywork, three was nothing to look for |
| Broke = nothing happens | Three unpaid days in a row ends the guild. Once, Mavren pays the third himself | Clear stakes, with room to recover |
| Corruption 100 = TODO | They walk out at night and become the Hollow | See pillar 2 |

## Shape of a run

The night-by-night table is in `docs/story.md`. In short: one ember and three strangers on day 1, a new tool every
day or two until day 14, a boss a month, three raids if the roads are bad enough (13, 37, 57), at most one delve a month and no room in it twice until all have been seen, and the Long Night on day 78. Each boss beaten, the right answer in the book,
each power that stands by you and each fire on the hills, by how far along whoever sits with it is, weakens the last night; each region lost and each wish strengthens it.

People tell their own stories on the night they come home from a quest, not only when they are idle, because good
players never leave their best people idle. A run should hear about six confessions and finish about four personal quests;
a test guards this.

## The last night

Up to six fight. Every two who stay inside give one more ember, so a big guild matters without a crowd on screen.

It is meant to feel lost. Two waves come first, and then the World's Fear, which cannot be killed: it gets up whole every round it is cut
down, and the people at the door say so out loud. The forecast tells the truth as far as anybody there knows it, so the numbers say that you are going to lose.
The keeper is behind the door, by the fire, and the sheet for that night says so. Nothing before it may hint that it will be otherwise (`docs/the-one-who-stays.md`, 9).

When two rounds of that have gone by, everything stops, and the player is in the hall, which is empty (`src/scenes/hall.ts`). There is no button: the sword, and then the door, on foot. If the house is about to fall before that, or nobody is standing, or there was nobody to send,
the keeper goes out early: whatever was still loose goes into the one thing and makes it stronger, and it stands up there and then (`early` in `src/rules/battle.ts`). So nobody loses the Long Night without having seen this.

Then, in this order (`awaken`, `rising`, `giveBack`):

- The door opens, and everybody on the board turns round. "Get up", once, with a button of its own. Everybody gets up, the dead as well: whoever the house lost comes to the fence, by name (`b.lost`, eight at most).
- One blow, which is the keeper's alone, and the word on the button is the one from the opening. It is the first thing all night that leaves a mark.
- **The year gives itself back**, one thing a round for four rounds (`src/content/gifts.ts`): the hills, the evenings, the word at the gate, the leg. Each brings a move nobody has seen before, faint, steady or in full, and nothing is ever nothing. He grows with each of them, on the board as well, up to four times as strong.
- From the second of them on he **carries** it: three quarters of every blow meant for one of his lands on him instead, and that cannot be mended. The forecast says so, with a reason of its own.
- The thing goes for him, nothing holds it but his light, once, and it gains a quarter of its strength every round. He has to outgrow it with what the year was.
- The door no longer counts. If he falls, it is over. The dead at the fence each take one killing blow for somebody and go out, and for him they take away all that he has carried as well.

What came back, how strong, and what it came from is told once it is over, won or lost (`Came` in `src/screens/End.tsx`), and nowhere before.

What was done in the year is on the sheet for that night as things that can be seen (`muster` in `src/screens/Board.tsx`): fires on the hills, pikes at the bridge, bells, Lucan at the gate.

- Under half its health a fifth move opens, **Sacrifice**, which ends the fight and the keeper. That is the first ending, and it is a move, not a menu.
- Whoever wins without it is asked what they are going to be, in the yard, and it happens there in front of everybody (`Yard` in `src/scenes/reveal.ts`): the thirteenth god; the one who gives the flame back to the god it was taken from;
  or, if Aeris was told and six people love the house, the first name on a list of people who take it in turns.
- Whoever loses may fight that one night again from the evening before (`keepDusk` in `src/rules/save.ts`). Seventy-eight nights are too many to pay for one mistake.
- Under "What became of them" there is one line for every morning not seen yet, and the title remembers which ones were.

## Between runs

The keeper of a house that was lost, or the best adventurer of one that was not, if it got past day 10,
comes back in the next run as "the landlord before you", the Hollow of day 13, with the same name, face
and weapon. Nothing else carries over: a new run
should be won by playing better, not by having played longer.
