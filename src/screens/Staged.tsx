import { useEffect, useRef, useState } from "react";
import { play } from "../audio/audio";
import { EVENTS } from "../content/events";
import { ANSWERS, RIGHT_ANSWER, type Answer } from "../content/story";
import { act, set, useStore } from "../game/store";
import { fill, raw, t } from "../locale";
import type { Proof } from "../pixel/reveal";
import { choiceOpen, resolveEvent, type EventResult } from "../rules/events";
import { keeperOf, others } from "../rules/keeper";
import { hasClue } from "../rules/story";
import type { Game, Pending } from "../rules/types";
import { beacons } from "../rules/lodge";
import { Grave, LongTable, TwoAtTheGrave, TwoPlates, Yard } from "../scenes/reveal";
import { stage } from "../scenes/stage";
import { Changes, Prose, told, type Words } from "./Moments";
import { useVigil } from "./Tale";
import { Button, useKeys } from "./ui";
import { echoes } from "./say";

/** The nights that are not a letter over the hall, but a place of their own. */
const PLACES = { theGrave: AtTheGrave, whatYouKilled: AtTheTable, bringHerHome: TwoOfHer, supperForTwo: AtSupper, reckoning: InTheYard, starsOut: FirstStar, twelfth: LastStar };
type Place = keyof typeof PLACES;
export const placeOf = (g: Game, r?: EventResult): Place | undefined => {
  const p = g.pending[0];
  const id = r?.event ?? (p?.t === "event" ? p.event : "");
  return id in PLACES ? (id as Place) : undefined;
};
export function Staged({ place }: { place: Place }) {
  const { game, result } = useStore();
  const At = PLACES[place];
  return <At g={game!} r={result} />;
}
interface Told { g: Game; r?: EventResult }

function Line({ text, children, go, label = "story.next", sky }: { sky?: boolean; text?: string; children?: React.ReactNode; go?(): void; label?: string }) {
  useKeys({ " ": () => go?.(), Enter: () => go?.(), ArrowRight: () => go?.() }, !!go);
  return (
    <div className={`vigil inside staged ${sky ? "sky" : ""}`} role="dialog" aria-modal="true" onClick={go}>
      <div className="telling-line" aria-live="polite">{text && <Prose text={text} />}{children}</div>
      {go && <div className="vigil-foot"><span /><Button sound={null} autoFocus onClick={(e) => { e.stopPropagation(); go(); }}>{t(label)}</Button></div>}
    </div>
  );
}
function Options({ list, className = "" }: { list: [text: string, go: () => void][]; className?: string }) {
  useKeys(Object.fromEntries(list.map(([, go], n) => [String(n + 1), go])));
  return <ol className={`choices ${className}`}>{list.map(([text, go], n) => <li key={text}><button type="button" onClick={go}><kbd>{n + 1}</kbd><span>{text}</span></button></li>)}</ol>;
}
/** What was said, and what you say to it. Then what came of that, in the same place. */
function Said({ g, r, id, text, sky }: Told & { id: Place; text: string; sky?: boolean }) {
  const words = raw(`events.${id}`) as Words;
  const p = g.pending[0] as Extract<Pending, { t: "event" }> | undefined;
  const open = r || !p ? [] : EVENTS[id].choices.map((_, i) => i).filter((i) => choiceOpen(g, p, EVENTS[id].choices[i]));
  const choose = (i: number) => {
    let out: EventResult | undefined;
    play("click");
    act((x) => (out = resolveEvent(x, i)));
    if (out) set({ result: out });
  };
  if (r) return <Line sky={sky} text={fill(words.c[r.choice][1], told(g))} go={() => { play("click"); set({ result: undefined }); }} label="ui.continueBtn"><Changes list={r.changes} /></Line>;
  return <Line sky={sky} text={text}><Options list={open.map((i) => [words.c[i][0], () => choose(i)])} /></Line>;
}

