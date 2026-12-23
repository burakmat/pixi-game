import { COMPANY } from "../content/company";
import { FAVOR, POWER_IDS, POWERS, PRIZES, RING } from "../content/powers";
import { LONG_NIGHT } from "../content/world";
import { set, useStore } from "../game/store";
import { raw, t } from "../locale";
import { isCold, ladder, nextRing, prizeIn, yourPlace } from "../rules/outside";
import type { Game } from "../rules/types";
import { Icon, Panel, Portrait, useKeys } from "./ui";

/** Who sends the work, and who else is after it. */
export function World() {
  const g = useStore().game!;
  const close = () => set({ panel: undefined });
  useKeys({ Escape: close });
  return (
    <Panel title={t("outside.title")} onClose={close} className="wood world" side={<p className="aside">{t("outside.last")}</p>}>
      <div className="two-sides">
        <Powers g={g} />
        <Ladder g={g} />
      </div>
    </Panel>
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
            <i><Icon kind="rep" size={1.2} />{r.rep}</i>
          </li>
        ))}
      </ol>
      {g.day + prizeIn(g) < LONG_NIGHT && <p className="hint">{t("outside.prize", { n: prizeIn(g), list: PRIZES.slice(0, 4).join(", ") })}</p>}
      <p className="hint">{open ? t("outside.ringNow") : next && next.day > g.day ? t("outside.ring", { n: next.day - g.day, rival: t(`outside.rival.${next.rival}.0`) }) : g.day > RING.at(-1)!.day ? t("outside.ringDone") : ""}</p>
    </section>
  );
}
