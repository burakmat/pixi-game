# The Last Night: Implementation Plan (step 3 of 5)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** On the last night the keeper walks out of his own door, strikes once, and gets back in four rounds what he gave away in a year, against something that grows as well.

**Architecture:** What the year was worth is four numbers (`giftsOf(g)`), read once when the party is sent, put on the setup and kept on the game for the end screen. The fight (`src/rules/battle.ts`) knows nothing about the year: it gets four gifts with a strength each, and hands out one a round. Going out early is one function in `settle`, so that nobody can lose without it. The hall is the tavern scene with nobody in it, laid over the battle scene, which is kept.

**Tech Stack:** TypeScript, React 19, Pixi 8, vitest, vite-node.

**Spec:** `docs/the-one-who-stays.md`, sections 9, 10 (the last three points), 11 and 12. Step 2 is `2027-01-01-his-work.md`.

## Global Constraints

- No commit and no push until the owner asks for it.
- **Every line a player can read is written by an Opus 5.5 subagent** (the owner's rule), in `src/locale`, in English and Turkish.
- **Nothing before the last night hints that he will come out**, and no line says that an evening, a word or an ember counts later. The four names are seen nowhere before.
- Rules are plain TypeScript in `src/rules`. Randomness only from `rng.ts`. The forecast is a promise, except for miracles (`blind`).
- A fight explains itself: a tile that does nothing says why, every loss says what by, rules and story never share a look.
- Careful about 85%, careless 25 to 30%. All four gifts within a few points of each other. A full year clearly better than an empty one. Nobody loses without having walked him out.
- `npm test` and `npm run build` pass at the end.

## Review Focus

1. The page is closed and opened again in the middle of each of the new moments (the hall, the door, the round of the one blow, after a gift): the fight goes on from a place that makes sense, and no gift is given twice or missed.
2. He comes out in the middle of the player's own round (somebody walks into fire and was the last), in the middle of the enemy's, and when nobody was sent at all.
3. "Let them" and double speed are on when it happens; the simulated player, `tools/night.ts` and "Fight the last night again" get through it with nothing pressed by hand.
4. A game saved before this (on day 77, and in the middle of the last fight), and an end screen of a game that ended before this.
5. What the forecast says while he carries: the blow on one of yours, his own share, a blow on the ground that catches five of them, and somebody who would have died of the whole of it and does not of a quarter.

---

### Task 1: The text, by Opus 5.5

**Files:** `src/locale/{en,tr}*.ts` only. Nobody else touches `src/locale` while it runs.

| Key | What it is |
|---|---|
| `story.hall` | `{ empty, hand, skip, label }`: as he stands in it, as the hand closes, the button of a second attempt, and what a screen reader calls the room |
| `story.awaken` (changed if it needs it) | `[on the doorstep, before the button, after it]` |
| `story.mark` | "There is a mark on it." |
| `story.gift.{hills,told,word,leg}` | four each: nothing at all, faint, steady, full. `{n}`, `{names}` (hills), `{hero}` (told) |
| `story.into`, `story.rally`, `story.rallyOld` | what was loose goes into it; the others, or the old party, come round by the woodshed |
| `story.phase.fear.1`, `story.murmur.known.1`, `story.twelfth.text`, the answer of `fourFacesAfter`, `company.last` | lines that open the door too early, or say that he goes |
| `story.fate.you.lost`, `companyFate.{kirel,aeris,braneth}.lost` | he has walked out by now |
| `move.oneBlow`, `turn.faint`, `turn.steady` | the word of the opening; under a move that came back weak |
| `fightUi.{onlyYou,carried,grown,light}`, `fightUi.by.carried`, `fightUi.because.carried`, `why.rising` | |
| `end.came` | `{ title, strength: [3], of, hills, told, word, leg, other, into }` |
| gone | `end.siegeDoor`, `fightUi.doorStill` |

- [ ] **Step 1:** Delegate. **Step 2:** Read all of it with one question: does it give the last night away?

### Task 2: What the year was worth

**Files:** Create `src/content/gifts.ts`, `src/rules/gifts.ts`, `tests/night.test.ts`. Modify `src/content/moves.ts`, `src/rules/types.ts`, `src/rules/quests.ts`, `src/rules/days.ts`.

**Produces:**
- `content/gifts.ts`: `type GiftId = "hills" | "told" | "word" | "leg"`, `type Strength = 0 | 1 | 2`, `interface Gift { k: GiftId; s: Strength; n: number }`, `GIFTS: Record<GiftId, { move: string; steady: number; full: number }>`, `GIFT_ORDER: GiftId[]`, `STRENGTH: [number, number, number]` (share of his growth), `COMES_OUT` (every number of the prototype, by name)
- `rules/gifts.ts`: `giftsOf(g): Gift[]`, `hardens(g): number` (what the leg gives to the other side, in percent)
- `BattleSetup.gifts?: Gift[]`, `BattleSetup.old?: Adventurer[]` (the three, whoever else is there), `Game.came?: { gifts: Gift[]; harder: number; into?: number }`
- moves `oneBlow`, `letThereBe`, `giveMeYourFear`, `getUp`, `flameStrike` in full, and `~steady`, `~faint` of the last four

- [ ] **Step 1:** Tests: the marks on both sides of each border; a word below nothing counts as nothing; nobody on the hills and no evening gives four faint ones; `send` of the last night writes `g.came`; nobody left gives a setup with an empty party, `old` of three.
- [ ] **Step 2:** Run, fail, implement, pass.

### Task 3: He comes out

**Files:** Modify `src/rules/battle.ts`, `src/rules/can.ts`. Test `tests/night.test.ts`.

**Produces:** `Battle.{gifts, back, struck, gain, into, old}`; `Unit.carried`; `Cause` with `"carried"`; events `into { ids, n }`, `mark { to }`, `gift { id, of, s, n, move }`, `grows { id, n }`; `rising(b)`; `carrier(b)`; `walkOut` inside `settle`; `Why` with `k: "rising"`.

- [ ] **Step 1:** Tests, each of them red first:
  - after the second time it gets up: he is at the door with `["oneBlow"]`, the others have acted, nobody of theirs has an intent, and no ember, bottle or step can be used
  - the blow lands on everything, whatever the ward or the armour, and leaves `mark`; the next round he has `[own0, own1, letThereBe…]`, then `giveMeYourFear…`, then `getUp…`, and in the fourth `flameStrike…` in place of `own0`; `giveYourself` is last and is `ready` only under half
  - full gifts bring him to the numbers of `COMES_OUT`, faint ones to less, and no gift is ever nothing
  - from the second gift, three quarters of a blow on one of yours come off him, and off his `maxHp`; at full half of that; fire, poison and thorns stay where they are
  - the forecast says the same numbers, with the cause `carried`
  - it goes for him, past whoever is loud; stun, root and slow do nothing to it, except the light, once
  - its strength goes up by `gain` each round
  - the door about to fall, nobody standing, nobody sent: what is loose is gone, it stands there whole, he is out, and the fight is not over; a forecast still says that the door falls
  - what nobody had met makes it stronger by `COMES_OUT.each`
  - after that the door can fall no more, and the fight is over when he is down
- [ ] **Step 2:** Implement. **Step 3:** The older tests of the last night, one by one: changed where the spec changed, and never only made to pass.

### Task 4: How much of it

**Files:** `src/content/gifts.ts`. Uses 80 careful and 160 careless last evenings saved from played games.

- [ ] **Step 1:** Measure all full, each one missing, each one alone, all faint, and as the year really was.
- [ ] **Step 2:** Turn `COMES_OUT` and `STRENGTH` until the constraints hold, `GIFTS` until about a third of careful years has each of the three. Then `npm run balance -- 160 true 1` and `-- 160 true 0`, and the four landlords.

### Task 5: The hall

**Files:** Create `src/scenes/hall.ts`. Modify `src/scenes/tavern.ts` (what a hall of its own needs is `protected`), `src/scenes/stage.ts` (`aside`, `back`).

**Produces:** `class Hall extends Tavern { constructor(g: Game, tell: { took(): void; out(): void }) }`; `stage.aside(scene)` shows one and keeps the other, `stage.back()` returns to it.

- [ ] Empty, lamps low, a light on the sword and the cups. Keys and taps walk as always. The sword first, then the door. Seven seconds with nothing touched: the light on the sword moves. For somebody who cannot walk him at all, `Enter` walks to what is next.

### Task 6: The door, and the board after it

**Files:** `src/scenes/battle.ts`, `src/screens/Fight.tsx`, `src/screens/Board.tsx`, `src/screens/Hud.tsx`, `src/screens/End.tsx`, `src/styles`, `src/audio/{audio,songs}.ts`.

- [ ] The door opens slowly, light over the whole yard, everybody turns round, and then one button. `into`, `mark` (it stays on it), `gift` (from the hills, from his own people, from the fence, out of the leg; he is a size larger and one voice more plays), `grows`.
- [ ] One button for the round of the blow. No number over him until the first gift; what he carries is dark on his bar; its strength stands under its name.
- [ ] The sheet says "Nobody has come back to say" and works out nothing; with nobody to send there is no sheet.
- [ ] The end tells the four, the other side, and nothing about the door.

### Task 7: Tools and papers

- [ ] `tools/night.ts` and `tools/play.ts` go through the hall, both languages, desktop and phone, no console errors. Look at the pictures.
- [ ] `docs/design.md`, `docs/the-one-who-stays.md` (built, measured), `CLAUDE.md`.
- [ ] One fresh review on the most capable model, one pass of fixes.
