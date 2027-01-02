import { pitch, SONGS, type Heat, type Voice } from "./songs";

/**
 * All sound is made here at runtime from oscillators and noise. There are no audio files.
 *
 * music: song -> musicBus -> tone (dread closes it) -> duck (big sounds push it down) -> master
 * sounds: dry, room or far -> master
 * master: compressor -> a soft ceiling at -1.2 dB, so nothing can clip whatever is stacked up
 */
export interface Volumes {
  music: number;
  sounds: number;
}
const KEY = "thirteenth-flame.volume";
export const volumes: Volumes = { music: 0.6, sounds: 0.8 };
try {
  Object.assign(volumes, JSON.parse(localStorage.getItem(KEY) ?? "{}"));
} catch {
  // Blocked storage: defaults are fine.
}

/** Where a sound is heard from: at your hand, in the hall, or outside. */
interface Out { dry: AudioNode; room: AudioNode; far: AudioNode }

let ctx: AudioContext | undefined;
let musicBus: GainNode, musicFar: GainNode, soundBus: GainNode, soundFar: GainNode;
let tone: BiquadFilterNode, toneFar: BiquadFilterNode, duck: GainNode, coldGain: GainNode;
let sounds: Out;
/** One slow hand and one slow throat, shared by every bow and voice, to spare an oscillator a note. */
let bowSway: OscillatorNode, throatSway: OscillatorNode;
let noiseBuf: AudioBuffer;
let song: string | undefined;
let songOut: { near: GainNode; far: GainNode; heats: GainNode[] } | undefined;
/** How a fight is going: -1 one of yours is left, 0 nobody has bled, 1 it is a fight, 2 somebody is about to die. */
let hot = 0;
let cursor = 0;
let nextAt = 0;
let fireOn = false;
let fireGain: GainNode | undefined;
let dread = 0;

/** Browsers only allow sound after a click or key, so this is called from every one of them. Only the first starts anything, and says so. */
export function wake(): boolean {
  if (ctx) {
    if (ctx.state === "suspended") void ctx.resume();
    return false;
  }
  ctx = new AudioContext();
  const gain = (value: number, ...to: AudioNode[]) => {
    const g = ctx!.createGain();
    g.gain.value = value;
    for (const n of to) g.connect(n);
    return g;
  };
  const ceiling = ctx.createWaveShaper();
  ceiling.curve = Float32Array.from({ length: 4097 }, (_, i) => {
    const v = i / 2048 - 1, a = Math.abs(v);
    return Math.sign(v) * (a < 0.6 ? a : 0.6 + 0.27 * Math.tanh((a - 0.6) / 0.27));
  });
  ceiling.connect(ctx.destination);
  const master = ctx.createDynamicsCompressor();
  master.threshold.value = -12;
  master.knee.value = 8;
  master.ratio.value = 8;
  master.attack.value = 0.004;
  master.release.value = 0.2;
  // The compressor turns everything up by about 6 dB on its own; this takes it back.
  master.connect(gain(0.6, ceiling));

  const hall = ctx.createConvolver();
  hall.buffer = echo(3.8);
  hall.connect(gain(0.9, master));

  duck = gain(1, master, gain(0.3, hall));
  tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.connect(duck);
  toneFar = ctx.createBiquadFilter();
  toneFar.type = "lowpass";
  toneFar.connect(hall);
  toneFar.connect(gain(0.12, master));
  musicBus = gain(0, tone);
  musicFar = gain(0, toneFar);

  soundBus = gain(0, master);
  soundFar = gain(0, hall);
  sounds = { dry: soundBus, room: gain(1, soundBus, gain(0.3, soundFar)), far: gain(1, gain(0.35, soundBus), soundFar) };

  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

  const sway = (hz: number) => { const o = ctx!.createOscillator(); o.frequency.value = hz; o.start(); return o; };
  bowSway = sway(4.3);
  throatSway = sway(5.1);
  // Under the music as the nights run out: D, and the note beside it.
  coldGain = gain(0, musicBus);
  const cold = ctx.createBiquadFilter();
  cold.type = "lowpass";
  cold.frequency.value = 300;
  cold.connect(coldGain);
  for (const [f, cents] of [[73.4, 0], [77.8, 5]]) {
    const o = ctx.createOscillator();
    o.type = "sawtooth";
    o.frequency.value = f;
    o.detune.value = cents;
    o.connect(cold);
    o.start();
  }

  setVolumes(volumes);
  setDread(dread);
  setInterval(schedule, 90);
  setInterval(crackle, 130);
  document.addEventListener("visibilitychange", () => void (document.hidden ? ctx!.suspend() : ctx!.resume()));
  if (song) {
    const s = song;
    song = undefined;
    music(s);
  }
  if (fireOn) fire(true);
  return true;
}

export function setVolumes(v: Partial<Volumes>) {
  Object.assign(volumes, v);
  try {
    localStorage.setItem(KEY, JSON.stringify(volumes));
  } catch {
    // Same as above.
  }
  if (!ctx) return;
  for (const g of [musicBus, musicFar]) g.gain.setTargetAtTime(volumes.music ** 1.6 * 1.8, ctx.currentTime, 0.05);
  for (const g of [soundBus, soundFar]) g.gain.setTargetAtTime(volumes.sounds ** 1.6, ctx.currentTime, 0.05);
}

/** 0 on the first night, 1 on the last: the music loses its top end and something hums under it. */
export function setDread(n: number) {
  dread = n;
  if (!ctx) return;
  // Once it is morning there is nothing left outside.
  const d = song === "dawn" ? 0 : n;
  for (const f of [tone, toneFar]) f.frequency.setTargetAtTime(9000 - 6200 * d * d, ctx.currentTime, 1);
  coldGain.gain.setTargetAtTime(0.03 * d * d, ctx.currentTime, 2);
}

/** A big cold stone room: a short gap, then a tail that goes dark before it goes quiet. */
function echo(seconds: number) {
  const rate = ctx!.sampleRate, n = rate * seconds, gap = rate * 0.02;
  const b = ctx!.createBuffer(2, n, rate);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    let low = 0;
    for (let i = gap | 0; i < n; i++) {
      const t = (i - gap) / n;
      low += (Math.random() * 2 - 1 - low) * (0.42 * (1 - t) ** 2 + 0.03);
      d[i] = low * Math.exp(-5.5 * t) * (1 - t);
    }
  }
  return b;
}

