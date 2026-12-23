import { COMPANY } from "../content/company";
import { FAVOR, POWER_IDS, POWERS, PRIZES, RING, RIVALS, type RivalId } from "../content/powers";
import { LONG_NIGHT } from "../content/world";
import { set, useStore } from "../game/store";
import { raw, t } from "../locale";
import { isCold, ladder, nextRing, prizeIn, yourPlace } from "../rules/outside";
import type { Game } from "../rules/types";
import { play } from "../audio/audio";
import { act } from "../game/store";
import { AGENT, HEARTHS } from "../content/guild";
import { agentCost, agentIn, hearthCost, hearths, known, relight, spy } from "../rules/lodge";
import { rankOf } from "../rules/company";
import { Button, Icon, Panel, Portrait, Tip, useKeys } from "./ui";

/** Who sends the work, and who else is after it. */
export function World() {
  const g = useStore().game!;
  const close = () => set({ panel: undefined });
  useKeys({ Escape: close });
  return (
    <Panel title={t("outside.title")} onClose={close} className="wood world" side={g.flags.after ? <Road g={g} /> : <p className="aside">{t("outside.last")}</p>}>
      <div className="two-sides">
        <Powers g={g} />
        <Ladder g={g} />
      </div>
    </Panel>
  );
}

/** Forty houses again, and a fire in as many of them as you have paid for. */
function Road({ g }: { g: Game }) {
  const lit = hearths(g);
  const cost = hearthCost(g);
  return (
    <div className="relight">
      <Tip content={<><b>{t("hearth.lit", { n: lit })}</b><span className="line">{t("hearth.tip", { n: HEARTHS.rep })}</span></>}>
        <span className="windows" tabIndex={0} role="img" aria-label={t("hearth.lit", { n: lit })}>{Array.from({ length: HEARTHS.all }, (_, i) => <i key={i} className={i < lit ? "on" : ""} />)}</span>
      </Tip>
      {cost !== undefined && <Button look="ember" sound={null} disabled={g.gold < cost} onClick={() => act(relight) && play("ignite")}>{t("hearth.light", { n: cost })}<Icon kind="gold" size={1.1} /></Button>}
    </div>
  );
}

function Powers({ g }: { g: Game }) {
  const says = (raw("outside.oswald") as string[])[POWER_IDS.some((p) => isCold(g, p)) ? 2 : POWER_IDS.filter((p) => g.favor[p] >= FAVOR.sends).length > 1 ? 1 : 0];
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
      {g.flags.lucan ? <div className="says"><Portrait a={COMPANY.lucan} size={3.9} /><p className="prose">{t(`outside.lucan.${place === 1 ? "first" : place < wolf ? "behind" : "ahead"}`)}</p></div> : <p className="meta">{t("outside.noLucan")}</p>}
      <ol className="ladder">
        {ladder(g).map((r) => (
          <li key={r.id} className={r.id === "you" ? "you" : ""}>
            <b>{r.place}</b>
            <span><strong>{r.id === "you" ? g.guild : t(`outside.rival.${r.id}.0`)}</strong><small>{r.id === "you" ? t("outside.you") : t(`outside.rival.${r.id}.1`)}</small></span>
            <span className="agent">{r.id !== "you" && (["look", "spoil"] as const).filter((how) => how === "spoil" || RIVALS[r.id as RivalId].team.length > 0).map((how) => (
              <Tip key={how} content={<><b>{t(`agent.${how}.0`)}</b><span className="line">{t(`agent.${how}.1`)}</span><small>{busy ? t("agent.wait", { n: busy }) : t("agent.odds", { n: AGENT.chance(rankOf(g, "kirel")), cost })}</small></>}>
                <button type="button" aria-label={t(`agent.${how}.0`)} disabled={busy > 0 || g.gold < cost || (how === "look" && known(g, r.id as RivalId))} onClick={() => act((x) => spy(x, r.id as RivalId, how)) && play("send")}><Icon kind={how === "look" ? "eye" : "m:dagger"} size={1.7} /></button>
              </Tip>))}</span>
            <i><Icon kind="rep" size={1.2} />{r.rep}</i>
          </li>
        ))}
      </ol>
      {(!!g.flags.after || g.day + prizeIn(g) < LONG_NIGHT) && <p className="hint">{t("outside.prize", { n: prizeIn(g), list: PRIZES.slice(0, 4).join(", ") })}</p>}
      {(!!g.flags.spy || !g.flags.agent) && <p className="hint">{t(g.flags.spy ? "agent.out" : "agent.hint")}</p>}
      <p className="hint ring">{open ? t("outside.ringNow") : next && next.day > g.day ? t("outside.ring", { n: next.day - g.day, rival: t(`outside.rival.${next.rival}.0`) }) : !g.flags.after && g.day > RING.at(-1)!.day ? t("outside.ringDone") : ""}</p>
    </section>
  );
}
