import { useEffect, useRef, useState } from "react";
import { play } from "../audio/audio";
import { act, useStore } from "../game/store";
import { raw, t } from "../locale";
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
const move = () => act((g) => { g.pending.shift(); return true; });

/** The road, the forty houses, and what happened to them. Then you are standing in the last one. */
export function Prologue() {
  const pages = raw("story.prologue") as string[];
  const [page, setPage] = useState(0);
  const scene = useVigil({ k: "prologue", page: 0 });
  const last = page === pages.length - 1;
  const enter = () => { play("step"); move(); };
  const next = () => {
    if (last) return enter();
    if (page === 0) play("knock");
    else play("page");
    scene.current?.show({ k: "prologue", page: page + 1 });
    setPage(page + 1);
  };
  useKeys({ " ": next, Enter: next, ArrowRight: next, Escape: enter });
  return (
    <div className="vigil" role="dialog" aria-modal="true" aria-label={t("title")} onClick={next}>
      <p key={page} className="prose telling-line" aria-live="polite">{pages[page]}</p>
      <div className="vigil-foot">
        <Button look="plain" sound={null} onClick={(e) => { e.stopPropagation(); enter(); }}>{t("story.skip")}</Button>
        <Button look={last ? "ember" : "timber"} sound={null} autoFocus onClick={(e) => { e.stopPropagation(); next(); }}>{t(last ? "story.enter" : "story.next")}</Button>
      </div>
    </div>
  );
}

export function Chapter({ n }: { n: number }) {
  const g = useStore().game!;
  const [title, text] = (raw("story.chapter") as string[][])[n];
  useVigil({ k: "chapter", n });
  useEffect(() => play("boom"), []);
  const go = () => { play("page"); move(); };
  useKeys({ " ": go, Enter: go, Escape: go });
  const lost = lostRegions(g);
  return (
    <div className="vigil chapter" role="dialog" aria-modal="true" aria-label={title} onClick={go}>
      <div className="telling-line">
        <h2>{title}</h2>
        <p className="prose">{text}</p>
        {lost.length > 0 && <p className="meta">{t("story.dark", { names: lost.map((r) => t(`region.${r}`)).join(", ") })}</p>}
      </div>
      <div className="vigil-foot"><span /><Button sound={null} autoFocus onClick={(e) => { e.stopPropagation(); go(); }}>{t("ui.continueBtn")}</Button></div>
    </div>
  );
}
