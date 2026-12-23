import { useEffect, useMemo, useRef, useState } from "react";
import { fire, music, play } from "../audio/audio";
import { CAST } from "../content/cast";
import { NAMES, RACE } from "../content/people";
import { act } from "../game/store";
import { fill, raw, t } from "../locale";
import { FACE_SIZES, ORIGINS_SHOWN, type FaceBits, type OriginId } from "../pixel/face";
import type { Battle } from "../rules/battle";
import { firstNight, KAEL, makeKeeper, setKeeper, type KeeperChoice } from "../rules/keeper";
import { RACES, type RaceId } from "../rules/types";
import { Den, type DenView } from "../scenes/den";
import { Inn, type InnView } from "../scenes/inn";
import { Kitchen, type KitchenView } from "../scenes/kitchen";
import { stage } from "../scenes/stage";
import { Bout } from "./Fight";
import { useVigil } from "./Tale";
import { Button, giftOf, Kit, modLines, Portrait, useKeys } from "./ui";

/** In order. What happens in the den is not up to you, and neither is the fight before it. */
type Beat = "night" | "wolves" | "ask" | "mirror" | "shutters" | "fight" | "after" | "den" | "road" | "later";
type AtFarm = Exclude<Beat, "fight" | "den" | "road" | "later">;
const VIEW: Record<AtFarm, KitchenView> = { night: "night", wolves: "wolves", ask: "who", mirror: "who", shutters: "wolves", after: "after" };
const pick = <T,>(of: readonly T[]) => of[Math.floor(Math.random() * of.length)];
/** The twenty-four have first claim on their own names. */
const taken = new Set(Object.values(CAST).map((c) => c.name.split(" ")[0]));
const nameFor = (race: RaceId) => pick(NAMES[race].filter((n) => !taken.has(n)));
const faceFor = () => FACE_SIZES.map((n) => Math.floor(Math.random() * n)) as FaceBits;
/** What people look at first comes first. The numbers are places in FaceBits. */
const PARTS: [string, number][] = [["fem", 0], ["skin", 1], ["style", 4], ["hair", 2], ["beard", 5], ["brow", 6], ["eyes", 7], ["mark", 8], ["garb", 3]];

/** Before the game: the last evening at the farm, what you did in the dark, and how you were talked into it again. */
export function Opening() {
  const [beat, setBeat] = useState<Beat>("night");
  const [won, setWon] = useState(true);
  const [who, setWho] = useState<KeeperChoice>(KAEL);
  const you = useMemo(() => makeKeeper(who), [who]);
  useEffect(() => {
    fire(!["fight", "den", "road", "later"].includes(beat));
    music(beat === "fight" ? "battle" : beat === "road" ? "verse" : beat === "later" ? "tavern" : beat === "after" ? "tavernLate" : undefined);
  }, [beat]);
  const name = who.name.trim() || t("opening.unnamed");
  if (beat === "fight") {
    return <Bout setup={firstNight({ ...you, name })} name={t("opening.title")} where={t("opening.fight")} horn
      done={(b: Battle) => { setWon(b.over === "win"); setBeat("after"); }} />;
  }
  if (beat === "den") return <Dark you={you} name={name} done={() => setBeat("road")} />;
  if (beat === "road") return <Road done={() => setBeat("later")} />;
  if (beat === "later") return <Later you={you} name={name} done={() => act((g) => { setKeeper(g, { ...who, name }); g.pending.shift(); return true; })} />;
  return <Indoors beat={beat} go={setBeat} won={won} who={who} setWho={setWho} you={you} />;
}

