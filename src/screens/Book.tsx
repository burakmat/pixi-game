import { Fragment, useEffect, useState } from "react";
import { play } from "../audio/audio";
import { ITEMS } from "../content/items";
import { DEEP_LEVELS } from "../content/deep";
import { KNACK_AT, knacksFor } from "../content/knacks";
import { PATH_LEVEL, PATHS } from "../content/paths";
import { SKILL_LEVELS, SKILL_TREE } from "../content/people";
import { ANSWERS, CLUES, CLUES_NEEDED, RIGHT_ANSWER, TRAIL } from "../content/story";
import { act, getState, set, takeBack, useStore } from "../game/store";
import { list, low, raw, t } from "../locale";
import { canWear, cleanse, cleanseBy, deepen, dismiss, equip, learn, saleValue, sell, sellSpare, spare, spendPoint, takePath, tidy, turnedTonight, turnRound, TURN_LEVEL, mayTurn, unequip, untidy } from "../rules/guild";
import { bondOf, BOND_FRIEND, derive, isKeeper, LEVEL_XP, levelOf, maxHp, mayRaise, paired, openPath, openSkillTier, standing, totalStats, wageOf } from "../rules/people";
import { openDeep, turnsOf, undecided } from "../rules/kit";
import { canSit, others } from "../rules/keeper";
import { answer, hasClue, isOpen, legOf } from "../rules/story";
import { TRAINING } from "../content/guild";
import { mending } from "../rules/days";
import { atFire, callDown, DOWN, inYard, mayTrain, nightsOf, places, train } from "../rules/lodge";
import { LONG_NIGHT } from "../content/world";
import { rankOf } from "../rules/company";
import { kindOf, SLOTS, STATS, type Adventurer, type Game, type Item, type StatKey } from "../rules/types";
import { story } from "./Hire";
import { Bar, Button, Doll, face, first, Gifts, hpLeft, Icon, ItemDoes, ItemIcon, itemName, ItemText, KnackText, MoveText, Panel, PathText, Portrait, SkillText, Tip, trade, Trait, useKeys, what } from "./ui";
import { PLEAS } from "../content/pleas";
import { gave, keptBy } from "../rules/pleas";
import { modLines, moveName, moveTurn, sitNote, wordOf } from "./say";

type Side = "who" | "kit";
type Tab = "people" | "stash" | "fallen" | "chronicle" | "question";
export function Book() {
  const s = useStore();
  const g = s.game!;
  const [tab, setTab] = useState<Tab>("people");
  const [side, setSide] = useState<Side>("who");
  const [id, setId] = useState(s.focus && g.roster.some((a) => a.id === s.focus) ? s.focus : (others(g)[0] ?? g.roster[0])?.id);
  useEffect(() => { if (s.focus && g.roster.some((a) => a.id === s.focus)) setId(s.focus); }, [s.focus]);
  const a = g.roster.find((x) => x.id === id) ?? g.roster[0];
  const close = () => set({ panel: undefined, focus: undefined });
  const turn = (to: string) => { if (to !== a?.id) { play("page"); setId(to); } };
  useKeys({ Escape: close });
  return (
    <Panel title={t("ui.bookTitle", { guild: g.guild })} onClose={close} className="ledger" side={
      <div className="tabs" role="tablist">
        {(["people", "stash", "fallen", "chronicle", "question"] as const).filter((k) => k !== "question" || isOpen(g, k)).map((k) => <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => { play("page"); setTab(k); }}>{t(`ui.tab.${k}`)}{k === "stash" && g.stash.length > 0 ? ` (${g.stash.length})` : ""}</button>)}
      </div>
    }>
      {tab === "people" && a && (
        <div className="spread">
          <div className="page left">
            <ul className="roll">
              {g.roster.map((x) => (
                <li key={x.id}><button type="button" className={x.id === a.id ? "on" : ""} data-first={x.id === a.id || undefined} onFocus={() => turn(x.id)} onClick={() => turn(x.id)}>
                  <Portrait a={face(x)} size={3.4} />
                  <span><b>{x.name}</b>{isKeeper(x) ? <small>{t("ui.you")}</small> : <><small>{x.questId || x.train || x.wounds > maxHp(x) * 0.2 ? `${t("ui.lv", { n: levelOf(x) })}, ${low(t(`ui.doing.${doing(x)}`))}` : what(x)}</small><Bar kind="hp" n={hpLeft(x)} of={maxHp(x)} /><Bar kind="loyal" n={x.loyalty} label={`${t("ui.loyalty")} ${Math.round(x.loyalty)}`} /></>}</span>
                  {!isKeeper(x) && (x.points > 0 || undecided(x)) && <em className="hot">!</em>}
                </button></li>
              ))}
            </ul>
            {untidy(g) && <Tip content={t("ui.tidyTip")}><Button sound={null} onClick={() => act(tidy) && play("equip")}>{t("ui.tidy")}</Button></Tip>}
          </div>
          {isKeeper(a) ? <You g={g} a={a} /> : <Person key={a.id} g={g} a={a} side={side} onSide={setSide} />}
        </div>
      )}
      {tab === "stash" && <Stash g={g} />}
      {tab === "fallen" && <Fallen g={g} />}
      {tab === "question" && <Question g={g} />}
      {tab === "chronicle" && <div className="page wide scroll"><Chronicle g={g} /></div>}
    </Panel>
  );
}

