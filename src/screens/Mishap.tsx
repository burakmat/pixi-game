import { Component, type ReactNode } from "react";
import { asideBook } from "../game/store";
import { t } from "../locale";
import { safe } from "../rules/save";

/** If a screen breaks, offer a way back. The game saves every change, so a reload loses nothing. When it is the guild itself that breaks it, it can be put aside. */
export class Mishap extends Component<{ children: ReactNode }, { broken: boolean }> {
  state = { broken: false };
  static getDerivedStateFromError() {
    return { broken: true };
  }
  render() {
    if (!this.state.broken) return this.props.children;
    return (
      <div className="mishap">
        <h2>{t("ui.mishap")}</h2>
        <p>{t(safe ? "ui.mishapText" : "ui.mishapLost")}</p>
        <button className="btn ember" onClick={() => location.reload()}>{t("ui.mishapGo")}</button>
        <button className="btn plain" onClick={asideBook}>{t("ui.mishapAside")}</button>
      </div>
    );
  }
}
