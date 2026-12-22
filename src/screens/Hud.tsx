import { useState } from "react";
import { play } from "../audio/audio";
import { BOSSES, LONG_NIGHT } from "../content/world";
import { set, sleep, useStore, type Panel as PanelId } from "../game/store";
import { t } from "../locale";
import { canEndDay, payroll, TITHE_EVERY, UNPAID_LIMIT } from "../rules/days";
import { emberMax, guildLevel, REP_LEVELS, rosterCap } from "../rules/guild";
import { hireCost, openSkillTier, wageOf } from "../rules/people";
import type { Game } from "../rules/types";
import { Button, first, Icon, Tip, useKeys } from "./ui";

function goal(g: Game): string | undefined {
  const home = g.roster.filter((a) => !a.questId);
  if (g.day <= 3 && g.roster.length < 4 && g.candidates.some((c) => hireCost(c) <= g.gold)) return t("goal.hire");
  if (g.day <= 3 && !g.active.length && !g.totals.quests && !g.totals.lost) return t("goal.send");
  if (g.day <= 4 && g.active.length && g.board.length && home.length < 2) return t("goal.end");
  const eager = home.find((a) => a.points >= 3 || openSkillTier(a) !== undefined);
  if (eager && g.day <= 20) return t("goal.learn", { name: first(eager.name) });
  if (g.day >= 3 && g.day <= 14 && Object.values(g.rooms).every((r) => !r) && g.gold > 200) return t("goal.build");
  if (home.length >= 3 && g.board.length) return t("ui.idle", { n: home.length });
  return undefined;
}

/** Thirty-six nights as a taper burning down. */
function Candle({ g }: { g: Game }) {
  const at = (day: number) => `${((day - 1) / (LONG_NIGHT - 1)) * 100}%`;
  return (
    <div className="candle" role="img" aria-label={t("ui.nights", { n: Math.max(0, LONG_NIGHT - g.day) })}>
      <div className="wax" style={{ left: at(g.day) }} />
      <div className="flame" style={{ left: at(g.day) }} />
      {Object.entries(BOSSES).map(([k, b]) => {
        const done = g.bosses.includes(k);
        const known = g.day >= b.day;
        return (
          <Tip key={k} className="notch" content={known ? `${t(`enemy.${k}`)}${done ? `, ${t("ui.beaten")}` : ""}` : t("ui.something", { day: b.day })}>
            <span className={done ? "done" : known ? "here" : ""} style={{ left: at(b.day) }}><Icon kind="skull" size={1.5} /></span>
          </Tip>
        );
      })}
      <Tip className="notch" content={t("ui.longNight")}><span className="last" style={{ left: "100%" }}><Icon kind="moon" size={2.1} /></span></Tip>
    </div>
  );
}

