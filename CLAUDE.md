# The Thirteenth Flame

Single-player guild RPG: you are an old adventurer who runs the last house for new ones, with your old party beside you. Hire adventurers, pay and befriend them, send parties on quests, fight in turns on a small board, react to story events. It ships as a browser game; a desktop build may follow, so everything runs client-side.

The design, and why it differs from the old projects, is in `docs/design.md`. The plot is in `docs/story.md` (full of spoilers): read it before writing any player-facing text, and keep the tone it sets. The owner wants it dark, mysterious and serious, never cute.

## Order of work

The game is complete in English and Turkish, from the opening through thirteen months to its four endings. The endings are for now: the owner may change them. Next: new features.

## Decisions

- **React for menus and text, Pixi for scenes** (lobby, battle). The game is mostly menus, and hand-placing every label in Pixi is what bogged down the old version.
- **Rules are plain TypeScript in `src/rules`**, independent of React, Pixi and any state library. Game state is serialisable data, effects are referenced by id, and randomness comes from a seeded generator. The old MobX classes held closures and reactions, so they could be neither saved nor tested.
- **Layout**: `src/rules`, `src/content` (quests, items, events, enemies), `src/screens` (React), `src/scenes` (Pixi).
- **The old party are the managers**: five friends who run the bar, the taproom, the wounded, the shop and the teaching, ranked bronze to platinum (`src/content/staff.ts`). A new management feature belongs to one of them. Quest givers, rival guilds and the tournament are in `src/content/powers.ts`.
- **The keeper stays**: he fights on the first night and on the last, and never in between, in no quest and no raid (`docs/the-one-who-stays.md`, which also says what is still to be built). Whatever counts, sends, pays or hurts people asks `others(g)`, never `g.roster`. Nothing before the last night may hint that he will come out. In between, his work is a word at the gate, an answer, and one evening a night (`src/rules/work.ts`): each has to cost him something, and no screen says what it will be worth on the last night. What it is worth there is in `src/content/gifts.ts`, and is told once it is over (`Came` in `End.tsx`).
- **Features are doors**: a new one stays hidden until a story event opens it (`DOORS` in `src/content/story.ts`, checked with `isOpen`).
- **Two languages, always**: player-facing text lives in `src/locale` (`en.*`, `tr.*`, `cast/`, `cast/tr/`), never in screens or rules, and a line added to one is added to the other; `tests/locale.test.ts` fails until it is. Read `docs/turkish.md` before writing Turkish: clarity first, then tone, glossary, and how name endings work (`{hero'in}`).
- **New art, music and sound are generated in code** (`src/pixel`, `src/audio`), in one shared pixel style. The game must keep running without `art/`.
- **People are told apart by outline first**: race, then trade, then person. After touching `src/pixel`, run `npx vite-node tools/sheet.ts <dir>` and look at the black sheets.
- **Balance is measured, not guessed**: after changing numbers, run `npm run balance -- 160 true 1` (careful player: should win about 85%, and wins 98% since the last night was made again) and `npm run balance -- 160 true 0` (careless: no embers, no yard, does not always look at where the blow will land; should win 25 to 30%, and wins 24%). The gap is meant to be wide.
- **Depth is measured too**: `npx vite-node tools/depth.ts` plays the same fights as five players, from somebody who hits the nearest, through the "Let them" button, to somebody who tries everything, and `PAIRS=1` compares the two halves of every either-or of growing up. If they come out alike, or one half always wins, there is nothing to decide. What each of the rules asks the player to give up is in `docs/design.md`. `npx vite-node tools/orders.ts 12` does the same for what is said at the gate, and `EVENING=people|party|fire`, `ORDER=` and `ANSWER=` in front of `npm run balance` make the careful player one kind of landlord. `npx vite-node tools/last.ts -- <dir> 1` plays only the last night, from saved evenings, and says what each part of the year was worth on it: run it after touching `gifts.ts`.
- **A fight explains itself**: a tile that does nothing says why (`src/rules/can.ts`), every loss shown says what by, rules and story never share a look (`.coach` against `.boss-line` and `.cry`), and the first fight opens one thing a round (`SCHOOL` in `battle.ts`). A new move or rule has to fit all four.
- **The forecast is a promise**: what `forecast()` and `preview()` show is what `endTurn()` and `use()` then do.
- The owner's first design file (a PDF and a Canva board) wins over what was invented later. What was taken from it, and what was not and why, is in `docs/design.md`.
- `npm run play -- <dir>` plays a whole game through the real buttons in Chrome, with the dev server running, and reports console errors. `npx vite-node tools/night.ts -- <dir>` looks at the last night and every ending (`EVE=<save>` a last evening of your own, `EARLY=1` the door about to fall, `CLOSE=1` the page closed in the middle), `tools/opening.ts` at the first one, and `tools/places.ts` at the grave and the long table. `npx vite-node tools/read.ts -- en` (or `tr`) prints the main story in the order of the nights: read it before changing any of it. Editing `src` while either runs reloads the page and breaks it.
- **What somebody is made of**, beyond level and gear: moves that grow (`deep.ts`), knacks, deeds and scars, the one beside them, how their own story ended, what they asked of you (`pleas.ts`), all in `src/content` and listed in `docs/design.md`. Whatever is new should pay off through one of these, and be told at the end by `src/rules/became.ts`.
- **What a fight is about** is in `src/content/goals.ts` (hold a place, bring down one, keep somebody alive), its words in `aim` in the locale, and the place it names in `src/pixel/landmarks.ts`. A new notice should say something that could be seen, and then show it.
- **Fast, and then heavy**: at most three things in a morning, plain hunts come home as news, the enemy's whole turn takes two or three seconds and half that if anything is pressed. What is left on the screen has to be worth stopping for.

## `legacy/`

Reference to port from; new code never imports it. `legacy/pixi` has the look, `legacy/guild-react` (mostly Osman's work) has the rules.

Port the ideas and formulas, but treat the balance and quest flow as unproven, because the loop never worked: generated quests are unwinnable (10,000 HP goblin, 10-turn limit), the chosen party never enters the fight order, a finished quest blocks End Day forever, and wages far outrun rewards.

## `art/`

- Bought from the artist, so the game may use all of it. It stays git-ignored because this repo is public. Fresh clones and worktrees lack it: symlink it from the main checkout.
- `art/tavern` images are layers on the lobby's 1024×576 canvas: stack them all at 0,0. `table.png` is the exception; it is cropped.
- `art/placeholder` holds joke images to replace before release.
