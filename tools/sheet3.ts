import { backdrop, worldMap } from "../src/pixel/scenery";
import { Px } from "../src/pixel/px";
import { savePng } from "./png";
const p = new Px(384 * 3 + 20, 216 * 3 + 20);
(["marsh","wood","road","barrows","pass","deep","siege"] as const).forEach((r, i) => p.draw(backdrop(r), (i % 3) * 390, Math.floor(i / 3) * 222));
savePng(p, process.argv[2]); savePng(worldMap(), process.argv[3], 2);