interface Inside {
  beat: AtFarm;
  go(b: Beat): void;
  won: boolean;
  who: KeeperChoice;
  setWho(w: KeeperChoice): void;
  you: ReturnType<typeof makeKeeper>;
}
function Indoors({ beat, go, won, who, setWho, you }: Inside) {
  const scene = useRef<Kitchen>(undefined);
  const [told, setTold] = useState(false);
  // You are a shape by the fire until you answer.
  const known = beat !== "night" && beat !== "wolves" && (beat !== "ask" || told);
  useEffect(() => {
    const s = (scene.current = new Kitchen(VIEW[beat]));
    if (known) s.wear(you, beat !== "ask");
    stage.show(s);
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, []);
  useEffect(() => scene.current?.show(VIEW[beat]), [beat]);
  useEffect(() => { if (known) scene.current?.wear(you, beat !== "ask"); }, [you, known, beat]);
  useEffect(() => {
    if (beat === "wolves") play("wind");
    if (beat === "shutters") play("boom");
  }, [beat]);

  const next: Partial<Record<Beat, Beat>> = { night: "wolves", wolves: "ask", shutters: "fight", after: "den" };
  const on = () => { play("page"); go(next[beat]!); };
  useKeys({ " ": on, Enter: on, ArrowRight: on }, !!next[beat]);

  if (beat === "ask" || beat === "mirror") {
    const choose = (origin: OriginId) => { play("click"); setTold(true); setWho({ ...who, origin }); };
    return (
      <div className="vigil inside asking" role="dialog" aria-modal="true" aria-label={t("opening.title")}>
        {beat === "ask" ? (
          <div className="reply">
            <p className="prose">{t("opening.ask")}</p>
            <div className="said" role="radiogroup" aria-label={t("opening.answer")}>
              {ORIGINS_SHOWN.map((o) => <button type="button" key={o} role="radio" aria-checked={told && who.origin === o} className={told && who.origin === o ? "on" : ""} onClick={() => choose(o)}>{t(`origin.${o}.said`)}</button>)}
            </div>
            {told && (
              <div className="was" key={who.origin} aria-live="polite">
                <h2>{t(`origin.${who.origin}.name`)}</h2>
                <p className="prose">{t(`origin.${who.origin}.was`)}</p>
                <p>{t(`origin.${who.origin}.style`)}</p>
                <Kit a={you} />
                <p className="gift"><b>{t("opening.gift")}</b> {giftOf(who.origin)}.</p>
              </div>
            )}
            <div className="row end-row">
              <Button look="ember" disabled={!told} onClick={() => go("mirror")}>{t("opening.answer")}</Button>
            </div>
          </div>
        ) : <Mirror who={who} setWho={setWho} back={() => go("ask")} done={() => { play("send"); go("shutters"); }} />}
      </div>
    );
  }
  const text = t(`opening.${beat === "after" ? (won ? "held" : "broke") : beat}`);
  return (
    <div className="vigil inside" role="dialog" aria-modal="true" aria-label={t("opening.title")} onClick={on}>
      <div key={beat} className="prose telling-line" aria-live="polite">{text.split("\n\n").map((p) => <p key={p}>{p}</p>)}</div>
      <div className="vigil-foot">
        <span />
        <Button look={beat === "shutters" ? "ember" : "timber"} sound={null} autoFocus onClick={(e) => { e.stopPropagation(); on(); }}>{t(beat === "shutters" ? "opening.go" : "story.next")}</Button>
      </div>
      {beat === "shutters" && <Button look="plain" className="skip" sound={null} onClick={(e) => { e.stopPropagation(); go("after"); }}>{t("opening.skipNight")}</Button>}
    </div>
  );
}

function Mirror({ who, setWho, back, done }: { who: Inside["who"]; setWho: Inside["setWho"]; back(): void; done(): void }) {
  const you = makeKeeper(who);
  const turn = (i: number, by: number) => {
    play("click");
    const face = [...who.face] as FaceBits;
    face[i] = (face[i] + by + FACE_SIZES[i]) % FACE_SIZES[i];
    setWho({ ...who, face });
  };
  // A name that was only ever dealt out is dealt again with the people it belongs to.
  const dealt = who.name === "Kael" || Object.values(NAMES).some((of) => of.includes(who.name));
  const born = (race: RaceId) => { play("click"); setWho({ ...who, race, name: dealt && who.name !== "Kael" ? nameFor(race) : who.name }); };
  return (
    <form className="reply mirror" onSubmit={(e) => { e.preventDefault(); done(); }}>
      <p className="prose">{t("opening.mirror")}</p>
      <div className="likeness">
        <Portrait a={you} size={11} />
        <div className="grid-parts">
          {PARTS.map(([k, i]) => (
            <div key={k} className="part">
              <button type="button" aria-label={t("opening.before", { part: t(`face.${k}`) })} onClick={() => turn(i, -1)}>‹</button>
              <span>{t(`face.${k}`)}</span>
              <button type="button" aria-label={t("opening.after", { part: t(`face.${k}`) })} onClick={() => turn(i, 1)}>›</button>
            </div>
          ))}
        </div>
      </div>
      <div className="peoples" role="radiogroup" aria-label={t("face.race")}>
        {RACES.map((r) => (
          <button type="button" key={r} role="radio" aria-checked={who.race === r} className={who.race === r ? "on" : ""} onClick={() => born(r)}>
            <b>{t(`race.${r}`)}</b><small>{modLines(RACE[r]).join(", ")}</small>
          </button>
        ))}
      </div>
      <label className="called" htmlFor="you">{t("opening.name")}<input id="you" type="text" value={who.name} maxLength={16} onChange={(e) => setWho({ ...who, name: e.target.value })} /></label>
      <div className="row end-row">
        <Button look="plain" onClick={back}>{t("opening.back")}</Button>
        <Button onClick={() => { const race = pick(RACES); setWho({ ...who, race, face: faceFor(), name: dealt ? nameFor(race) : who.name }); }}>{t("opening.someone")}</Button>
        <Button look="ember" type="submit" sound={null}>{t("opening.more")}</Button>
      </div>
    </form>
  );
}

/** Where it lived. You go in by yourself, and you do not come out by yourself. */
function Dark({ you, name, done }: { you: ReturnType<typeof makeKeeper>; name: string; done(): void }) {
  const [view, setView] = useState<DenView>("follow");
  const [struck, setStruck] = useState(false);
  const scene = useRef<Den>(undefined);
  useEffect(() => {
    const s = (scene.current = new Den("follow", you));
    stage.show(s);
    play("wind");
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, []);
  useEffect(() => {
    if (!struck) return;
    play("crit");
    const x = setTimeout(done, 1300);
    return () => clearTimeout(x);
  }, [struck]);
  const next = () => {
    if (struck) return;
    if (view === "face") return setStruck(true);
    play("whisper");
    setView("face");
    scene.current?.show("face");
  };
  if (struck) return <div className="vigil struck" />;
  return <Page key={view} text={fill(t(`opening.${view}`), { you: name })} next={next} go={view === "face" ? "opening.strike" : undefined} className="inside den" />;
}

/** What you do not remember, and what the sky did about it. */
function Road({ done }: { done(): void }) {
  const pages = [t("opening.blank"), ...(raw("opening.road") as string[])];
  const [page, setPage] = useState(0);
  const scene = useVigil({ k: "prologue", page: 0 });
  const next = () => {
    play("page");
    if (page === pages.length - 1) return done();
    if (page > 0) scene.current?.show({ k: "prologue", page });
    setPage(page + 1);
  };
  return <Page key={page} text={pages[page]} next={next} className={page === 0 ? "blank" : ""} />;
}

type Evening = "inn" | "aeris" | "letter" | "dinner" | "offer" | "hand" | "buy";
const EVENINGS: Evening[] = ["inn", "aeris", "letter", "dinner", "offer", "hand", "buy"];
const AT_HOME: Partial<Record<Evening, KitchenView>> = { letter: "letter", dinner: "supper", offer: "supper", hand: "hand" };
/** Four winters on: the inn, your own kitchen, and the last house on the road. */
function Later({ you, name, done }: { you: ReturnType<typeof makeKeeper>; name: string; done(): void }) {
  const [n, setN] = useState(0);
  const at = EVENINGS[n];
  const place = at in AT_HOME ? "home" : at === "buy" ? "road" : "inn";
  const last = n === EVENINGS.length - 1;
  const next = () => {
    if (last) { play("step"); return done(); }
    play("page");
    setN(n + 1);
  };
  const text = fill(t(`opening.${at}`), { you: name });
  return (
    <>
      {place === "inn" ? <InnRoom view={at as InnView} you={you} /> : place === "home" ? <HomeRoom view={AT_HOME[at]!} you={you} /> : <LastHouse />}
      <Page key={at} text={text} next={next} go={last ? "story.enter" : undefined} className={place === "road" ? "" : "inside"} />
    </>
  );
}
function InnRoom({ view, you }: { view: InnView; you: ReturnType<typeof makeKeeper> }) {
  const scene = useRef<Inn>(undefined);
  useEffect(() => {
    const s = (scene.current = new Inn(view, you));
    stage.show(s);
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, []);
  useEffect(() => scene.current?.show(view), [view]);
  return null;
}
function HomeRoom({ view, you }: { view: KitchenView; you: ReturnType<typeof makeKeeper> }) {
  const scene = useRef<Kitchen>(undefined);
  useEffect(() => {
    const s = (scene.current = new Kitchen(view, true));
    s.wear(you, true);
    stage.show(s);
    fire(true);
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, []);
  useEffect(() => scene.current?.show(view), [view]);
  return null;
}
/** The inn on the road, with nothing burning in it. */
function LastHouse() {
  useVigil({ k: "house" });
  return null;
}

function Page({ text, next, go, className }: { text: string; next(): void; go?: string; className: string }) {
  useKeys({ " ": next, Enter: next, ArrowRight: next });
  return (
    <div className={`vigil ${className}`} role="dialog" aria-modal="true" aria-label={t("title")} onClick={next}>
      <div className="prose telling-line" aria-live="polite">{text.split("\n\n").map((p) => <p key={p}>{p}</p>)}</div>
      <div className="vigil-foot"><span /><Button look={go ? "ember" : "timber"} sound={null} autoFocus onClick={(e) => { e.stopPropagation(); next(); }}>{t(go ?? "story.next")}</Button></div>
    </div>
  );
}
