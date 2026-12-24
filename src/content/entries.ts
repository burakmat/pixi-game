import type { QuestKind, RegionId, StatKey } from "../rules/types";

/** How a party can go in, when it is not simply walked in. What each does, and what it costs, is in rules/entry.ts. */
export const ENTRY: Record<string, { stat: StatKey; icon: string }> = {
  quiet: { stat: "dex", icon: "m:hidden" },
  break: { stat: "str", icon: "m:shove" },
  read: { stat: "int", icon: "m:trap" },
  pray: { stat: "fai", icon: "m:ward" },
  talk: { stat: "cha", icon: "m:horn" },
};
export type EntryId = "quiet" | "break" | "read" | "pray" | "talk";
/** So much of it has to be somebody's own, and more of it the worse the place is. */
export const entryAt = (level: number) => 8 + Math.floor(level / 3);
/** A plain hunt is a plain hunt, and nobody is asked anything at the door on the last night. */
export const ENTRY_KINDS: QuestKind[] = ["boss", "tale", "hollow", "owed", "reclaim"];
/** What the country allows. */
export const ENTRIES: Record<RegionId | "hollow", [EntryId, EntryId]> = {
  marsh: ["talk", "break"], wood: ["quiet", "read"], road: ["talk", "quiet"], barrows: ["pray", "read"], pass: ["break", "read"], deep: ["pray", "break"],
  /** Whatever country they are found in. */
  hollow: ["pray", "quiet"],
};
