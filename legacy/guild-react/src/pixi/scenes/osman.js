import guildStore from "../../store/guildStore";
import gameStore from "../../store/gameStore";
import { Text } from "pixi.js";
import { createButton } from "../components/Button";
import { startScene } from "../SceneManager";
import { Scenes } from "../scenes";

export function createOsmanScene(app, {scene, sceneWidth, sceneHeight}) {

  const backButton = createButton(app, {
    labelText: "Back",
    x: 50,
    y: 50,
    alignCenterX: false,
    alignCenterY: false,
    textureSrc: "blueButton",
    pressedTextureSrc: "blueButtonPressed",
    onClick: () => {
      startScene(app, { sceneKey: Scenes.MainMenu });
    },
  });

  const moneyText = new Text({
    text: `Money: ${guildStore.money}`,
    style: {
      fontFamily: "Arial",
      fontSize: 36,
      fill: 0xffffff,
    }
  })

  const passTurnButton = createButton(app, {
    labelText: "Pass Turn",
    x: 0,
    y: 0,
    alignCenterX: true,
    alignCenterY: true,
    textureSrc: "blueButton",
    pressedTextureSrc: "blueButtonPressed",
    onClick: () => {
        gameStore.passTurn();
      moneyText.text = `Money: ${guildStore.money}`;
    },
    });


    moneyText.anchor.set(0.5)
    moneyText.x = sceneWidth / 2
    moneyText.y = sceneHeight / 2 - 100
scene.addChild(passTurnButton);
    scene.addChild(moneyText)
  scene.addChild(backButton);
}