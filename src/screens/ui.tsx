import { useEffect, useRef, useState, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import { play, type Sound } from "../audio/audio";
import { ITEMS, RARITY } from "../content/items";
import { raw, t } from "../locale";
import type { CastText } from "../locale/cast/types";
import { adventurerFigure, enemyFigure, hollowed, type Figure } from "../pixel/doll";
import { frame } from "../pixel/furniture";
import { bannerPx, icon } from "../pixel/icons";
import { portrait } from "../pixel/portrait";
import type { Px } from "../pixel/px";
import { itemMods, levelOf, maxHp } from "../rules/people";
import type { Adventurer, Item, Mods } from "../rules/types";
import { toCanvas } from "../scenes/pix";

const urls = new Map<string, string>();
export function url(key: string, make: () => Px): string {
  let u = urls.get(key);
  if (!u) urls.set(key, (u = toCanvas(make()).toDataURL()));
  return u;
}
/** Panel frames live in CSS variables so the stylesheet can use them as border images. */
export function installFrames() {
  for (const k of ["wood", "vellum", "ember", "timber", "iron", "slot", "night"] as const) document.documentElement.style.setProperty(`--${k}-frame`, `url(${url(`frame:${k}`, () => frame(k))})`);
}

export function Pix({ k, make, size, className = "", alt = "", style }: { k: string; make: () => Px; size?: number; className?: string; alt?: string; style?: CSSProperties }) {
  return <img className={`pix ${className}`} src={url(k, make)} alt={alt} draggable={false} style={{ ...(size ? { width: `${size}rem`, height: `${size}rem` } : {}), ...style }} />;
}
export const Icon = ({ kind, size = 1.5, tier, glow, className }: { kind: string; size?: number; tier?: number; glow?: boolean; className?: string }) => (
  <Pix k={`i:${kind}:${tier ?? 2}:${glow ? 1 : 0}`} make={() => icon(kind, tier, glow)} size={size} className={className} />
);
type Face = Pick<Adventurer, "look" | "race" | "cls"> & { corruption?: number; wounds?: number; name?: string };
export function Portrait({ a, size = 4, turned }: { a: Face; size?: number; turned?: boolean }) {
  const taint = turned ? 100 : Math.floor((a.corruption ?? 0) / 20) * 20;
  const hurt = Math.min(3, Math.ceil((a.wounds ?? 0) / 25));
  return <Pix k={`p:${a.look}:${a.race}:${a.cls}:${taint}:${hurt}:${turned ? 1 : 0}`} make={() => portrait({ ...a, corruption: taint, wounds: hurt * 25 }, turned)} size={size} className="portrait" />;
}
export function Doll({ a, scale = 0.2, turned }: { a: Adventurer; scale?: number; turned?: boolean }) {
  const w = a.gear.weapon;
  return <Standing k={`d:${a.look}:${a.race}:${a.cls}:${w?.base}:${w?.tier}:${turned ? 1 : 0}`} make={() => adventurerFigure(a, turned)} scale={scale} />;
}
export const Foe = ({ k, scale = 0.1 }: { k: string; scale?: number }) => <Standing k={`foe:${k}`} make={() => enemyFigure(k)} scale={scale} />;
/** `scale` is rem to a pixel, the same for everybody, so a dwarf stays a dwarf. A frame that is too small shrinks them whole. */
const tall = new Map<string, number>();
function Standing({ k, make, scale }: { k: string; make: () => Figure; scale: number }) {
  const drawn = () => {
    const p = flat(make());
    tall.set(k, p.h);
    return p;
  };
  url(k, drawn);
  return <Pix k={k} make={drawn} className="standing" style={{ height: `${tall.get(k)! * scale}rem` }} />;
}
/** Body and weapon in one picture, cut close around them. */
function flat({ body, weapon, hand, grip }: Figure): Px {
  const [dx, dy] = [hand[0] - grip[0], hand[1] - grip[1]];
  const Make = body.constructor as new (w: number, h: number) => Px;
  const all = new Make(200, 200);
  all.draw(body, 60, 90);
  if (weapon) all.draw(weapon, 60 + dx, 90 + dy);
  const b = all.bounds();
  const p = new Make(b.w, b.h);
  return p.draw(all, -b.x, -b.y);
}
export const BannerCloth = ({ k, size = 6, dim }: { k: string; size?: number; dim?: boolean }) => <Pix k={`b:${k}`} make={() => bannerPx(k)} style={{ height: `${size}rem`, opacity: dim ? 0.45 : 1 }} />;
export { hollowed };

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  look?: "ember" | "timber" | "plain";
  sound?: Sound | null;
}
export function Button({ look = "timber", sound = "click", onClick, className = "", children, ...rest }: ButtonProps) {
  return (
    <button type="button" className={`btn ${look} ${className}`} onClick={(e) => { if (sound) play(sound); onClick?.(e); }} {...rest}>
      {children}
    </button>
  );
}