const strings = new Map<string, AudioBuffer>();
/** A plucked string: the shape of the pull, a little roughened, fed round a short loop that wears it smooth. */
function pluck(freq: number): AudioBuffer {
  const key = freq.toFixed(2);
  const hit = strings.get(key);
  if (hit) return hit;
  const rate = ctx!.sampleRate;
  const b = ctx!.createBuffer(1, rate * 4, rate);
  const d = b.getChannelData(0);
  const len = Math.round(rate / freq);
  const loop = new Float32Array(len);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const x = i / len;
    last = last * 0.9 + (Math.random() * 2 - 1) * 0.1;
    loop[i] = (x < 0.22 ? x / 0.22 : (1 - x) / 0.78) + last * 0.9;
  }
  // Without this the loop keeps a constant push to one side, which is a thump and not a note.
  const mean = loop.reduce((a, v) => a + v, 0) / len;
  const peak = loop.reduce((a, v) => Math.max(a, Math.abs(v - mean)), 0);
  for (let i = 0; i < len; i++) loop[i] = (loop[i] - mean) / peak;
  for (let i = 0; i < d.length; i++) {
    const at = i % len;
    d[i] = loop[at] * Math.min(1, (d.length - i) / rate);
    loop[at] = (loop[at] * 0.5 + loop[(at + 1) % len] * 0.5) * 0.993;
  }
  strings.set(key, b);
  return b;
}

function env(at: number, peak: number, attack: number, hold: number, release: number, to: AudioNode) {
  const g = ctx!.createGain();
  g.gain.setValueAtTime(0.0001, at);
  g.gain.linearRampToValueAtTime(peak, at + attack);
  g.gain.setValueAtTime(peak, at + attack + hold);
  g.gain.exponentialRampToValueAtTime(0.0001, at + attack + hold + release);
  g.connect(to);
  return g;
}
function osc(type: OscillatorType, from: number, to: number, at: number, len: number, out: AudioNode, detune = 0) {
  const o = ctx!.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(from, at);
  if (to !== from) o.frequency.exponentialRampToValueAtTime(Math.max(1, to), at + len);
  o.detune.value = detune;
  o.connect(out);
  o.start(at);
  o.stop(at + len + 0.05);
  return o;
}
function filter(type: BiquadFilterType, freq: number, q: number, out: AudioNode) {
  const f = ctx!.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  f.connect(out);
  return f;
}
function hiss(at: number, len: number, type: BiquadFilterType, from: number, to: number, q: number, out: AudioNode) {
  const s = ctx!.createBufferSource();
  s.buffer = noiseBuf;
  s.loop = true;
  const f = filter(type, from, q, out);
  f.frequency.setValueAtTime(from, at);
  f.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + len);
  s.connect(f);
  s.start(at, Math.random() * 1.9);
  s.stop(at + len + 0.05);
  return f;
}
/** Two strings of equal weight cancel each other out every few seconds, which sounds like a machine. So the second is quieter. */
function half(out: AudioNode) {
  const g = ctx!.createGain();
  g.gain.value = 0.45;
  g.connect(out);
  return g;
}
/** Vibrato that only comes in once the note has settled. */
function sway(notes: OscillatorNode[], by: OscillatorNode, cents: number, at: number, settle: number) {
  const depth = ctx!.createGain();
  depth.gain.setValueAtTime(0, at + settle * 0.4);
  depth.gain.linearRampToValueAtTime(cents, at + settle);
  by.connect(depth);
  for (const o of notes) depth.connect(o.detune);
  // The shared oscillator never stops, so it would keep every note it ever moved.
  notes[0].onended = () => by.disconnect(depth);
}
/** What a mouth does to a buzz. */
const VOWELS = {
  oo: [[390, 2.2, 1], [780, 5, 0.35], [2600, 8, 0.06]],
  oh: [[470, 2.2, 1], [860, 5, 0.5], [2650, 8, 0.09]],
  ah: [[720, 2.2, 1], [1150, 5, 0.6], [2850, 8, 0.15]],
};
function mouth(vowel: keyof typeof VOWELS, f: number, at: number, len: number, out: AudioNode, opensTo?: keyof typeof VOWELS) {
  const into = ctx!.createGain();
  VOWELS[vowel].forEach(([hz, q, level], i) => {
    const g = ctx!.createGain();
    g.gain.value = level;
    g.connect(out);
    // A singer never lets the first resonance fall below the note.
    const band = filter("bandpass", Math.max(hz, f * 1.03), q, g);
    if (opensTo) {
      band.frequency.setValueAtTime(Math.max(hz, f * 1.03), at + len * 0.15);
      band.frequency.linearRampToValueAtTime(Math.max(VOWELS[opensTo][i][0], f * 1.03), at + len * 0.6);
    }
    into.connect(band);
  });
  return into;
}

