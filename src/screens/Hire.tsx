import { useRef, useState } from "react";
import { play } from "../audio/audio";
import { act, getState, set, useStore } from "../game/store";
import { t } from "../locale";
import { askingPrice, hire, rosterCap } from "../rules/guild";
import { unpackFace } from "../pixel/face";
import { others } from "../rules/keeper";
import { derive, isKeeper, levelOf, wageOf } from "../rules/people";
import type { Adventurer } from "../rules/types";
import { Button, first, Gifts, Icon, Panel, Portrait, Tip, Trait, useKeys, what } from "./ui";

export const story = (a: Adventurer) => (isKeeper(a) ? t(`origin.${unpackFace(a.look).origin}.was`) : a.cast ? t(`cast.${a.cast}.story`) : t(`ui.stranger.${Math.abs(a.look) % 4}`));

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
    if (performance.now() - last.current < 600) return;
    last.current = performance.now();
    if (!act((x) => hire(x, a.id))) return;
    play("coin");
    // The first one closes the bar behind them: there is something to be told.
    if (getState().game!.pending.length) return close();
    setHired(a);
  };
  const [id, setId] = useState(s.focus);
  const a = g.candidates.find((x) => x.id === id) ?? g.candidates[0];
  const look = (to: string) => { if (to !== a?.id) { play("click"); setId(to); setHired(undefined); } };
  const cost = a ? askingPrice(g, a) : 0;
  const d = a && derive(a);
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
            <figure className="stand"><Portrait a={a} size={17} /></figure>
            <div className="tells">
              <h3>{a.name}</h3>
              <p className="meta"><Tip content={t(`clsText.${a.cls}`)}><span tabIndex={0}>{t("ui.whoIs", { race: t(`race.${a.race}`), cls: t(`cls.${a.cls}`).toLowerCase(), n: levelOf(a) })}, {t("ui.fightLine", { hp: d.hp, atk: d.atk, move: d.move })}</span></Tip></p>
              <p className="prose">{story(a)}</p>
              <Gifts a={a} />
              <div className="row spread-out">
                <div className="traits">{a.traits.map((x) => <Trait key={x} k={x} />)}</div>
                <span className="meta">{t("ui.aNight", { n: wageOf(a) })}</span>
                <Button look="ember" sound={null} disabled={full || g.gold < cost} onClick={() => take(a)}>{cost ? <>{t("ui.hireFor", { n: cost })}<Icon kind="gold" size={1.2} /></> : t("ui.marraPays")}</Button>
              </div>
            </div>
          </article>
        </div>
      )}
      <p className={`foot ${said ? "prose" : ""}`}>{said ?? (full ? t("ui.full") : t("ui.newFaces", { n: 4 - (g.day % 4) }))}</p>
    </Panel>
  );
}
