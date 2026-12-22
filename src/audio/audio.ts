import { pitch, SONGS, type Voice } from "./songs";

/**
 * All sound is made here at runtime: plucked strings by feeding noise round a short loop, everything
 * else from oscillators and noise. There are no audio files.
 */
export interface Volumes {
  music: number;
  sounds: number;
}
const KEY = "last-hearth.volume";
export const volumes: Volumes = { music: 0.6, sounds: 0.8 };
try {
  Object.assign(volumes, JSON.parse(localStorage.getItem(KEY) ?? "{}"));
} catch {
  // Blocked storage: defaults are fine.
}

let ctx: AudioContext | undefined;
let musicBus: GainNode, soundBus: GainNode, tone: BiquadFilterNode, hall: ConvolverNode;
let noiseBuf: AudioBuffer;
let song: string | undefined;
let songGain: GainNode | undefined;
let cursor = 0;
let nextAt = 0;
let fireOn = false;
let fireGain: GainNode | undefined;
let coldGain: GainNode | undefined;
let dread = 0;

/** Browsers only allow sound after a click or key, so this is called from the first one. */
export function wake() {
  if (ctx) return void (ctx.state === "suspended" && ctx.resume());
  ctx = new AudioContext();
  const limit = ctx.createDynamicsCompressor();
  limit.threshold.value = -14;
  limit.ratio.value = 6;
  limit.connect(ctx.destination);
  hall = ctx.createConvolver();
  hall.buffer = echo(2.4);
  const wet = ctx.createGain();
  wet.gain.value = 0.32;
  hall.connect(wet).connect(limit);
  tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  musicBus = ctx.createGain();
  musicBus.connect(tone).connect(limit);
  tone.connect(hall);
  soundBus = ctx.createGain();
  soundBus.connect(limit);
  const send = ctx.createGain();
  send.gain.value = 0.35;
  soundBus.connect(send).connect(hall);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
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
}

export function setVolumes(v: Partial<Volumes>) {
  Object.assign(volumes, v);
  try {
    localStorage.setItem(KEY, JSON.stringify(volumes));
  } catch {
    // Same as above.
  }
  if (!ctx) return;
  musicBus.gain.setTargetAtTime(volumes.music ** 1.6 * 1.8, ctx.currentTime, 0.05);
  soundBus.gain.setTargetAtTime(volumes.sounds ** 1.6, ctx.currentTime, 0.05);
}

/** 0 on the first night, 1 on the last: the music loses its top end and something hums under it. */
export function setDread(n: number) {
  dread = n;
  if (!ctx) return;
  tone.frequency.setTargetAtTime(9000 - 6200 * n * n, ctx.currentTime, 1);
  if (coldGain) coldGain.gain.setTargetAtTime(0.028 * n * n, ctx.currentTime, 2);
}

function echo(seconds: number) {
  const n = ctx!.sampleRate * seconds;
  const b = ctx!.createBuffer(2, n, ctx!.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3.2;
  }
  return b;
}

