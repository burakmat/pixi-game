import { COMPANY } from "../content/company";
import { FAVOR, POWER_IDS, POWERS, prizeFor, RING, RIVALS, type RivalId } from "../content/powers";
import { BOSSES, LONG_NIGHT } from "../content/world";
import { set, useStore } from "../game/store";
import { low, raw, t } from "../locale";
import { monthOf } from "../content/guild";
import { isCold, ladder, nextRing, prizeIn, yourPlace } from "../rules/outside";
import type { Game } from "../rules/types";
import { play } from "../audio/audio";
import { act } from "../game/store";
import { AGENT, BEACONS } from "../content/guild";
import { agentCost, agentIn, atFire, beacons, hillOf, known, spy } from "../rules/lodge";
import { levelOf } from "../rules/people";
import { dimmed } from "../rules/quests";
import { rankOf } from "../rules/company";
import { isOpen } from "../rules/story";
import { Icon, Panel, Portrait, Tip, useKeys } from "./ui";

/** Who sends the work, and who else is after it. */
export function World() {
  const g = useStore().game!;
  const close = () => set({ panel: undefined });
  useKeys({ Escape: close });
  return (
    <Panel title={t("outside.title")} onClose={close} className="wood world" side={g.flags.beacons ? <Hills g={g} /> : <p className="aside">{t("outside.last")}</p>}>
      <div className="two-sides">
        <Powers g={g} />
        <Ladder g={g} />
      </div>
    </Panel>
  );
}

/** Once the stars begin to go: a fire on every hill that somebody has stood on. */
function Hills({ g }: { g: Game }) {
  const lit = beacons(g);
  const sat = g.roster.filter(atFire);
  return (
    <div className="relight">
      <Tip content={<><b>{t("beacons.title")}</b><span className="line">{t("beacons.tip")}</span></>}>
        <span className="hills" tabIndex={0} role="img" aria-label={t("beacons.lit", { n: lit })}>{Array.from({ length: BEACONS.all }, (_, i) => <i key={i} className={i < lit ? "on" : ""} />)}</span>
      </Tip>
      <div>
      <p>{t("beacons.lit", { n: lit })}</p>
      {lit > 0 && <Tip content={<>{t("beacons.worthTip")} {t("beacons.warm")}{sat.map((a) => { const { region, hill } = hillOf(a); return <span key={a.id} className="line"><b>{a.name}</b>, {low(t("ui.lv", { n: levelOf(a) }))}: {low(t(`hills.${region}.${hill}.0`))}</span>; })}</>}><p tabIndex={0}>{t("beacons.worth", { n: Math.round(dimmed(g)) })}</p></Tip>}
      </div>
    </div>
  );
}

function Powers({ g }: { g: Game }) {
  const cold = POWER_IDS.findIndex((p) => isCold(g, p));
  const says = (raw("outside.oswald") as string[])[g.seen.includes("greatTable") ? 5 : cold >= 0 ? 2 + cold : POWER_IDS.filter((p) => g.favor[p] >= FAVOR.sends).length > 1 ? 1 : 0];
  return (
    <section className="vellum">
      <h3>{t("outside.powers")}</h3>
      <div className="says"><Portrait a={COMPANY.oswald} size={3.9} /><p className="prose">{says}</p></div>
      <ul className="powers">
        {POWER_IDS.map((p) => {
          const n = Math.round(g.favor[p]);
          const [name, wants, sends, stands, cold] = raw(`outside.power.${p}`) as string[];
          return (
            <li key={p}>
              <Icon kind={POWERS[p].icon} size={2.8} />
              <div>
                <h4>{name}<span>{(raw("outside.ranks") as string[])[isCold(g, p) ? 0 : n < FAVOR.sends ? 1 : n < FAVOR.stands ? 2 : 3]}</span></h4>
                <p>{wants}</p>
                <div className={`favor ${isCold(g, p) ? "cold" : ""}`} role="img" aria-label={t("outside.favor", { n })}><i style={{ width: `${n}%` }} />{[FAVOR.cold, FAVOR.sends, FAVOR.stands].map((x) => <u key={x} style={{ left: `${x}%` }} />)}<b>{n}</b></div>
                <p className={`mark ${n >= FAVOR.sends ? "got" : ""}`}>{sends}</p>
                <p className={`mark ${n >= FAVOR.stands ? "got" : ""}`}>{stands}</p>
                {n < 35 && <p className="mark bad">{cold}</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Ladder({ g }: { g: Game }) {
  const place = yourPlace(g);
  const busy = agentIn(g);
  const cost = agentCost(g);
  const wolf = ladder(g).find((r) => r.id === "wolf")!.place;
  const next = nextRing(g);
  const open = g.board.some((q) => q.kind === "tourney");
  return (
    <section className="vellum">
      <h3>{t("outside.ladder")}</h3>
      {g.flags.lucan ? <div className="says"><Portrait a={COMPANY.lucan} size={3.9} /><p className="prose">{t(`outside.lucan.${g.seen.includes("lucanKneels") ? (g.flags.wolfsWord ? "stands" : "left") : g.day >= BOSSES.lucan.day ? "gone" : place === 1 ? "first" : place < wolf ? "behind" : "ahead"}`)}</p></div> : <p className="meta">{t("outside.noLucan")}</p>}
      <ol className="ladder">
        {ladder(g).map((r) => (
          <li key={r.id} className={r.id === "you" ? "you" : ""}>
            <b>{r.place}</b>
            <span><strong>{r.id === "you" ? g.guild : t(`outside.rival.${r.id}.0`)}</strong><small>{r.id === "you" ? t("outside.you") : t(`outside.rival.${r.id}.1`)}</small></span>
            <span className="agent">{r.id !== "you" && isOpen(g, "agents") && (["look", "spoil"] as const).filter((how) => how === "spoil" || (nextRing(g)?.rival === r.id && RIVALS[r.id as RivalId].team.length > 0)).map((how) => (
              <Tip key={how} content={<><b>{t(`agent.${how}.0`)}</b><span className="line">{t(`agent.${how}.1`)}</span><small>{busy ? t("agent.wait", { n: busy }) : t("agent.odds", { n: AGENT.chance(rankOf(g, "kirel")), cost })}</small></>}>
                <button type="button" aria-label={t(`agent.${how}.0`)} disabled={busy > 0 || g.gold < cost || (how === "look" && known(g, r.id as RivalId))} onClick={() => act((x) => spy(x, r.id as RivalId, how)) && play("send")}><Icon kind={how === "look" ? "eye" : "m:dagger"} size={1.7} /><span>{t(`agent.short.${how}`)}</span><small>{cost}<Icon kind="gold" size={0.9} /></small></button>
              </Tip>))}</span>
            <i><Icon kind="rep" size={1.2} />{r.rep}</i>
          </li>
        ))}
      </ol>
      {g.day + prizeIn(g) < LONG_NIGHT && <p className="hint">{t("outside.prize", { n: prizeIn(g), list: [1, 2, 3, 4].map((p) => prizeFor(p, monthOf(g.day + prizeIn(g)))).join(", ") })}</p>}
      {isOpen(g, "agents") && (!!busy || !g.flags.agent) && <p className="hint">{g.flags.spy ? t("agent.out") : busy ? t("agent.wait", { n: busy }) : t("agent.hint")}</p>}
      <p className="hint ring">{open ? t("outside.ringNow") : next && next.day > g.day ? t("outside.ring", { n: next.day - g.day, rival: t(`outside.rival.${next.rival}.0`) }) : g.day > RING.at(-1)!.day ? t("outside.ringDone") : ""}</p>
    </section>
  );
}