type Play = (token: string, at: number, len: number, gain: number, out: AudioNode) => void;
const VOICES: Record<Voice, Play> = {
  gut(token, at, _len, gain, out) {
    const f = pitch(token), rate = ctx!.sampleRate;
    const s = ctx!.createBufferSource();
    s.buffer = pluck(f);
    // The loop is a whole number of samples long, so high notes come out flat or sharp. This puts them right.
    s.playbackRate.value = (f * (Math.round(rate / f) + 0.5)) / rate;
    const g = ctx!.createGain();
    g.gain.value = gain * 0.5;
    s.connect(filter("lowpass", 950, 0.5, g));
    g.connect(out);
    s.start(at + Math.random() * 0.03);
  },
  bow(token, at, len, gain, out) {
    const f = pitch(token), attack = Math.min(0.7, len * 0.35), all = len + 0.5;
    const e = env(at, gain, attack, len - attack, 0.5, out);
    const body = filter("peaking", 430, 1.1, e);
    body.gain.value = 5;
    const soft = filter("lowpass", 300, 0.4, body);
    soft.frequency.setValueAtTime(300, at);
    soft.frequency.linearRampToValueAtTime(Math.min(2000, 500 + f * 4), at + attack * 1.4);
    soft.frequency.linearRampToValueAtTime(600, at + all);
    sway([osc("sawtooth", f, f, at, all, soft, -2), osc("sawtooth", f, f, at, all, half(soft), 6)], bowSway, 13, at, Math.min(1.6, len));
    hiss(at, all, "bandpass", 1900, 1500, 0.8, env(at, gain * 0.05, attack * 0.5, len - attack, 0.3, out));
  },
  dig(token, at, len, gain, out) {
    const f = pitch(token), all = Math.min(len, 0.4) * 0.7 + 0.13;
    const bite = filter("lowpass", 1500, 1.2, env(at, gain, 0.008, Math.min(len, 0.4) * 0.5, 0.13, out));
    bite.frequency.setValueAtTime(1500, at);
    bite.frequency.exponentialRampToValueAtTime(260, at + all);
    osc("sawtooth", f, f, at, all, bite, Math.random() * 10 - 5);
    hiss(at, 0.05, "bandpass", 1200, 700, 1, env(at, gain * 0.25, 0.002, 0.008, 0.04, out));
  },
  gurdy(token, at, len, gain, out) {
    const f = pitch(token), attack = Math.min(2.5, len * 0.3), all = len + 1.6;
    const e = env(at, gain, attack, len - attack, 1.6, out);
    const nose = filter("peaking", 640, 2, e);
    nose.gain.value = 7;
    const soft = filter("lowpass", 700, 0.3, nose);
    // The wheel is not quite round.
    const wheel = ctx!.createGain();
    wheel.gain.setValueAtTime(1, at);
    for (let t = 0.7; t < len; t += 0.7 + Math.random() * 0.5) wheel.gain.linearRampToValueAtTime(0.72 + Math.random() * 0.28, at + t);
    wheel.connect(soft);
    osc("sawtooth", f, f, at, all, wheel, -2);
    osc("sawtooth", f, f, at, all, half(wheel), 6);
  },
  flute(token, at, len, gain, out) {
    const f = pitch(token), attack = Math.min(0.22, len * 0.3), all = len + 0.35;
    const o = osc("triangle", f, f, at, all, filter("lowpass", f * 2.6, 0.4, env(at, gain, attack, len - attack, 0.35, out)));
    o.detune.setValueAtTime(-35, at);
    o.detune.linearRampToValueAtTime(0, at + attack * 1.3);
    sway([o], throatSway, 9, at, Math.min(1.4, len));
    // More air than note, to begin with.
    const air = env(at, gain * 0.9, attack * 0.4, len * 0.15, len * 0.85, out);
    hiss(at, all, "bandpass", f * 1.01, f, 9, air);
    hiss(at, all, "bandpass", f * 3, f * 2.4, 1.5, env(at, gain * 0.13, attack * 0.5, len - attack, 0.3, out));
  },
  voice(token, at, len, gain, out) {
    const f = pitch(token), attack = Math.min(0.35, len * 0.35), all = len + 0.55;
    const e = env(at, gain, attack, len - attack, 0.55, out);
    const lips = mouth("oo", f, at, all, e, len > 2 ? "ah" : "oh");
    const o = osc("sawtooth", f, f, at, all, lips);
    o.detune.setValueAtTime(-70, at);
    o.detune.linearRampToValueAtTime(0, at + Math.min(0.24, len * 0.4));
    sway([o], throatSway, 20, at, Math.min(1.8, len));
    hiss(at, all, "bandpass", 1500, 1900, 0.9, env(at, gain * 0.07, attack * 0.5, len - attack, 0.5, out));
  },
  choir(token, at, len, gain, out) {
    const f = pitch(token), attack = Math.min(0.6, len * 0.35), all = len + 0.5;
    const lips = mouth("oh", f, at, all, env(at, gain, attack, len - attack, 0.5, out));
    const o = osc("sawtooth", f, f, at, all, lips, Math.random() * 12 - 6);
    // The second singer is the first one heard through a wandering delay.
    const second = ctx!.createDelay(0.1), drift = ctx!.createGain();
    second.delayTime.value = 0.018 + Math.random() * 0.012;
    drift.gain.value = 0.0006;
    throatSway.connect(drift).connect(second.delayTime);
    o.connect(second).connect(lips);
    o.onended = () => throatSway.disconnect(drift);
  },
  horn(token, at, len, gain, out) {
    const f = pitch(token), attack = Math.min(0.5, len * 0.4), all = len + 0.4;
    const bell = filter("lowpass", 180, 0.9, env(at, gain, attack, len - attack, 0.4, out));
    bell.frequency.setValueAtTime(180, at);
    bell.frequency.linearRampToValueAtTime(Math.min(1300, f * 7), at + Math.max(attack, len * 0.55));
    bell.frequency.linearRampToValueAtTime(260, at + all);
    for (const d of [-6, 5]) {
      const o = osc("sawtooth", f, f, at, all, bell, d);
      o.detune.setValueAtTime(d - 90, at);
      o.detune.linearRampToValueAtTime(d, at + attack * 0.6);
    }
  },
  /** Cast bronze, minor third and all. */
  bell(token, at, _len, gain, out) {
    const f = pitch(token);
    for (const [k, level, ring] of [[0.5, 0.4, 7], [1, 0.8, 5], [1.19, 0.4, 3.6], [1.5, 0.16, 2.6], [2, 0.5, 2.2], [2.74, 0.16, 1.2]]) {
      osc("sine", f * k, f * k, at, ring, env(at, gain * level, 0.006, 0, ring - 0.01, out));
    }
  },
  /** `i` in, `o` out. */
  breath(token, at, len, gain, out) {
    const [from, to] = token === "i" ? [900, 1900] : [1500, 620];
    hiss(at, len, "bandpass", from, to, 1.3, env(at, gain, len * (token === "i" ? 0.7 : 0.25), 0.01, len * (token === "i" ? 0.25 : 0.7), out));
  },
  /** `D` the middle of a frame drum, `d` the same with the fingers, `t` the rim, `B` the big drum, `k` a door, `i` iron. */
  drum(kind, at, _len, gain, out) {
    if (kind === "D" || kind === "d") {
      const g = gain * (kind === "D" ? 1 : 0.55);
      osc("sine", 112, 62, at, 0.42, env(at, g, 0.003, 0.03, 0.38, out));
      osc("triangle", 205, 150, at, 0.14, env(at, g * 0.22, 0.002, 0.01, 0.13, out));
      hiss(at, 0.07, "lowpass", 900, 300, 0.6, env(at, g * 0.4, 0.002, 0.008, 0.06, out));
    } else if (kind === "t") {
      osc("triangle", 330, 290, at, 0.05, env(at, gain * 0.16, 0.001, 0.006, 0.045, out));
      hiss(at, 0.06, "bandpass", 1300, 900, 1.1, env(at, gain * 0.5, 0.001, 0.006, 0.055, out));
    } else if (kind === "B") {
      osc("sine", 88, 38, at, 1, env(at, gain * 1.15, 0.004, 0.06, 0.95, out));
      osc("triangle", 150, 62, at, 0.2, env(at, gain * 0.35, 0.002, 0.02, 0.18, out));
      hiss(at, 0.24, "lowpass", 700, 160, 0.6, env(at, gain * 0.6, 0.002, 0.02, 0.22, out));
    } else if (kind === "k") knock(at, gain, out);
    else if (kind === "i") ring(at, 410, 0.4, gain * 0.4, out);
  },
};
/** A fist on thick boards. */
function knock(at: number, gain: number, out: AudioNode) {
  osc("sine", 128, 74, at, 0.2, env(at, gain, 0.002, 0.02, 0.19, out));
  osc("sine", 243, 214, at, 0.09, env(at, gain * 0.45, 0.001, 0.008, 0.085, out));
  osc("triangle", 415, 390, at, 0.045, env(at, gain * 0.2, 0.001, 0.004, 0.04, out));
  hiss(at, 0.04, "lowpass", 2200, 500, 0.6, env(at, gain * 0.5, 0.001, 0.004, 0.035, out));
  knuckle(at, gain * 0.3, out);
}
/** Small dry wood: a block, a latch, a bead on a table. */
function wood(at: number, f: number, gain: number, out: AudioNode) {
  osc("sine", f, f * 0.93, at, 0.055, env(at, gain, 0.001, 0.004, 0.05, out));
  osc("sine", f * 2.43, f * 2.3, at, 0.022, env(at, gain * 0.4, 0.001, 0.002, 0.02, out));
  hiss(at, 0.014, "bandpass", f * 3.4, f * 2, 1, env(at, gain * 0.5, 0.0005, 0.002, 0.011, out));
}
/** Old iron, more clank than ring. */
function ring(at: number, f: number, len: number, gain: number, out: AudioNode) {
  for (const [k, level, d] of [[1, 1, 1], [2.32, 0.5, 0.6], [3.87, 0.25, 0.35]]) osc("sine", f * k, f * k * 0.995, at, len * d, env(at, gain * level, 0.001, 0.004, len * d - 0.005, out));
  hiss(at, 0.02, "bandpass", f * 5, f * 3, 1, env(at, gain * 0.6, 0.0005, 0.003, 0.016, out));
}

