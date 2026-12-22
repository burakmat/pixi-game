import { Application, Assets } from "pixi.js";
import {
  setSceneDimensions,
  startScene,
  rerenderActiveScene,
} from "./SceneManager.js";
import { Scenes } from "./enums.js";

const app = new Application();
await app.init({ resizeTo: window, backgroundColor: 0x7e5d59 });
document.body.appendChild(app.canvas);

async function preload() {
  const assets = [
    { alias: "bing", src: "/packs/sfx/001_Hover_01.wav" },
    { alias: "start", src: "/packs/sfx/089_Pause_01.wav" },
    { alias: "avatar", src: "/ui/avatar.png" },
    { alias: "lule", src: "/placeholder/lule.avif" },
    { alias: "sade", src: "/placeholder/sade.avif" },
    { alias: "anxel", src: "/packs/book-ui/Fonts/Anxel.ttf" },
    {
      alias: "bar",
      src: "/packs/book-ui/01_TravelBook/Sprites/UI_TravelBook_Bar01a.png",
    },
    {
      alias: "fill",
      src: "/packs/book-ui/01_TravelBook/Sprites/UI_TravelBook_Fill01a.png",
    },
    {
      alias: "bookCover",
      src: "/packs/book-ui/01_TravelBook/Sprites/UI_TravelBook_BookCover01a.png",
    },
    {
      alias: "bookPageLeft",
      src: "/packs/book-ui/01_TravelBook/Sprites/UI_TravelBook_BookPageLeft01a.png",
    },
    {
      alias: "bookPageRight",
      src: "/packs/book-ui/01_TravelBook/Sprites/UI_TravelBook_BookPageRight01a.png",
    },
    { alias: "adventurer", src: "/characters/adventurers/ranger.png" },
    { alias: "adventurer2", src: "/characters/adventurers/elf-mage.png" },
    {
      alias: "itemSlot",
      src: "/packs/book-ui/01_TravelBook/Sprites/UI_TravelBook_Slot01a.png",
    },
    {
      alias: "coin",
      src: "/packs/book-ui/01_TravelBook/Sprites/UI_TravelBook_IconCoin01a.png",
    },
    {
      alias: "marker",
      src: "/packs/book-ui/01_TravelBook/Sprites/UI_TravelBook_Marker01a.png",
    },
    {
      alias: "marker2a",
      src: "/packs/book-ui/03_NoteBook/Sprites/UI_NoteBook_Marker01a.png"
    },
    {
      alias: "marker2b",
      src: "/packs/book-ui/03_NoteBook/Sprites/UI_NoteBook_Marker01b.png"
    },
    { alias: "fireplace", src: "/scenes/banner-hall.png" },
    { alias: "banner", src: "/ui/banner.png" },
    { alias: "skillTree", src: "/ui/skill-tree.png" },
    { alias: "battleground", src: "/scenes/battleground.png" },
    {
      alias: "pixelButton",
      src: "/packs/book-ui/03_NoteBook/Sprites/UI_NoteBook_Button01a.png",
    },
    { alias: "questBoard", src: "/ui/quest-board.png" },
    { alias: "questPaper", src: "/ui/quest-paper.png" },
    { alias: "stun", src: "/ui/stun.png" },
    { alias: "Goblin1", src: "/scenes/goblins-day.png" },
    { alias: "dialogue1", src: "/characters/adventurers/mage-portrait.png" },
    { alias: "dialogue2", src: "/characters/adventurers/warrior-portrait.png" },
    { alias: "lobby", src: "/scenes/lobby.jpeg" },
    { alias: "character", src: "/characters/guildmaster/lobby.png" },
    { alias: "downArrow", src: "/packs/book-ui/01_TravelBook/Sprites/UI_TravelBook_HandleDropdown02a.png" }
  ];
  await Assets.load(assets);
}

await preload();

setSceneDimensions(app);
startScene(app, { sceneKey: Scenes.MainMenu });

let locked = false;
window.addEventListener("resize", () => {
  if (!locked) {
    locked = true;
    setTimeout(() => {
      setSceneDimensions(app);
      rerenderActiveScene(app);
      locked = false;
    }, 1000);
  }
});
