import { useEffect, useRef, useState, type ButtonHTMLAttributes, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { play, type Sound } from "../audio/audio";
import { CAST } from "../content/cast";
import { BANNERS, ITEMS, RARITY } from "../content/items";
import { MOVES } from "../content/moves";
import { KNACK_AT, knacksFor } from "../content/knacks";
import { SKILLS, TRAITS } from "../content/people";
import { ORIGIN } from "../content/keeper";
import { LANGS, cap, language, setLanguage, type Lang, low, raw, t } from "../locale";
import type { CastText } from "../locale/cast/types";
import { unpackFace, type OriginId } from "../pixel/face";
import { adventurerFigure, enemyFigure, hollowed, type Figure } from "../pixel/doll";
import { frame } from "../pixel/furniture";
import { bannerPx, icon } from "../pixel/icons";
import { portrait } from "../pixel/portrait";
import type { Px } from "../pixel/px";
import { set } from "../game/store";
import { END, ENDS } from "../content/ends";
import { MASTER_LEVEL, PATH, type PathId } from "../content/paths";
import { enderOf } from "../rules/pairs";
import { kitOf } from "../rules/kit";
import { addMods, derive, isKeeper, itemMods, levelOf, maxHp, ownMods } from "../rules/people";
import type { Adventurer, Item, StatKey } from "../rules/types";
import { toCanvas } from "../scenes/pix";
import { modLines, moveDoes, moveFacts, moveName, moveTurn } from "./say";
export { modLines, moveName };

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
type Face = Pick<Adventurer, "look" | "race" | "cls"> & { corruption?: number; wounds?: number; name?: string; traits?: string[] };
export function Portrait({ a, size = 4, turned }: { a: Face; size?: number; turned?: boolean }) {
  const taint = turned ? 100 : Math.floor((a.corruption ?? 0) / 20) * 20;
  const hurt = Math.min(3, Math.ceil((a.wounds ?? 0) / 25));
  return <Pix k={`p:${a.look}:${a.race}:${a.cls}:${taint}:${hurt}:${turned ? 1 : 0}${a.traits?.includes("oneEye") ? ":eye" : ""}`} make={() => portrait({ ...a, corruption: taint, wounds: hurt * 25 }, turned)} size={size} className="portrait" />;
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

/** Something with a price on it. When the purse will not reach that far, it says by how much. */
export const Pay = ({ n, have, children, ...rest }: ButtonProps & { n: number; have: number }) => (
  <span className="pay"><Button sound={null} disabled={have < n} {...rest}>{children}{n > 0 && <Icon kind="gold" size={1.1} />}</Button>{have < n && <small className="lack">{t("ui.goldShort", { n: n - have })}</small>}</span>
);

export function Bar({ n, of = 100, kind, label }: { n: number; of?: number; kind: "hp" | "xp" | "loyal" | "taint" | "threat"; label?: string }) {
  const pct = Math.max(0, Math.min(100, (n / of) * 100));
  return (
    <span className={`bar ${kind} ${kind === "hp" && pct < 35 ? "low" : ""}`} role="img" aria-label={label ?? `${Math.round(n)} / ${Math.round(of)}`}>
      <i style={{ transform: `scaleX(${pct / 100})` }} />
    </span>
  );
}

// ---- tooltips ----
interface Told { content: ReactNode; box: DOMRect; of: HTMLElement }
let showTip: ((tip: Told | undefined) => void) | undefined;
/** What a finger has read, and may now choose. */
let read: HTMLElement | undefined;
/** `twice`: pressing it is for good, so a finger, which cannot hover, reads what it does with the first touch and chooses it with the second. */
export function Tip({ content, children, className = "", twice }: { content: ReactNode; children: ReactNode; className?: string; twice?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const finger = useRef(false);
  const on = () => showTip?.({ content: read === ref.current ? <>{content}<span className="line again">{t("ui.twice")}</span></> : content, of: ref.current!, box: (ref.current!.firstElementChild ?? ref.current!).getBoundingClientRect() });
  const off = () => showTip?.(undefined);
  // A finger that has been lifted is still pointing at it, unless it was a button that does something.
  const lifted = (e: PointerEvent | MouseEvent) => (e.nativeEvent as globalThis.PointerEvent).pointerType === "touch" && !ref.current!.querySelector("button:not(:disabled, [aria-disabled=true])");
  const first = (e: MouseEvent) => {
    if (!twice || !finger.current || !e.detail) return;
    if (read === ref.current) return void (read = undefined);
    e.stopPropagation();
    read = ref.current!;
    on();
  };
  useEffect(() => off, []);
  return (
    <span ref={ref} className={`has-tip ${className}`} onPointerDownCapture={(e) => void (finger.current = e.pointerType === "touch")} onClickCapture={first} onPointerEnter={on} onPointerLeave={(e) => lifted(e) || off()} onFocus={on} onBlur={off} onClick={(e) => lifted(e) || off()}>
      {children}
    </span>
  );
}
export function TipLayer() {
  const [tip, set] = useState<Told>();
  const ref = useRef<HTMLDivElement>(null);
  const [at, move] = useState({ x: -9999, y: 0 });
  useEffect(() => void (showTip = set), []);
  useEffect(() => {
    if (!tip) return;
    const elsewhere = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== "touch" || tip.of.contains(e.target as Node)) return;
      read = undefined;
      set(undefined);
    };
    addEventListener("pointerdown", elsewhere);
    return () => removeEventListener("pointerdown", elsewhere);
  }, [tip]);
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
  return i.named ? t(`named.${i.named.boss}`) : plainName(i);
}
function plainName(i: Item): string {
  const words = { tier: low((raw("tier") as string[])[i.tier]), item: low(t(`item.${i.base}`)), affix: i.affix ? t(`affix.${i.affix}`) : "" };
  return cap(t("ui.itemName", words).trim());
}
export function ItemText({ i, vs }: { i: Item; vs?: Item }) {
  return (
    <div className="item-text">
      <b className={`r-${i.rarity}`}>{itemName(i)}</b>
      <small>{t(ITEMS[i.base].classes ? "ui.itemFor" : "ui.itemKind", { rarity: t(`rarity.${i.rarity}`), slot: low(t(`slot.${ITEMS[i.base].slot}`)), cls: (ITEMS[i.base].classes ?? []).map((c) => low(t(`cls.${c}`))).join(` ${t("ui.or")} `) })}</small>
      {i.named && <small>{plainName(i)}</small>}
      {modLines(itemMods(i)).map((l) => <span key={l}>{l}</span>)}
      {i.named && <em>{t("ui.namedBy", { boss: t(`enemy.${i.named.boss}`), who: first(i.named.who) })}</em>}
      {RARITY[i.rarity] && i.rarity === "legendary" && <em>{t(`itemText.${i.base}`)}</em>}
      {vs && <div className="versus"><small>{t("ui.wearing")}</small><b className={`r-${vs.rarity}`}>{itemName(vs)}</b>{modLines(itemMods(vs)).map((l) => <span key={l}>{l}</span>)}</div>}
    </div>
  );
}
export const ItemIcon = ({ i, size = 3 }: { i: Item; size?: number }) => (
  <span className={`item r-${i.rarity}`} style={{ width: `${size}rem`, height: `${size}rem` }}><Icon kind={ITEMS[i.base].icon} tier={i.tier} glow={i.rarity === "legendary"} size={size * 0.78} /></span>
);
/** What it does, in a line under its name. The rest of it is in the tip. */
export const ItemDoes = ({ i }: { i: Item }) => <small className="does">{modLines(itemMods(i)).map((l, n) => (n ? low(l) : l)).join(", ")}</small>;
export const Lines = ({ of }: { of: string[] }) => <>{of.map((l) => <span className="line" key={l}>{l}</span>)}</>;
export const Trait = ({ k }: { k: string }) => (
  <Tip content={<><b>{t(`trait.${k}`)}</b><Lines of={modLines(TRAITS[k].mods)} /></>}><span className={`trait t-${k} ${TRAITS[k].earned ?? ""}`} tabIndex={0}>{t(`trait.${k}`)}</span></Tip>
);
/** With somebody to give it to, also what it would come to for them: the more of it they have, the less another one does. */
export const SkillText = ({ k, a }: { k: string; a?: Adventurer }) => {
  const [now, then] = a ? [derive(a), derive(a, addMods({ ...ownMods(a) }, SKILLS[k]))] : [];
  const left = (["burn", "poison", "slow"] as const).find((s) => SKILLS[k][s]);
  return <><b>{t(`skill.${k}`)}</b><Lines of={modLines(SKILLS[k])} />{left && <small>{t("ends.then", { path: t(`path.${enderOf(left)}.0`) })}</small>}{now && then && (["armor", "dodge"] as const).filter((x) => SKILLS[k][x]).map((x) => <small key={x}>{t("ui.forThem", { what: t(`fightUi.${x}`, { n: `${now[x]}` }), n: then[x] })}</small>)}</>;
};
/** What more of it would be good for, for somebody who does not live by it. */
export const KnackText = ({ a, stat }: { a: Adventurer; stat: StatKey }) => {
  const own = knacksFor(a.cls, stat);
  return own ? <>{KNACK_AT.map((n, i) => <span key={n} className={`knack ${a.stats[stat] >= n ? "on" : ""}`}><b>{t(`knack.${stat}.${i}.0`)}</b><small>{t("ui.knackAt", { n })}</small><em>{t(`knack.${stat}.${i}.1`)}</em><Lines of={modLines(own[i])} /></span>)}<small>{t("ui.knackNow", { n: a.stats[stat] })}</small></> : null;
};
export const PathText = ({ k, atk }: { k: PathId; atk: number }) => <><b>{t(`path.${k}.0`)}</b><small>{t(`path.${k}.1`)}</small><MoveText k={PATH[k].move} atk={atk} />{ENDS[k] && <><span className="line ends">{t(`ends.${ENDS[k].k}.what`, { n: Math.round(END.spare * 100) })}</span><small>{t("ends.once")}</small></>}<Lines of={modLines(PATH[k].mods)} /><small>{t("ui.master", { n: MASTER_LEVEL, what: modLines(PATH[k].master).join(". ") })}</small></>;
export const BannerText = ({ k }: { k: string }) => <><b>{t(`banner.${k}`)}</b><small>{t(`bannerWhen.${BANNERS[k].cond}`)}</small><Lines of={modLines(BANNERS[k].mods)} /></>;
export const MoveText = ({ k, atk, extra, no }: { k: string; atk: number; extra?: string; /** Why it cannot be used now. */ no?: string }) => <span className="move-text"><b>{moveName(k)}</b>{moveTurn(k) && <em>{moveTurn(k)![0]}. {moveTurn(k)![1]}</em>}<span className="line">{moveDoes(k, atk)}</span><small>{[...moveFacts(k), extra].filter(Boolean).join(". ")}</small>{no && <span className="line cannot">{no}</span>}</span>;
/** How somebody fights, move by move. */
export function Kit({ a, size = 2.2 }: { a: Adventurer; size?: number }) {
  const { atk } = derive(a);
  return <ul className="kit">{kitOf(a).map((k, i, all) => <li key={k} className={i === all.length - 1 ? "sig" : ""}><Tip content={<MoveText k={k} atk={atk} />}><span tabIndex={0}><Icon kind={`m:${MOVES[k].icon}`} size={size} /><span>{moveName(k)}{moveTurn(k) && <small>{moveTurn(k)![0]}</small>}</span></span></Tip></li>)}</ul>;
}
/** What only they have. */
export function Gifts({ a }: { a: Adventurer }) {
  const own = a.cast ? (raw(`cast.${a.cast}`) as CastText) : undefined;
  return (
    <>
      {isKeeper(a) && <dl className="gifts"><div><dt>{t("opening.gift")}</dt><dd>{giftOf(unpackFace(a.look).origin)}.</dd></div></dl>}
      {own && <dl className="gifts"><div><dt>{own.quirk}</dt><dd>{modLines(CAST[a.cast!].quirk).join(". ")}.</dd></div></dl>}
      <Kit a={a} />
    </>
  );
}
export const first = (name: string) => name.split(" ")[0];
/** What the keeper brings: what is not a number first, in words, and then the numbers. */
export const giftOf = (o: OriginId) => [(raw(`origin.${o}`) as { gift?: string }).gift, ...modLines(ORIGIN[o].mods)].filter(Boolean).join(". ");
/** You are what you were. Everybody else is what they do. */
export const trade = (a: Adventurer) => low(isKeeper(a) ? t(`origin.${unpackFace(a.look).origin}.name`) : a.path ? t(`path.${a.path}.0`) : t(`cls.${a.cls}`));
export const what = (a: Adventurer) => t("ui.levelClass", { n: levelOf(a), cls: trade(a) });
export const hpLeft = (a: Adventurer) => Math.max(0, maxHp(a) - a.wounds);
export const woundPct = (a: Adventurer) => (a.wounds / maxHp(a)) * 100;
export const face = (a: Adventurer) => ({ ...a, wounds: woundPct(a) });

/** The game in another language, at once. Whatever is on the screen is drawn again. */
export function Tongue() {
  return (
    <div className="tongue" role="radiogroup" aria-label={t("ui.language")}>
      {(Object.keys(LANGS) as Lang[]).map((l) => <button key={l} type="button" lang={l} role="radio" aria-checked={language() === l} className={language() === l ? "on" : ""} onClick={() => { play("page"); setLanguage(l); set({}); }}>{LANGS[l]}</button>)}
    </div>
  );
}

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
/** Whatever is new on the screen is not answered with a key that was meant for the last thing. */
const UNREAD = 450;
let pressed = 0;
export function useKeys(keys: Record<string, () => void>, on = true, unread = UNREAD) {
  const latest = useRef(keys);
  latest.current = keys;
  useEffect(() => {
    if (!on) return;
    const since = performance.now();
    const f = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const typing = e.target instanceof HTMLInputElement && e.target.type === "text";
      if (typing && e.key !== "Escape") return;
      // Space and Enter already press the focused button. On the board only Enter does, because Space ends the round.
      // Not on a screen that has only just come up under the thumb, though.
      if ((e.key === " " || e.key === "Enter") && e.target instanceof HTMLButtonElement && performance.now() - since < unread) return e.preventDefault();
      if ((e.key === " " || e.key === "Enter") && e.target instanceof HTMLButtonElement && !(e.key === " " && e.target.matches(".tile, .move, .fighter"))) return;
      const go = latest.current[e.key] ?? latest.current[e.key.toLowerCase()];
      if (!go) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (unread && /^( |Enter|\d)$/.test(e.key)) {
        const now = performance.now();
        if (now - since < unread || now - pressed < UNREAD * 0.7) return;
        pressed = now;
      }
      go();
    };
    claims.add(latest);
    addEventListener("keydown", f);
    return () => { claims.delete(latest); removeEventListener("keydown", f); };
  }, [on]);
}
