/**
 * Sheet music. One token is one step: a note, `.` for silence, `-` to hold the last note.
 * `|` is only there for the eye.
 */
export type Voice = "lute" | "bass" | "flute" | "strings" | "choir" | "bell" | "drum" | "low";
export interface Song {
  /** Steps a second. */
  rate: number;
  gain: number;
  tracks: { voice: Voice; gain: number; play: string }[];
}

const arp = (chords: string, shape: (n: string[]) => string[]) => chords.trim().split(/\s*;\s*/).map((c) => shape(c.split(" ")).join(" ")).join(" | ");
const rolling = (n: string[]) => [n[0], n[1], n[2], n[3], n[2], n[1]];
const sparse = (n: string[]) => [n[0], ".", n[2], ".", n[3], "."];
const rest = (bars: number, steps: number) => Array(bars * steps).fill(".").join(" ");

const Dm = "D3 A3 D4 F4", C = "C3 G3 C4 E4", F = "F3 A3 C4 F4", Am = "A2 E3 A3 C4", G = "G2 D3 G3 B3";
const VERSE = [Dm, C, Dm, Am, Dm, C, Am, Dm].join(";");
const CHORUS = [F, C, G, Dm, F, C, Am, Dm].join(";");

export const SONGS: Record<string, Song> = {
  tavern: {
    rate: 4.6, gain: 0.8,
    tracks: [
      { voice: "lute", gain: 0.5, play: `${arp(VERSE, rolling)} | ${arp(VERSE, rolling)} | ${arp(CHORUS, rolling)} | ${arp(CHORUS, sparse)}` },
      { voice: "bass", gain: 0.5, play: `${arp(VERSE.replace(/3/g, "2"), (n) => [n[0], "-", "-", ".", n[1], "."])} | ${arp(VERSE.replace(/3/g, "2"), (n) => [n[0], "-", "-", ".", n[1], "."])} | ${arp(CHORUS.replace(/3/g, "2"), (n) => [n[0], "-", "-", n[1], "-", "."])} | ${arp(CHORUS.replace(/3/g, "2"), (n) => [n[0], "-", "-", "-", "-", "."])}` },
      { voice: "flute", gain: 0.3, play: `${rest(8, 6)} |
        D5 - E5 F5 - E5 | E5 - D5 C5 - . | D5 - F5 A5 - G5 | E5 - - - . . | F5 - E5 D5 - A4 | C5 - D5 E5 - C5 | A4 - C5 E5 - C#5 | D5 - - - . . |
        A5 - G5 F5 - A5 | G5 - E5 C5 - . | D5 - G5 B5 - A5 | F5 - E5 D5 - . | C6 - A5 F5 - A5 | G5 - E5 G5 - . | E5 - D5 C5 - E5 | D5 - - - - . | ${rest(8, 6)}` },
      { voice: "drum", gain: 0.12, play: `${rest(8, 6)} | ${Array(16).fill("k . h k . h").join(" ")} | ${rest(8, 6)}` },
    ],
  },
  title: {
    rate: 2.9, gain: 0.85,
    tracks: [
      { voice: "lute", gain: 0.5, play: arp(`${VERSE};${CHORUS}`, (n) => [n[0], n[1], n[2], n[3], ".", "."]) },
      { voice: "choir", gain: 0.14, play: arp(`${VERSE};${CHORUS}`, (n) => [n[1], "-", "-", "-", "-", "-"]) },
      { voice: "bell", gain: 0.16, play: `${rest(3, 6)} | . . . . . A5 | ${rest(3, 6)} | D5 . . . . . | ${rest(3, 6)} | . . . F5 . . | ${rest(3, 6)} | D5 . . . . .` },
    ],
  },
  battle: {
    rate: 8.6, gain: 0.75,
    tracks: [
      { voice: "drum", gain: 0.55, play: "K . h k . h K . K . h k S . h . | K . h k . h K . K K h k S . S S" },
      { voice: "low", gain: 0.4, play: `D2 D2 . D2 D2 . F2 . D2 D2 . D2 C2 . E2 . | D2 D2 . D2 D2 . F2 . G2 G2 . G2 F2 . E2 . |
        A#1 A#1 . A#1 A#1 . D2 . C2 C2 . C2 C2 . E2 . | D2 D2 . D2 D2 . F2 . A1 A1 . A1 C#2 . E2 .` },
      { voice: "strings", gain: 0.2, play: `${rest(4, 16)} | D4 - - - F4 - - - E4 - - - C4 - - - | D4 - - - A4 - - - G4 - F4 - E4 - - - |
        A#3 - - - D4 - F4 - E4 - - - G4 - - - | F4 - - - D4 - - - C#4 - - - A3 - - - ` },
      { voice: "lute", gain: 0.3, play: `${rest(8, 16)} | D4 D4 F4 D4 A4 D4 F4 D4 C4 C4 E4 C4 G4 C4 E4 C4 | D4 D4 F4 D4 A4 D4 F4 D4 G4 G4 A#4 G4 A4 G4 F4 E4 |
        A#3 A#3 D4 A#3 F4 A#3 D4 A#3 C4 C4 E4 C4 G4 C4 E4 C4 | D4 F4 A4 D5 A4 F4 D4 F4 C#4 E4 A4 C#5 A4 E4 C#4 E4` },
    ],
  },
  boss: {
    rate: 7.2, gain: 0.85,
    tracks: [
      { voice: "drum", gain: 0.7, play: "K . . K . . S . K . k K . . S . | K . . K . . S . K K k K S . S S" },
      { voice: "low", gain: 0.5, play: "D2 - . D2 D#2 . D2 . D2 - . D2 F2 . D#2 . | D2 - . D2 D#2 . D2 . A#1 - . A#1 A1 . C2 ." },
      { voice: "choir", gain: 0.24, play: `D4 - - - - - - - D#4 - - - - - - - | D4 - - - - - - - A#3 - - - A3 - - - | F4 - - - - - - - D#4 - - - - - - - | D4 - - - - - - - C4 - - - C#4 - - -` },
      { voice: "strings", gain: 0.16, play: `${rest(4, 16)} | A4 - - - A#4 - - - A4 - - - F4 - - - | G4 - - - F4 - - - D#4 - - - C#4 - - - | D5 - - - A#4 - - - A4 - - - F#4 - - - | G4 - - - D#4 - - - C#4 - - - - - - -` },
      { voice: "bell", gain: 0.22, play: `D4 ${Array(31).fill(".").join(" ")}` },
    ],
  },
  dark: {
    rate: 2.4, gain: 0.8,
    tracks: [
      { voice: "choir", gain: 0.22, play: "D3 - - - - - - - | D#3 - - - - - - - | D3 - - - - - - - | C3 - - - - - - -" },
      { voice: "bell", gain: 0.18, play: ". . . . A4 . . . | . . . . . . G4 . | . . . . F4 . . . | . . . . . . . ." },
      { voice: "low", gain: 0.2, play: "D2 - - - - - - - | - - - - - - . . | D2 - - - - - - - | A1 - - - - - . ." },
    ],
  },
};

const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export function pitch(note: string): number {
  const m = /^([A-G]#?)(\d)$/.exec(note)!;
  return 440 * 2 ** ((NAMES.indexOf(m[1]) + (Number(m[2]) + 1) * 12 - 69) / 12);
}
