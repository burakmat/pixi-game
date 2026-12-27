import { useState, type ReactNode } from "react";
import { play } from "../audio/audio";
import { act, getState, set, useStore } from "../game/store";
import { COMPANY } from "../content/company";
import type { StaffId } from "../content/staff";
import { fill, list, raw, t } from "../locale";
import { rankOf } from "../rules/company";
import { sitWith } from "../rules/days";
import { canSit, handOn, heirloom, keeperOf, learnFrom, lessonOf, mayHand, TEACH_AT } from "../rules/keeper";
import { derive, maxHp } from "../rules/people";
import { hasClue, isOpen } from "../rules/story";
import type { Adventurer, Game } from "../rules/types";
import { goalText } from "./Hud";
import { story } from "./Hire";
import { holds, mourned, muses, wordOf } from "./say";
import { Bar, Button, face, first, Icon, MoveText, moveName, Portrait, Tip, useKeys, what } from "./ui";

interface Ask {
  label: string;
  note?: ReactNode;
  icon?: string;
  shut?: boolean;
  go(): string | void;
}
const any = (key: string) => { const l = list(key); return l[Math.floor(Math.random() * l.length)]; };
const close = () => set({ panel: undefined, focus: undefined });

/** An evening in the hall: you pull up a chair, and ask. */
export function Talk({ id }: { id: string }) {
  const g = useStore().game!;
  const a = g.roster.find((x) => x.id === id);
  if (id in COMPANY) return <Friend g={g} id={id as StaffId} />;
  return a ? <Person g={g} a={a} /> : null;
}

const mood = (g: Game, a: Adventurer) => {
  if (a.corruption > 45) return "corrupt";
  if (a.wounds > maxHp(a) * 0.25) return "hurt";
  if (g.fallen.some((f) => f.cause !== "left" && f.day > 0 && g.day - f.day < 4)) return "grief";
  if (a.loyalty < 35) return "unhappy";
  if (g.day - a.joined < 2) return "new";
  if ((a.idle ?? 0) > 3) return "restless";
  return a.loyalty > 78 ? "happy" : "fine";
};
function Person({ g, a }: { g: Game; a: Adventurer }) {
  const [said, say] = useState(() => (a.word && g.day - a.word.day <= 8 && (g.day + a.quests) % 2 ? wordOf(a) : a.cast ? `"${a.ended ? (raw(`after.${a.cast}`) as string[])[a.ended - 1] : muses(a)}"` : story(a)));
  const [asked, setAsked] = useState<string[]>([]);
  const own = a.cast ? (raw(`talk.${a.cast}`) as { aeris: string; fear: string; teach: string }) : undefined;
  const move = lessonOf(g, a);
  const has = keeperOf(g).learned === move;
  const once = (k: string, text: () => string) => () => { setAsked([...asked, k]); return text(); };
  const asks: Ask[] = [
    { label: t("chat.ask.mood"), go: once("mood", () => any(`chat.mood.${mood(g, a)}`)) },
    ...(move ? [{
      label: t("chat.ask.teach"), icon: "book", shut: has || a.loyalty < TEACH_AT,
      note: has ? t("chat.teachHave", { move: moveName(move) }) : a.loyalty < TEACH_AT ? t("chat.teachWait", { n: Math.round(a.loyalty), of: TEACH_AT }) : <Tip content={<MoveText k={move} atk={derive(keeperOf(g)).atk} />}>{t("chat.teachTip", { move: moveName(move) })}</Tip>,
      go: () => { if (!act((x) => learnFrom(x, a.id))) return; play("learn"); return own?.teach; },
    }] : []),
    ...(mayHand(g, a) ? [{
      label: t("chat.ask.hand"), icon: "book", shut: a.loyalty < TEACH_AT,
      note: a.loyalty < TEACH_AT ? t("chat.teachWait", { n: Math.round(a.loyalty), of: TEACH_AT }) : <Tip content={<MoveText k={heirloom(g)} atk={derive(a).atk} />}>{t("chat.handTip", { move: moveName(heirloom(g)) })}</Tip>,
      go: () => { if (!act((x) => handOn(x, a.id))) return; play("learn"); return t("chat.handed"); },
    }] : []),
    {
      label: t("chat.ask.sit"), icon: "ember", shut: !canSit(g, a), note: canSit(g, a) ? `${t("chat.sitTip")}${a.cast && !g.seen.includes(`${a.cast}Confide`) ? ` ${t("chat.sitTell")}` : ""}` : t("chat.sitDone"),
      go: () => {
        if (!act((x) => sitWith(x, a.id))) return;
        play("heal");
        // Now and then this is when they tell you.
        if (getState().game!.pending.length) return close();
        // The first evening it is about her, the second about themselves. After that you know each other.
        const k = (["aeris", "fear"] as const)[getState().game!.flags[`sat:${a.id}`] - 1];
        return k ? `${k === "aeris" ? `${t("chat.ofAeris")} ` : own ? `${t("chat.ofFear")} ` : ""}${own?.[k] ?? t(`chat.stranger.${k}`)}` : any("chat.sat");
      },
    },
    ...(isOpen(g, "book") ? [{ label: t("chat.ask.book"), go: () => { play("page"); set({ panel: "book", focus: a.id }); } }] : []),
  ];
  return (
    <Box name={a.name} under={what(a)} portrait={<Portrait a={face(a)} size={13} />} said={said} say={say} asks={asks} bye={t("chat.bye")}
      meter={<Tip content={t("ui.loyalTip")}><span className="trust" tabIndex={0}><b>{t("ui.loyalty")}</b><Bar kind="loyal" n={a.loyalty} /></span></Tip>} />
  );
}

