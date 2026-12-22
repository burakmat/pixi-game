/** [what you do, what comes of it] */
type Option = [string, string];
export interface Scene {
  title: string;
  text: string;
  c: [Option, Option];
}
/** Everything one person says and does. Their past is in docs/story.md, their numbers in content/cast.ts. */
export interface CastText {
  /** What you can see at the bar before you hire them, and one thing they say. Two or three sentences. */
  story: string;
  /** Said when you take them on. One line, in quotes. */
  arrive: string;
  /** Name and plain effect of what only they have. */
  quirk: [string, string];
  /** Name and plain effect of their heroic move. */
  heroic: [string, string];
  /** Late one night they tell you part of it. First option: you listen. Second: you are practical, or hard. */
  confide: Scene;
  /** They ask for your help with it. First option: yes, it goes on the board. Second: not now. */
  ask: Scene;
  /** What the job is called on the board. */
  quest: string;
  /** How it ends. First option: they put it down. Second: they keep it, and it keeps them sharp. */
  end: Scene;
  /** Six things they say to nobody in particular, sitting in the hall. Under 60 characters each. */
  barks: string[];
  /** Two more, for the last ten nights. */
  late: string[];
  /** Under 30 characters each: as the fight starts, with their heroic move, when a friend falls. */
  battle: [string, string, string];
  /** What the Whisper says about them, to you, at night. */
  whisper: string;
  /** After the last night, if they lived. */
  epilogue: string;
  /** If they did not. */
  lost: string;
}
