/**
 * Sheet music. One token is one step: a note, `D3+A3` for several at once, `.` for silence.
 * `*8` after any of them makes it last eight steps. `|` is only there for the eye.
 *
 * Everything is on D. The theme is the Flamebearers' song, five rising notes, D E F A B, and then nothing: that is where the
 * last verse should be. Other songs get a piece of it. In `flame` it goes on to the sixth, high D, for the first time, and in `whole` she gets there by herself.
 * In `dawn` it does so quietly, and the F is sharp: the only place in the game where the home chord is major.
 */
export type Voice = "gut" | "bow" | "dig" | "gurdy" | "flute" | "voice" | "choir" | "horn" | "bell" | "breath" | "drum";
/** On the last night it goes on past what a fight can come to: one more for everything that comes back. */
export type Heat = 0 | 1 | 2 | 3 | 4;
export interface Song {
  /** Steps a second. */
  rate: number;
  gain: number;
  /** `far` tracks are heard from another room, or from outside. */
  /** `heat` is how badly a fight has to be going before this is heard: see `heat` in audio.ts. With none, it is always there. */
  tracks: { voice: Voice; gain: number; far?: boolean; heat?: Heat; play: string }[];
}

const x = (n: number, bar: string) => Array(n).fill(bar).join(" | ");

// Battle, in seven: four, four, three, three.
const dig = (root: string, up: string, bite: string) => `${root} . ${root} ${root} ${root} . ${root} ${root} ${up} . ${root} ${bite} . ${root}`;
const onD = dig("D2", "F2", "D#2"), onBb = dig("A#1", "D2", "C2"), onG = dig("G1", "A#1", "A1"), onA = dig("A1", "C2", "A#1");
const SEVEN = "D . t . D . t . D . . t . . | D . t . D . t D D . t t . t";

// The gallop under the flame.
const ride = (r: string, up: string) => x(2, `${r} . ${r} ${r} . ${r} ${r} . ${r} . ${up} ${up} . ${r} ${up} .`);

const MARCH = "D2 D2 . D2 D2 . D2 D2 . D2 D#2 . D#2 . F2 .";
const marchOn = (root: string, bite: string) => MARCH.replaceAll("D#2", bite).replaceAll("F2", bite).replace(/\bD2/g, root);

