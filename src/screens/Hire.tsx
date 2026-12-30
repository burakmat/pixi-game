import { useEffect, useRef, useState } from "react";
import { play } from "../audio/audio";
import { act, getState, set, useStore } from "../game/store";
import { low, t } from "../locale";
import { guess, rankOf, seek, seeking, vouches } from "../rules/company";
import { ORRIN } from "../content/cast";
import { TRAITS } from "../content/people";
import { CLASSES, type Adventurer } from "../rules/types";
import { askingPrice, hire, rosterCap } from "../rules/guild";
import { unpackFace } from "../pixel/face";
import { others } from "../rules/keeper";
import { derive, isKeeper, levelOf, wageOf } from "../rules/people";
import { isOpen } from "../rules/story";
import { first, Gifts, Panel, Pay, Portrait, Tip, Trait, useKeys, what } from "./ui";

export const story = (a: Adventurer) => (isKeeper(a) ? t(`origin.${unpackFace(a.look).origin}.was`) : a.cast ? t(`cast.${a.cast}.story`) : a.look === ORRIN ? t("ui.orrin") : t(`ui.stranger.${Math.abs(a.look) % 4}`));

export function Hire() {
  const s = useStore();
  const g = s.game!;
  const [hired, setHired] = useState<Adventurer>();
  const close = () => set({ panel: undefined });
  useKeys({ Escape: close });
  const full = others(g).length >= rosterCap(g);
  const last = useRef(0);
  const take = (a: Adventurer) => {
    // A double click is one decision.
    if (s.hush || performance.now() - last.current < 600) return;
    last.current = performance.now();
    set({ hush: true });
    const done = act((x) => hire(x, a.id));
    // After the first one there is something to be told, but they say their own word first.
    if (!getState().game!.pending.length) set({ hush: false });
    if (!done) return;
    play("coin");
    setHired(a);
  };
  useEffect(() => {
    if (!s.hush) return;
    const after = setTimeout(close, 3400);
    return () => { clearTimeout(after); set({ hush: false }); };
  }, [s.hush]);
  const [id, setId] = useState(s.focus);
  const a = g.candidates.find((x) => x.id === id) ?? g.candidates[0];
  const look = (to: string) => { if (to !== a?.id) { play("click"); setId(to); if (!s.hush) setHired(undefined); } };
  const cost = a ? askingPrice(g, a) : 0;
  const d = a && derive(a);
  // Kirel tells you what he can see from where he sits.
  const about = (k: string, n: number) => { const [lo, hi] = guess(g, a!, k, n); return lo === hi ? `${lo}` : `${lo}-${hi}`; };
  const known = (x: string) => vouches(g) || TRAITS[x].good;
  const wanted = seeking(g);
  const said = hired && (hired.cast ? `${first(hired.name)}: ${t(`cast.${hired.cast}.arrive`)}` : t("news.joined", { name: hired.name }));
  return (
    <Panel title={t("ui.barTitle")} onClose={close} className="wood hire" side={<p className="aside">{t("ui.beds", { n: others(g).length, of: rosterCap(g) })}</p>}>
      {!a || !d ? <p className="empty">{said ?? t("ui.barEmpty")}</p> : (
        <div className="stranger">
          <ul className="stools">
            {g.candidates.map((x) => (
              <li key={x.id}><button type="button" className={x.id === a.id ? "on" : ""} data-first={x.id === a.id || undefined} onFocus={() => look(x.id)} onClick={() => look(x.id)}>
                <Portrait a={x} size={4.6} /><span><b>{x.name}</b><small>{what(x)}</small></span>
              </button></li>
            ))}
          </ul>
          <article key={a.id} className="person vellum">
            <figure className="stand"><Portrait a={a} size={15.5} /></figure>
            <div className="tells">
              <h3>{a.name}</h3>
              <p className="meta"><Tip content={t(`clsText.${a.cls}`)}><span tabIndex={0}>{t("ui.whoIs", { race: t(`race.${a.race}`), cls: low(t(`cls.${a.cls}`)), n: levelOf(a) })}, {t("ui.fightLine", { hp: about("hp", d.hp), atk: about("atk", d.atk), move: d.move })}</span></Tip>{rankOf(g, "kirel") < 4 && isOpen(g, "board") && <em className="kirel">{t("staff.guess")}</em>}</p>
              <div className="tale">
              <p className="prose">{a.back ? `${t("passed.back", { who: first(a.name) })} ${story(a)}` : a.from ? t("agent.over", { rival: t(`outside.rival.${a.from}.0`) }) : story(a)}</p>
              <Gifts a={a} />
              </div>
              <div className="row spread-out">
                <div className="traits">{a.traits.filter(known).map((x) => <Trait key={x} k={x} />)}{a.traits.some((x) => !known(x)) && <Tip content={t("staff.hidden")}><span className="trait unknown" tabIndex={0}>?</span></Tip>}</div>
                <span className="ask">{t("ui.aNight", { n: wageOf(a) })}{full && <small className="warn">{t("ui.full")}</small>}</span>
                <Pay look="ember" n={cost} have={g.gold} disabled={full || s.hush || g.gold < cost} onClick={() => take(a)}>{cost ? t("ui.hireFor", { n: cost }) : t("ui.kirelPays")}</Pay>
              </div>
            </div>
          </article>
        </div>
      )}
      {vouches(g) && (
        <div className="seek" role="group" aria-label={t("staff.seek")}>
          <span>{wanted ? t("staff.seekOn", { cls: low(t(`cls.${wanted}`)), n: 4 - (g.day % 4) }) : t("staff.seek")}</span>
          {CLASSES.map((c) => <button key={c} type="button" className={wanted === c ? "on" : ""} aria-pressed={wanted === c} onClick={() => act((x) => seek(x, c)) && play("click")}>{t(`cls.${c}`)}</button>)}
        </div>
      )}
      {(said || !vouches(g)) && <p className={`foot ${said ? "prose" : ""}`}>{said ?? t("ui.newFaces", { n: 4 - (g.day % 4) })}</p>}
    </Panel>
  );
}