/** What of a blow can be heard on something as small as a phone. */
function knuckle(at: number, gain: number, out: AudioNode) {
  osc("triangle", 620, 420, at, 0.06, env(at, gain, 0.001, 0.008, 0.05, out));
  hiss(at, 0.04, "bandpass", 1800, 700, 0.8, env(at, gain * 1.3, 0.001, 0.005, 0.034, out));
}

interface Track { voice: Voice; gain: number; far: boolean; heat?: Heat; length: number; at: Map<number, { tokens: string[]; len: number }> }
const parsed = new Map<string, Track[]>();
function sheet(name: string) {
  let s = parsed.get(name);
  if (!s) {
    s = SONGS[name].tracks.map((t) => {
      const at: Track["at"] = new Map();
      let length = 0;
      for (const token of t.play.split(/\s+/)) {
        if (!token || token === "|") continue;
        const [what, times] = token.split("*");
        if (what !== ".") at.set(length, { tokens: what.split("+"), len: Number(times ?? 1) });
        length += Number(times ?? 1);
      }
      return { voice: t.voice, gain: t.gain, far: !!t.far, heat: t.heat, length, at };
    });
    parsed.set(name, s);
  }
  return s;
}
function schedule() {
  if (!ctx || !song || !songOut || ctx.state !== "running" || volumes.music === 0) return;
  const step = 1 / SONGS[song].rate;
  if (nextAt < ctx.currentTime) nextAt = ctx.currentTime + 0.05;
  while (nextAt < ctx.currentTime + 0.35) {
    for (const t of sheet(song)) {
      const s = t.at.get(cursor % t.length);
      if (s) for (const token of s.tokens) VOICES[t.voice](token, nextAt, s.len * step, t.gain * 0.5 * (0.9 + Math.random() * 0.2), t.far ? songOut.far : t.heat === undefined ? songOut.near : songOut.heats[t.heat]);
    }
    cursor++;
    nextAt += step;
  }
}

export function music(name: string | undefined) {
  if (song === name) return;
  song = name;
  if (!ctx) return;
  const old = songOut;
  if (old) {
    for (const g of [old.near, old.far]) { g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(0, ctx.currentTime, 0.5); }
    setTimeout(() => { old.near.disconnect(); old.far.disconnect(); }, 3500);
  }
  songOut = undefined;
  setDread(dread);
  if (!name) return;
  const start = (to: AudioNode) => {
    const g = ctx!.createGain();
    g.gain.setValueAtTime(0.0001, ctx!.currentTime);
    g.gain.setTargetAtTime(SONGS[name].gain, ctx!.currentTime + 0.25, 0.4);
    g.connect(to);
    return g;
  };
  const near = start(musicBus);
  songOut = { near, far: start(musicFar), heats: [0, 1, 2, 3, 4].map((n) => { const g = ctx!.createGain(); g.gain.value = open(n); g.connect(near); return g; }) };
  cursor = 0;
  nextAt = ctx.currentTime + 0.5;
}

const open = (n: number) => (hot >= n ? 1 : 0.0001);
/** The song stays the same and grows, or is stripped to its drum, by what is happening on the board. */
export function heat(n: -1 | Heat) {
  if (hot === n) return;
  hot = n;
  if (ctx) songOut?.heats.forEach((g, i) => g.gain.setTargetAtTime(open(i), ctx!.currentTime, 0.25));
}
export const playing = () => song;

