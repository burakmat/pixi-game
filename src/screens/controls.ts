/** Arrow keys and a gamepad, for the whole game. Everything ends up as focus, a press, or a key. */
import { claimed } from "./ui";

type Way = "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight";
const WAYS: Way[] = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];

const scope = () => [...document.querySelectorAll<HTMLElement>("[aria-modal=true]")].at(-1) ?? document.body;
const seen = (el: HTMLElement) => {
  if (el.closest("[inert]")) return false;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.bottom > 0 && (r.top < innerHeight || !!el.closest(".outcome")) && getComputedStyle(el).visibility !== "hidden";
};
const targets = () => [...scope().querySelectorAll<HTMLElement>("button:not(:disabled), input, [tabindex='0']")].filter((el) => el.tagName !== "DIV" && seen(el));

function move(way: Way) {
  const all = targets();
  const now = document.activeElement as HTMLElement | null;
  document.body.classList.add("by-key");
  // Something long is read to its end before the arrows leave it.
  const on = way === "ArrowDown" ? 1 : way === "ArrowUp" ? -1 : 0;
  if (on && now?.matches("div.scroll") && (on > 0 ? now.scrollTop + now.clientHeight < now.scrollHeight - 2 : now.scrollTop > 0)) return now.scrollBy({ top: on * now.clientHeight * 0.4 });
  if (!now || !all.includes(now)) return (all.find((el) => el.matches("[data-first]")) ?? all.find((el) => el.matches(".ember, .call")) ?? all.find((el) => !el.matches(".close, .cog")) ?? all[0])?.focus();
  const a = now.getBoundingClientRect();
  const across = way === "ArrowLeft" || way === "ArrowRight";
  const sign = way === "ArrowRight" || way === "ArrowDown" ? 1 : -1;
  let best: HTMLElement | undefined;
  let least = Infinity;
  for (const el of all) {
    if (el === now) continue;
    const b = el.getBoundingClientRect();
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const ahead = (across ? dx : dy) * sign;
    if (ahead < 3) continue;
    // Something that overlaps us sideways is straight ahead, however wide it is. Things that only explain come second.
    const gap = across ? Math.max(0, Math.max(a.top, b.top) - Math.min(a.bottom, b.bottom)) : Math.max(0, Math.max(a.left, b.left) - Math.min(a.right, b.right));
    const far = ahead + gap * 4 + Math.abs(across ? dy : dx) * 0.2 + (el.matches("button, input") ? 0 : 120);
    if (far < least) [least, best] = [far, el];
  }
  // Nothing further that way: turn whatever long thing is open.
  if (!best && on) return [...scope().querySelectorAll<HTMLElement>("div.scroll")].at(-1)?.scrollBy({ top: on * innerHeight * 0.3 });
  best?.focus();
  best?.scrollIntoView({ block: "nearest" });
}

const press = (key: string) => (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
const act = () => {
  const el = document.activeElement as HTMLElement | null;
  if (el && targets().includes(el) && el.matches("button, input")) el.click();
  else press(" ");
};
const inFight = () => !!document.querySelector(".fight");
/** Standard mapping: A B X Y, bumpers, triggers, back, start, stick, pad. */
const BUTTONS: Record<number, () => void> = {
  0: act,
  1: () => press("Escape"),
  2: () => press("q"),
  3: () => press(inFight() ? "Tab" : "h"),
  4: () => press(inFight() ? "z" : "b"),
  5: () => press(inFight() ? "w" : "r"),
  7: () => press("f"),
  8: () => press("a"),
  9: () => press(" "),
};
const held = new Map<string, number>();
/** True on the first frame, and again and again after a while if it may repeat. */
function fresh(id: string, down: boolean, now: number, repeats = false) {
  if (!down) return void held.delete(id);
  const next = held.get(id);
  if (next === undefined) return !!held.set(id, repeats ? now + 380 : Infinity);
  if (now < next) return false;
  return !!held.set(id, now + 130);
}
function poll(now: number) {
  const pads = navigator.getGamepads().filter((p) => !!p);
  if (!pads.length) return void (polling = false);
  for (const p of pads) {
    const [x = 0, y = 0] = p.axes;
    const down = [p.buttons[12]?.pressed || y < -0.55, p.buttons[13]?.pressed || y > 0.55, p.buttons[14]?.pressed || x < -0.55, p.buttons[15]?.pressed || x > 0.55];
    WAYS.forEach((w, i) => { if (fresh(p.index + w, !!down[i], now, true)) press(w); });
    for (const [n, go] of Object.entries(BUTTONS)) if (fresh(`${p.index}:${n}`, !!p.buttons[Number(n)]?.pressed, now)) { document.body.classList.add("by-key"); go(); }
  }
  requestAnimationFrame(poll);
}
let polling = false;
const watch = () => {
  if (polling) return;
  polling = true;
  requestAnimationFrame(poll);
};

export function takeControls() {
  addEventListener("gamepadconnected", watch);
  addEventListener("pointermove", (e) => { if (e.movementX || e.movementY) document.body.classList.remove("by-key"); });
  // In a fight Space belongs to the fight, not to whatever was clicked last.
  addEventListener("click", (e) => { if (e.detail && inFight()) (document.activeElement as HTMLElement | null)?.blur(); });
  addEventListener("keydown", (e) => {
    if (!WAYS.includes(e.key as Way) || e.metaKey || e.ctrlKey || e.altKey || claimed(e.key)) return;
    if (e.target instanceof HTMLInputElement && (e.target.type !== "text" || e.key === "ArrowLeft" || e.key === "ArrowRight")) return;
    e.preventDefault();
    move(e.key as Way);
  });
}
