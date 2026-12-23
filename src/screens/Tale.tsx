import { useEffect, useRef } from "react";
import { play } from "../audio/audio";
import { act as change, useStore } from "../game/store";
import { raw, t } from "../locale";
import { beacons } from "../rules/lodge";
import { lostRegions } from "../rules/quests";
import { stage } from "../scenes/stage";
import { Vigil, type VigilView } from "../scenes/vigil";
import { Button, useKeys } from "./ui";

export function useVigil(view: VigilView) {
  const scene = useRef<Vigil>(undefined);
  useEffect(() => {
    const s = (scene.current = new Vigil(view));
    stage.show(s);
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, []);
  return scene;
}
const move = () => change((g) => { g.pending.shift(); return true; });

export function Chapter({ n }: { n: number }) {
  const g = useStore().game!;
  const [title, text, act] = (raw("story.chapter") as string[][])[n];
  useVigil({ k: "chapter", n, hills: beacons(g) });
  useEffect(() => play("boom"), []);
  const go = () => { play("page"); move(); };
  useKeys({ " ": go, Enter: go, Escape: go });
  const lost = lostRegions(g);
  return (
    <div className={`vigil chapter ${n ? "" : "name"}`} role="dialog" aria-modal="true" aria-label={title} onClick={go}>
      <div className="telling-line">
        {act && <p className="act">{act}</p>}
        <h2>{title}</h2>
        {text && <p className="prose">{text}</p>}
        {lost.length > 0 && <p className="meta">{t("story.dark", { names: lost.map((r) => t(`region.${r}`)).join(", ") })}</p>}
      </div>
      <div className="vigil-foot"><span /><Button sound={null} autoFocus onClick={(e) => { e.stopPropagation(); go(); }}>{t("ui.continueBtn")}</Button></div>
    </div>
  );
}
