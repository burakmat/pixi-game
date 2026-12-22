/** The only files from the git-ignored `art/` folder the game uses. */
export const ART_FILES = [
  "tavern/room.png",
  "tavern/notice-board.png",
  "tavern/fireplace.png",
  "tavern/door.png",
  "tavern/bookshelf.png",
  "tavern/cupboard.png",
  "tavern/bar.png",
  "tavern/table.png",
  "tavern/candle.png",
  "tavern/mug.png",
  ...[1, 2, 3, 4].map((n) => `characters/guildmaster/idle/${n}.png`),
  ...[1, 2, 3, 4, 5, 6, 7].map((n) => `characters/guildmaster/walk/${n}.png`),
];