/** Somebody you have known for a long time. They do not need to be won over, only asked. */
function Friend({ g, id }: { g: Game; id: StaffId }) {
  const words = raw(`companyTalk.${id}`) as { about: [string, string]; night: string; own: [string, string]; paid?: [string, string, string]; later: Record<string, Partial<Record<"greet" | "about" | "night" | "own", string>>> };
  // The winter changes their answers. The last one that is true by now is the one they give.
  const now = (k: "greet" | "about" | "night" | "own") => Object.entries(words.later).filter(([when, x]) => x[k] && holds(g, when)).at(-1)?.[1][k];
  const [said, say] = useState(() => fill(now("greet") ?? any(`companyTalk.${id}.greet`), { dead: first(mourned(g)?.name ?? "") }));
  const n = rankOf(g, id);
  const asks: Ask[] = [
    // The guild was Kirel's idea, and so is most of what happens in it.
    ...(id === "kirel" ? [{ label: t("chat.friend.goal"), icon: "ember", go: () => goalText(g) }] : []),
    { label: t("chat.friend.work"), note: t(`staff.who.${id}`), go: () => t(`staff.does.${id}.${n}`) },
    { label: words.own[0], go: () => now("own") ?? words.own[1] },
    ...(words.paid && hasClue(g, "fee") ? [{ label: words.paid[0], go: () => words.paid![hasClue(g, "lamps") ? 2 : 1] }] : []),
    { label: t("chat.friend.night"), go: () => now("night") ?? words.night },
    { label: t(id === "aeris" ? "chat.friend.kirel" : "chat.ask.aeris"), go: () => now("about") ?? words.about[g.seen.includes("theGrave") ? 1 : 0] },
    ...(id === "kirel" && g.candidates.length ? [{ label: t("ui.bar"), icon: "bar", go: () => { set({ panel: "bar", focus: undefined }); } }] : []),
    ...(isOpen(g, "company") ? [{ label: t("chat.friend.better"), icon: "gold", go: () => { set({ panel: "hall", focus: "company" }); } }] : []),
  ];
  return <Box name={COMPANY[id].name} under={`${t(`staff.job.${id}`)}, ${(raw("staff.rank") as string[])[n]}`} portrait={<Portrait a={COMPANY[id]} size={13} />} said={said} say={say} asks={asks} bye={t("chat.bye")} />;
}

function Box({ name, under, portrait, said, say, asks, bye, meter }: { name: string; under: string; portrait: ReactNode; said: string; say(s: string): void; asks: Ask[]; bye: string; meter?: ReactNode }) {
  const go = (x: Ask) => {
    if (x.shut) return play("no");
    play("page");
    const out = x.go();
    if (out) say(out);
  };
  useKeys({ Escape: close, ...Object.fromEntries(asks.map((x, i) => [String(i + 1), () => go(x)])) });
  return (
    <div className="talk" role="dialog" aria-modal="true" aria-label={name} onClick={(e) => e.target === e.currentTarget && close()}>
      <section>
        <figure>{portrait}</figure>
        <div className="speech">
          <h2>{name}</h2>
          <p className="meta">{under}</p>
          {meter}
          <p className="prose" key={said} aria-live="polite">{said}</p>
          <Button look="plain" onClick={close}>{bye}</Button>
        </div>
        <div className="asks">
          <ol>
            {asks.map((x, i) => (
              <li key={x.label}><button type="button" aria-disabled={x.shut} onClick={() => go(x)}>
                <kbd>{i + 1}</kbd><span>{x.label}{x.note && <small>{x.note}</small>}</span>{x.icon && <Icon kind={x.icon} size={1.5} />}
              </button></li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
