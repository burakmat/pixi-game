import { useEffect, useMemo, useState } from "react";
import { play } from "../audio/audio";
import { lastNightAgain, mayAgain, toTitle, useStore } from "../game/store";
import { raw, t } from "../locale";
import { ORRIN } from "../content/cast";
import { COMPANY } from "../content/company";
import { STAFF_IDS } from "../content/staff";
import { rankOf } from "../rules/company";
import { keeperOf, originOf } from "../rules/keeper";
import { isKeeper } from "../rules/people";
import type { Adventurer, Game } from "../rules/types";
import { Chronicle } from "./Book";
import { useVigil } from "./Tale";
import { pastGuilds } from "../rules/save";
import { Grave } from "../scenes/reveal";
import { stage } from "../scenes/stage";
import { GIFTS, giftMove } from "../content/gifts";
import { MOVES } from "../content/moves";
import { became } from "../rules/became";
import { cameBack } from "../rules/pleas";
import { becameOf, echoes, moveName } from "./say";
import { Button, first, Icon, Portrait, useKeys } from "./ui";

const ENDINGS = ["given", "risen", "shared", "loosed"] as const;
/** What became of them, in a line or two each. */
const fate = (g: Game, a: Adventurer, alive: boolean, i = 0) => {
  if (isKeeper(a)) return t(`story.fate.you.${g.over!.ending ?? (g.over!.reason === "ruin" ? "ruin" : "lost")}`);
  // Nobody died of this. They went, that is all.
  if (g.over!.reason === "ruin" && g.roster.includes(a)) return (raw("story.fate.left") as string[])[i % 6];
  if (g.hollows.some((h) => h.id === a.id)) return t("story.fate.walks");
  if (a.cast) return t(`cast.${a.cast}.${alive ? "epilogue" : "lost"}`);
  if (alive && a.look === ORRIN) return t("story.fate.orrin");
  return t(alive ? "story.fate.lived" : "story.fate.died");
};

/** And what of it was your doing. Of a night that was lost there is nobody left to tell that about the living. */
function Fate({ g, a, alive, dead, i }: { g: Game; a: Adventurer; alive: boolean; dead?: boolean; i?: number }) {
  const made = isKeeper(a) ? (g.over!.win ? t(`became.house.${originOf(g)}`) : "") : dead || g.over!.win ? becameOf(g, a, !dead) : "";
  // How their own story went, in their words, where there is room for it. Of one of the four nobody remembers anything.
  const how = alive && a.cast && a.ended && g.over!.win && g.over!.ending !== "risen" && became(g, a, true).length < 2 ? (raw(`after.${a.cast}`) as string[])[a.ended - 1] : undefined;
  const own = !!a.cast || a.look === ORRIN || isKeeper(a) || g.over!.reason === "ruin" || g.hollows.some((h) => h.id === a.id);
  return (
    <li className={dead ? "dead" : undefined}>
      <Portrait a={a} turned={!!dead && g.hollows.some((h) => h.id === a.id)} size={5} />
      <div><b>{a.name}</b>{(own || !made) && <p className="prose">{fate(g, a, alive, i)}</p>}{made && <p className={`prose ${own ? "made" : ""}`}>{made}</p>}{how && <p className="prose made">"{how}"</p>}</div>
    </li>
  );
}

/** What the year had been counted for. Nobody has said so until now, and now it is said in full, whoever won. */
function Came({ of: { gifts, harder, into } }: { of: NonNullable<Game["came"]> }) {
  return (
    <section className="came">
      <h3>{t("end.came.title")}</h3>
      <ul>{gifts.map((x) => (
        <li key={x.k} className={`s${x.s}`}>
          <Icon kind={`m:${MOVES[giftMove(x)].icon}`} size={2} />
          <div><b>{moveName(giftMove(x))}</b><p>{t(`end.came.${x.k}`)}</p></div>
          <span><b>{t(`end.came.strength.${x.s}`)}</b><small>{x.s === 2 ? x.n : t("end.came.of", { n: x.n, full: GIFTS[x.k].full })}</small></span>
        </li>))}
      </ul>
      {harder > 0 && <p>{t("end.came.other", { n: harder })}</p>}
      {!!into && <p>{t("end.came.into", { n: into })}</p>}
    </section>
  );
}

/** So that the arrows turn it as well as the wheel. */
const hold = (e: HTMLElement | null) => e?.focus();

