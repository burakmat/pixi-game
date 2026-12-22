import { useEffect, useState } from "react";
import { play } from "../audio/audio";
import { toTitle, useStore } from "../game/store";
import { t } from "../locale";
import { Chronicle } from "./Book";
import { Button, Doll, first, Portrait } from "./ui";

export function End() {
  const g = useStore().game!;
  const over = g.over!;
  const [reading, setReading] = useState(false);
  const key = over.win ? "win" : over.reason;
  useEffect(() => play(over.win ? "good" : "boom"), []);
  const gone = g.fallen.filter((f) => f.cause !== "left" && f.day > 0);
  return (
    <div className={`veil ending ${over.win ? "won" : "lost"}`} role="dialog" aria-modal="true" aria-label={t(`end.${key}Title`)}>
      <h2>{t(`end.${key}Title`)}</h2>
      <p className="prose">{t(`end.${key}Text`)}</p>
      {reading ? <div className="letter scroll"><Chronicle g={g} /></div> : (
        <>
          <div className="stood">{g.roster.map((a) => <figure key={a.id}><Doll a={a} scale={0.11} /><figcaption>{first(a.name)}</figcaption></figure>)}</div>
          {gone.length > 0 && <div className="gone"><h3>{t("end.gone")}</h3>{gone.map((f) => <figure key={f.who.id}><Portrait a={f.who} turned={g.hollows.some((h) => h.id === f.who.id)} size={3} /><figcaption>{first(f.who.name)}</figcaption></figure>)}</div>}
          <p className="meta">{t("ui.day", { day: over.day })}. {t("end.stats", { ...g.totals })}</p>
        </>
      )}
      <div className="row"><Button onClick={() => setReading(!reading)}>{t(reading ? "ui.back" : "end.story")}</Button><Button look="ember" onClick={toTitle}>{t("end.again")}</Button></div>
    </div>
  );
}
