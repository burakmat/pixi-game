import "@fontsource/jacquard-24/400.css";
import "@fontsource/pirata-one/400.css";
import "@fontsource/alegreya/400.css";
import "@fontsource/alegreya/400-italic.css";
import "@fontsource/alegreya/700.css";
import "./styles.css";
import { createRoot } from "react-dom/client";
import * as audio from "./audio/audio";
import { getState, set } from "./game/store";
import { App } from "./screens/App";
import { takeControls } from "./screens/controls";
import { Mishap } from "./screens/Mishap";
import { installFrames } from "./screens/ui";

installFrames();
takeControls();
if (import.meta.env.DEV) Object.assign(window, { hearth: { getState, set, audio } });
createRoot(document.getElementById("app")!).render(<Mishap><App /></Mishap>);
