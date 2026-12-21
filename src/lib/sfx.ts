// Efek suara sintetis (Web Audio). Tidak ada berkas audio. Hanya berbunyi setelah ada sentuhan pengguna.
let ctx: AudioContext | null = null;
let buf: AudioBuffer | null = null;
function ac(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}
function noise(c: AudioContext): AudioBuffer {
  if (!buf) { buf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  return buf;
}
function burst(t: number, dur: number, type: BiquadFilterType, f0: number, f1: number, vol: number) {
  const c = ac(), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noise(c); f.type = type;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  s.connect(f); f.connect(g); g.connect(c.destination); s.start(t); s.stop(t + dur + 0.05);
}
function tone(t: number, hz: number, dur: number, vol: number, type: OscillatorType = "sine", hz2?: number) {
  const c = ac(), o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(hz, t);
  if (hz2) o.frequency.exponentialRampToValueAtTime(hz2, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
}
/** DOR! ledakan petasan: noise + dentuman rendah. */
export function bang(vol = 0.4) { const t = ac().currentTime; burst(t, 0.45, "lowpass", 5200, 180, vol); tone(t, 150, 0.25, vol * 0.9, "sine", 40); }
/** Letupan mercon kecil. */
export function pop(vol = 0.22) { const t = ac().currentTime; burst(t, 0.07, "highpass", 1400 + Math.random() * 1200, 3000, vol); tone(t, 220, 0.06, vol * 0.5, "square", 90); }
/** Lembaran dibalik. */
export function flip() { const t = ac().currentTime; burst(t, 0.55, "bandpass", 500, 2600, 0.16); }
export function chime() { const t = ac().currentTime; [1047, 1319, 1568, 2093].forEach((h, i) => tone(t + i * 0.09, h, 0.5, 0.16)); }
export function wrong() { const t = ac().currentTime; tone(t, 220, 0.18, 0.18, "triangle"); tone(t + 0.16, 165, 0.3, 0.18, "triangle"); }
/** Tiupan lilin. */
export function blow() { const t = ac().currentTime; burst(t, 0.6, "bandpass", 900, 260, 0.2); }