/** The hearth. */
export function fire(on: boolean) {
  fireOn = on;
  if (!ctx) return;
  if (!fireGain) {
    fireGain = ctx.createGain();
    fireGain.gain.value = 0;
    fireGain.connect(soundBus);
    const s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    s.loop = true;
    s.connect(filter("lowpass", 240, 0.7, fireGain));
    s.start();
  }
  fireGain.gain.setTargetAtTime(on ? 0.17 : 0, ctx.currentTime, 0.4);
}
function crackle() {
  if (!ctx || !fireOn || ctx.state !== "running" || Math.random() > 0.36) return;
  spit(ctx.currentTime + Math.random() * 0.1, 1);
}
function spit(at: number, gain: number) {
  const f = 700 + Math.random() ** 2 * 3000;
  hiss(at, 0.02 + Math.random() * 0.03, "bandpass", f, f * 0.6, 2, env(at, gain * (0.04 + Math.random() * 0.1), 0.001, 0.002, 0.03, soundBus));
}

/** How far the music drops for a sound, and for how long. Everything else just sits on top of it. */
const HUSH: Partial<Record<Sound, [number, number]>> = {
  knock: [0.12, 3], ignite: [0.2, 2.4], windup: [0.55, 1], interrupt: [0.3, 0.35], perfect: [0.3, 0.4], heroic: [0.35, 1.2], phase: [0.2, 1.8],
  boom: [0.3, 1.2], ember: [0.5, 0.6], whisper: [0.35, 1.4], bad: [0.4, 1.2], good: [0.4, 1.4], horn: [0.5, 1.4], heartbeat: [0.6, 0.5], hit: [0.7, 0.1], crit: [0.6, 0.15], block: [0.7, 0.1], down: [0.6, 0.3], fell: [0.06, 1.6], gone: [0.7, 0.3], save: [0.35, 0.9], rise: [0.5, 1],
};
const last: Record<string, number> = {};
export type Sound = keyof typeof SOUNDS;
export function play(name: Sound) {
  if (!ctx || ctx.state !== "running" || volumes.sounds === 0) return;
  const at = ctx.currentTime;
  // Ten hits on one tick should not be ten times as loud.
  if (at - (last[name] ?? -1) < 0.045) return;
  last[name] = at;
  const hush = HUSH[name];
  if (hush) {
    duck.gain.cancelScheduledValues(at);
    duck.gain.setTargetAtTime(hush[0], at, 0.03);
    duck.gain.setTargetAtTime(1, at + hush[1], 0.5);
  }
  SOUNDS[name](at, sounds);
}
const jitter = (n: number) => n * (0.92 + Math.random() * 0.16);
const { gut, bow, voice, choir, horn, bell, breath, drum } = VOICES;
const SOUNDS = {
  // Under the hand: wood, paper, leather. No echo.
  hover: (t: number, o: Out) => wood(t, jitter(520), 0.035, o.dry),
  click: (t: number, o: Out) => wood(t, jitter(290), 0.2, o.dry),
  no: (t: number, o: Out) => { wood(t, 150, 0.26, o.dry); wood(t + 0.09, 128, 0.22, o.dry); },
  page: (t: number, o: Out) => {
    hiss(t, 0.2, "bandpass", 600, 2300, 0.8, env(t, 0.24, 0.06, 0.02, 0.12, o.dry));
    hiss(t + 0.14, 0.09, "bandpass", 2600, 1100, 0.9, env(t + 0.14, 0.18, 0.008, 0.01, 0.07, o.dry));
  },
  quill: (t: number, o: Out) => {
    let at = t;
    for (let i = 0; i < 8; i++) {
      const len = 0.05 + Math.random() * 0.09;
      hiss(at, len, "bandpass", jitter(i % 2 ? 2900 : 2200), jitter(i % 2 ? 2100 : 3000), 2.2, env(at, 0.26 + Math.random() * 0.12, len * 0.3, 0.001, len * 0.6, o.dry));
      at += len + (i === 4 ? 0.13 : 0.02);
    }
    wood(at + 0.05, 640, 0.04, o.dry);
  },
  equip: (t: number, o: Out) => {
    hiss(t, 0.14, "bandpass", 700, 1300, 2.4, env(t, 0.14, 0.05, 0.01, 0.08, o.dry));
    wood(t + 0.12, 230, 0.2, o.dry);
    ring(t + 0.125, 760, 0.07, 0.035, o.dry);
  },
  unlock: (t: number, o: Out) => {
    hiss(t, 0.18, "bandpass", 1500, 2300, 5, env(t, 0.13, 0.06, 0.02, 0.09, o.room));
    ring(t + 0.24, 930, 0.05, 0.08, o.room);
    osc("sawtooth", 58, 83, t + 0.36, 0.34, filter("bandpass", 900, 4, env(t + 0.36, 0.16, 0.1, 0.1, 0.13, o.room)));
    ring(t + 0.74, 640, 0.08, 0.09, o.room);
    knock(t + 0.77, 0.42, o.room);
  },
  // Things you get: low and close.
  coin: (t: number, o: Out) => {
    wood(t, 170, 0.2, o.dry);
    [0.01, 0.07, 0.12, 0.2].forEach((d, i) => ring(t + d, jitter(880 - i * 70), 0.07, 0.06 - i * 0.008, o.dry));
  },
  build: (t: number, o: Out) => [0, 0.3, 0.62].forEach((d) => { knock(t + d, 0.4 + d * 0.2, o.room); ring(t + d, jitter(560), 0.05, 0.05, o.room); }),
  learn: (t: number, o: Out) => { gut("D3", t, 1, 0.5, o.room); gut("A3", t + 0.2, 1, 0.4, o.room); bow("D3", t, 0.9, 0.12, o.room); },
  level: (t: number, o: Out) => { gut("D2", t, 1, 0.6, o.room); for (const [n, d] of [["D3", 0], ["A3", 0.14], ["E4", 0.3]] as const) bow(n, t + d, 1.2 - d, 0.13, o.room); },
  good: (t: number, o: Out) => {
    drum("B", t, 1, 0.4, o.room);
    for (const n of ["C3", "G3"]) horn(n, t, 0.55, 0.2, o.room);
    for (const n of ["D3", "A3", "D4"]) horn(n, t + 0.6, 1.3, 0.19, o.room);
    drum("B", t + 0.6, 1, 0.5, o.room);
  },
  bad: (t: number, o: Out) => { drum("B", t, 1, 0.45, o.room); for (const n of ["D3", "G#2"]) bow(n, t, 0.7, 0.22, o.room); for (const n of ["C#3", "G2"]) bow(n, t + 0.75, 1.3, 0.24, o.room); },
  send: (t: number, o: Out) => { drum("D", t, 1, 0.4, o.room); drum("D", t + 0.26, 1, 0.5, o.room); gut("D2", t + 0.26, 1, 0.55, o.room); gut("A2", t + 0.3, 1, 0.4, o.room); },
  pour: (t: number, o: Out) => { for (let i = 0; i < 5; i++) osc("sine", 300 + i * 70, 420 + i * 90, t + i * 0.055, 0.07, env(t + i * 0.055, 0.08, 0.01, 0.01, 0.05, o.dry)); },
  heal: (t: number, o: Out) => { breath("i", t, 0.35, 0.05, o.room); for (const [f, d] of [[220, 0], [329.6, 0.08]]) osc("sine", f, f, t + d, 0.6, env(t + d, 0.13, 0.12, 0.06, 0.4, o.room)); },
  shield: (t: number, o: Out) => { knuckle(t, 0.14, o.room); wood(t, 190, 0.22, o.room); for (const f of [146.8, 220]) osc("triangle", f * 0.94, f, t, 0.4, env(t, 0.16, 0.05, 0.06, 0.28, o.room)); },
  save: (t: number, o: Out) => { breath("i", t, 0.45, 0.24, o.room); drum("D", t + 0.4, 1, 0.55, o.room); gut("D2", t + 0.42, 1, 0.6, o.room); bow("A3", t + 0.42, 0.9, 0.16, o.room); },
  rise: (t: number, o: Out) => {
    hiss(t, 0.3, "bandpass", 420, 900, 1.2, env(t, 0.22, 0.12, 0.02, 0.15, o.room));
    drum("D", t + 0.3, 1, 0.45, o.room);
    osc("sawtooth", 146.8, 220, t + 0.12, 0.95, filter("lowpass", 900, 0.7, env(t + 0.12, 0.15, 0.4, 0.15, 0.4, o.room)));
    osc("sawtooth", 73.4, 110, t + 0.12, 0.95, filter("lowpass", 700, 0.7, env(t + 0.12, 0.17, 0.4, 0.15, 0.4, o.room)));
    drum("D", t + 0.72, 1, 0.6, o.room);
  },
  die: (t: number, o: Out) => { for (let i = 0; i < 7; i++) wood(t + i * 0.07 + i * i * 0.01, jitter(430), 0.26 - i * 0.028, o.dry); },
  // The hall and the road.
  night: (t: number, o: Out) => {
    bell("D3", t, 1, 0.3, o.far);
    const f = hiss(t, 2.6, "bandpass", 260, 620, 1.4, env(t, 0.45, 1, 0.3, 1.3, o.room));
    f.frequency.cancelScheduledValues(t + 0.01);
    f.frequency.linearRampToValueAtTime(600, t + 1.2);
    f.frequency.linearRampToValueAtTime(220, t + 2.6);
  },
  dawn: (t: number, o: Out) => { gut("D3", t, 1, 0.45, o.room); gut("A3", t + 0.42, 1, 0.38, o.room); breath("o", t + 0.2, 1.1, 0.05, o.room); },
  wind: (t: number, o: Out) => {
    const at = [[0, 240], [1.5, 640], [2.4, 420], [3.4, 760], [5.4, 190]];
    const low = hiss(t, 5.4, "bandpass", 240, 240, 1.2, env(t, 0.95, 1.9, 1.1, 2.4, o.room));
    const thin = hiss(t, 5.4, "bandpass", 700, 700, 14, env(t + 0.4, 0.6, 2.2, 0.6, 2.2, o.room));
    for (const [f, k] of [[low, 1], [thin, 1.9]] as const) {
      f.frequency.cancelScheduledValues(t);
      f.frequency.setValueAtTime(240 * k, t);
      for (const [d, hz] of at.slice(1)) f.frequency.linearRampToValueAtTime(hz * k, t + d);
    }
  },
  knock: (t: number, o: Out) => { for (const d of [0, 0.95, 1.9]) knock(t + d, 1.1, o.far); },
  /** The bar goes up, and then it is a heavy door on two hinges, and the night comes in. */
  door: (t: number, o: Out) => {
    knock(t, 0.7, o.room);
    wood(t + 0.1, 130, 0.3, o.room);
    for (const [d, len, a, b] of [[0.5, 0.5, 74, 118], [1.15, 0.9, 92, 61]]) osc("sawtooth", a, b, t + d, len, filter("bandpass", 680, 6, env(t + d, 0.2, len * 0.3, 0.06, len * 0.55, o.room)));
    hiss(t + 0.9, 2.4, "bandpass", 260, 700, 1.3, env(t + 0.9, 0.5, 1, 0.3, 1, o.room));
  },
  /** What can be heard of all that with a wall in between. */
  beyond: (t: number, o: Out) => {
    for (const d of [0, 0.24 + Math.random() * 0.3, 0.9 + Math.random() * 0.4]) { osc("sine", jitter(66), 36, t + d, 0.3, env(t + d, 0.4, 0.004, 0.03, 0.26, o.far)); hiss(t + d, 0.2, "lowpass", 260, 90, 0.7, env(t + d, 0.5, 0.01, 0.02, 0.17, o.far)); }
  },
  /** Iron that has hung on two nails for a year. */
  steel: (t: number, o: Out) => {
    hiss(t, 0.34, "bandpass", 1500, 3600, 5, env(t, 0.3, 0.05, 0.1, 0.18, o.room));
    ring(t + 0.24, 510, 1.5, 0.2, o.room);
    osc("sine", 146.8, 146.8, t + 0.24, 1.6, env(t + 0.24, 0.16, 0.02, 0.1, 1.4, o.room));
  },
  ignite: (t: number, o: Out) => {
    for (const d of [0, 0.42]) { hiss(t + d, 0.09, "bandpass", 1800, 3400, 1.4, env(t + d, 0.26, 0.02, 0.01, 0.055, o.room)); ring(t + d, 1100, 0.04, 0.05, o.room); }
    hiss(t + 0.95, 0.7, "lowpass", 160, 1300, 0.7, env(t + 0.95, 0.5, 0.25, 0.05, 0.4, o.room));
    osc("sine", 52, 92, t + 0.95, 0.7, env(t + 0.95, 0.4, 0.22, 0.05, 0.42, o.room));
    hiss(t + 1.2, 2.4, "lowpass", 800, 260, 0.6, env(t + 1.2, 0.42, 0.3, 0.6, 1.5, o.room));
    for (let i = 0; i < 16; i++) spit(t + 1.1 + Math.random() * 2.2, 2.2);
    for (const n of ["D3", "A3"]) bow(n, t + 1.3, 1.6, 0.13, o.room);
  },
  step: (t: number, o: Out) => {
    knuckle(t, 0.09, o.room);
    osc("sine", 96, 55, t, 0.16, env(t, 0.42, 0.006, 0.02, 0.13, o.room));
    hiss(t, 0.05, "lowpass", 1200, 300, 0.6, env(t, 0.2, 0.002, 0.008, 0.04, o.room));
    // Boot full of snowmelt, then the board coming back up.
    hiss(t + 0.07, 0.2, "bandpass", 480, 1500, 3.5, env(t + 0.07, 0.24, 0.05, 0.02, 0.12, o.room));
    osc("sawtooth", 96, 134, t + 0.34, 0.26, filter("bandpass", 720, 7, env(t + 0.34, 0.12, 0.09, 0.04, 0.12, o.room)));
    for (const [d, f] of [[0.46, 720], [0.71, 610]]) osc("sine", f, f * 1.5, t + d, 0.03, env(t + d, 0.035, 0.002, 0.004, 0.025, o.room));
  },
  heartbeat: (t: number, o: Out) => { for (const [d, g, f] of [[0, 0.8, 74], [0.27, 0.6, 62]]) { osc("triangle", f * 5, f * 3, t + d, 0.07, env(t + d, g * 0.2, 0.004, 0.01, 0.055, o.dry)); osc("sine", f, 41, t + d, 0.22, env(t + d, g, 0.012, 0.03, 0.18, o.dry)); osc("triangle", f * 2, 82, t + d, 0.09, env(t + d, g * 0.45, 0.006, 0.01, 0.075, o.dry)); hiss(t + d, 0.09, "lowpass", 420, 160, 0.7, env(t + d, g * 0.7, 0.008, 0.01, 0.07, o.dry)); } },
  whisper: (t: number, o: Out) => {
    // Not a word. Something like one.
    for (const [d, len, a, b] of [[0, 0.16, 1300, 2100], [0.2, 0.17, 700, 900], [0.42, 0.34, 2400, 1700], [0.82, 0.42, 1500, 900]]) {
      hiss(t + d, len, "bandpass", a, b, 4, env(t + d, 0.85, len * 0.3, 0.02, len * 0.6, o.room));
      hiss(t + d, len, "bandpass", a * 1.9, b * 1.7, 5, env(t + d, 0.42, len * 0.2, 0.02, len * 0.6, o.room));
    }
    voice("D#4", t + 0.2, 1.1, 0.16, o.far);
  },
  // Blows.
  swing: (t: number, o: Out) => hiss(t, 0.13, "bandpass", jitter(520), 1300, 1.2, env(t, 1, 0.05, 0.01, 0.07, o.dry)),
  hit: (t: number, o: Out) => {
    knuckle(t, 0.34, o.room);
    osc("sine", jitter(150), 46, t, 0.2, env(t, 0.62, 0.002, 0.02, 0.17, o.room));
    hiss(t, 0.09, "lowpass", jitter(2000), 350, 0.8, env(t, 0.42, 0.001, 0.012, 0.075, o.room));
  },
  crit: (t: number, o: Out) => {
    knuckle(t, 0.42, o.room);
    osc("sine", 170, 36, t, 0.38, env(t, 0.8, 0.002, 0.04, 0.33, o.room));
    osc("sawtooth", 120, 40, t, 0.2, filter("lowpass", 900, 0.7, env(t, 0.4, 0.001, 0.02, 0.18, o.room)));
    hiss(t, 0.05, "bandpass", 2600, 1200, 0.7, env(t, 0.6, 0.001, 0.01, 0.04, o.room));
    hiss(t + 0.03, 0.2, "lowpass", 1100, 200, 0.7, env(t + 0.03, 0.42, 0.004, 0.02, 0.17, o.room));
  },
  block: (t: number, o: Out) => { knock(t, 0.5, o.room); ring(t, jitter(370), 0.16, 0.12, o.room); },
  arrow: (t: number, o: Out) => {
    osc("triangle", 150, 105, t, 0.09, env(t, 0.24, 0.001, 0.012, 0.075, o.dry));
    hiss(t + 0.02, 0.2, "bandpass", 1900, 700, 2.2, env(t + 0.02, 0.3, 0.02, 0.03, 0.13, o.dry));
  },
  magic: (t: number, o: Out) => { hiss(t, 0.3, "bandpass", 330, 900, 5, env(t, 0.5, 0.07, 0.03, 0.18, o.room)); for (const d of [0, 34]) osc("triangle", jitter(196), 294, t, 0.28, env(t, 0.15, 0.05, 0.03, 0.18, o.room), d); },
  cast: (t: number, o: Out) => { hiss(t, 0.5, "bandpass", 260, 1200, 1.4, env(t, 0.36, 0.16, 0.04, 0.28, o.room)); for (const d of [-9, 9]) osc("sawtooth", 73.4, 110, t, 0.5, filter("lowpass", 700, 0.8, env(t, 0.14, 0.12, 0.06, 0.3, o.room)), d); },
  ember: (t: number, o: Out) => {
    hiss(t, 1, "lowpass", 2400, 160, 0.8, env(t, 0.7, 0.012, 0.07, 0.85, o.room));
    osc("sine", 140, 34, t, 0.8, env(t, 0.75, 0.004, 0.06, 0.7, o.room));
    for (let i = 0; i < 8; i++) spit(t + 0.1 + Math.random() * 0.9, 2);
  },
  stun: (t: number, o: Out) => { knock(t, 0.35, o.room); for (const f of [207, 219.5]) osc("sine", f, f * 0.94, t, 0.55, env(t, 0.12, 0.003, 0.05, 0.48, o.room)); },
  /** What burned up. No weight in it: there is nothing left to fall. */
  gone: (t: number, o: Out) => {
    hiss(t, 0.42, "bandpass", 2400, 200, 0.9, env(t, 0.55, 0.012, 0.03, 0.36, o.room));
    hiss(t + 0.05, 0.6, "lowpass", 900, 240, 0.6, env(t + 0.05, 0.16, 0.05, 0.08, 0.45, o.room));
    for (let i = 0; i < 5; i++) spit(t + 0.04 + Math.random() * 0.5, 2);
  },
  /** One of yours. The body, then what they were carrying, and then nobody says anything. */
  fell: (t: number, o: Out) => {
    knuckle(t, 0.3, o.room);
    osc("sine", 104, 34, t, 0.44, env(t, 0.8, 0.004, 0.05, 0.38, o.room));
    hiss(t, 0.2, "lowpass", 900, 200, 0.7, env(t, 0.5, 0.004, 0.02, 0.17, o.room));
    osc("sine", 78, 32, t + 0.3, 0.42, env(t + 0.3, 0.6, 0.004, 0.04, 0.36, o.room));
    ring(t + 0.46, 520, 0.3, 0.12, o.room);
    ring(t + 0.6, 470, 0.22, 0.06, o.room);
    bow("D2", t + 0.55, 1.3, 0.16, o.far);
  },
  /** Somebody uncovers a light. */
  lamp: (t: number, o: Out) => { spit(t, 2.4); hiss(t + 0.02, 0.24, "bandpass", 420, 900, 1, env(t + 0.02, 0.12, 0.07, 0.02, 0.14, o.room)); },
  /** Bones, finding each other. */
  bones: (t: number, o: Out) => { for (let i = 0; i < 8; i++) wood(t + i * 0.055 + Math.random() * 0.03, jitter(300 + i * 34), 0.12 + i * 0.02, o.room); knock(t + 0.56, 0.3, o.room); },
  down: (t: number, o: Out) => {
    knuckle(t, 0.26, o.room);
    osc("sine", 110, 38, t, 0.34, env(t, 0.65, 0.004, 0.04, 0.3, o.room));
    hiss(t, 0.16, "lowpass", 800, 200, 0.7, env(t, 0.4, 0.004, 0.02, 0.13, o.room));
    osc("sine", 82, 34, t + 0.24, 0.36, env(t + 0.24, 0.5, 0.004, 0.04, 0.3, o.room));
    hiss(t + 0.24, 0.3, "bandpass", 700, 240, 0.8, env(t + 0.24, 0.24, 0.02, 0.03, 0.24, o.room));
  },
  windup: (t: number, o: Out) => {
    const shake = ctx!.createGain();
    shake.connect(env(t, 0.34, 0.92, 0.04, 0.05, o.room));
    // Shaking faster as it comes.
    for (let d = 0, gap = 0.14; d < 0.95; d += gap, gap = Math.max(0.03, gap * 0.87)) { shake.gain.setValueAtTime(1, t + d); shake.gain.linearRampToValueAtTime(0.35, t + d + gap * 0.9); }
    const soft = filter("lowpass", 300, 1.5, shake);
    soft.frequency.setValueAtTime(300, t);
    soft.frequency.exponentialRampToValueAtTime(1700, t + 1);
    osc("sawtooth", 73.4, 146.8, t, 1, soft);
    osc("sawtooth", 77.8, 155.6, t, 1, soft);
    hiss(t, 1, "bandpass", 300, 1500, 1.6, env(t, 0.2, 0.94, 0.01, 0.05, o.room));
  },
  interrupt: (t: number, o: Out) => {
    hiss(t, 0.05, "bandpass", 2300, 1500, 0.6, env(t, 1.2, 0.0008, 0.006, 0.042, o.room));
    hiss(t + 0.045, 0.07, "bandpass", 1300, 500, 1, env(t + 0.045, 0.5, 0.001, 0.006, 0.06, o.room));
    osc("sawtooth", 233, 55, t, 0.16, filter("lowpass", 1400, 0.8, env(t, 0.42, 0.001, 0.01, 0.14, o.room)));
    osc("sine", 160, 48, t, 0.22, env(t, 0.7, 0.002, 0.02, 0.19, o.room));
  },
  perfect: (t: number, o: Out) => {
    knock(t, 0.75, o.room);
    osc("sine", 92, 40, t, 0.4, env(t, 0.6, 0.003, 0.04, 0.34, o.room));
    ring(t, 587, 0.75, 0.15, o.room);
    ring(t + 0.004, 598, 0.6, 0.09, o.room);
  },
  heroic: (t: number, o: Out) => {
    osc("sine", 120, 32, t, 0.9, env(t, 0.75, 0.003, 0.08, 0.8, o.room));
    hiss(t, 0.3, "lowpass", 2200, 180, 0.7, env(t, 0.55, 0.002, 0.03, 0.26, o.room));
    drum("B", t + 0.02, 1, 0.3, o.room);
    for (const n of ["D3", "A3", "D4"]) horn(n, t + 0.05, 1.15, 0.2, o.room);
    for (const n of ["D3", "A3"]) choir(n, t + 0.1, 1.2, 0.24, o.room);
  },
  phase: (t: number, o: Out) => {
    hiss(t, 0.5, "bandpass", 300, 1600, 1.2, env(t, 0.35, 0.44, 0.01, 0.05, o.room));
    osc("sine", 110, 28, t + 0.5, 1.5, env(t + 0.5, 0.85, 0.004, 0.12, 1.3, o.room));
    hiss(t + 0.5, 0.6, "lowpass", 1500, 110, 0.7, env(t + 0.5, 0.6, 0.003, 0.05, 0.5, o.room));
    ring(t + 0.5, 233, 1.1, 0.13, o.far);
    for (const n of ["D3", "D#3", "A3"]) choir(n, t + 0.55, 1.7, 0.26, o.room);
  },
  horn: (t: number, o: Out) => { horn("D3", t, 0.55, 0.4, o.far); horn("A3", t + 0.55, 1.3, 0.4, o.far); horn("D3", t + 0.55, 1.3, 0.3, o.far); },
  boom: (t: number, o: Out) => { knuckle(t, 0.4, o.room); osc("sine", 90, 25, t, 1.4, env(t, 0.85, 0.003, 0.12, 1.25, o.room)); hiss(t, 0.7, "lowpass", 700, 80, 0.7, env(t, 0.65, 0.002, 0.06, 0.6, o.room)); },
};