function AtTheGrave({ g, r }: Told) {
  const [walk, , words] = (raw("events.theGrave") as Words).text.split("\n\n");
  const [at, setAt] = useState<"path" | "stone" | "words">(r ? "words" : "path");
  const scene = useRef<Grave>(undefined);
  useEffect(() => {
    const s = (scene.current = new Grave(at, keeperOf(g)));
    stage.show(s);
    play("wind");
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, []);
  const go = (v: "stone" | "words") => { play(v === "stone" ? "wind" : "page"); setAt(v); scene.current?.show(v); };
  if (r || at === "words") return <Said g={g} r={r} id="theGrave" text={words} />;
  // On the second there is only what is on the stone.
  return at === "path" ? <Line key="path" text={walk} go={() => go("stone")} /> : <Line key="stone" go={() => go("words")}><span className="sr">AERIS</span></Line>;
}

/** What she reaches for when you are wrong. */
const PUSHED: Partial<Record<Answer, Proof>> = { beast: "sheet", sorcerer: "lamp", alive: "skin" };
function AtTheTable({ g, r }: Told) {
  const written = !!g.flags.answered;
  const [at, setAt] = useState<"ask" | "dark" | "said">(r ? "said" : "ask");
  const [wrong, setWrong] = useState<Answer[]>([]);
  const scene = useRef<LongTable>(undefined);
  useEffect(() => {
    const known = (["lamp", "days", "list", "word"] as const).map((c, i) => hasClue(g, c) && (["lamp", "sheet", "skin", "word"] as const)[i]).filter((k): k is Proof => !!k);
    const s = (scene.current = new LongTable(keeperOf(g), !!g.flags.told, known, at === "said"));
    stage.show(s);
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, []);
  const say = (a: Answer) => {
    if (a === RIGHT_ANSWER) {
      play("boom");
      scene.current?.goOut();
      return setAt("dark");
    }
    play("page");
    setWrong([...wrong, a]);
    if (PUSHED[a]) scene.current?.push(PUSHED[a]);
  };
  const left = written ? [RIGHT_ANSWER] : ANSWERS.filter((a) => !wrong.includes(a));
  if (r || at === "said") return <Said g={g} r={r} id="whatYouKilled" text={`${(raw("events.whatYouKilled") as Words).text}\n\n${t(`story.table.${g.flags.told ? "told" : "untold"}`)}`} />;
  if (at === "dark") return <Line key="dark" text={t("story.table.dark")} go={() => { play("page"); setAt("said"); }} />;
  return (
    <Line key={`ask${wrong.length}`} text={t(wrong.length ? `story.table.wrong.${wrong.at(-1)}` : `story.table.${written ? "written" : "ask"}`)}>
      <Options className="answers" list={left.map((a) => [t(`story.question.options.${a}`), () => say(a)])} />
    </Line>
  );
}

/** What you cut down had her face, and there are two more. She has never been cold, and it does not know that. */
function TwoOfHer({ g, r }: Told) {
  // Which side she is on is nobody's choice, and it is the same if you come back to it.
  const real = keeperOf(g).look % 2 ? 1 : -1;
  const [at, setAt] = useState<"look" | "asked" | "found" | "said">(r || g.flags.knewHer ? "said" : "look");
  const scene = useRef<TwoAtTheGrave>(undefined);
  useEffect(() => {
    const s = (scene.current = new TwoAtTheGrave(real, at === "said"));
    stage.show(s);
    play("wind");
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, []);
  const take = (side: number) => {
    play(side === real ? "page" : "crit");
    act((x) => { x.flags.knewHer = side === real ? 1 : -1; return true; });
    scene.current?.found(side === real);
    setAt("found");
  };
  const story = (k: string) => t(`story.two.${k}`);
  if (r || at === "said") return <Said g={g} r={r} id="bringHerHome" text={(raw("events.bringHerHome") as Words).text} />;
  if (at === "found") return <Line key="found" text={story(g.flags.knewHer > 0 ? "knew" : "wrong")} go={() => { play("page"); setAt("said"); }} />;
  return (
    <Line key={at} text={story(at)}>
      <Options list={[[story("left"), () => take(-1)], [story("right"), () => take(1)], ...(at === "look" ? [[story("ask"), () => { play("whisper"); setAt("asked"); }] as [string, () => void]] : [])]} />
    </Line>
  );
}

/** She does not eat. You have both been very careful not to say it. */
function AtSupper({ g, r }: Told) {
  const scene = useRef<TwoPlates>(undefined);
  const view = r ? (r.choice ? "leftIt" : "ate") : "asked";
  useEffect(() => {
    const s = (scene.current = new TwoPlates(keeperOf(g), view));
    stage.show(s);
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, []);
  useEffect(() => scene.current?.show(view), [view]);
  return <Said g={g} r={r} id="supperForTwo" text={[(raw("events.supperForTwo") as Words).text, ...echoes(g, "supperForTwo")].join("\n\n")} />;
}

/** The last thing that you decide, and everybody can see you do it. */
function InTheYard({ g, r }: Told) {
  const view = r ? (["risen", "shared", "loosed"] as const)[r.choice] : "asked";
  const parts = fill((raw("events.reckoning") as Words).text, told(g)).split("\n\n");
  const [at, setAt] = useState(0);
  const scene = useRef<Yard>(undefined);
  useEffect(() => {
    const s = (scene.current = new Yard(keeperOf(g), [...others(g)].sort((a, b) => b.loyalty - a.loyalty).slice(0, 7), view));
    stage.show(s);
    play("wind");
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, []);
  useEffect(() => scene.current?.show(view), [view]);
  if (!r && !at) return <Line key="knees" text={parts[0]} go={() => { play("page"); setAt(1); }} />;
  return <Said g={g} r={r} id="reckoning" text={parts[1]} />;
}

/** One paragraph at a time, with everybody's head back. */
function Star({ g, r, id, n }: Told & { id: "starsOut" | "twelfth"; n: 1 | 12 }) {
  const parts = (raw(`events.${id}`) as Words).text.split("\n\n");
  // There is little room under a sky. What the others say has a page of its own, before the one with the choice.
  const said = echoes(g, id).slice(-2);
  if (said.length) parts.splice(-1, 0, said.join("\n\n"));
  const [at, setAt] = useState(r ? parts.length - 1 : 0);
  const scene = useVigil({ k: "star", n, hills: beacons(g) });
  useEffect(() => { scene.current?.fall(n); }, []);
  useEffect(() => { if (n === 12 && at) scene.current?.rise(); }, [at]);
  if (r || at === parts.length - 1) return <Said sky g={g} r={r} id={id} text={parts.at(-1)!} />;
  return <Line sky key={at} text={parts[at]} go={() => { play("page"); setAt(at + 1); }} />;
}
function FirstStar(p: Told) { return <Star {...p} id="starsOut" n={1} />; }
function LastStar(p: Told) { return <Star {...p} id="twelfth" n={12} />; }
