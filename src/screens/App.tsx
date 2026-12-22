import { useEffect, useRef, useState } from "react";
import { wake } from "../audio/audio";
import { getState, score, set, useStore } from "../game/store";
import { t } from "../locale";
import { stage } from "../scenes/stage";
import { Tavern, type Bubble } from "../scenes/tavern";
import { Board } from "./Board";
import { Book } from "./Book";
import { End } from "./End";
import { Fight } from "./Fight";
import { Hall } from "./Hall";
import { Hire } from "./Hire";
import { Hud } from "./Hud";
import { Moment } from "./Moments";
import { Settings } from "./Settings";
import { Title } from "./Title";
import { TipLayer } from "./ui";

export function App() {
  const s = useStore();
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    stage.mount(host.current!).then(() => setReady(true));
    const first = () => { wake(); score(getState()); };
    addEventListener("pointerdown", first);
    addEventListener("keydown", first);
    return () => { removeEventListener("pointerdown", first); removeEventListener("keydown", first); };
  }, []);
  return (
    <div className="box">
      <div className="scene" ref={host} />
      {ready && (s.view === "title" ? <Title /> : <Game />)}
      {ready && s.panel === "settings" && <Settings />}
      <TipLayer />
      {ready && <div className="turn"><p>{t("ui.turnPhone")}</p></div>}
    </div>
  );
}

function Game() {
  const s = useStore();
  const g = s.game!;
  const p = g.pending[0];
  const fighting = !s.night && !s.result && p?.t === "battle" ? p.questId : undefined;
  const busy = !!s.panel || !!s.result || (!!p && !s.night) || !!g.over;
  return (
    <>
      {fighting ? <Fight key={fighting} questId={fighting} /> : <Room />}
      {!fighting && <Hud busy={busy} />}
      <div key={`curtain-${fighting ?? "room"}`} className="curtain" />
      {!s.night && !fighting && (p || s.result) && <Moment />}
      {!s.night && g.over && !p && !s.result && <End />}
      {!s.night && !p && !s.result && !g.over && (
        <>
          {s.panel === "board" && <Board />}
          {s.panel === "bar" && <Hire />}
          {s.panel === "book" && <Book />}
          {s.panel === "hall" && <Hall />}
        </>
      )}
    </>
  );
}

/** The tavern behind everything, with the bubbles and names that hang over people's heads. */
function Room() {
  const s = useStore();
  const [bubble, setBubble] = useState<Bubble>();
  const [name, setName] = useState<{ x: number; y: number; text: string }>();
  const tavern = useRef<Tavern>(undefined);
  useEffect(() => {
    const scene = new Tavern({
      pick: (id) => !getState().panel && set({ panel: "book", focus: id }),
      stranger: (id) => !getState().panel && set({ panel: "bar", focus: id }),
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
  useEffect(() => tavern.current?.attend(s.panel), [s.panel]);
  const at = (p: { x: number; y: number }) => ({ left: `${(p.x / 1024) * 100}%`, top: `${(p.y / 576) * 100}%` });
  return (
    <div className="over-room" aria-hidden="true">
      {bubble && !s.panel && !s.night && <p key={bubble.id} className={`bubble ${bubble.x > 840 ? "left" : ""}`} style={at(bubble)}>{bubble.text}</p>}
      {name && !s.panel && <span className="name-tag" style={at(name)}>{name.text}</span>}
    </div>
  );
}