/** Whom somebody is close to: the one beside them first, and then the others. */
function Bonds({ g, a }: { g: Game; a: Adventurer }) {
  const bonds = g.roster.filter((b) => b.id !== a.id).map((b) => ({ b, n: bondOf(g, a.id, b.id) })).filter((x) => x.n >= BOND_FRIEND || paired(a, x.b)).sort((x, y) => +paired(a, y.b) - +paired(a, x.b) || y.n - x.n).slice(0, 4);
  return bonds.length ? <ul className="bonds">{bonds.map(({ b }) => <li key={b.id}>{isKeeper(a) || isKeeper(b) ? <span><Portrait a={face(b)} size={2.4} /><b>{first(b.name)}</b><small>{t(isKeeper(b) ? "ui.you" : "ui.friend")}</small></span> : <Tip content={t(paired(a, b) ? "ui.swornTip" : "ui.friendTip")}><span tabIndex={0}><Portrait a={face(b)} size={2.4} /><b>{first(b.name)}</b><small>{t(paired(a, b) ? "ui.sworn" : "ui.friend")}</small></span></Tip>}</li>)}</ul> : <p className="meta">{t(isKeeper(a) ? "ui.noneNear" : "ui.noFriends")}</p>;
}

/** Your own page. There is no number on it: nobody in the house knows how strong you are, and neither do you. */
function You({ g, a }: { g: Game; a: Adventurer }) {
  return (
    <div className="page right">
      <div className="who">
        <div className="stand"><Doll a={a} scale={0.098} /></div>
        <div>
          <h3>{a.name}<small className="yours">{t("ui.you")}</small></h3>
          <p className="meta">{t("ui.whoWas", { race: t(`race.${a.race}`), was: trade(a) })}</p>
        </div>
      </div>
      <p className="prose">{story(a)}</p>
      <Gifts a={a} />
      <p className="prose">{t(`ui.leg.${legOf(g)}`)}</p>
      <h4>{t("ui.friends")}</h4>
      <Bonds g={g} a={a} />
    </div>
  );
}

