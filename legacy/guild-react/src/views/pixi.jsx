import { useEffect, useState } from "react";
import { Application, Assets } from "pixi.js";
import {
  setSceneDimensions,
  startScene,
  rerenderActiveScene,
} from "../pixi/SceneManager.js";
import { Scenes } from "../pixi/scenes.js";
import { set } from "mobx";

export default function Pixi() {
    const [setup, setSetup] = useState(false);
  useEffect(() => {
    let app;
    (async () => {
      app = new Application();
      await app.init({ resizeTo: window, backgroundColor: 0x7e5d59 });
      document.getElementById("pixi").appendChild(app.canvas);
      document.body.appendChild(app.canvas);
      const assets = [
        { alias: "blueButton", src: "/Buttons/Button_Blue_3Slides.png" },
        {
          alias: "blueButtonPressed",
          src: "/Buttons/Button_Blue_3Slides_Pressed.png",
        },
        { alias: "yellowButton", src: "/Buttons/Button_Hover_3Slides.png" },
        { alias: "yellowPannel", src: "/Buttons/Button_Hover_9Slides.png" },
        { alias: "redLittleButton", src: "/Buttons/Button_Red.png" },
        { alias: "bing", src: "/sfx/001_Hover_01.wav" },
        { alias: "start", src: "/sfx/089_Pause_01.wav" },
        { alias: "avatar", src: "/avatar.png" },
        { alias: "lule", src: "/lule.avif" },
        { alias: "sade", src: "/sade.avif" },
        { alias: "anxel", src: "/UI_Assets/Fonts/Anxel.ttf" },
        {
          alias: "bar",
          src: "/UI_Assets/01_TravelBook/Sprites/UI_TravelBook_Bar01a.png",
        },
        {
          alias: "fill",
          src: "/UI_Assets/01_TravelBook/Sprites/UI_TravelBook_Fill01a.png",
        },
        {
          alias: "bookCover",
          src: "/UI_Assets/01_TravelBook/Sprites/UI_TravelBook_BookCover01a.png",
        },
        {
          alias: "bookPageLeft",
          src: "/UI_Assets/01_TravelBook/Sprites/UI_TravelBook_BookPageLeft01a.png",
        },
        {
          alias: "bookPageRight",
          src: "/UI_Assets/01_TravelBook/Sprites/UI_TravelBook_BookPageRight01a.png",
        },
        { alias: "adventurer", src: "/adventurer.png" },
        {
          alias: "itemSlot",
          src: "/UI_Assets/01_TravelBook/Sprites/UI_TravelBook_Slot01a.png",
        },
        {
          alias: "coin",
          src: "/UI_Assets/01_TravelBook/Sprites/UI_TravelBook_IconCoin01a.png",
        },
        {
          alias: "marker",
          src: "/UI_Assets/01_TravelBook/Sprites/UI_TravelBook_Marker01a.png",
        },
        { alias: "fireplace", src: "/fireplace.png" },
        { alias: "banner", src: "/banner.png" },
      ];
      await Assets.load(assets);

      setSceneDimensions(app);
      startScene(app, { sceneKey: Scenes.Osman });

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
    })();
    return () => {
        document.getElementById("pixi").removeChild(app.canvas);
        app.destroy();
    };
  }, []);

  return <div id="pixi"></div>;
}
