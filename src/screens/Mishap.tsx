import { Component, type ReactNode } from "react";
import { t } from "../locale";

/** If a screen breaks, offer a way back. The game saves every change, so a reload loses nothing. */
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
        <p>{t("ui.mishapText")}</p>
        <button className="btn ember" onClick={() => location.reload()}>{t("ui.mishapGo")}</button>
      </div>
    );
  }
}