function Person({ g, a, side, onSide }: { g: Game; a: Adventurer; side: Side; onSide(s: Side): void }) {
  const [slot, setSlot] = useState<(typeof SLOTS)[number]>();
  const [sure, setSure] = useState(false);
  const [drill, setDrill] = useState(false);
  const d = derive(a);
  const stats = totalStats(a);
  const level = levelOf(a);
  const floor = LEVEL_XP[level - 1];
  const next = LEVEL_XP[level];
  const away = !!a.questId;
  const tier = openSkillTier(a);
  const fits = (i: Item) => !!slot && !keptBy(a, slot) && ITEMS[i.base].slot === kindOf(slot) && canWear(a, i);
  const yard = g.rooms.yard > 0;
  const full = !mayTrain(a);
  /** The half that was left: a click, once there is nothing new to take. */
  const again = (k: string) => { if (act((x) => turnRound(x, a.id, k))) play("learn"); };
  const other = (k: string) => (mayTurn(g, a, k) ? "turnable" : "");
  const Other = ({ k }: { k: string }) => (mayTurn(g, a, k) ? <span className="line calm">{t("ui.otherWay.tip")}</span> : null);
  const turned = turnedTonight(g);
  const room = !full && (!!a.train || inYard(g).length < places(g));
  return (
    <div className="page right">
      <div className="who">
        <div className="stand"><Doll a={a} scale={0.098} /></div>
        <div>
          <h3>{a.name}</h3>
          <p className="meta">{t("ui.whoIs", { race: t(`race.${a.race}`), cls: trade(a), n: level })}{doing(a) !== "idle" && <>, <b>{low(t(`ui.doing.${doing(a)}`))}</b></>}</p>
          <div className="traits">{a.traits.map((x) => <Trait key={x} k={x} />)}</div>
          <div className="sides" role="tablist">
            {(["who", "kit"] as const).map((k) => <button key={k} type="button" role="tab" aria-selected={side === k} className={side === k ? "on" : ""} onClick={() => { play("page"); onSide(k); }}>{t(`ui.${k}`)}{k === "kit" && (a.points > 0 || undecided(a)) && <em className="hot">!</em>}</button>)}
          </div>
        </div>
      </div>
      {side === "who" ? (
        <>
          {/* The last you know of them: from the bar, from the night they told you, or from how it ended. */}
          <p className="prose">{a.cast && a.ended ? t(`cast.${a.cast}.end.c.${a.ended - 1}.1`) : a.cast && g.seen.includes(`${a.cast}Confide`) ? t(`cast.${a.cast}.confide.text`) : story(a)}</p>
          {a.word && <Tip content={modLines(PLEAS[a.word.k][a.word.yes ? 0 : 1]).join(", ")}><p className="prose asked" tabIndex={0}>{wordOf(a)}</p></Tip>}
          {a.cast && (g.flags[`sat:${a.id}`] ?? 0) > 1 && <p className="prose told"><b>{t("ui.told")}</b> {t(`cast.${a.cast}.fear`)}</p>}
          {a.refuses && <p className="wont">{t("ui.wontAgain")}</p>}
          <Gifts a={a} />
          <div className="gauges two">
            <Tip content={<>{!atFire(a) && <>{t("ui.aNight", { n: wageOf(a) })}. {t(`ui.standingTip.${standing(a)}`)}<br /></>}{t("ui.loyalTip")}</>}><span tabIndex={0}><b>{t("ui.loyalty")}</b><Bar kind="loyal" n={a.loyalty} /><i>{Math.round(a.loyalty)}</i><em>{t(`ui.standing.${standing(a)}`)}</em></span></Tip>
            <Tip content={t("ui.taintTip")}><span tabIndex={0}><b>{t("ui.corruption")}</b><Bar kind="taint" n={a.corruption} /><i>{Math.round(a.corruption)}</i></span></Tip>
          </div>
          <div className="cols">
            <section>
          <h4>{t("ui.friends")}</h4>
          <Bonds g={g} a={a} />
            </section>
            <section className="acts">
          <div className="row">
            {a.corruption > 0 && !gave(a, "cold") && isOpen(g, "cleanse") && <Tip content={t("ui.cleanseTip", { n: cleanseBy(g) })}><Button sound={null} disabled={away || g.embers < 1} onClick={() => act((x) => cleanse(x, a.id)) && play("ember")}><Icon kind="ember" size={1.2} />{t("ui.cleanse")}</Button></Tip>}
            {atFire(a) && g.day < LONG_NIGHT && <Tip content={t("beacons.callTip")}><Button look="plain" onClick={() => (sure ? act((x) => callDown(x, a.id)) && setSure(false) : setSure(true))}>{t(sure ? "beacons.callSure" : "beacons.call")}</Button></Tip>}
            {canSit(g, a) && <Tip content={sitNote(g, a)}><Button onClick={() => set({ panel: "talk", focus: a.id })}>{t("ui.sitWith")}</Button></Tip>}
            {!atFire(a) && <Button look="plain" disabled={away} onClick={() => (sure ? act((x) => dismiss(x, a.id)) : setSure(true))}>{sure ? t("ui.dismissSure") : t("ui.dismiss")}</Button>}
          </div>
            </section>
          </div>
        </>
      ) : (
        <>
          <div className="gauges two">
            <Tip content={t("ui.hpTip", { n: Math.round(mending(g) * 100) })}><span tabIndex={0}><b>{t("ui.health")}</b><Bar kind="hp" n={hpLeft(a)} of={maxHp(a)} /><i>{Math.round(hpLeft(a))}/{maxHp(a)}</i></span></Tip>
            <Tip content={next ? t("ui.xpTip", { n: next - a.xp }) : t("ui.xpTop")}><span tabIndex={0}><b>{t("ui.experience")}</b><Bar kind="xp" n={next ? a.xp - floor : 1} of={next ? next - floor : 1} /><i>{t("ui.lv", { n: level })}</i></span></Tip>
          </div>
          <div className="cols">
            <section>
          <h4>{t("ui.abilities")}{a.points > 0 && <em>{t("ui.points", { n: a.points })}</em>}</h4>
          <dl className="stats grow">
            {STATS.map((k) => (
              <Tip key={k} content={<><b>{t(`stat.${k}`)}</b><br />{t(`statText.${k}`)}{a.points > 0 && (mayRaise(a, k) ? <OneMore a={a} stat={k} /> : <span className="line">{t("ui.enough")}</span>)}<KnackText a={a} stat={k} /></>}>
                <div><dt>{t(`stat.${k}`)}{knacksFor(a.cls, k) && <span className="pips" aria-hidden="true">{KNACK_AT.map((n) => <i key={n} className={a.stats[k] >= n ? "on" : ""} />)}</span>}</dt><dd>{stats[k]}</dd>{a.points > 0 && <button type="button" className={knacksFor(a.cls, k) && KNACK_AT.includes(a.stats[k] + 1) ? "opens" : ""} disabled={!mayRaise(a, k)} aria-label={t("ui.raise", { stat: t(`stat.${k}`) })} onClick={() => act((x) => spendPoint(x, a.id, k)) && play("click")}>+</button>}</div>
              </Tip>
            ))}
          </dl>
          <p className="meta">{t("ui.fightLine", { hp: d.hp, atk: d.atk, move: d.move })}<br />{t("ui.fightLine2", { flank: d.flank + 25, dodge: d.dodge, armor: d.armor })}</p>
          <h4>{t("ui.gear")}</h4>
          <div className="gear">
            {SLOTS.map((k) => {
              const i = a.gear[k];
              return (
                <Tip key={k} content={i ? <ItemText i={i} /> : t("ui.emptySlot", { slot: low(t(`slot.${k}`)) })}>
                  <button type="button" disabled={away} className={`gear-slot ${slot === k ? "on" : ""}`} aria-label={i ? itemName(i) : t(`slot.${k}`)} onClick={() => { play("click"); setSlot(slot === k ? undefined : k); }}>
                    {i ? <ItemIcon i={i} size={2.9} /> : <span className="item none">{t(`slot.${k}`)}</span>}
                    {!i && g.stash.some((x) => ITEMS[x.base].slot === kindOf(k) && canWear(a, x)) && <em className="hot">!</em>}
                  </button>
                </Tip>
              );
            })}
          </div>
          {slot && (
            <div key={slot} className="picker" ref={intoView}>
              {a.gear[slot] && !keptBy(a, slot) && <button type="button" className="link" onClick={() => act((x) => unequip(x, a.id, slot)) && play("equip")}>{t("ui.takeOff")}</button>}
              {g.stash.filter(fits).map((i) => <Tip key={i.uid} content={<ItemText i={i} vs={a.gear[slot]} />}><button type="button" aria-label={itemName(i)} onClick={() => { if (act((x) => equip(x, a.id, i.uid, slot))) play("equip"); setSlot(undefined); }}><ItemIcon i={i} size={3} /></button></Tip>)}
              {!g.stash.some(fits) && <small>{t("ui.nothingFits")}</small>}
            </div>
          )}
          {yard && (
            <div className="yard">
              <p><b>{t("ui.yard")}:</b> {a.train ? t("ui.yardNow", { stat: t(`stat.${a.train.stat}`), n: a.train.nights, of: nightsOf(g) }) : full ? t("ui.yardFull") : room ? t("ui.yardPlaces", { n: places(g) - inYard(g).length }) : t("ui.yardBusy")}</p>
              {room && <button type="button" className="link" aria-expanded={drill} onClick={() => { play("click"); setDrill(!drill); }}>{t(a.train ? "ui.yardChange" : "ui.yardSend")}</button>}
              {drill && room && <div className="drill" ref={intoView}>
                {STATS.map((k) => <Tip key={k} content={<><b>{t(`stat.${k}`)}</b><span className="line">{t("ui.yardTip", { n: TRAINING.gain[rankOf(g, "solira")], nights: nightsOf(g) })}</span><KnackText a={a} stat={k} /></>}><button type="button" className={a.train?.stat === k ? "on" : ""} aria-pressed={a.train?.stat === k} onClick={() => { if (act((x) => train(x, a.id, k))) play("click"); setDrill(false); }}>{t(`stat.${k}`)}</button></Tip>)}
              </div>}
            </div>
          )}
            </section>
            <section>
          <h4>{t("ui.skills")}</h4>
          <ol className="skills">
            {SKILL_TREE[a.cls].map((pair, i) => <Fragment key={i}>
              {i === 1 && <li className={`way ${openPath(a) ? "open" : a.path ? "" : "shut"}`}>
                <small>{t("ui.lv", { n: PATH_LEVEL })}</small>
                {PATHS[a.cls].map((k) => <Tip key={k} twice={!!openPath(a) || !!other(k)} content={<><PathText k={k} atk={d.atk} /><Other k={k} /></>}><button type="button" className={a.path === k ? "has" : a.path ? `passed ${other(k)}` : ""} aria-disabled={!openPath(a) && !other(k)} onClick={() => { if (other(k)) again(k); else if (openPath(a) && act((x) => takePath(x, a.id, k))) play("learn"); }}>{t(`path.${k}.0`)}</button></Tip>)}
              </li>}
              <li className={i === tier ? "open" : a.skills[i] ? "" : "shut"}>
                <small>{t("ui.lv", { n: SKILL_LEVELS[i] })}</small>
                {pair.map((k) => {
                  const has = a.skills[i] === k;
                  return <Tip key={k} twice={i === tier || !!other(k)} content={<><SkillText k={k} a={a.skills[i] ? undefined : a} /><Other k={k} /></>}><button type="button" className={has ? "has" : a.skills[i] ? `passed ${other(k)}` : ""} aria-disabled={i !== tier && !other(k)} onClick={() => { if (other(k)) again(k); else if (i === tier && act((x) => learn(x, a.id, k))) play("learn"); }}>{t(`skill.${k}`)}</button></Tip>;
                })}
              </li>
              {i > 0 && <li className={`turns ${openDeep(a) && (a.deep?.length ?? 0) === i - 1 ? "open" : a.deep?.[i - 1] ? "" : "shut"}`}>
                <small>{t("ui.lv", { n: DEEP_LEVELS[i - 1] })}</small>
                {turnsOf(a, i - 1).map((k) => <Tip key={k} twice={!!openDeep(a)?.includes(k) || !!other(k)} content={<><MoveText k={k} atk={d.atk} /><Other k={k} /></>}><button type="button" className={a.deep?.[i - 1] === k ? "has" : a.deep?.[i - 1] ? `passed ${other(k)}` : ""} aria-disabled={!openDeep(a)?.includes(k) && !other(k)} onClick={() => { if (other(k)) again(k); else if (act((x) => deepen(x, a.id, k))) play("learn"); }}><small>{moveName(k)}</small>{moveTurn(k)![0]}</button></Tip>)}
              </li>}
            </Fragment>)}
          </ol>
          {undecided(a) && <p className="hint">{t(openPath(a) ? "ui.pickPath" : tier !== undefined ? "ui.pickSkill" : "ui.pickDeep")}</p>}
          {!undecided(a) && !away && level >= TURN_LEVEL && <p className="hint">{turned ? t("ui.otherWay.done", { name: first(turned.name) }) : t("ui.otherWay.hint")}</p>}
            </section>
          </div>
        </>
      )}
    </div>
  );
}