const strings = new Map<string, AudioBuffer>();
function pluck(freq: number, seconds: number, damp: number): AudioBuffer {
  const key = `${freq.toFixed(2)}:${damp}`;
  const hit = strings.get(key);
  if (hit) return hit;
  const rate = ctx!.sampleRate;
  const b = ctx!.createBuffer(1, rate * seconds, rate);
  const d = b.getChannelData(0);
  const len = Math.round(rate / freq);
  const loop = new Float32Array(len);
  let last = 0;
  for (let i = 0; i < len; i++) loop[i] = last = last * 0.45 + (Math.random() * 2 - 1) * 0.55;
  for (let i = 0; i < d.length; i++) {
    const at = i % len;
    d[i] = loop[at];
    loop[at] = (loop[at] * 0.5 + loop[(at + 1) % len] * 0.5) * damp;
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
function hiss(at: number, len: number, type: BiquadFilterType, from: number, to: number, q: number, out: AudioNode) {
  const s = ctx!.createBufferSource();
  s.buffer = noiseBuf;
  const f = ctx!.createBiquadFilter();
  f.type = type;
  f.Q.value = q;
  f.frequency.setValueAtTime(from, at);
  f.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + len);
  s.connect(f).connect(out);
  s.start(at, Math.random() * 1.2);
  s.stop(at + len + 0.05);
}

function note(voice: Voice, token: string, at: number, len: number, gain: number, out: AudioNode) {
  if (voice === "drum") return drum(token, at, gain, out);
  const f = pitch(token);
  switch (voice) {
    case "lute":
    case "bass": {
      const s = ctx!.createBufferSource();
      s.buffer = pluck(f, voice === "bass" ? 2.2 : 1.8, voice === "bass" ? 0.992 : 0.994);
      // The loop is a whole number of samples long, so high notes come out flat or sharp. This puts them right.
      const rate = ctx!.sampleRate;
      s.playbackRate.value = (f * (Math.round(rate / f) + 0.5)) / rate;
      const g = ctx!.createGain();
      g.gain.value = gain * (0.82 + Math.random() * 0.3);
      s.connect(g).connect(out);
      s.start(at + Math.random() * 0.012);
      break;
    }
    case "flute": {
      const g = env(at, gain, 0.05, len * 0.75, 0.22, out);
      const o = osc("triangle", f, f, at, len + 0.3, g);
      const wob = ctx!.createOscillator();
      const deep = ctx!.createGain();
      wob.frequency.value = 5.2;
      deep.gain.setValueAtTime(0, at);
      deep.gain.linearRampToValueAtTime(f * 0.007, at + Math.min(0.4, len));
      wob.connect(deep).connect(o.frequency);
      wob.start(at);
      wob.stop(at + len + 0.35);
      hiss(at, Math.min(0.09, len), "bandpass", f * 2, f * 2, 3, env(at, gain * 0.18, 0.01, 0.02, 0.07, out));
      break;
    }
    case "strings":
    case "choir":
    case "low": {
      const soft = ctx!.createBiquadFilter();
      soft.type = "lowpass";
      soft.frequency.value = voice === "low" ? 520 : voice === "choir" ? 850 : 2100;
      soft.connect(env(at, gain * (voice === "low" ? 0.8 : 0.5), voice === "choir" ? 0.45 : voice === "low" ? 0.015 : 0.09, Math.max(0.02, len * 0.8 - 0.05), voice === "choir" ? 0.9 : 0.16, out));
      for (const d of voice === "low" ? [0, 6] : [-9, 0, 8]) osc("sawtooth", f, f, at, len + 1, soft, d);
      break;
    }
    case "bell": {
      for (const [k, v] of [[1, 1], [2.76, 0.4], [5.4, 0.18]]) osc("sine", f * k, f * k, at, 3, env(at, gain * v, 0.004, 0, 2.8 / k ** 0.5, out));
      break;
    }
  }
}
function drum(kind: string, at: number, gain: number, out: AudioNode) {
  if (kind === "K" || kind === "k") osc("sine", kind === "K" ? 130 : 105, 42, at, 0.32, env(at, gain * (kind === "K" ? 1.3 : 0.7), 0.003, 0.02, 0.3, out));
  if (kind === "S") {
    hiss(at, 0.16, "bandpass", 1900, 900, 0.8, env(at, gain * 0.8, 0.002, 0.01, 0.15, out));
    osc("triangle", 210, 120, at, 0.12, env(at, gain * 0.6, 0.002, 0.01, 0.12, out));
  }
  if (kind === "h") hiss(at, 0.05, "highpass", 7000, 6000, 0.6, env(at, gain * 0.28, 0.001, 0.004, 0.045, out));
}

const parsed = new Map<string, { voice: Voice; gain: number; steps: { token: string; len: number }[] }[]>();
function sheet(name: string) {
  let s = parsed.get(name);
  if (!s) {
    s = SONGS[name].tracks.map((t) => {
      const tokens = t.play.split(/\s+/).filter((x) => x && x !== "|");
      return { voice: t.voice, gain: t.gain, steps: tokens.map((token, i) => {
        let len = 1;
        while (tokens[i + len] === "-") len++;
        return { token, len };
      }) };
    });
    parsed.set(name, s);
  }
  return s;
}
function schedule() {
  if (!ctx || !song || !songGain || ctx.state !== "running" || volumes.music === 0) return;
  const step = 1 / SONGS[song].rate;
  if (nextAt < ctx.currentTime) nextAt = ctx.currentTime + 0.05;
  while (nextAt < ctx.currentTime + 0.35) {
    for (const t of sheet(song)) {
      const s = t.steps[cursor % t.steps.length];
      if (s.token !== "." && s.token !== "-") note(t.voice, s.token, nextAt, s.len * step, t.gain * 0.5, songGain);
    }
    cursor++;
    nextAt += step;
  }
}

export function music(name: string | undefined) {
  if (song === name) return;
  song = name;
  if (!ctx) return;
  const old = songGain;
  if (old) {
    old.gain.setTargetAtTime(0, ctx.currentTime, 0.35);
    setTimeout(() => old.disconnect(), 2500);
  }
  songGain = undefined;
  if (!name) return;
  songGain = ctx.createGain();
  songGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  songGain.gain.setTargetAtTime(SONGS[name].gain, ctx.currentTime + 0.25, 0.4);
  songGain.connect(musicBus);
  cursor = 0;
  nextAt = ctx.currentTime + 0.5;
}

/** The hearth, and with enough dread the thing outside. */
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
    const f = ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 260;
    s.connect(f).connect(fireGain);
    s.start();
    coldGain = ctx.createGain();
    coldGain.gain.value = 0;
    coldGain.connect(musicBus);
    for (const [f0, d] of [[73.4, 0], [77.8, 5], [146.8, -7]]) {
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = f0;
      o.detune.value = d;
      const l = ctx.createBiquadFilter();
      l.type = "lowpass";
      l.frequency.value = 300;
      o.connect(l).connect(coldGain);
      o.start();
    }
    setDread(dread);
  }
  fireGain.gain.setTargetAtTime(on ? 0.13 : 0, ctx.currentTime, 0.4);
}
function crackle() {
  if (!ctx || !fireOn || ctx.state !== "running" || Math.random() > 0.42) return;
  const at = ctx.currentTime + Math.random() * 0.1;
  hiss(at, 0.02 + Math.random() * 0.03, "bandpass", 1500 + Math.random() * 3500, 900, 2, env(at, 0.05 + Math.random() * 0.12, 0.001, 0.002, 0.03, soundBus));
}

