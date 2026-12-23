import { BitmapFont, Texture } from "pixi.js";
import type { Px } from "../pixel/px";

export function toCanvas(px: Px): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = px.w;
  c.height = px.h;
  c.getContext("2d")!.putImageData(new ImageData(px.data, px.w, px.h), 0, 0);
  return c;
}
const textures = new Map<string, Texture>();
/** Drawing is cheap but not free, so every picture is made once and kept under its name. */
export function tex(key: string, make: () => Px): Texture {
  let t = textures.get(key);
  if (!t) {
    t = Texture.from(toCanvas(make()));
    t.source.scaleMode = "nearest";
    textures.set(key, t);
  }
  return t;
}
/** The same shape in one flat colour, for hit flashes. */
export function silhouette(key: string, make: () => Px): Texture {
  return tex(`flat:${key}`, () => {
    const p = make();
    const flat = new (p.constructor as new (w: number, h: number) => Px)(p.w, p.h);
    return flat.draw(p, 0, 0).each(() => [255, 255, 255]);
  });
}
let glowTex: Texture | undefined;
export function glow(): Texture {
  if (glowTex) return glowTex;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (const [at, a] of [[0, 1], [0.15, 0.72], [0.35, 0.34], [0.6, 0.11], [0.82, 0.025], [1, 0]]) r.addColorStop(at, `rgba(255,255,255,${a})`);
  g.fillStyle = r;
  g.fillRect(0, 0, 256, 256);
  return (glowTex = Texture.from(c));
}
/** Black everywhere but in these boxes, which run into each other and have no hard edges. */
export function shades(w: number, h: number, boxes: (readonly [x: number, y: number, w: number, h: number])[]): Texture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = "#04040ed4";
  g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = "destination-out";
  g.fillStyle = g.shadowColor = "#000";
  g.shadowBlur = 10;
  for (const [x, y, bw, bh] of boxes) g.fillRect(x, y, bw, bh);
  return Texture.from(c);
}
let fonts = false;
export function installFonts() {
  if (fonts) return;
  fonts = true;
  BitmapFont.install({ name: "hit", style: { fontFamily: "Jersey", fontSize: 44, fill: "#ffffff", stroke: { color: "#1a0e1c", width: 9, join: "round" } }, chars: [["a", "z"], ["A", "Z"], ["0", "9"], "+-!'% .,"] });
}
const images = new Map<string, Promise<Texture | undefined>>();
export function artTexture(name: string): Promise<Texture | undefined> {
  let p = images.get(name);
  if (!p) {
    p = new Promise((done) => {
      const i = new Image();
      i.onload = () => {
        const t = Texture.from(i);
        t.source.scaleMode = "nearest";
        done(t);
      };
      i.onerror = () => done(undefined);
      i.src = `./art/${name}`;
    });
    images.set(name, p);
  }
  return p;
}
