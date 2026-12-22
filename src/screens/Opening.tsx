import { useEffect, useMemo, useRef, useState } from "react";
import { fire, music, play } from "../audio/audio";
import { LOST } from "../content/keeper";
import { CAST } from "../content/cast";
import { NAMES, RACE } from "../content/people";
import { act } from "../game/store";
import { raw, t } from "../locale";
import { FACE_SIZES, ORIGINS, type FaceBits, type OriginId } from "../pixel/face";
import type { Battle } from "../rules/battle";
import { firstNight, makeKeeper, setKeeper, type KeeperChoice } from "../rules/keeper";
import { RACES, type RaceId } from "../rules/types";
import { Kitchen, type KitchenView } from "../scenes/kitchen";
import { stage } from "../scenes/stage";
import { Bout } from "./Fight";
import { useVigil } from "./Tale";
import { Button, giftOf, Kit, modLines, Portrait, useKeys } from "./ui";

type Beat = "night" | "wolves" | "ask" | "mirror" | "shutters" | "fight" | "after" | "knock" | "her" | "think" | "road";
const VIEW: Record<Exclude<Beat, "fight" | "road">, KitchenView> = { night: "night", wolves: "wolves", ask: "who", mirror: "who", shutters: "wolves", after: "after", knock: "knock", her: "alone", think: "alone" };
const pick = <T,>(of: readonly T[]) => of[Math.floor(Math.random() * of.length)];
/** The twenty-four have first claim on their own names. */
const taken = new Set(Object.values(CAST).map((c) => c.name.split(" ")[0]));
const nameFor = (race: RaceId) => pick(NAMES[race].filter((n) => !taken.has(n)));
const faceFor = () => FACE_SIZES.map((n) => Math.floor(Math.random() * n)) as FaceBits;
/** What people look at first comes first. The numbers are places in FaceBits. */
const PARTS: [string, number][] = [["fem", 0], ["skin", 1], ["style", 4], ["hair", 2], ["beard", 5], ["brow", 6], ["eyes", 7], ["mark", 8], ["garb", 3]];

/** The night before the game: who you were, what you could do about it, and who came to the door. */
export function Opening() {
  const [beat, setBeat] = useState<Beat>("night");
  const [won, setWon] = useState(true);
  const [who, setWho] = useState<Omit<KeeperChoice, "lost">>(() => ({ name: nameFor("human"), origin: "deserter", race: "human", face: faceFor() }));
  const lost = useRef<KeeperChoice["lost"]>("child");
  const you = useMemo(() => makeKeeper(who), [who]);
  useEffect(() => {
    fire(beat !== "fight" && beat !== "road");
    music(beat === "fight" ? "battle" : ["knock", "her", "think", "road"].includes(beat) ? "whisper" : beat === "after" ? "tavernLate" : undefined);
  }, [beat]);
  if (beat === "fight") {
    return <Bout setup={firstNight({ ...you, name: you.name.trim() || t("opening.unnamed") })} name={t("opening.title")} where={t("opening.fight")} horn
      done={(b: Battle) => { setWon(b.over === "win"); setBeat("after"); }} />;
  }
  if (beat === "road") return <Road done={() => act((g) => { setKeeper(g, { ...who, name: who.name.trim() || t("opening.unnamed"), lost: lost.current }); g.pending.shift(); return true; })} />;
  return <Indoors beat={beat} go={setBeat} won={won} who={who} setWho={setWho} you={you} say={(l) => { lost.current = l; setBeat("road"); }} />;
}

interface Inside {
  beat: Exclude<Beat, "fight" | "road">;
  go(b: Beat): void;
  won: boolean;
  who: Omit<KeeperChoice, "lost">;
  setWho(w: Omit<KeeperChoice, "lost">): void;
  you: ReturnType<typeof makeKeeper>;
  say(l: KeeperChoice["lost"]): void;
}
function Indoors({ beat, go, won, who, setWho, you, say }: Inside) {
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
    if (beat !== "knock") return;
    const x = setTimeout(() => play("knock"), 600);
    return () => clearTimeout(x);
  }, [beat]);

  const next: Partial<Record<Beat, Beat>> = { night: "wolves", wolves: "ask", shutters: "fight", after: "knock", knock: "her", her: "think" };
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
              {ORIGINS.map((o) => <button type="button" key={o} role="radio" aria-checked={told && who.origin === o} className={told && who.origin === o ? "on" : ""} onClick={() => choose(o)}>{t(`origin.${o}.said`)}</button>)}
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
  if (beat === "think") {
    const names = raw("lost") as Record<string, [string, string]>;
    return (
      <div className="vigil inside" role="dialog" aria-modal="true" aria-label={t("opening.title")}>
        <p className="prose telling-line">{t("opening.think")}</p>
        <div className="losses">
          {LOST.map((l) => <button type="button" key={l} onClick={() => { play("whisper"); say(l); }}><b>{names[l][0]}</b><span className="prose">{names[l][1]}</span></button>)}
        </div>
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
  const dealt = Object.values(NAMES).some((of) => of.includes(who.name));
  const born = (race: RaceId) => { play("click"); setWho({ ...who, race, name: dealt ? nameFor(race) : who.name }); };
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

/** What you do not remember, and then the road, and then the last house on it. */
function Road({ done }: { done(): void }) {
  const pages = [t("opening.blank"), ...(raw("opening.road") as string[])];
  const [page, setPage] = useState(0);
  const scene = useVigil({ k: "prologue", page: 0 });
  const last = page === pages.length - 1;
  const next = () => {
    if (last) { play("step"); return done(); }
    play("page");
    if (page > 0) scene.current?.show({ k: "prologue", page });
    setPage(page + 1);
  };
  useKeys({ " ": next, Enter: next, ArrowRight: next });
  return (
    <div className={`vigil ${page === 0 ? "blank" : ""}`} role="dialog" aria-modal="true" aria-label={t("title")} onClick={next}>
      <p key={page} className="prose telling-line" aria-live="polite">{pages[page]}</p>
      <div className="vigil-foot"><span /><Button look={last ? "ember" : "timber"} sound={null} autoFocus onClick={(e) => { e.stopPropagation(); next(); }}>{t(last ? "story.enter" : "story.next")}</Button></div>
    </div>
  );
}
