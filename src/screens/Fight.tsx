import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { play } from "../audio/audio";
import { act, concludeBattle, useStore } from "../game/store";
import { raw, t } from "../locale";
import type { CastText } from "../locale/cast/types";
import { heroicReady, ordersLeft, PERFECT_TICKS, startBattle, type Fighter, type OrderId } from "../rules/battle";
import { partyOf } from "../rules/events";
import { setRow } from "../rules/guild";
import { setupFor } from "../rules/quests";
import { isOpen } from "../rules/story";
import type { Adventurer } from "../rules/types";
import { BattleScene } from "../scenes/battle";
import { stage } from "../scenes/stage";
import { questName } from "./Board";
import { Button, first, Icon, moveOf, Portrait, Tip, useKeys } from "./ui";

const keep = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* fine */ } };
const kept = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const SPEED = "last-hearth.speed";
const AUTO = "last-hearth.auto";
const LEARNED = "last-hearth.learned";
const ORDER_KEYS = { mend: "q", smite: "w", ward: "e" } as const;
type Lesson = "windup" | "heroic" | "mend" | "focus";

export function Fight({ questId }: { questId: string }) {
  const g = useRef(useStore().game!).current;
  const q = g.active.find((x) => x.id === questId)!;
  const party = partyOf(g, q);
  const people = useRef([...g.roster, ...g.hollows]).current;
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  const [begun, setBegun] = useState(false);
  const [staged, setStaged] = useState(true);
  const [paused, setPaused] = useState(false);
  const [aim, setAim] = useState<OrderId>();
  const [speed, setSpeed] = useState(() => Number(kept(SPEED)) || 1);
  const [auto, setAuto] = useState(() => kept(AUTO) === "1");
  const [cut, setCut] = useState<{ a: Adventurer; move: string; key: number; again: boolean }>();
  const [line, setLine] = useState<{ who: string; text: string; key: number }>();
  const [cry, setCry] = useState<{ x: number; y: number; text: string; key: number }>();
  const [learned, setLearned] = useState<Lesson[]>(() => JSON.parse(kept(LEARNED) ?? "[]") as Lesson[]);
  const battle = useMemo(() => startBattle(setupFor(g, q, party)), []);
  const scene = useRef<BattleScene>(undefined);
  const done = useRef(false);
  const shownOff = useRef(new Set<string>());
  const held = useRef(new Set<Lesson>());
  const learn = (l: Lesson) => {
    if (learned.includes(l)) return;
    const all = [...learned, l];
    keep(LEARNED, JSON.stringify(all));
    setLearned(all);
  };
  const finish = () => {
    if (done.current) return;
    done.current = true;
    concludeBattle(questId, battle);
  };
  const person = (id: number) => people.find((a) => a.id === battle.units.find((u) => u.id === id)?.who);
  const words = (a?: Adventurer) => (a?.cast ? (raw(`cast.${a.cast}`) as CastText) : undefined);
  useEffect(() => {
    const s = new BattleScene(battle, q.kind === "siege" || q.kind === "raid" ? "siege" : q.region, people, {
      tick: redraw,
      over: finish,
      pick: (id) => hit.current(id),
      heroic: (id) => {
        const a = person(id);
        if (a) setCut({ a, move: moveOf(a)[0], key: Math.random(), again: shownOff.current.has(a.id) });
        shownOff.current.add(id && a ? a.id : "");
      },
      phase: (id, left) => {
        const u = battle.units.find((x) => x.id === id)!;
        const said = raw(`story.phase.${u.who ? "hollow" : u.enemy}`) as string[] | undefined;
        if (said) setLine({ who: u.who ? u.name : t(`enemy.${u.enemy}`), text: said[Math.max(0, said.length - 1 - left)], key: Math.random() });
      },
      cry: (id, kind, at) => {
        const text = words(person(id))?.battle[kind === "start" ? 0 : 2];
        if (text) setCry({ x: (at.x / 384) * 100, y: (at.y / 216) * 100, text, key: Math.random() });
      },
    });
    scene.current = s;
    stage.show(s);
    if (import.meta.env.DEV) Object.assign(window, { fight: s });
    const boss = battle.units.find((u) => u.boss);
    if (boss) s.watch(boss.id, 1.7, 3900, 0.2);
    const x = setTimeout(() => setStaged(false), boss ? 3900 : 0);
    return () => { clearTimeout(x); if (stage.is(s)) stage.show(undefined); };
  }, []);
  useEffect(() => {
    if (!scene.current) return;
    scene.current.speed = speed;
    keep(SPEED, String(speed));
  }, [speed]);
  useEffect(() => { battle.auto = auto; keep(AUTO, auto ? "1" : "0"); }, [auto]);
  useEffect(() => { if (scene.current) scene.current.aiming = aim; }, [aim]);
  useEffect(() => { if (scene.current) scene.current.paused = paused; }, [paused]);
  useEffect(() => { if (cut) { const x = setTimeout(() => setCut(undefined), 1150 / speed); return () => clearTimeout(x); } }, [cut]);
  useEffect(() => { if (line) { const x = setTimeout(() => setLine(undefined), 3200); return () => clearTimeout(x); } }, [line]);
  useEffect(() => { if (cry) { const x = setTimeout(() => setCry(undefined), 2200); return () => clearTimeout(x); } }, [cry]);

  const left = ordersLeft(battle);
  const us = battle.units.filter((u) => u.side === 0);
  const foes = battle.units.filter((u) => u.side === 1 && u.hp > 0);
  const lines = !begun && isOpen(g, "rows");
  const go = () => {
    if (battle.over) return finish();
    if (begun) return void setPaused(!paused);
    play(q.kind === "hunt" || q.kind === "tale" ? "send" : "boom");
    setBegun(true);
    scene.current!.running = true;
    scene.current!.opening();
  };
  const order = (id: OrderId, target?: number) => {
    if (!begun || battle.over || left <= 0 || battle.recall !== undefined) return play("no");
    // The second press takes the obvious one: whoever is worst off, or whoever is about to strike.
    if (id !== "ward" && target === undefined) {
      if (aim !== id) return setAim(id);
      target = id === "mend" ? undefined : (foes.filter((u) => u.windup).sort((x, y) => x.windup!.left - y.windup!.left)[0]?.id ?? battle.focus);
    }
    if (id === "mend") learn("mend");
    else learn("windup");
    setAim(undefined);
    setPaused(false);
    scene.current!.order(id, target);
  };
  const heroic = (u?: Fighter) => {
    if (!begun || !u || !heroicReady(battle, u)) return play("no");
    learn("heroic");
    setAim(undefined);
    setPaused(false);
    scene.current!.heroic(u.id);
  };
  const target = (id: number) => {
    const u = battle.units.find((x) => x.id === id);
    if (!u) return;
    if (aim) return void (scene.current!.canAim(u) && order(aim, id));
    if (!begun) {
      if (!lines || u.side !== 0) return;
      const row = u.row === "front" ? "back" : "front";
      scene.current!.setRow(id, row);
      act((x) => setRow(x, u.who!, row));
      return redraw();
    }
    if (u.side === 1 && u.hp > 0) { learn("focus"); scene.current!.focus(id); }
    else heroic(u);
  };
  const hit = useRef(target);
  hit.current = target;
  const cycle = () => {
    if (!begun || !foes.length) return;
    const at = foes.findIndex((u) => u.id === battle.focus);
    learn("focus");
    scene.current!.focus(foes[(at + 1) % foes.length].id);
  };
  const skip = () => { play("click"); finish(); };
  const turn = () => setSpeed(speed === 1 ? 2 : speed === 2 ? 4 : 1);
  useKeys({
    " ": go, Enter: () => !begun && go(), q: () => order("mend"), w: () => order("smite"), e: () => order("ward"), r: () => begun && !battle.noRecall && scene.current!.recall(),
    ...Object.fromEntries(us.slice(0, 9).map((u, i) => [String(i + 1), () => (aim === "mend" ? order("mend", u.id) : heroic(u))])),
    Tab: cycle, a: () => setAuto(!auto), Escape: () => (aim ? setAim(undefined) : begun && go()), f: turn,
  });

  const coming = foes.find((u) => u.windup);
  const ready = us.find((u) => heroicReady(battle, u));
  const lesson: Lesson | undefined = !begun || battle.over || aim ? undefined
    : ready && !auto && !learned.includes("heroic") ? "heroic"
    : coming && left > 0 && !learned.includes("windup") ? "windup"
    : left > 0 && !learned.includes("mend") && us.some((u) => u.hp > 0 && u.hp < u.maxHp * 0.42) ? "mend"
    : battle.tick > 60 && foes.length > 1 && learned.includes("heroic") && !learned.includes("focus") && battle.focus === undefined ? "focus" : undefined;
  const teach = lesson && t(`coach.${lesson}`, { name: first((lesson === "windup" ? (coming!.who ? coming!.name : t(`enemy.${coming!.enemy}`)) : ready?.name) ?? ""), n: ready ? us.indexOf(ready) + 1 : "" });
  // The first time something matters, the fight holds its breath until it has been read.
  useEffect(() => {
    if (!lesson || lesson === "focus" || held.current.has(lesson)) return;
    held.current.add(lesson);
    setPaused(true);
  }, [lesson]);
  const boss = foes.find((u) => u.boss);
  const bossName = boss && (boss.who ? boss.name : t(`enemy.${boss.enemy}`));
  const intro = boss && !boss.who ? (raw(`story.boss.${boss.enemy}`) as string[] | undefined) : undefined;
  const turnNow = coming && coming.windup!.left <= PERFECT_TICKS;
  return (
    <div className={`fight ${aim ? `aim-${aim}` : ""} ${!begun && staged && intro ? "film" : ""}`}>
      <div className="fight-top">
        <div className="fight-name"><b>{questName(g, q)}</b>{battle.waves.length > 0 && <span>{t("ui.wavesLeft", { n: battle.waves.length })}</span>}</div>
        {boss && begun && <div className="boss-bar"><b>{bossName}</b><span><i style={{ transform: `scaleX(${boss.hp / boss.maxHp})` }} />{boss.phases.map((p, i) => <u key={i} style={{ left: `${p.at * 100}%` }} />)}</span></div>}
        <div className="row">
          <Button onClick={() => setAuto(!auto)} title="A" aria-pressed={auto} className={auto ? "on" : ""}>{t("ui.auto")}</Button>
          <Button onClick={turn} title="F" aria-label={`${t("ui.speed")} ${speed}×`}>{speed}×</Button>
          {begun && <Button onClick={go} title={t("ui.space")} aria-pressed={paused}>{t(paused ? "ui.goOn" : "ui.pause")}</Button>}
          <Button onClick={skip} sound={null}>{t("ui.skip")}</Button>
        </div>
      </div>
      {!begun && (
        <div className={`face-off ${intro && staged ? "grand" : ""}`}>
          {intro && staged ? <><h2>{intro[0]}</h2><p className="under">{intro[1]}</p><p className="said">{intro[2]}</p></> : (
            <><h2>{intro?.[0] ?? questName(g, q)}</h2><p>{intro ? intro[1] : q.kind === "siege" ? t("ui.siegeOpen") : q.kind === "raid" ? t("ui.raidOpen") : t("ui.arrived", { region: t(`region.${q.region}`) })}</p></>
          )}
          <Button look="ember" sound={null} onClick={go} autoFocus>{t("ui.fight")}</Button>
          {lines && !(intro && staged) && <small className="lines">{t("ui.linesHint")}</small>}
        </div>
      )}
      {teach && !line && (!paused || held.current.has(lesson)) && <p className="coach" key={lesson}>{teach}{paused && <small>{t("ui.heldFor")}</small>}</p>}
      {aim && <p className="aim-text">{t(aim === "mend" ? "ui.aimMend" : "ui.aimSmite")}</p>}
      {paused && !aim && !teach && <p className="aim-text">{t("ui.paused")}</p>}
      {cry && !cut && <p key={cry.key} className="bubble cry" style={{ left: `${cry.x}%`, top: `${cry.y}%` }}>{cry.text}</p>}
      {line && <div key={line.key} className="boss-line"><b>{line.who}</b><p className="prose">{line.text}</p></div>}
      {cut && (
        <div key={cut.key} className={`cut-in ${cut.again ? "again" : ""}`} aria-live="polite" style={{ animationDuration: `${1.1 / speed}s` }}>
          <Portrait a={cut.a} size={cut.again ? 5 : 13} />
          <div><b>{cut.move}</b><span>{words(cut.a)?.battle[1]}</span></div>
        </div>
      )}
      <div className="fight-bottom">
        <div className="fighters">
          {us.map((u, i) => {
            const a = people.find((x) => x.id === u.who)!;
            const pct = u.hp / u.maxHp;
            const hot = heroicReady(battle, u);
            const [move, does] = moveOf(a);
            return (
              <Tip key={u.id} content={<><b>{move}</b><br />{does}<br /><small>{t("ui.heroicTip", { key: i + 1 })}</small></>}>
                <button type="button" className={`fighter ${u.hp <= 0 ? "out" : pct < 0.3 ? "low" : ""} ${hot ? "hot" : ""}`} disabled={u.hp <= 0} aria-label={`${u.name} ${Math.round(pct * 100)}%${hot ? `, ${move}` : ""}`} onClick={() => (aim === "mend" ? order("mend", u.id) : begun ? heroic(u) : target(u.id))}>
                  <Portrait a={{ ...a, wounds: (1 - pct) * 100 }} size={3.6} />
                  <span><b><kbd>{i + 1}</kbd>{hot ? move : first(u.name)}</b>
                    <span className="bar hp"><i style={{ transform: `scaleX(${pct})` }} />{u.shield > 0 && <u style={{ transform: `scaleX(${Math.min(1, u.shield / u.maxHp)})` }} />}</span>
                    <span className="bar valor"><i style={{ transform: `scaleX(${Math.min(1, u.valor / 100)})` }} /></span>
                  </span>
                </button>
              </Tip>
            );
          })}
        </div>
        <div className={`orders ${lesson === "mend" || lesson === "windup" ? "teach" : ""}`}>
          <div className="ember-count" aria-label={`${t("ui.embers")}: ${left}`}>{Array.from({ length: Math.max(battle.embers + battle.freeOrders, left) }, (_, i) => <Icon key={i} kind={i < left ? "ember" : "emberOut"} size={1.5} />)}</div>
          <div className="row">
            {(["mend", "smite", "ward"] as const).map((o) => {
              const [name, text] = raw(`order.${o}`) as string[];
              return <Tip key={o} content={<><b>{name}</b><br />{text}<br /><small>{t("ui.costsEmber", { key: ORDER_KEYS[o].toUpperCase() })}</small></>}><button type="button" className={`order ${aim === o ? "on" : ""} ${o === "ward" && turnNow && left > 0 ? "now" : ""}`} disabled={!begun || left <= 0 || !!battle.over} onClick={() => order(o)}><kbd>{ORDER_KEYS[o].toUpperCase()}</kbd><Icon kind={o} size={2.6} /><span>{name}</span></button></Tip>;
            })}
            {!battle.noRecall && <Tip content={(raw("order.recall") as string[])[1]}><button type="button" className="order recall" disabled={!begun || battle.recall !== undefined || !!battle.over} onClick={() => scene.current!.recall()}><kbd>R</kbd><Icon kind="recall" size={2.6} /><span>{t("ui.recall")}</span></button></Tip>}
          </div>
        </div>
      </div>
    </div>
  );
}