export function Hud({ busy }: { busy: boolean }) {
  const { game, dawn, night } = useStore();
  const g = game!;
  const [sure, setSure] = useState(false);
  const wages = payroll(g);
  const short = wages - g.gold;
  const siege = g.board.some((q) => q.kind === "siege");
  const level = guildLevel(g);
  const open = (panel: PanelId) => { play(panel === "book" ? "page" : "click"); set({ panel, focus: undefined }); };
  const end = () => {
    if (siege) return open("board");
    if (!canEndDay(g) || night) return play("no");
    if (short > 0 && !sure) { play("no"); return setSure(true); }
    setSure(false);
    sleep();
  };
  useKeys({ " ": end, q: () => open("board"), h: () => open("bar"), b: () => open("book"), r: () => open("hall"), Escape: () => open("settings") }, !busy && !night);
  const tip = goal(g);
  const news = g.roster.some((a) => a.points >= 3 || openSkillTier(a) !== undefined);
  const nextTithe = TITHE_EVERY - (g.day % TITHE_EVERY);
  return (
    <div className={`hud ${night ? "night" : ""}`} inert={busy || night}>
      <div className="top">
        <div className="day"><b>{t("ui.day", { day: g.day })}</b><span>{g.day >= LONG_NIGHT ? t("ui.tonight") : t("ui.nights", { n: LONG_NIGHT - g.day })}</span></div>
        <Candle g={g} />
        <div className="purse">
          <Tip content={<>{t("ui.wagesTip", { n: wages })}<br />{t("ui.tithe", { n: nextTithe })}</>}>
            <span className={`coin ${short > 0 ? "short" : ""}`} tabIndex={0}><Icon kind="gold" /><b key={g.gold}>{g.gold}</b><small>−{wages}</small></span>
          </Tip>
          <Tip content={t("ui.emberTip")}>
            <span className="embers" tabIndex={0} aria-label={`${t("ui.embers")}: ${g.embers} / ${emberMax(g)}`}>{Array.from({ length: emberMax(g) }, (_, i) => <Icon key={i} kind={i < g.embers ? "ember" : "emberOut"} size={1.35} />)}</span>
          </Tip>
          <Tip content={<>{t("ui.guildLevel", { n: level })}<br />{level < REP_LEVELS.length ? t("ui.nextLevel", { n: REP_LEVELS[level] - g.rep }) : t("ui.topLevel")}</>}>
            <span className="coin" tabIndex={0}><Icon kind="rep" /><b>{g.rep}</b></span>
          </Tip>
        </div>
      </div>

      {dawn && !busy && <Dawn />}
      <button type="button" className="spot spot-board" onClick={() => open("board")}><span>{t("ui.board")}</span></button>
      <button type="button" className="spot spot-bar" onClick={() => open("bar")}><span>{t("ui.bar")}</span></button>
      <button type="button" className="spot spot-book" onClick={() => open("book")}><span>{t("ui.book")}</span></button>
      <button type="button" className="spot spot-fire" onClick={() => open("hall")}><span>{t("ui.hall")}</span></button>

      <div className="bottom">
        <nav>
          <Button onClick={() => open("board")} title="Q"><Icon kind="board" /><span>{t("ui.board")}</span>{g.board.length > 0 && <em>{g.board.length}</em>}</Button>
          <Button onClick={() => open("bar")} title="H"><Icon kind="bar" /><span>{t("ui.bar")}</span>{g.candidates.length > 0 && g.roster.length < rosterCap(g) && <em>{g.candidates.length}</em>}</Button>
          <Button sound="page" onClick={() => open("book")} title="B"><Icon kind="book" /><span>{t("ui.book")}</span>{news && <em className="hot">!</em>}</Button>
          <Button onClick={() => open("hall")} title="R"><Icon kind="hall" /><span>{t("ui.hall")}</span></Button>
          <Button onClick={() => open("settings")} title="Esc" className="cog" aria-label={t("ui.settings")}><span>{t("ui.settings")}</span></Button>
        </nav>
        <div className="note" aria-live="polite">
          {short > 0 && !siege ? <p className="warn">{t("ui.cantPay", { n: short, left: UNPAID_LIMIT - g.unpaid })}</p> : tip ? <p>{tip}</p> : null}
        </div>
        <Button look="ember" className="end" sound={null} onClick={end}>{siege ? t("ui.choose") : sure && short > 0 ? t("ui.endAnyway") : t("ui.endDay")}</Button>
      </div>
      <span className="sr" aria-live="polite">{t("ui.day", { day: g.day })}</span>
    </div>
  );
}

function Dawn() {
  const { game, dawn } = useStore();
  const g = game!;
  const d = dawn!;
  const away = g.active.length;
  return (
    <aside className="dawn" key={d.day} onAnimationEnd={(e) => e.animationName === "dawn-out" && set({ dawn: undefined })}>
      <b>{t("ui.day", { day: g.day })}</b>
      <span className={d.unpaid ? "bad" : ""}>{d.unpaid ? t("ui.unpaid", { left: UNPAID_LIMIT - g.unpaid }) : t("ui.paid", { n: d.wages })}</span>
      {d.tithe > 0 && <span className="good">{t("ui.tithed", { n: d.tithe })}</span>}
      {d.healed.length > 0 && <span className="good">{t("ui.healed", { names: d.healed.map(first).join(", ") })}</span>}
      {d.lost.map((r) => <span key={r} className="bad">{t("news.lost", { region: t(`region.${r}`) })}</span>)}
      {away > 0 && <span>{t("ui.away", { n: away })}</span>}
    </aside>
  );
}
export { wageOf };
