import { useEffect, useRef, useState } from "react";
import { play, wake } from "../audio/audio";
import { getState, kindle, score, set, useStore, type Panel } from "../game/store";
import { t } from "../locale";
import { KEEPER } from "../rules/people";
import { isOpen } from "../rules/story";
import type { Door } from "../content/story";
import { stage } from "../scenes/stage";
import { Tavern, type Bubble, type Tag } from "../scenes/tavern";
import { Board } from "./Board";
import { Book } from "./Book";
import { End } from "./End";
import { Fight } from "./Fight";
import { Hall } from "./Hall";
import { Hire } from "./Hire";
import { Hud } from "./Hud";
import { Moment } from "./Moments";
import { Night } from "./Night";
import { Opening } from "./Opening";
import { Settings } from "./Settings";
import { placeOf, Staged } from "./Staged";
import { Chapter } from "./Tale";
import { Talk } from "./Talk";
import { Title } from "./Title";
import { World } from "./World";
import { Button, TipLayer } from "./ui";

export function App() {
  const s = useStore();
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    stage.mount(host.current!).then(() => setReady(true));
    const first = () => void (wake() && score(getState()));
    addEventListener("pointerdown", first);
    addEventListener("keydown", first);
    return () => { removeEventListener("pointerdown", first); removeEventListener("keydown", first); };
  }, []);
  return (
    <div className="box">
      <div className="scene" ref={host} />
      {ready && (s.elsewhere ? <Elsewhere /> : s.view === "title" ? <Title /> : <Game />)}
      {ready && !s.elsewhere && s.panel === "settings" && <Settings />}
      <TipLayer />
      {ready && <div className="turn"><p>{t("ui.turnPhone")}</p></div>}
    </div>
  );
}

/** Two windows on one house would write over each other. */
const Elsewhere = () => (
  <div className="mishap">
    <h2>{t("ui.elsewhere")}</h2>
    <Button look="ember" onClick={() => location.reload()}>{t("ui.elsewhereGo")}</Button>
  </div>
);

function Game() {
  const s = useStore();
  const g = s.game!;
  const p = s.hush ? undefined : g.pending[0];
  const fighting = !s.night && !s.result && p?.t === "battle" ? p.questId : undefined;
  const opening = p?.t === "opening";
  const page = opening ? -1 : !s.night && !s.result && p?.t === "chapter" ? p.n : undefined;
  const place = s.night ? undefined : placeOf(g, s.result);
  const ended = !s.night && !!g.over && !p && !s.result;
  const busy = !!s.panel || !!s.result || (!!p && !s.night) || !!g.over;
  return (
    <>
      {fighting ? <Fight key={fighting} questId={fighting} /> : opening ? <Opening /> : page !== undefined ? <Chapter key={page} n={page} /> : ended ? <End /> : place ? <Staged key={place} place={place} /> : <Room />}
      {!fighting && page === undefined && !ended && !place && <Hud busy={busy} />}
      <div key={`curtain-${fighting ?? page ?? (ended ? "end" : place ?? "room")}`} className="curtain" />
      {!s.night && !fighting && !place && page === undefined && (p || s.result) && <Moment />}
      {s.night && <Night />}
      {!s.night && !p && !s.result && !g.over && (
        <>
          {s.panel === "board" && <Board />}
          {s.panel === "bar" && <Hire />}
          {s.panel === "book" && <Book />}
          {s.panel === "hall" && <Hall />}
          {s.panel === "world" && <World />}
          {s.panel === "talk" && s.focus && <Talk key={s.focus} id={s.focus} />}
        </>
      )}
    </>
  );
}

/** The tavern behind everything, with the bubbles and names that hang over people's heads. */
function Room() {
  const s = useStore();
  const [bubble, setBubble] = useState<Bubble>();
  const [name, setName] = useState<Tag>();
  const tavern = useRef<Tavern>(undefined);
  useEffect(() => {
    const scene = new Tavern({
      // Clicking on yourself opens your own page.
      pick: (id) => !getState().panel && (id === KEEPER ? isOpen(getState().game!, "book") && set({ panel: "book", focus: id, dawn: undefined }) : set({ panel: "talk", focus: id, dawn: undefined })),
      open: (panel) => !getState().panel && isOpen(getState().game!, panel as Door) && (play("click"), set({ panel: panel as Panel, focus: undefined, dawn: undefined })),
      stranger: (id) => !getState().panel && isOpen(getState().game!, "bar") && set({ panel: "bar", focus: id, dawn: undefined }),
      light: kindle,
      bubble: setBubble,
      name: setName,
    });
    tavern.current = scene;
    stage.show(scene);
    scene.sync(getState().game!);
    return () => { if (stage.is(scene)) stage.show(undefined); };
  }, []);
  useEffect(() => tavern.current?.sync(s.game!), [s.game]);
  useEffect(() => tavern.current?.setSleep(s.night), [s.night]);
  useEffect(() => tavern.current?.attend(s.panel, s.focus), [s.panel, s.focus]);
  const free = !s.panel && !s.night && !s.result && !s.game!.pending.length && !s.game!.over && !!s.game!.flags.lit;
  useEffect(() => { if (tavern.current) tavern.current.awake = free; }, [free]);
  const at = (p: { x: number; y: number }) => ({ left: `${(p.x / 1024) * 100}%`, top: `${(p.y / 576) * 100}%` });
  return (
    <div className="over-room" data-by={free ? name?.place : undefined} aria-hidden="true">
      {bubble && !s.panel && !s.night && !s.result && !s.game!.pending.length && <p key={bubble.id} className={`bubble ${bubble.x > 840 ? "left" : ""}`} style={at(bubble)}>{bubble.text}</p>}
      {name && !s.panel && !s.game!.pending.length && <span className="name-tag" style={at(name)}>{name.key && <kbd>E</kbd>}{name.text}</span>}
    </div>
  );
}
