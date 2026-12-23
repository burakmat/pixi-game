import { useEffect, useState } from "react";
import { play } from "../audio/audio";
import { act, toTitle, useStore } from "../game/store";
import { raw, t } from "../locale";
import { COMPANY } from "../content/company";
import { here } from "../rules/company";
import { carryOn } from "../rules/days";
import { hearths } from "../rules/lodge";
import { yourPlace } from "../rules/outside";
import { MARRA } from "../pixel/doll";
import { isKeeper } from "../rules/people";
import type { Adventurer, Game } from "../rules/types";
import { Chronicle } from "./Book";
import { useVigil } from "./Tale";
import { Button, Portrait, useKeys } from "./ui";

/** What became of them, in a line or two each. */
const fate = (g: Game, a: Adventurer, alive: boolean, i = 0) => {
  if (isKeeper(a)) return t(`story.fate.you.${g.over!.ending ?? (g.over!.win ? "burn" : g.over!.reason === "ruin" ? "ruin" : "lost")}`);
  // Nobody died of this. They went, that is all.
  if (g.over!.reason === "ruin" && g.roster.includes(a)) return (raw("story.fate.left") as string[])[i % 6];
  if (g.hollows.some((h) => h.id === a.id)) return t("story.fate.walks");
  if (a.cast) return t(`cast.${a.cast}.${alive ? "epilogue" : "lost"}`);
  return t(alive ? "story.fate.lived" : "story.fate.died");
};

/** The road again, as the last night left it. Then the people, one by one. */
export function End() {
  const g = useStore().game!;
  const over = g.over!;
  const year = over.reason === "year";
  const ending = over.ending ?? (over.win ? "burn" : undefined);
  const [page, setPage] = useState<"tell" | "after" | "chronicle">("tell");
  useVigil(year ? { k: "year", lit: hearths(g) } : { k: ending ?? "lost" });
  useEffect(() => play(ending ? "good" : "boom"), []);
  const title = year ? t("story.year.0", { guild: g.guild }) : ending ? t(`story.end.${ending}.0`) : t(`end.${over.reason}Title`);
  const text = year ? t("story.year.1", { place: yourPlace(g), quests: g.totals.quests, lit: hearths(g), guild: g.guild }) : ending ? t(`story.end.${ending}.1`) : t(`end.${over.reason}Text`);
  const after = () => { play("page"); setPage("after"); };
  useKeys({ " ": () => page === "tell" && after(), Enter: () => page === "tell" && after() }, page === "tell");
  const gone = g.fallen.filter((f) => f.cause !== "left" && f.day > 0).map((f) => f.who);
  const marra = ending && t(`story.fate.marra.${g.flags.marraGone ? "gone" : ending}`);
  if (page === "tell") return (
    <div className={`vigil finale f-${ending ?? "lost"}`} role="dialog" aria-modal="true" aria-label={title} onClick={after}>
      <div className="telling-line"><h2>{title}</h2><p className="prose">{text}</p></div>
      <div className="vigil-foot"><span /><Button sound={null} autoFocus onClick={(e) => { e.stopPropagation(); after(); }}>{t("ui.continueBtn")}</Button></div>
    </div>
  );
  return (
    <div className="vigil aftermath" role="dialog" aria-modal="true" aria-label={t("story.epilogue")}>
      <div className="letter scroll" tabIndex={0} key={page}>
        <h2>{page === "after" ? t("story.epilogue") : t("ui.tab.chronicle")}</h2>
        {page === "chronicle" ? <Chronicle g={g} /> : (
          <ul className="fates">
            {marra && <li><Portrait a={MARRA} size={5} /><div><b>{t("story.marra")}</b><p className="prose">{marra}</p></div></li>}
            {here(g).map((id) => <li key={id}><Portrait a={COMPANY[id]} size={5} /><div><b>{COMPANY[id].name}</b><p className="prose">{t(`companyFate.${id}.${ending === "dark" ? "dark" : over.reason === "ruin" || over.win ? "lived" : "lost"}`)}</p></div></li>)}
            {g.roster.map((a, i) => <li key={a.id}><Portrait a={a} size={5} /><div><b>{a.name}</b><p className="prose">{fate(g, a, over.win, i)}</p></div></li>)}
            {gone.map((a) => <li key={a.id} className="dead"><Portrait a={a} turned={g.hollows.some((h) => h.id === a.id)} size={5} /><div><b>{a.name}</b><p className="prose">{fate(g, a, false)}</p></div></li>)}
          </ul>
        )}
        <p className="meta">{t("ui.day", { day: over.day })}. {t("end.stats", { ...g.totals })}</p>
      </div>
      <div className="vigil-foot"><Button onClick={() => setPage(page === "after" ? "chronicle" : "after")}>{t(page === "after" ? "end.story" : "ui.back")}</Button>{over.win && !year && ending !== "dark" && <Button look="ember" onClick={() => act(carryOn)}>{t("end.carryOn")}</Button>}<Button look={over.win && !year && ending !== "dark" ? "timber" : "ember"} onClick={toTitle}>{t("end.again")}</Button></div>
    </div>
  );
}
