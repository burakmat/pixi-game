import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { play } from "../audio/audio";
import { concludeBattle, useStore } from "../game/store";
import { raw, t } from "../locale";
import { ordersLeft, startBattle, type OrderId } from "../rules/battle";
import { partyOf } from "../rules/events";
import { setupFor } from "../rules/quests";
import { BattleScene } from "../scenes/battle";
import { stage } from "../scenes/stage";
import { questName } from "./Board";
import { Button, first, Icon, Portrait, Tip, useKeys } from "./ui";

const SPEED = "last-hearth.speed";
export function Fight({ questId }: { questId: string }) {
  const g = useRef(useStore().game!).current;
  const q = g.active.find((x) => x.id === questId)!;
  const party = partyOf(g, q);
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  const [begun, setBegun] = useState(false);
  const [aim, setAim] = useState<OrderId>();
  const [speed, setSpeed] = useState(() => Number(localStorage.getItem(SPEED)) || 1);
  const battle = useMemo(() => startBattle(setupFor(g, q, party)), []);
  const scene = useRef<BattleScene>(undefined);
  const done = useRef(false);
  const finish = () => {
    if (done.current) return;
    done.current = true;
    concludeBattle(questId, battle);
  };
  useEffect(() => {
    const people = [...g.roster, ...g.hollows];
    const s = new BattleScene(battle, q.kind === "siege" ? "siege" : q.region, people, {
      tick: redraw,
      over: finish,
      pick: (id) => hit.current(id),
    });
    scene.current = s;
    stage.show(s);
    if (import.meta.env.DEV) Object.assign(window, { fight: s });
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, []);
  useEffect(() => {
    if (!scene.current) return;
    scene.current.speed = speed;
    try { localStorage.setItem(SPEED, String(speed)); } catch { /* fine */ }
  }, [speed]);
  useEffect(() => { if (scene.current) scene.current.aiming = aim; }, [aim]);

  const left = ordersLeft(battle);
  const go = () => {
    if (begun) return;
    play(q.kind === "hunt" ? "send" : "boom");
    setBegun(true);
    scene.current!.running = true;
  };
  const order = (id: OrderId, target?: number) => {
    if (!begun || battle.over || left <= 0 || battle.recall !== undefined) return play("no");
    if (id !== "ward" && target === undefined) return setAim(aim === id ? undefined : id);
    setAim(undefined);
    scene.current!.order(id, target);
  };
  const target = (id: number) => {
    const u = battle.units.find((x) => x.id === id);
    if (aim && u && scene.current!.canAim(u)) order(aim, id);
  };
  const hit = useRef(target);
  hit.current = target;
  const skip = () => { play("click"); finish(); };
  const turn = () => setSpeed(speed === 1 ? 2 : speed === 2 ? 4 : 1);
  useKeys({ " ": go, Enter: go, "1": () => order("mend"), "2": () => order("smite"), "3": () => order("ward"), Escape: () => setAim(undefined), f: turn });
  const hurt = begun && left > 0 && !battle.over && !battle.spent && battle.units.some((u) => u.side === 0 && u.hp > 0 && u.hp < u.maxHp * 0.45);
  const teach = hurt && g.totals.quests + g.totals.lost < 3 && !aim;
  const us = battle.units.filter((u) => u.side === 0);
  const foes = battle.units.filter((u) => u.side === 1 && u.hp > 0);
  const boss = foes.find((u) => u.boss);
  const bossName = boss && (boss.who ? boss.name : t(`enemy.${boss.enemy}`));
  return (
    <div className={`fight ${aim ? `aim-${aim}` : ""}`}>
      <div className="fight-top">
        <div className="fight-name"><b>{questName(g, q)}</b>{battle.waves.length > 0 && <span>{t("ui.wavesLeft", { n: battle.waves.length })}</span>}</div>
        {boss && begun && <div className="boss-bar"><b>{bossName}</b><span><i style={{ transform: `scaleX(${boss.hp / boss.maxHp})` }} /></span></div>}
        <div className="row">
          <Button onClick={turn} title="F" aria-label={`${t("ui.speed")} ${speed}×`}>{speed}×</Button>
          <Button onClick={skip} sound={null}>{t("ui.skip")}</Button>
        </div>
      </div>
      {!begun && (
        <div className="face-off">
          <h2>{questName(g, q)}</h2>
          <p>{q.kind === "siege" ? t("ui.siegeOpen") : t("ui.arrived", { region: t(`region.${q.region}`) })}</p>
          <Button look="ember" sound={null} onClick={go} autoFocus>{t("ui.fight")}</Button>
        </div>
      )}
      {aim && <p className="aim-text">{t(aim === "mend" ? "ui.aimMend" : "ui.aimSmite")}</p>}
      <div className="fight-bottom">
        <div className="fighters">
          {us.map((u) => {
            const a = party.find((x) => x.id === u.who)!;
            const pct = u.hp / u.maxHp;
            return (
              <button key={u.id} type="button" className={`fighter ${u.hp <= 0 ? "out" : pct < 0.3 ? "low" : ""}`} disabled={u.hp <= 0} aria-label={`${u.name} ${Math.round(pct * 100)}%`} onClick={() => (aim === "mend" ? order("mend", u.id) : undefined)}>
                <Portrait a={{ ...a, wounds: (1 - pct) * 100 }} size={3.6} />
                <span><b>{first(u.name)}</b>
                  <span className="bar hp"><i style={{ transform: `scaleX(${pct})` }} />{u.shield > 0 && <u style={{ transform: `scaleX(${Math.min(1, u.shield / u.maxHp)})` }} />}</span>
                  <span className="bar mana"><i style={{ transform: `scaleX(${Math.min(1, u.mana / 100)})` }} /></span>
                </span>
              </button>
            );
          })}
        </div>
        <div className={`orders ${teach ? "teach" : ""}`}>
          {teach && <p className="coach">{t("ui.coach")}</p>}
          <div className="ember-count" aria-label={`${t("ui.embers")}: ${left}`}>{Array.from({ length: Math.max(battle.embers + battle.freeOrders, left) }, (_, i) => <Icon key={i} kind={i < left ? "ember" : "emberOut"} size={1.5} />)}</div>
          <div className="row">
            {(["mend", "smite", "ward"] as const).map((o, i) => {
              const [name, text] = raw(`order.${o}`) as string[];
              return <Tip key={o} content={<><b>{name}</b><br />{text}<br /><small>{t("ui.costsEmber", { key: i + 1 })}</small></>}><button type="button" className={`order ${aim === o ? "on" : ""}`} disabled={!begun || left <= 0 || !!battle.over} onClick={() => order(o)}><Icon kind={o} size={2.6} /><span>{name}</span></button></Tip>;
            })}
            {!battle.noRecall && <Tip content={(raw("order.recall") as string[])[1]}><button type="button" className="order recall" disabled={!begun || battle.recall !== undefined || !!battle.over} onClick={() => scene.current!.recall()}><Icon kind="recall" size={2.6} /><span>{t("ui.recall")}</span></button></Tip>}
          </div>
        </div>
      </div>
    </div>
  );
}
