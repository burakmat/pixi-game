import { Container, Texture, Sprite } from "pixi.js";

export function createBookBackground() {
  const container = new Container();

  const bookCoverTexture = Texture.from("bookCover");
  bookCoverTexture.source.scaleMode = "nearest";
  const bookPageLeftTexture = Texture.from("bookPageLeft");
  bookPageLeftTexture.source.scaleMode = "nearest";
  const bookPageRightTexture = Texture.from("bookPageRight");
  bookPageRightTexture.source.scaleMode = "nearest";

  const bookCover = Sprite.from(bookCoverTexture);
  const bookPageLeft = Sprite.from(bookPageLeftTexture);
  const bookPageRight = Sprite.from(bookPageRightTexture);
  bookPageLeft.position.set(8, 7);
  bookPageRight.position.set(112, 7);

  container.addChild(bookCover);
  container.addChild(bookPageLeft);
  container.addChild(bookPageRight);
  return container;
}
