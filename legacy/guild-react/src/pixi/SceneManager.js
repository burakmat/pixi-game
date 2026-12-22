import { Container } from "pixi.js";
import { Scenes } from "./scenes";
import { createAdventurersScene } from "./scenes/adventurers";
import { createMenuContainer } from "./MenuContainer";
import createGameContainer from "./GameContainer";
import { createAdventurerDetailsScene } from "./scenes/adventurerDetails";
import { createBannersScene } from "./scenes/banners";
import { createOsmanScene } from "./scenes/osman";

const SCREEN_RATIO = 16 / 9;
let sceneWidth;
let sceneHeight;
let activeScene;

export function rerenderActiveScene(app) {
  const sceneKey = activeScene.sceneKey;
  app.stage.removeChild(activeScene.scene);
  activeScene.scene.destroy({ children: true });
  activeScene = undefined;
  startScene(app, { sceneKey });
}
export function setSceneDimensions(app) {
  if (app.screen.width / app.screen.height > SCREEN_RATIO) {
    sceneWidth = app.screen.height * SCREEN_RATIO;
    sceneHeight = app.screen.height;
  } else {
    sceneWidth = app.screen.width;
    sceneHeight = app.screen.width * (1 / SCREEN_RATIO);
  }
}

export function createScene(app) {
  const scene = new Container();
  if (app.screen.width / app.screen.height > SCREEN_RATIO) {
    scene.x = (app.screen.width - sceneWidth) / 2;
    scene.y = 0;
  } else {
    scene.x = 0;
    scene.y = (app.screen.height - sceneHeight) / 2;
  }
  return scene;
}

export function startScene(app, { sceneKey }) {
  if (!activeScene) {
    createNewActiveScene();
  } else if (sceneKey === activeScene.sceneKey) return;
  else {
    app.stage.removeChild(activeScene.scene);
    activeScene.scene.destroy({ children: true });
    createNewActiveScene();
  }

  function createNewActiveScene() {
    const scene = createScene(app);
    fillOutSceneContent(app, { scene, sceneWidth, sceneHeight });
    app.stage.addChild(scene);
    activeScene = { scene, sceneKey };
  }

  function fillOutSceneContent(app, sceneConfig) {
    switch (sceneKey) {
      case Scenes.MainMenu:
        createMenuContainer(app, sceneConfig);
        break;
      case Scenes.Adventurers:
        createAdventurersScene(app, sceneConfig);
        break;
      case Scenes.InGame:
        createGameContainer(app, sceneConfig);
        break;
      case Scenes.AdventurerDetails:
        createAdventurerDetailsScene(app, sceneConfig);
        break;
      case Scenes.Banners:
        createBannersScene(app, sceneConfig);
        break;
        case Scenes.Osman:
            createOsmanScene(app, sceneConfig);
      default:
        break;
    }
  }
}

function destroyActiveScene() {
  if (activeScene) {
    app.stage.removeChild(activeScene.scene);
    activeScene.scene.destroy({ children: true });
  }
}