const last: Record<string, number> = {};
export type Sound = keyof typeof SOUNDS;
export function play(name: Sound) {
  if (!ctx || ctx.state !== "running" || volumes.sounds === 0) return;
  const at = ctx.currentTime;
  // Ten hits on one tick should not be ten times as loud.
  if (at - (last[name] ?? -1) < 0.045) return;
  last[name] = at;
  SOUNDS[name](at, soundBus);
}
const chime = (notes: string[], gap: number, gain: number) => (t: number, o: AudioNode) => notes.forEach((n, i) => note("bell", n, t + i * gap, 0.3, gain, o));
const lute = (notes: string[], gap: number, gain: number) => (t: number, o: AudioNode) => notes.forEach((n, i) => note("lute", n, t + i * gap, 0.5, gain, o));
const jitter = (n: number) => n * (0.9 + Math.random() * 0.2);
const SOUNDS = {
  hover: (t: number, o: AudioNode) => hiss(t, 0.02, "bandpass", 2600, 2000, 2, env(t, 0.05, 0.001, 0.003, 0.02, o)),
  click: (t: number, o: AudioNode) => { osc("triangle", 330, 180, t, 0.05, env(t, 0.18, 0.001, 0.008, 0.05, o)); hiss(t, 0.03, "bandpass", 1800, 900, 1.5, env(t, 0.12, 0.001, 0.004, 0.03, o)); },
  no: (t: number, o: AudioNode) => { osc("triangle", 150, 95, t, 0.12, env(t, 0.24, 0.002, 0.03, 0.1, o)); },
  page: (t: number, o: AudioNode) => { hiss(t, 0.16, "bandpass", 900, 4200, 0.9, env(t, 0.16, 0.03, 0.03, 0.12, o)); hiss(t + 0.09, 0.08, "highpass", 3000, 5000, 0.7, env(t + 0.09, 0.07, 0.01, 0.01, 0.07, o)); },
  coin: (t: number, o: AudioNode) => { [0, 0.06, 0.13].forEach((d, i) => { const f = jitter(2300 + i * 420); osc("sine", f, f, t + d, 0.2, env(t + d, 0.1, 0.001, 0.005, 0.18, o)); osc("sine", f * 1.51, f * 1.51, t + d, 0.12, env(t + d, 0.05, 0.001, 0.003, 0.1, o)); }); },
  equip: (t: number, o: AudioNode) => { hiss(t, 0.09, "bandpass", 3200, 1500, 3, env(t, 0.2, 0.002, 0.01, 0.08, o)); osc("square", 620, 560, t + 0.04, 0.08, env(t + 0.04, 0.03, 0.001, 0.01, 0.08, o)); },
  build: (t: number, o: AudioNode) => { [0, 0.16, 0.3].forEach((d) => { osc("triangle", jitter(240), 90, t + d, 0.09, env(t + d, 0.4, 0.001, 0.01, 0.09, o)); hiss(t + d, 0.05, "bandpass", 1500, 700, 1, env(t + d, 0.25, 0.001, 0.004, 0.05, o)); }); },
  night: (t: number, o: AudioNode) => { note("bell", "D4", t, 1, 0.26, o); note("bell", "A3", t + 0.7, 1, 0.22, o); hiss(t, 1.8, "lowpass", 300, 900, 0.8, env(t, 0.12, 0.7, 0.2, 0.9, o)); },
  dawn: lute(["D4", "A4", "D5"], 0.11, 0.4),
  send: lute(["D4", "F4", "A4", "D5"], 0.07, 0.45),
  learn: chime(["D5", "F5", "A5", "D6"], 0.07, 0.14),
  level: chime(["A5", "D6", "F6", "A6"], 0.08, 0.12),
  die: (t: number, o: AudioNode) => { for (let i = 0; i < 7; i++) { const d = i * 0.07 + i * i * 0.008; osc("triangle", jitter(900), 420, t + d, 0.03, env(t + d, 0.22 - i * 0.02, 0.001, 0.003, 0.03, o)); } },
  good: lute(["D4", "F#4", "A4", "D5", "F#5"], 0.08, 0.45),
  bad: (t: number, o: AudioNode) => { note("low", "D3", t, 0.35, 0.5, o); note("low", "G#2", t + 0.24, 0.7, 0.5, o); },
  swing: (t: number, o: AudioNode) => hiss(t, 0.09, "bandpass", jitter(1100), 2600, 1.4, env(t, 0.11, 0.02, 0.01, 0.06, o)),
  hit: (t: number, o: AudioNode) => { osc("triangle", jitter(190), 60, t, 0.1, env(t, 0.42, 0.001, 0.01, 0.1, o)); hiss(t, 0.07, "lowpass", jitter(2600), 500, 0.8, env(t, 0.3, 0.001, 0.008, 0.06, o)); },
  crit: (t: number, o: AudioNode) => { osc("sawtooth", 260, 45, t, 0.2, env(t, 0.32, 0.001, 0.02, 0.2, o)); hiss(t, 0.16, "bandpass", 3800, 700, 0.7, env(t, 0.5, 0.001, 0.02, 0.14, o)); },
  block: (t: number, o: AudioNode) => { for (const k of [1, 1.47, 2.09]) osc("square", jitter(840) * k, 760 * k, t, 0.13, env(t, 0.045, 0.001, 0.01, 0.13, o)); hiss(t, 0.04, "highpass", 4000, 3000, 1, env(t, 0.14, 0.001, 0.003, 0.03, o)); },
  arrow: (t: number, o: AudioNode) => { osc("triangle", 260, 520, t, 0.05, env(t, 0.13, 0.001, 0.01, 0.05, o)); hiss(t + 0.02, 0.14, "bandpass", 3000, 1300, 3, env(t + 0.02, 0.1, 0.01, 0.03, 0.1, o)); },
  magic: (t: number, o: AudioNode) => { osc("sine", jitter(480), 1250, t, 0.18, env(t, 0.1, 0.02, 0.03, 0.14, o)); osc("triangle", jitter(720), 1700, t, 0.15, env(t, 0.05, 0.02, 0.02, 0.12, o)); },
  heal: chime(["A4", "E5", "A5"], 0.05, 0.07),
  shield: (t: number, o: AudioNode) => { osc("sine", 320, 640, t, 0.22, env(t, 0.13, 0.02, 0.05, 0.18, o)); osc("sine", 480, 960, t, 0.22, env(t, 0.07, 0.02, 0.05, 0.18, o)); },
  cast: (t: number, o: AudioNode) => { hiss(t, 0.35, "bandpass", 500, 2600, 1.2, env(t, 0.28, 0.06, 0.05, 0.24, o)); osc("sawtooth", 110, 220, t, 0.3, env(t, 0.08, 0.05, 0.05, 0.2, o)); },
  ember: (t: number, o: AudioNode) => { hiss(t, 0.75, "lowpass", 4200, 260, 0.9, env(t, 0.75, 0.01, 0.06, 0.65, o)); osc("sine", 170, 38, t, 0.6, env(t, 0.7, 0.004, 0.05, 0.55, o)); note("bell", "D5", t, 1, 0.12, o); },
  stun: (t: number, o: AudioNode) => { osc("square", 520, 300, t, 0.12, env(t, 0.06, 0.001, 0.02, 0.12, o)); osc("square", 660, 380, t + 0.06, 0.12, env(t + 0.06, 0.05, 0.001, 0.02, 0.12, o)); },
  down: (t: number, o: AudioNode) => { osc("triangle", 130, 34, t, 0.42, env(t, 0.6, 0.002, 0.05, 0.4, o)); hiss(t + 0.05, 0.22, "lowpass", 900, 180, 0.7, env(t + 0.05, 0.4, 0.004, 0.03, 0.2, o)); },
  save: chime(["D5", "A5", "D6"], 0.04, 0.2),
  horn: (t: number, o: AudioNode) => { note("strings", "D3", t, 0.5, 0.34, o); note("strings", "A3", t + 0.42, 1.1, 0.34, o); },
  whisper: (t: number, o: AudioNode) => { for (let i = 0; i < 5; i++) hiss(t + i * 0.16, 0.22, "bandpass", 1500 + Math.random() * 2200, 1000 + Math.random() * 1800, 5, env(t + i * 0.16, 0.22, 0.05, 0.03, 0.14, o)); note("choir", "D#3", t, 1.4, 0.6, o); },
  boom: (t: number, o: AudioNode) => { osc("sine", 95, 26, t, 1.1, env(t, 0.75, 0.003, 0.1, 1, o)); hiss(t, 0.5, "lowpass", 700, 90, 0.7, env(t, 0.6, 0.002, 0.05, 0.45, o)); },
};
