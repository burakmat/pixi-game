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
  /** What people call the thing only they have. Its effect is written from its numbers. */
  quirk: string;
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
  /** Under 30 characters each: as the fight starts, with the one move they are known for, when a friend falls. */
  battle: [string, string, string];
  /** What they are afraid of at night. You lie awake and hear it. */
  fear: string;
  /** Only for some: how they ask "Did you know?" when somebody died on "It has to be done". In place of story.knew, with {other} for the dead. Two or three short sentences. */
  knew?: string;
  /** After the last night, if they lived. */
  epilogue: string;
  /** If they did not. */
  lost: string;
}