export function Bar({ n, of = 100, kind, label }: { n: number; of?: number; kind: "hp" | "xp" | "loyal" | "taint" | "threat"; label?: string }) {
  const pct = Math.max(0, Math.min(100, (n / of) * 100));
  return (
    <span className={`bar ${kind} ${kind === "hp" && pct < 35 ? "low" : ""}`} role="img" aria-label={label ?? `${Math.round(n)} / ${Math.round(of)}`}>
      <i style={{ transform: `scaleX(${pct / 100})` }} />
    </span>
  );
}

// ---- tooltips ----
let showTip: ((tip: { content: ReactNode; box: DOMRect } | undefined) => void) | undefined;
export function Tip({ content, children, className = "" }: { content: ReactNode; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const on = () => showTip?.({ content, box: (ref.current!.firstElementChild ?? ref.current!).getBoundingClientRect() });
  const off = () => showTip?.(undefined);
  useEffect(() => off, []);
  return (
    <span ref={ref} className={`has-tip ${className}`} onPointerEnter={on} onPointerLeave={off} onFocus={on} onBlur={off} onClick={off}>
      {children}
    </span>
  );
}
export function TipLayer() {
  const [tip, set] = useState<{ content: ReactNode; box: DOMRect }>();
  const ref = useRef<HTMLDivElement>(null);
  const [at, move] = useState({ x: -9999, y: 0 });
  useEffect(() => void (showTip = set), []);
  useEffect(() => {
    if (!tip || !ref.current) return move({ x: -9999, y: 0 });
    const me = ref.current.getBoundingClientRect();
    const x = Math.max(8, Math.min(innerWidth - me.width - 8, tip.box.left + tip.box.width / 2 - me.width / 2));
    const y = tip.box.top - me.height - 8 > 0 ? tip.box.top - me.height - 8 : Math.min(innerHeight - me.height - 8, tip.box.bottom + 8);
    move({ x, y });
  }, [tip]);
  return tip ? <div ref={ref} className="tip" role="tooltip" style={{ left: at.x, top: at.y }}>{tip.content}</div> : null;
}

// ---- words for things ----
export function itemName(i: Item): string {
  if (i.rarity === "legendary") return t(`item.${i.base}`);
  const tier = (raw("tier") as string[])[i.tier];
  return `${tier} ${t(`item.${i.base}`).toLowerCase()}${i.affix ? ` ${t(`affix.${i.affix}`)}` : ""}`;
}
const FLAGS = new Set(["lastStand", "freeOrder", "dive", "taunt", "revive"]);
export function modLines(mods: Mods): string[] {
  return Object.entries(mods).flatMap(([k, v]) => {
    const text = t(`mod.${k}`);
    if (!v || !text || text === `mod.${k}`) return [];
    if (FLAGS.has(k)) return [text];
    const n = Math.round(v);
    return [`${n > 0 ? "+" : "−"}${Math.abs(n)}${/^[A-Z]/.test(text) ? " " : ""}${text}`];
  });
}
export function ItemText({ i, vs }: { i: Item; vs?: Item }) {
  return (
    <div className="item-text">
      <b className={`r-${i.rarity}`}>{itemName(i)}</b>
      <small>{t(`rarity.${i.rarity}`)} {t(`slot.${ITEMS[i.base].slot}`).toLowerCase()}{ITEMS[i.base].classes ? `, for a ${ITEMS[i.base].classes!.map((c) => t(`cls.${c}`).toLowerCase()).join(` ${t("ui.or")} `)}` : ""}</small>
      {modLines(itemMods(i)).map((l) => <span key={l}>{l}</span>)}
      {RARITY[i.rarity] && i.rarity === "legendary" && <em>{t(`itemText.${i.base}`)}</em>}
      {vs && <div className="versus"><small>{t("ui.wearing")}</small><b className={`r-${vs.rarity}`}>{itemName(vs)}</b>{modLines(itemMods(vs)).map((l) => <span key={l}>{l}</span>)}</div>}
    </div>
  );
}
export const ItemIcon = ({ i, size = 3 }: { i: Item; size?: number }) => (
  <span className={`item r-${i.rarity}`} style={{ width: `${size}rem`, height: `${size}rem` }}><Icon kind={ITEMS[i.base].icon} tier={i.tier} glow={i.rarity === "legendary"} size={size * 0.78} /></span>
);
export const Trait = ({ k }: { k: string }) => (
  <Tip content={(raw(`trait.${k}`) as string[])[1]}><span className={`trait t-${k}`} tabIndex={0}>{(raw(`trait.${k}`) as string[])[0]}</span></Tip>
);
/** Their heroic move: its name, and what it does. */
export const moveOf = (a: Adventurer) => (a.cast ? (raw(`cast.${a.cast}.heroic`) as string[]) : undefined) ?? (raw(`ui.plainMove.${a.cls}`) as string[]);
/** What only they have: their quirk and their heroic move. */
export function Gifts({ a }: { a: Adventurer }) {
  const own = a.cast ? (raw(`cast.${a.cast}`) as CastText) : undefined;
  const [move, does] = moveOf(a);
  return (
    <dl className="gifts">
      {own && <div><dt>{own.quirk[0]}</dt><dd>{own.quirk[1]}</dd></div>}
      <div className="move"><dt>{move}</dt><dd>{does}</dd></div>
    </dl>
  );
}
export const first = (name: string) => name.split(" ")[0];
export const what = (a: Adventurer) => t("ui.levelClass", { n: levelOf(a), cls: t(`cls.${a.cls}`).toLowerCase() });
export const hpLeft = (a: Adventurer) => Math.max(0, maxHp(a) - a.wounds);
export const woundPct = (a: Adventurer) => (a.wounds / maxHp(a)) * 100;
export const face = (a: Adventurer) => ({ ...a, wounds: woundPct(a) });

/** A panel that closes on Escape and on a click outside it, and gives the focus back. */
export function Panel({ title, onClose, children, className = "", side }: { title: string; onClose(): void; children: ReactNode; className?: string; side?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    return () => before?.focus?.();
  }, []);
  return (
    <div className="veil" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <section ref={ref} className={`panel ${className}`} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}>
        <header><h2>{title}</h2>{side}<button type="button" className="close" aria-label={t("ui.close")} onClick={() => { play("click"); onClose(); }}>×</button></header>
        {children}
      </section>
    </div>
  );
}
const claims = new Set<{ current: Record<string, () => void> }>();
/** Does some open screen use this key for itself? */
export const claimed = (key: string) => [...claims].some((c) => key in c.current);
export function useKeys(keys: Record<string, () => void>, on = true) {
  const latest = useRef(keys);
  latest.current = keys;
  useEffect(() => {
    if (!on) return;
    const f = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const typing = e.target instanceof HTMLInputElement && e.target.type === "text";
      if (typing && e.key !== "Escape") return;
      // Space and Enter already press the focused button.
      if ((e.key === " " || e.key === "Enter") && e.target instanceof HTMLButtonElement) return;
      const go = latest.current[e.key] ?? latest.current[e.key.toLowerCase()];
      if (!go) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      go();
    };
    claims.add(latest);
    addEventListener("keydown", f);
    return () => { claims.delete(latest); removeEventListener("keydown", f); };
  }, [on]);
}