export const SONGS: Record<string, Song> = {
  // The song, as far as anybody can sing it.
  title: {
    rate: 2, gain: 1,
    tracks: [
      { voice: "gurdy", gain: 0.08, play: "D2+A2*104 | D2*40" },
      { voice: "voice", gain: 0.55, play: ".*16 | D4*2 E4*2 F4*4 | A4*2 B4*12 .*2 | .*58 | A4*2 B4*9 .*35" },
      { voice: "bow", gain: 0.19, play: ".*28 | F3*10 E3*8 D3*8 | .*18 | D3*2 E3*2 F3*4 | A3*2 B3*14 | .*12 | A#2+F3*8 | A2+E3*10 .*18" },
      { voice: "bow", gain: 0.13, play: ".*82 | G2*7 E2*11 | .*44" },
      { voice: "flute", gain: 0.2, play: ".*48 | A4*3 G4*1 E4*4 | F4*2 D4*6 | .*80" },
      { voice: "bell", gain: 0.4, far: true, play: "D3*64 | A2*64 | D3*16" },
      { voice: "drum", gain: 1.1, far: true, play: ".*72 | d*3 d*13 | d*3 d*13 | d*3 d*37" },
      { voice: "breath", gain: 0.6, play: ".*12 i*4 .*52 i*4 .*22 i*4 .*36 o*10" },
    ],
  },

  // Somebody picking at a low string by the fire. Safe, as long as nobody finishes the tune.
  tavern: {
    rate: 2, gain: 1,
    tracks: [
      { voice: "gut", gain: 0.95, play: `D2*3 A2*1 D3*4 | .*8 | A#1*3 F2*1 A#2*4 | .*8 | F2*3 C3*1 F3*4 | .*8 | C2*3 G2*1 E3*4 | A1*4 E2*4 |
        D2*4 A2*2 F3*2 | D2*5 A2*1 D3*2 | G2*4 D3*2 B3*2 | .*8 | A#1*4 F2*2 D3*2 | .*8 | A1*3 E2*1 C3*4 | .*8 |
        D2*8 | .*8 | .*4 A2*4 | .*8 | D2*8 | .*8 | A#1*3 F2*1 A2*4 | .*8 | A1*8 | D2*8` },
      { voice: "flute", gain: 0.2, play: `.*32 | A4*3 G4*1 F4*4 | D4*6 .*2 | E4*3 F4*1 G4*2 E4*2 | C4*2 A3*6 |
        .*16 | D4*2 B3*6 | .*8 | D4*2 F4*4 E4*2 | D4*6 .*2 | C4*4 A3*4 | .*8 |
        .*16 | D4*2 E4*2 F4*4 | .*24 | F4*2 E4*1 D4*5 | .*24` },
      { voice: "bow", gain: 0.11, play: ".*64 | D3+F3*15 . | D3+G3*15 . | D3+F3*15 . | C3+E3*15 . | .*24 | D#3*6 D3*10 | .*40" },
      { voice: "gurdy", gain: 0.07, play: "D2+A2*120 .*8 D2*72 .*8" },
      { voice: "drum", gain: 0.6, play: `.*64 | ${x(4, "d*5 d*11")} | .*80` },
      { voice: "bell", gain: 0.4, far: true, play: ".*156 D3*52" },
    ],
  },

  // The same tune with holes in it, and somebody else in the room.
  tavernLate: {
    rate: 2, gain: 1.15,
    tracks: [
      { voice: "gut", gain: 1, play: `D2*3 A2*1 D#3*4 | .*8 | A#1*8 | .*8 | F2*4 B2*4 | .*16 | A1*8 |
        D2*8 | .*8 | G2*4 D3*2 A#3*2 | .*24 | A1*3 D#2*5 | .*8 |
        D2*8 | .*24 | D2*8 | .*24 | G#1*8 | D2*8` },
      { voice: "flute", gain: 0.19, play: ".*32 | A4*3 G#4*1 F4*4 | .*8 | E4*3 F4*5 | .*40 | D4*2 F4*4 D#4*2 | .*40 | D4*2 E4*6 | .*56" },
      { voice: "bow", gain: 0.11, play: ".*64 | D3+F3*15 . | .*16 | D3+D#3*12 .*4 | .*40 | D#3*16 | .*40" },
      { voice: "gurdy", gain: 0.08, play: "D2*96 .*16 D2+D#2*64 .*32" },
      { voice: "breath", gain: 0.6, play: ".*50 i*4 o*8 .*50 i*4 o*8 .*52 i*4 o*8 .*20" },
      { voice: "bell", gain: 0.35, far: true, play: ".*24 G#2*132 D3*52" },
    ],
  },

  // Seven beats, so it never settles into a dance. Drums and low strings, and a line that climbs and is pushed back.
  battle: {
    rate: 7.6, gain: 0.9,
    tracks: [
      { voice: "drum", gain: 0.6, heat: 0, play: `${x(11, SEVEN)} | D . t . D . t . D . . t . . | B*6 t*2 B*3 t t t` },
      { voice: "drum", gain: 0.5, play: `${x(5, "B*56")} | B*56` },
      { voice: "dig", gain: 0.42, heat: 1, play: `${x(6, onD)} | ${onBb} | ${onA} | ${onD} | ${onD} | ${onBb} | ${onBb} | ${onG} | ${onG} | ${onA} | ${onA} |
        ${onBb} | ${onBb} | ${onG} | ${onG} | ${x(3, onD)} | .*14` },
      { voice: "bow", gain: 0.14, heat: 1, play: ".*56 | D4*14 D#4*14 | D4*14 C4*14 | A3*14 D4*14 | F4*28 | D4*14 A#3*14 | A3*14 C4*14 | D4*14 E4*14 | F4*28 | D#4*28 | D4*14 .*14" },
      { voice: "horn", gain: 0.17, heat: 2, play: "D3+A3*26 .*2 | C3+G3*26 .*2 | D3+A3*26 .*2 | D#3+A#3*26 .*2 | D3+A3*26 .*2 | A#2+F3*26 .*2 | G2+D3*26 .*2 | A2+E3*26 .*2 | A#2+F3*26 .*2 | G2+D3*26 .*2 | D3+A3*26 .*30" },
      { voice: "drum", gain: 0.9, heat: 2, play: `.*224 | ${x(7, ".*8 i*6")} | .*14` },
    ],
  },

  // Slow and heavy. A choir of men in bare fifths, a semitone from where they should be.
  boss: {
    rate: 5.6, gain: 0.85,
    tracks: [
      { voice: "drum", gain: 0.65, play: `${x(7, "B*6 B*2 t*4 D*4 | B*6 B*2 t*2 D*2 B*2 D t")} | B*6 B*2 t*4 D*4 | B*8 B*8` },
      { voice: "dig", gain: 0.42, heat: 0, play: `${x(8, "D2*3 D2*3 D2*2 D#2*3 D#2*3 C2*2")} | ${x(2, "A#1*3 A#1*3 A#1*2 C2*3 A#1*3 F2*2")} | ${x(2, "G#1*3 G#1*3 G#1*2 A#1*3 G#1*3 D#2*2")} | ${x(3, "D2*3 D2*3 D2*2 D#2*3 D#2*3 C2*2")} | .*16` },
      { voice: "choir", gain: 0.34, heat: 1, play: `D3+A3+D4*32 | D#3+A#3+D#4*16 D3+A3+D4*16 | F3+C4+F4*16 D#3+A#3+D#4*16 | D3+A3+D4*32 |
        A#2+F3+D4*32 | G#2+D#3+C4*32 | D3+A3+D4*8 D3+A3+E4*8 D3+A3+F4*16 | D3+G#3+F4*14 .*18` },
      { voice: "bow", gain: 0.11, heat: 1, play: ".*64 | A4*32 | G4*8 F4*8 D#4*16 | D4*32 | D#4*32 | .*64" },
      { voice: "horn", gain: 0.17, heat: 2, play: "D3+A3*30 .*2 | D#3+A#3*14 .*2 D3+A3*14 .*2 | F2+C3*14 .*2 D#2+A#2*14 .*2 | D3+A3*30 .*2 | A#2+F3*30 .*2 | G#2+D#3*30 .*2 | D3+A3*30 .*2 | D3+G#3*14 .*18" },
      { voice: "gurdy", gain: 0.1, play: "D2*126 .*66 D2*64" },
      { voice: "bell", gain: 0.4, far: true, play: "D3*128 | G#2*64 | D3*64" },
    ],
  },

  // Three knocks and a horn a long way off; then the drums; then the choir; then everything, and it stops dead.
  siege: {
    rate: 6.4, gain: 0.92,
    tracks: [
      { voice: "drum", gain: 0.75, play: `${x(3, "k*6 k*6 k*20")} | ${x(4, "B*16 | B*8 B*8")} | ${x(4, "B*16 | B*6 B*6 B*4")} | ${x(7, "B*6 B*6 B*4")} | .*16` },
      { voice: "drum", gain: 0.5, play: `${x(6, "d*3 d*13")} | ${x(4, "D . . D . . D . t . D . . t D . | D . . D . . D . t . D t . t t t")} |
        ${x(4, "D . t D . t D . t . D . t . D t | D . t D . t D t t . D t . t t t")} | ${x(7, "D . t D . t D t t . D t D t D t")} | .*16` },
      { voice: "dig", gain: 0.4, play: `.*96 | ${x(4, MARCH)} | ${x(2, marchOn("A#1", "C2"))} | ${x(2, marchOn("A1", "A#1"))} |
        ${x(2, MARCH)} | ${x(2, marchOn("A#1", "C2"))} | ${x(2, marchOn("G1", "A1"))} | ${x(2, marchOn("A1", "A#1"))} |
        ${x(2, MARCH)} | ${x(2, marchOn("F2", "G2"))} | ${x(2, marchOn("D#2", "F2"))} | ${MARCH} | .*16` },
      { voice: "horn", gain: 0.22, far: true, play: ".*16 D2+A2*14 .*18 | D2+A2*8 D#2+A#2*8 | .*16 | D2+A2*14 .*2 | .*384" },
      { voice: "horn", gain: 0.13, play: ".*224 .*128 | D3+A3*29 .*3 | F2+C3*29 .*3 | D#3+A#3*29 .*3 | D3+A3*14 .*18" },
      { voice: "choir", gain: 0.33, play: ".*224 | D3+A3+D4*32 | A#2+F3+D4*32 | G2+D3+A#3*32 | A2+E3+A3*30 .*2 | D3+A3+F4*28 .*4 | F3+C4+F4*28 .*4 | D#3+A#3+G4*28 .*4 | D3+A3+F4*14 .*18" },
      { voice: "bow", gain: 0.12, play: ".*64 | D3*30 .*2 | A3*32 A#3*32 | A3*32 | G3*32 | D4*16 E4*16 | F4*32 | D4*16 A#3*16 | C4*16 A3*16 | .*128" },
      { voice: "voice", gain: 0.45, play: ".*352 | A4*32 | B4*32 | A#4*32 | A4*14 .*18" },
      { voice: "bell", gain: 0.4, far: true, play: ".*224 D3*128 | D3*64 | D3*64" },
      { voice: "breath", gain: 1, play: ".*464 i*14 .*2" },
    ],
  },

  // Under the ground. Nothing keeps time.
  dark: {
    rate: 1.5, gain: 1.1,
    tracks: [
      { voice: "gurdy", gain: 0.1, play: "D2*34 .*4 | D2+D#2*26 .*16" },
      { voice: "choir", gain: 0.28, far: true, play: ".*14 D3+G#3*12 .*14 | D#3+A3*12 .*12 | C#3+G3*10 .*6" },
      { voice: "flute", gain: 0.17, play: ".*7 A3*2 B3*8 .*17 | D#4*2 D4*8 .*20 | A3*2 G#3*8 .*6" },
      { voice: "bell", gain: 0.4, far: true, play: ".*22 D3*34 | G#2*24" },
      { voice: "drum", gain: 0.9, far: true, play: ".*10 i*20 k*2 k*24 i*17 d*1 d*6" },
      { voice: "breath", gain: 0.7, play: ".*28 i*3 o*5 .*28 i*3 o*5 .*8" },
    ],
  },

  // Aeris, in the next room, with the lute. She gets as far as she always does.
  verse: {
    rate: 2, gain: 1.35,
    tracks: [
      { voice: "voice", gain: 0.42, play: ".*16 | D4*2 E4*2 F4*4 | A4*2 B4*8 .*6 | .*8 | A4*2 G4*2 F4*4 | E4*3 F4*1 D4*10 .*2 | D4*2 E4*2 F4*4 | A4*2 B4*10 .*4 | .*24" },
      { voice: "gut", gain: 0.85, play: "D2*2 A2*2 D3*4 | D2*2 A2*2 F3*4 | D2*2 A2*2 D3*4 | F2*2 C3*2 F3*4 | G2*4 D3*4 | A#1*2 F2*2 D3*4 | F2*2 C3*6 | A1*2 E2*2 C3*4 | D2*8 | D2*2 A2*2 D3*4 | G2*2 D3*14 | .*24" },
      { voice: "gurdy", gain: 0.05, play: "D2+A2*88 .*24" },
      { voice: "breath", gain: 0.5, play: ".*12 i*4 .*36 i*4 .*36 o*8 .*12" },
      { voice: "bell", gain: 0.3, far: true, play: ".*92 G#2*20" },
    ],
  },

  // Aeris again, on the night when she has the last verse. It goes up. She had always taken it down.
  whole: {
    rate: 2, gain: 1.35,
    tracks: [
      { voice: "voice", gain: 0.42, play: ".*16 | D4*2 E4*2 F4*4 | A4*2 B4*8 .*6 | .*8 | A4*2 G4*2 F4*4 | E4*3 F4*1 D4*10 .*2 | D4*2 E4*2 F4*4 | A4*2 B4*6 | D5*14 .*2 | .*16" },
      { voice: "gut", gain: 0.85, play: "D2*2 A2*2 D3*4 | D2*2 A2*2 F3*4 | D2*2 A2*2 D3*4 | F2*2 C3*2 F3*4 | G2*4 D3*4 | A#1*2 F2*2 D3*4 | F2*2 C3*6 | A1*2 E2*2 C3*4 | D2*8 | D2*2 A2*2 D3*4 | G2*2 D3*14 | .*24" },
      { voice: "gurdy", gain: 0.05, play: "D2+A2*104 .*8" },
      { voice: "breath", gain: 0.5, play: ".*12 i*4 .*36 i*4 .*36 o*8 .*12" },
      { voice: "bell", gain: 0.3, far: true, play: ".*92 D3*20" },
    ],
  },

  // "Get up." Everything that was ever left out of the song, at once.
  flame: {
    rate: 7.2, gain: 0.95,
    tracks: [
      { voice: "drum", gain: 0.8, play: `B*16 B*16 | ${x(6, "B*6 B*6 B*4 | B*6 B*6 B*2 B*2")} | B*8 B*8 B*4 B*4 B*4 B*4` },
      { voice: "drum", gain: 0.5, play: `${x(3, "D . . D . . D . t . D . . t D . | D . t D . t D . t . D t D t t t")} | ${x(5, "D . t D . t D t t . D t D t D t | D . t D . t D t D D t t D t t t")}` },
      { voice: "dig", gain: 0.4, play: `${ride("D2", "A2")} | ${ride("A#1", "F2")} | ${ride("F2", "C3")} | ${ride("C2", "G2")} | ${ride("D2", "A2")} | ${ride("G1", "D2")} | ${ride("A#1", "F2")} | ${ride("A1", "E2")}` },
      { voice: "choir", gain: 0.36, heat: 1, play: "D3+A3+D4*30 .*2 | A#2+F3+D4*30 .*2 | F3+C4+F4*30 .*2 | C3+G3+E4*30 .*2 | D3+A3+F4*30 .*2 | G2+D3+B3*30 .*2 | A#2+F3+D4*30 .*2 | A2+E3+C#4*28 .*4" },
      { voice: "horn", gain: 0.2, heat: 2, play: "D3*4 E3*4 F3*8 A3*16 | .*32 | A3*8 F3*8 C4*16 | .*32 | D3*4 E3*4 F3*8 A3*16 | B3*30 .*2 | D4*24 C4*8 | A3*16 C#4*14 .*2" },
      { voice: "voice", gain: 0.5, heat: 3, play: ".*32 | D4*8 F4*8 A4*14 .*2 | C5*8 A4*8 F4*14 .*2 | E4*8 G4*8 C5*14 .*2 | D4*4 E4*4 F4*8 A4*16 | B4*30 .*2 | D5*30 .*2 | C#5*16 A4*14 .*2" },
      { voice: "bow", gain: 0.13, heat: 4, play: ".*128 | A4*32 | G4*16 B4*16 | A#4*16 F4*16 | E4*16 G4*14 .*2" },
      { voice: "bell", gain: 0.45, heat: 4, play: "D3*64 | F3*64 | D3*32 G2*32 | A#2*32 A2*32" },
    ],
  },

  // The song again, with the light on, and all of it.
  dawn: {
    rate: 2, gain: 1,
    tracks: [
      { voice: "voice", gain: 0.5, play: ".*8 | D4*2 E4*2 F#4*4 | A4*2 B4*6 | D5*14 .*2 | .*64 | B4*4 A4*4 | F#4*3 E4*1 D4*10 .*2" },
      { voice: "bow", gain: 0.1, play: "D3+A3*16 | G2+D3*8 | D3+F#3+A3*16 | B2+F#3*8 | G2+D3*8 | D3+A3*8 | A2+E3*8 | D2+A2*8 | G2+D3*8 | D3+A3*16 | G2+B3*8 | D3+F#3+A3*13 .*3" },
      { voice: "bow", gain: 0.15, play: ".*72 | D3*2 E3*2 F#3*4 | A3*2 B3*6 | D4*14 .*2 | .*24" },
      { voice: "flute", gain: 0.18, play: ".*40 | F#4*2 D4*2 E4*4 | D4*2 B3*6 | A4*2 F#4*2 D4*4 | E4*8 | .*18 G4*6 | F#4*12 .*20" },
      { voice: "gut", gain: 0.8, play: ".*24 | D2*2 A2*2 D3*2 F#3*2 | A3*8 | B1*2 F#2*2 D3*4 | G2*2 D3*2 B3*4 | D2*2 A2*2 F#3*4 | A1*2 E2*2 C#3*4 | D2*8 | G2*8 | D2*2 A2*2 D3*2 F#3*2 | A3*8 | G2*2 D3*6 | D2*2 A2*2 D3*2 F#3*2 | A3*8" },
      // A bell carries a minor third of its own; struck on B, that third is D.
      { voice: "bell", gain: 0.4, far: true, play: ".*24 B2*64 | B2*24 | F#3*16" },
      { voice: "drum", gain: 0.8, play: ".*72 | d*3 d*13 | d*3 d*13 | .*24" },
    ],
  },
};

const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export function pitch(note: string): number {
  const m = /^([A-G]#?)(\d)$/.exec(note)!;
  return 440 * 2 ** ((NAMES.indexOf(m[1]) + (Number(m[2]) + 1) * 12 - 69) / 12);
}
