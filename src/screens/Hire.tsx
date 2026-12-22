import { useState } from "react";
import { play } from "../audio/audio";
import { act, set, useStore } from "../game/store";
import { list, t } from "../locale";
import { hire, rosterCap } from "../rules/guild";
import { derive, hireCost, levelOf, totalStats, wageOf } from "../rules/people";
import { STATS, type Adventurer } from "../rules/types";
import { Button, Doll, Icon, Panel, Tip, Trait, useKeys } from "./ui";

export const story = (a: Adventurer) => t("ui.story", { origin: list("origin")[Math.floor(a.origin / 100)], habit: list("epithet")[a.origin % 100] });

export function Hire() {
  const s = useStore();
  const g = s.game!;
  const [hired, setHired] = useState<string>();
  const close = () => set({ panel: undefined });
  useKeys({ Escape: close });
  const full = g.roster.length >= rosterCap(g);
  const take = (a: Adventurer) => {
    if (!act((x) => hire(x, a.id))) return;
    play("coin");
    setHired(a.name);
  };
  return (
    <Panel title={t("ui.barTitle")} onClose={close} className="wood hire" side={<p className="aside">{t("ui.beds", { n: g.roster.length, of: rosterCap(g) })}</p>}>
      <div className="cards">
        {g.candidates.map((a) => {
          const cost = hireCost(a);
          const d = derive(a);
          const stats = totalStats(a);
          return (
            <article key={a.id} className={`person vellum ${s.focus === a.id ? "focus" : ""}`}>
              <div className="stand"><Doll a={a} scale={0.125} /></div>
              <h3>{a.name}</h3>
              <p className="meta"><Tip content={t(`clsText.${a.cls}`)}><span tabIndex={0}>{t("ui.whoIs", { race: t(`race.${a.race}`), cls: t(`cls.${a.cls}`).toLowerCase(), n: levelOf(a) })}</span></Tip></p>
              <p className="prose">{story(a)}</p>
              <div className="traits">{a.traits.map((x) => <Trait key={x} k={x} />)}</div>
              <dl className="stats">{STATS.map((k) => <Tip key={k} content={<><b>{t(`stat.${k}`)}</b><br />{t(`statText.${k}`)}</>}><div tabIndex={0}><dt>{t(`stat.${k}`).slice(0, 3)}</dt><dd>{stats[k]}</dd></div></Tip>)}</dl>
              <p className="meta">{t("ui.fightLine", { hp: d.hp, dps: ((d.atk * 10) / d.interval).toFixed(0) })}</p>
              <Button look="ember" sound={null} disabled={full || g.gold < cost} onClick={() => take(a)}>{t("ui.hireFor", { n: cost })}<Icon kind="gold" size={1.2} /></Button>
              <small className="meta">{t("ui.aNight", { n: wageOf(a) })}</small>
            </article>
          );
        })}
        {!g.candidates.length && <p className="empty">{t("ui.barEmpty")}</p>}
      </div>
      <p className="foot">{hired ? t("news.joined", { name: hired }) : full ? t("ui.full") : t("ui.newFaces", { n: 4 - (g.day % 4) })}</p>
    </Panel>
  );
}
