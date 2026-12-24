import { useEffect, useState } from "react";
import { play, wake } from "../audio/audio";
import { abandon, begin, resume, set, useStore } from "../game/store";
import { low, t } from "../locale";
import { KAEL, keeperOf, makeKeeper } from "../rules/keeper";
import { pastGuilds, unread } from "../rules/save";
import type { Difficulty } from "../rules/types";
import { stage } from "../scenes/stage";
import { Outside } from "../scenes/outside";
import { Button, Icon, Tongue, useKeys } from "./ui";

export function Title() {
  const { game } = useStore();
  const [founding, setFounding] = useState(false);
  const [name, setName] = useState<string>();
  const [difficulty, setDifficulty] = useState<Difficulty>("true");
  const past = pastGuilds();
  // The question on the door is not the same one for somebody who has answered it.
  const last = past.find((p) => p.win)?.ending;
  useEffect(() => {
    const s = new Outside(game ? keeperOf(game) : makeKeeper(KAEL));
    stage.show(s);
    return () => { if (stage.is(s)) stage.show(undefined); };
  }, []);
  useKeys({ Escape: () => setFounding(false) }, founding);
  const start = () => {
    wake();
    play("ember");
    if (game) abandon();
    begin(name?.trim() || t("ui.defaultGuild"), difficulty);
  };
  return (
    <main className="title">
      <div className="title-words">
        <h1>{t("title")}</h1>
        <p>{t(last === "loosed" ? "ui.taglineLoosed" : last ? "ui.taglineKnown" : "tagline")}</p>
      </div>
      {founding ? (
        <form className="found" onSubmit={(e) => { e.preventDefault(); start(); }}>
          <label htmlFor="guild">{t("ui.nameLabel")}</label>
          <input id="guild" type="text" value={name ?? t("ui.defaultGuild")} maxLength={28} autoFocus onFocus={(e) => e.target.select()} onChange={(e) => setName(e.target.value)} />
          <fieldset>
            <legend>{t("ui.difficulty")}</legend>
            {(["gentle", "true", "grim"] as const).map((d) => (
              <label key={d} className={`choice ${difficulty === d ? "on" : ""}`}>
                <input type="radio" name="difficulty" checked={difficulty === d} onChange={() => { play("click"); setDifficulty(d); }} />
                <b>{t(`difficulty.${d}`)}</b>
                <span>{t(`difficultyText.${d}`)}</span>
              </label>
            ))}
          </fieldset>
          {game && <p className="warn">{t("ui.overwrite", { guild: game.guild })}</p>}
          <div className="row"><Button onClick={() => setFounding(false)}>{t("ui.back")}</Button><Button look="ember" type="submit" sound={null}>{t("ui.start")}</Button></div>
        </form>
      ) : (
        <nav className="title-menu">
          {unread && !game && <p className="warn">{t("ui.unread")}</p>}
          {game && <Button look="ember" sound="send" autoFocus onClick={() => { wake(); resume(); }}>{t("ui.continue", { guild: game.guild })}<small>{t("ui.continueSub", { day: game.day })}</small></Button>}
          <Button look={game ? "timber" : "ember"} onClick={() => { wake(); setFounding(true); }}>{t("ui.newGuild")}</Button>
          <Button onClick={() => { wake(); set({ panel: "settings" }); }}>{t("ui.settings")}</Button>
          <Tongue />
        </nav>
      )}
      {!founding && past.length > 0 && (
        <aside className="past">
          <h2>{t("ui.past")}</h2>
          <ul>{past.slice(0, 5).map((p, i) => <li key={i}><Icon kind={p.win ? "ember" : "emberOut"} size={1.3} /><b>{p.guild}</b><span>{p.ending ? `${t(`story.end.${p.ending}.0`)}, ${low(t(`difficulty.${p.difficulty}`))}` : p.win ? t("ui.pastWin", { d: low(t(`difficulty.${p.difficulty}`)) }) : t("ui.pastLoss", { day: p.day })}</span></li>)}</ul>
        </aside>
      )}
    </main>
  );
}
