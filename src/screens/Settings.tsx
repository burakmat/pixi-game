import { useState } from "react";
import { play, setVolumes, volumes } from "../audio/audio";
import { abandon, set, toTitle, useStore } from "../game/store";
import { list, t } from "../locale";
import { still } from "../scenes/stage";
import { Button, Panel, Tongue, useKeys } from "./ui";

export function Settings() {
  const { view } = useStore();
  const [v, setV] = useState({ ...volumes });
  const [quiet, setQuiet] = useState(still());
  const [sure, setSure] = useState(false);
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
        {(["music", "sounds"] as const).map((k) => (
          <label key={k}><span>{t(`ui.${k}`)}</span><input type="range" min={0} max={1} step={0.05} value={v[k]} onChange={(e) => change(k, Number(e.target.value))} onPointerUp={() => k === "sounds" && play("coin")} /></label>
        ))}
        <label className="check"><input type="checkbox" checked={quiet} onChange={(e) => { play("click"); setQuiet(still(e.target.checked)); }} /><span>{t("ui.still")}</span></label>
        <Tongue />
        {document.fullscreenEnabled && <Button onClick={full}>{t("ui.fullscreen")}</Button>}
        {view === "game" && <div className="row"><Button onClick={toTitle}>{t("ui.quit")}</Button><Button look="plain" onClick={() => (sure ? abandon() : setSure(true))}>{sure ? t("ui.abandonSure") : t("ui.abandon")}</Button></div>}
        <h3>{t("ui.keys")}</h3>
        <ul className="keys">{list("ui.keyList").map((l) => { const [k, ...x] = l.split(": "); return <li key={l}><kbd>{k}</kbd>{x.join(": ")}</li>; })}</ul>
      </div>
    </Panel>
  );
}
