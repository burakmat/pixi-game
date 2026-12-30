import { useEffect, useRef, useState } from "react";
import { play, setVolumes, volumes } from "../audio/audio";
import { abandon, openBook, set, takeBook, toTitle, useStore } from "../game/store";
import { list, t } from "../locale";
import { decode } from "../rules/save";
import { still } from "../scenes/stage";
import { Button, Panel, Tip, Tongue, useKeys } from "./ui";

export function Settings() {
  const { view, game, night } = useStore();
  const [v, setV] = useState({ ...volumes });
  const [quiet, setQuiet] = useState(still());
  const [sure, setSure] = useState(false);
  const [bad, setBad] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  // The second press has to be meant, and the question does not wait for ever.
  const [heard, setHeard] = useState(false);
  useEffect(() => {
    if (!sure) return;
    const [a, b] = [setTimeout(() => setHeard(true), 900), setTimeout(() => { setSure(false); setHeard(false); }, 7000)];
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [sure]);
  /** Read, and waiting for a yes, because there is a guild here already. */
  const [held, setHeld] = useState<string>();
  const open = async (f?: File) => {
    if (!f) return;
    const text = await f.text().catch(() => "");
    const there = !!decode(text);
    setBad(!there);
    setHeld(there && game ? text : undefined);
    if (!there) play("no");
    else if (!game) openBook(text);
  };
  const close = () => set({ panel: undefined });
  useKeys({ Escape: close });
  const change = (k: "music" | "sounds", n: number) => {
    setVolumes({ [k]: n });
    setV({ ...volumes });
  };
  const full = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => undefined);
  return (
    <Panel title={t("ui.settings")} onClose={close} className="wood settings">
      <div className="vellum">
        <div className="dials">{(["music", "sounds"] as const).map((k) => (
          <label key={k}><span>{t(`ui.${k}`)}</span><input type="range" min={0} max={1} step={0.05} value={v[k]} onChange={(e) => change(k, Number(e.target.value))} onPointerUp={() => k === "sounds" && play("coin")} /></label>
        ))}</div>
        <div className="speaks"><b>{t("ui.language")}</b><Tongue /></div>
        <label className="check"><input type="checkbox" checked={quiet} onChange={(e) => { play("click"); setQuiet(still(e.target.checked)); }} /><span>{t("ui.still")}</span></label>
        <div className="row">
          {view === "game" && <Button onClick={toTitle}>{t("ui.quit")}</Button>}
          {document.fullscreenEnabled && <Button onClick={full}>{t("ui.fullscreen")}</Button>}
          {view === "game" && game && !night && <Tip content={t("ui.takeText")}><Button onClick={takeBook}>{t("ui.take")}</Button></Tip>}
          <Button onClick={() => file.current!.click()}>{t("ui.open")}</Button>
          <input ref={file} type="file" accept=".json,application/json" hidden onChange={(e) => { void open(e.target.files?.[0]); e.target.value = ""; }} />
        </div>
        {held && <div className="row"><p className="warn">{t("ui.openOver", { guild: game?.guild ?? "" })}</p><Button onClick={() => openBook(held)}>{t("ui.openYes")}</Button></div>}
        {bad && <p className="warn">{t("ui.unreadable")}</p>}
        <h3>{t("ui.keys")}</h3>
        <ul className="keys">{list("ui.keyList").map((l) => { const [k, ...x] = l.split(": "); return <li key={l}><kbd>{k}</kbd>{x.join(": ")}</li>; })}</ul>
        {view === "game" && <div className="row leave"><Button look="plain" onClick={() => (sure ? heard && abandon() : setSure(true))}><span className={sure && heard ? "bad" : ""}>{sure ? t("ui.abandonSure") : t("ui.abandon")}</span></Button></div>}
      </div>
    </Panel>
  );
}
