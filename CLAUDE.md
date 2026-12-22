# Guild Game

Single-player guild manager: hire adventurers, pay their wages, send parties on quests, watch the automatic fight, react to story events. It ships as a browser game; a desktop build may follow, so everything runs client-side.

## Order of work

Finish what the old projects left half-built before adding new ideas.

1. **One complete loop**: tavern lobby → quest board → pick a quest and party → end days until they arrive → watch the fight → collect gold, XP and injuries → hire, equip and level up in the book. Running out of money loses the game. Autosave every day.
2. **The other half-built systems**: banners, corruption, the map, the remaining skill trees.
3. New features.

## Decisions

- **React for menus and text, Pixi for scenes** (lobby, battle). The game is mostly menus, and hand-placing every label in Pixi is what bogged down the old version.
- **Rules are plain TypeScript in `src/rules`**, independent of React, Pixi and any state library. Game state is serialisable data, effects are referenced by id, and randomness comes from a seeded generator. The old MobX classes held closures and reactions, so they could be neither saved nor tested.
- **Layout**: `src/rules`, `src/content` (quests, items, events, enemies), `src/screens` (React), `src/scenes` (Pixi).
- **English first, Turkish later**: player-facing text lives in locale files from the start.

## `legacy/`

Reference to port from; new code never imports it. `legacy/pixi` has the look, `legacy/guild-react` (mostly Osman's work) has the rules.

Port the ideas and formulas, but treat the balance and quest flow as unproven, because the loop never worked: generated quests are unwinnable (10,000 HP goblin, 10-turn limit), the chosen party never enters the fight order, a finished quest blocks End Day forever, and wages far outrun rewards.

## `art/`

- Git-ignored because this repo is public and the pack licences are unverified. Fresh clones and worktrees lack it: symlink it from the main checkout. Keep it out of commits, and settle the licences before any public release.
- `art/tavern` images are layers on the lobby's 1024×576 canvas: stack them all at 0,0. `table.png` is the exception; it is cropped.
- `art/placeholder` holds joke images to replace before release.
