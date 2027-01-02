import { Application, Container } from "pixi.js";
import { installFonts } from "./pix";

export const W = 1024;
export const H = 576;
export interface Scene {
  root: Container;
  /** Milliseconds since the last frame. */
  update(dt: number): void;
  destroy(): void;
}

/** One canvas for the whole game. Scenes draw in 1024 by 576 and are scaled to whatever the box is. */
class Stage {
  private scene?: Scene;
  private behind?: Scene;
  private ready?: Promise<void>;
  private world = new Container();

  mount(host: HTMLElement): Promise<void> {
    this.ready ??= this.start(host);
    return this.ready;
  }
  private async start(host: HTMLElement) {
    await Promise.all(['400 44px "Jersey"', '400 40px "Jacquard 24"', '400 30px "Pirata One"', '400 20px "Alegreya"'].map((f) => document.fonts.load(f).catch(() => undefined)));
    installFonts();
    const app = new Application();
    await app.init({ width: W, height: H, background: "#120d16", antialias: false, roundPixels: true, preference: "webgl", powerPreference: "high-performance" });
    app.stage.addChild(this.world);
    host.appendChild(app.canvas);
    const fit = () => {
      const w = host.clientWidth || W;
      const h = host.clientHeight || H;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      app.renderer.resize(Math.round(w * dpr), Math.round(h * dpr));
      this.world.scale.set((w * dpr) / W);
    };
    new ResizeObserver(fit).observe(host);
    fit();
    app.ticker.add((t) => this.scene?.update(Math.min(100, t.deltaMS)));
  }
  show(scene: Scene | undefined) {
    if (this.scene === scene) return;
    this.scene?.destroy();
    this.behind?.destroy();
    this.behind = undefined;
    this.scene = scene;
    this.world.removeChildren();
    if (scene) this.world.addChild(scene.root);
  }
  /** Another scene in front of this one, which waits as it is until `back`. */
  aside(scene: Scene) {
    if (!this.scene || this.behind) return this.show(scene);
    this.behind = this.scene;
    this.scene = scene;
    this.world.removeChildren();
    this.world.addChild(scene.root);
  }
  back() {
    const old = this.behind;
    if (!old) return;
    this.behind = undefined;
    this.scene?.destroy();
    this.scene = old;
    this.world.removeChildren();
    this.world.addChild(old.root);
  }
  is = (scene: Scene) => this.scene === scene || this.behind === scene;
}
export const stage = new Stage();
const STILL = "thirteenth-flame.still";
/** Asked for here, whatever the machine has been told. The stylesheet goes by the class. */
export function still(on?: boolean): boolean {
  const root = document.documentElement.classList;
  if (on !== undefined) {
    root.toggle("still", on);
    try { localStorage.setItem(STILL, on ? "1" : ""); } catch { /* Blocked storage: it lasts until the page is closed. */ }
  }
  return root.contains("still");
}
try { if (localStorage.getItem(STILL)) still(true); } catch { /* The same. */ }
const machine = typeof matchMedia === "undefined" ? undefined : matchMedia("(prefers-reduced-motion: reduce)");
/** Asked every frame, so it can be changed in the middle of anything. */
export const calm = () => still() || !!machine?.matches;
export const rand = (a: number, b: number) => a + Math.random() * (b - a);
export const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
