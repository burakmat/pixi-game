import { Container, Text, Sprite, Graphics, Texture } from "pixi.js";
import { createButton } from "../components/Button";
import { Scenes } from "../scenes";
import { startScene } from "../SceneManager";
import { createBookBackground } from "../components/BookBackground";
import { createProgressBar } from "../components/ProgressBar";

export function createAdventurerDetailsScene(
  app,
  { scene, sceneWidth, sceneHeight }
) {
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

  const bookBackground = createBookBackground();
  bookBackground.scale.set((sceneHeight * 9) / 10 / bookBackground.height);
  bookBackground.position.set(
    (sceneWidth - bookBackground.width) / 2,
    (sceneHeight - bookBackground.height) / 2
  );

  const markerTexture = Texture.from("marker")
  markerTexture.source.scaleMode = "nearest"
  const marker1 = Sprite.from(markerTexture)
  marker1.scale.set(sceneWidth / 400)
  marker1.position.set(sceneWidth * 10 / 50, sceneHeight * 1 / 27)
  const marker2 = Sprite.from(markerTexture)
  marker2.scale.set(sceneWidth / 400)
  marker2.position.set(sceneWidth * 13 / 50, sceneHeight * 1 / 27)
  const marker3 = Sprite.from(markerTexture)
  marker3.scale.set(sceneWidth / 400)
  marker3.position.set(sceneWidth * 16 / 50, sceneHeight * 1 / 27)

  const adventurer = Sprite.from("adventurer");
  adventurer.anchor.set(0.5);
  adventurer.scale.set(sceneWidth / 8000);
  adventurer.position.set((sceneWidth * 27) / 40, sceneHeight / 2);

  const slot1 = Sprite.from("itemSlot");
  slot1.position.set((sceneWidth * 11) / 20, (sceneHeight * 14) / 20);
  slot1.anchor.set(0.5);
  slot1.scale.set(sceneWidth / 800);
  const slot2 = Sprite.from("itemSlot");
  slot2.position.set((sceneWidth * 11) / 20, (sceneHeight * 6) / 20);
  slot2.anchor.set(0.5);
  slot2.scale.set(sceneWidth / 800);
  const slot3 = Sprite.from("itemSlot");
  slot3.position.set((sceneWidth * 11) / 20, (sceneHeight * 8) / 20);
  slot3.anchor.set(0.5);
  slot3.scale.set(sceneWidth / 800);
  const slot4 = Sprite.from("itemSlot");
  slot4.position.set((sceneWidth * 11) / 20, (sceneHeight * 10) / 20);
  slot4.anchor.set(0.5);
  slot4.scale.set(sceneWidth / 800);
  const slot5 = Sprite.from("itemSlot");
  slot5.position.set((sceneWidth * 11) / 20, (sceneHeight * 12) / 20);
  slot5.anchor.set(0.5);
  slot5.scale.set(sceneWidth / 800);
  const slot6 = Sprite.from("itemSlot");
  slot6.position.set((sceneWidth * 127) / 160, (sceneHeight * 6) / 20);
  slot6.anchor.set(0.5);
  slot6.scale.set(sceneWidth / 800);
  const slot7 = Sprite.from("itemSlot");
  slot7.position.set((sceneWidth * 127) / 160, (sceneHeight * 8) / 20);
  slot7.anchor.set(0.5);
  slot7.scale.set(sceneWidth / 800);
  const slot8 = Sprite.from("itemSlot");
  slot8.position.set((sceneWidth * 127) / 160, (sceneHeight * 14) / 20);
  slot8.anchor.set(0.5);
  slot8.scale.set(sceneWidth / 800);

  const infoBg = new Graphics();
  infoBg
    .rect(
      (sceneWidth * 1) / 5,
      (sceneHeight * 1) / 5,
      (sceneWidth * 11) / 40,
      (sceneHeight * 3) / 5
    )
    .fill(0xf6e6c0);

  const nameText = new Text({
    text: "Ozuman Yalakin",
    style: {
      fontFamily: "anxel",
      fill: 0xae8486,
      fontSize: 128,
    },
  });
  nameText.scale.set(sceneWidth / 5000);
  nameText.position.set((sceneWidth * 9) / 40, (sceneHeight * 7) / 30);

  const statusText = new Text({
    text: "Idle",
    style: {
      fontFamily: "anxel",
      fill: 0xa37229,
      fontSize: 128,
    },
  });
  statusText.scale.set(sceneWidth / 8000);
  statusText.position.set((sceneWidth * 9) / 40, (sceneHeight * 9) / 30);

  const classText = new Text({
    text: "Class: Rogue",
    style: {
      fontFamily: "anxel",
      fill: 0x412a2b,
      fontSize: 128,
    },
  });
  classText.scale.set(sceneWidth / 8000);
  classText.position.set((sceneWidth * 9) / 40, (sceneHeight * 10) / 30);

  const raceText = new Text({
    text: "Race: Human",
    style: {
      fontFamily: "anxel",
      fill: 0x412a2b,
      fontSize: 128,
    },
  });
  raceText.scale.set(sceneWidth / 8000);
  raceText.position.set((sceneWidth * 9) / 40, (sceneHeight * 11) / 30);

  const strenghtText = new Text({
    text: "Strength: 8",
    style: {
      fontFamily: "anxel",
      fill: 0xa3292f,
      fontSize: 128,
    },
  });
  strenghtText.scale.set(sceneWidth / 8000);
  strenghtText.position.set((sceneWidth * 9) / 40, (sceneHeight * 13) / 30);

  const intelligenceText = new Text({
    text: "Intelligence: 3",
    style: {
      fontFamily: "anxel",
      fill: 0x1f79ad,
      fontSize: 128,
    },
  });
  intelligenceText.scale.set(sceneWidth / 8000);
  intelligenceText.position.set((sceneWidth * 9) / 40, (sceneHeight * 14) / 30);

  const dexterityText = new Text({
    text: "Dexterity: 13",
    style: {
      fontFamily: "anxel",
      fill: 0x5d1fad,
      fontSize: 128,
    },
  });
  dexterityText.scale.set(sceneWidth / 8000);
  dexterityText.position.set((sceneWidth * 9) / 40, (sceneHeight * 15) / 30);

  const faithText = new Text({
    text: "Faith: 1",
    style: {
      fontFamily: "anxel",
      fill: 0xa4ad1f,
      fontSize: 128,
    },
  });
  faithText.scale.set(sceneWidth / 8000);
  faithText.position.set((sceneWidth * 9) / 40, (sceneHeight * 16) / 30);

  const coinTexture = Texture.from("coin");
  coinTexture.source.scaleMode = "nearest";
  const coinSprite = Sprite.from(coinTexture);
  coinSprite.scale.set(sceneWidth / 650);
  coinSprite.position.set((sceneWidth * 9) / 40, (sceneHeight * 18) / 30);
  const coinText = new Text({
    text: "Cost: 500        Wage: 10",
    style: {
      fontFamily: "anxel",
      fill: 0x412a2b,
      fontSize: 128,
    },
  });
  coinText.scale.set(sceneWidth / 8000);
  coinText.position.set((sceneWidth * 10) / 40, (sceneHeight * 18) / 30);

  const corruptionText = new Text({
    text: "Corruption",
    style: {
      fontFamily: "anxel",
      fill: 0x412a2b,
      fontSize: 128,
    },
  });
  corruptionText.scale.set(sceneWidth / 8000);
  corruptionText.position.set((sceneWidth * 9) / 40, (sceneHeight * 20) / 30);
  const corruptionBar = createProgressBar(app, {
    barSrc: "bar",
    fillSrc: "fill",
    progress: 2,
  });
  corruptionBar.scale.set(sceneWidth / 500);
  corruptionBar.position.set((sceneWidth * 27) / 80, (sceneHeight * 41) / 60);

  const loyaltyText = new Text({
    text: "Loyalty",
    style: {
      fontFamily: "anxel",
      fill: 0x412a2b,
      fontSize: 128,
    },
  });
  loyaltyText.scale.set(sceneWidth / 8000);
  loyaltyText.position.set((sceneWidth * 9) / 40, (sceneHeight * 22) / 30);
  const loyaltyBar = createProgressBar(app, {
    barSrc: "bar",
    fillSrc: "fill",
    progress: 60,
  });
  loyaltyBar.scale.set(sceneWidth / 500);
  loyaltyBar.position.set((sceneWidth * 27) / 80, (sceneHeight * 45) / 60);

  scene.addChild(bookBackground);
  scene.addChild(marker1)
  scene.addChild(marker2)
  scene.addChild(marker3)
  scene.addChild(infoBg);
  scene.addChild(nameText);
  scene.addChild(statusText);
  scene.addChild(classText);
  scene.addChild(raceText);
  scene.addChild(strenghtText);
  scene.addChild(intelligenceText);
  scene.addChild(dexterityText);
  scene.addChild(faithText);
  scene.addChild(coinSprite);
  scene.addChild(coinText);
  scene.addChild(corruptionText);
  scene.addChild(corruptionBar);
  scene.addChild(loyaltyText);
  scene.addChild(loyaltyBar);
  scene.addChild(adventurer);
  scene.addChild(slot1);
  scene.addChild(slot2);
  scene.addChild(slot3);
  scene.addChild(slot4);
  scene.addChild(slot5);
  scene.addChild(slot6);
  scene.addChild(slot7);
  scene.addChild(slot8);
  scene.addChild(backButton);
}