/** The Vale again, as the last night left it. Then the people, one by one. */
export function End() {
  const g = useStore().game!;
  const over = g.over!;
  const ending = over.ending;
  const [page, setPage] = useState<"tell" | "after" | "chronicle">("tell");
  useVigil({ k: ending ?? "lost" });
  useEffect(() => play(ending ? "good" : "boom"), []);
  const title = ending ? t(`story.end.${ending}.0`) : t(`end.${over.reason}Title`);
  const text = ending ? t(`story.end.${ending}.1`, { you: first(keeperOf(g).name) }) : t(`end.${over.reason}Text`);
  // The one who is not there for it is shown where they are.
  const [stone, setStone] = useState(false);
  useEffect(() => {
    if (!stone) return;
    const s = new Grave("morning", keeperOf(g), first(keeperOf(g).name));
    stage.show(s);
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, [stone]);
  const [head, ...rest] = text.split("\n\n");
  const parts = [[head, ...(ending ? echoes(g, ending) : [])].join(" "), ...rest];
  const after = () => { play("page"); if (ending === "given" && !stone) setStone(true); else setPage("after"); };
  const unseen = useMemo(() => { const seen = pastGuilds().map((p) => p.ending); return over.win ? ENDINGS.filter((k) => k !== ending && !seen.includes(k)) : []; }, []);
  useKeys({ " ": () => page === "tell" && after(), Enter: () => page === "tell" && after() }, page === "tell");
  const gone = g.fallen.filter((f) => f.cause !== "left" && f.day > 0).map((f) => f.who);
  // A friend whose life did not turn on how it ended has one line for every morning.
  const friend = (id: string) => {
    const of = raw(`companyFate.${id}`) as Record<string, string>;
    return over.reason === "ruin" ? of.ruin : !over.win ? of.lost : of[ending!] ?? of.lived;
  };
  if (page === "tell") return (
    <div key={String(stone)} className={`vigil finale f-${ending ?? "lost"} ${stone ? "stone" : ""}`} role="dialog" aria-modal="true" aria-label={title} onClick={after}>
      <div className="telling-line">{!stone && <h2>{title}</h2>}{(ending !== "given" ? parts : parts.slice(+stone, 1 + +stone)).map((p) => <p key={p} className="prose">{p}</p>)}</div>
      <div className="vigil-foot"><span /><Button sound={null} autoFocus onClick={(e) => { e.stopPropagation(); after(); }}>{t("ui.continueBtn")}</Button></div>
    </div>
  );
  return (
    <div className="vigil aftermath" role="dialog" aria-modal="true" aria-label={t("story.epilogue")}>
      <div className="letter scroll" tabIndex={0} key={page} ref={hold}>
        <h2>{page === "after" ? t("story.epilogue") : t("ui.tab.chronicle")}</h2>
        {page === "chronicle" ? <Chronicle g={g} /> : (
          <ul className="fates">
            {STAFF_IDS.filter((id) => rankOf(g, id)).map((id) => <li key={id}><Portrait a={COMPANY[id]} size={5} /><div><b>{COMPANY[id].name}</b><p className="prose">{friend(id)}</p></div></li>)}
            {g.roster.filter((a) => !isKeeper(a)).map((a, i) => <Fate key={a.id} g={g} a={a} alive={over.win} i={i} />)}
            {over.reason !== "ruin" && cameBack(g).map((a) => <Fate key={a.id} g={g} a={a} alive={over.win} />)}
            {gone.map((a) => <Fate key={a.id} g={g} a={a} alive={false} dead />)}
            {/* You come last, whatever became of you. */}
            <Fate g={g} a={keeperOf(g)} alive={over.win} />
          </ul>
        )}
        {page === "after" && g.came && <Came of={g.came} />}
        {page === "after" && unseen.length > 0 && <div className="unseen">{unseen.map((k) => <p key={k} className="prose">{t(`story.unseen.${k}`)}</p>)}</div>}
        <p className="meta">{t("ui.day", { day: over.day })}. {t("end.stats", { ...g.totals })}</p>
      </div>
      <div className="vigil-foot"><Button onClick={() => setPage(page === "after" ? "chronicle" : "after")}>{t(page === "after" ? "end.story" : "ui.back")}</Button>{mayAgain(g) && <Button look={over.win ? "timber" : "ember"} onClick={lastNightAgain}>{t("story.again")}</Button>}<Button look={over.win ? "ember" : "timber"} onClick={toTitle}>{t("end.again")}</Button></div>
    </div>
  );
}