/** Out, mending, at work in the yard, or none of it. */
const intoView = (e: HTMLElement | null) => e?.scrollIntoView({ block: "nearest" });
const doing = (a: Adventurer) => (atFire(a) ? "fire" : a.questId === DOWN ? "down" : a.questId ? "out" : a.wounds > maxHp(a) * 0.2 ? "rest" : a.train ? "train" : "idle");

function Stash({ g }: { g: Game }) {
  const rest = g.staff.mavren ? spare(g) : [];
  const worth = rest.reduce((n, i) => n + saleValue(g, i), 0);
  /** The last thing that went over the counter, until anything else is done. */
  const [sold, setSold] = useState<{ before: Game; after: Game; text: string }>();
  const part = (rule: (x: Game) => unknown, text: string) => {
    if (!act(rule)) return;
    play("coin");
    setSold({ before: g, after: getState().game!, text });
  };
  return (
    <div className="page wide scroll">
      <div className="row counter">
        <p className="meta">{t("ui.stashText")}</p>
        {rest.length > 0 && <Button sound={null} onClick={() => part(sellSpare, t("ui.soldMany", { n: worth, count: rest.length }))}>{t("ui.sellRest", { n: worth, count: rest.length })}<Icon kind="gold" size={1.2} /></Button>}
      </div>
      {sold?.after === g && <p className="sold" role="status">{sold.text} <button type="button" className="link" onClick={() => { play("equip"); takeBack(sold.before); }}>{t("ui.undo")}</button></p>}
      {!g.stash.length && <p className="empty">{t("ui.stashEmpty")}</p>}
      <ul className="stash">
        {g.stash.map((i) => (
          <li key={i.uid}>
            <Tip content={<ItemText i={i} />}><span tabIndex={0}><ItemIcon i={i} size={3.6} /></span></Tip>
            <span><b className={`r-${i.rarity}`}>{itemName(i)}</b><ItemDoes i={i} />{rest.some((x) => x.uid === i.uid) && <small className="nobody">{t("ui.spare")}</small>}</span>
            {!ITEMS[i.base].keep && <Button look="plain" sound={null} onClick={() => part((x) => sell(x, i.uid), t("ui.soldOne", { n: saleValue(g, i), item: itemName(i) }))}>{t("ui.sellFor", { n: saleValue(g, i) })}</Button>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The back of the book: what the road has given away so far, and the line she reads at night. */
function Question({ g }: { g: Game }) {
  const known = CLUES.filter((c) => hasClue(g, c));
  const trail = hasClue(g, "fee") ? TRAIL.filter((c) => hasClue(g, c)) : [];
  const asked = g.flags.asked === g.day;
  const write = (a: (typeof ANSWERS)[number]) => {
    if (!act((y) => answer(y, a))) return play("no");
    play("page");
    if (getState().game!.pending.length) set({ panel: undefined });
  };
  return (
    <div className="spread question">
      <div className="page left-wide scroll">
        <h3>{t("story.question.title")}</h3>
        {!known.length && <p className="empty">{t("story.question.empty")}</p>}
        <ul className="clues">{known.map((c) => <li key={c} className="prose">{t(`story.question.clue.${c}`)}{c === "flee" && g.seen.includes("shamanFire") && ` ${t("story.question.fled")}`}</li>)}</ul>
        {known.length > 0 && known.length < CLUES.length && <p className="meta">{t("story.question.left", { n: CLUES.length - known.length })}</p>}
      </div>
      <div className="page answers scroll">
        <h3>{t("story.question.answer")}</h3>
        {g.flags.answered ? <p className="prose">{t("story.question.yours")} <b>{t(`story.question.options.${RIGHT_ANSWER}`)}</b></p> : known.length < CLUES_NEEDED ? <p className="prose">{t("story.question.early", { n: CLUES_NEEDED - known.length })}</p> : (
          <>
            <p className="prose">{t(asked ? "story.question.wait" : "story.question.ask")}</p>
            <ul>{ANSWERS.map((a) => <li key={a}><button type="button" disabled={asked} onClick={() => write(a)}>{t(`story.question.options.${a}`)}</button></li>)}</ul>
          </>
        )}
        {trail.length > 0 && <><h3>{t("story.question.paid")}</h3><ul className="clues">{trail.map((c) => <li key={c} className="prose">{t(`story.question.clue.${c}`)}</li>)}</ul></>}
      </div>
    </div>
  );
}

function Fallen({ g }: { g: Game }) {
  const known = g.fallen.filter((f) => f.day > 0 || !g.hollows.length || g.flags.captain);
  return (
    <div className="page wide scroll">
      {!known.length && <p className="empty">{t("ui.noFallen")}</p>}
      <ul className="graves">
        {[...known].reverse().map((f) => {
          const out = g.hollows.some((h) => h.id === f.who.id);
          return <li key={f.who.id + f.day}><Portrait a={f.who} turned={out} size={5} /><b>{f.who.name}</b><small>{what(f.who)}</small><span>{out ? t("ui.isHollow") : f.cause === "left" ? t("ui.didLeave", { day: f.day }) : f.cause === "hollow" ? t("ui.atRest") : t("ui.didFall", { region: f.region ? t(`region.${f.region}`) : "", day: f.day })}</span></li>;
        })}
      </ul>
    </div>
  );
}

/** What one more of it is worth to them, in the numbers they fight with. */
function OneMore({ a, stat }: { a: Adventurer; stat: StatKey }) {
  const was = derive(a);
  const is = derive({ ...a, stats: { ...a.stats, [stat]: a.stats[stat] + 1 } });
  const flank = (d: typeof was) => d.flank + 25;
  const what = ([["oneHp", was.hp, is.hp], ["oneAtk", was.atk, is.atk], ["oneDodge", was.dodge, is.dodge], ["oneFlank", flank(was), flank(is)], ["oneMove", was.move, is.move]] as const)
    .filter(([, x, y]) => Math.round(x) !== Math.round(y)).map(([k, x, y]) => t(`ui.${k}`, { a: Math.round(x), b: Math.round(y) }));
  return what.length ? <span className="line">{t("ui.oneMore", { what: what.join(", ") })}</span> : null;
}
export function Chronicle({ g }: { g: Game }) {
  const days = new Map<number, string[]>();
  for (const e of g.chronicle) {
    const p = { ...e.p } as Record<string, string | number>;
    if (e.k === "quest" || e.k === "failed") p.title = list(`quest.${p.kind === "delve" ? "delve" : p.region}`)[Number(p.title)];
    if (p.region) p.region = t(`region.${p.region}`);
    if (p.named) p.named = t(`named.${p.named}`);
    if (p.boss) p.boss = t(`enemy.${p.boss}`);
    if (p.room) p.room = low((raw(`room.${p.room}`) as [string, string[]])[0]);
    if (e.k === "promoted") Object.assign(p, { who: t(`staff.job.${p.who}`), rank: t(`staff.rank.${p.rank}`) });
    if (p.node) p.node = t(`tree.${p.node}.0`);
    if (p.rival) p.rival = t(`outside.rival.${p.rival}.0`);
    days.set(e.day, [...(days.get(e.day) ?? []), t(`news.${e.k}`, p)]);
  }
  return <dl className="chronicle">{[...days].reverse().map(([d, lines]) => <div key={d}><dt>{t("ui.day", { day: d })}</dt><dd>{lines.map((l, i) => <p key={i}>{l}</p>)}</dd></div>)}</dl>;
}
export { list };
