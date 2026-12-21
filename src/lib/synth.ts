// Musik ulang tahun (kotak musik) dirender sekali ke WAV lewat OfflineAudioContext, lalu diputar
// oleh elemen <audio> yang sama dengan lagu berkas: seek, durasi, volume, dan visualizer seragam.
const hz = (n: number) => 440 * Math.pow(2, (n - 69) / 12);
const G4 = 67, A4 = 69, B4 = 71, C5 = 72, D5 = 74, E5 = 76, F5 = 77, G5 = 79;
const MEL: [number, number][] = [
  [G4, .75], [G4, .25], [A4, 1], [G4, 1], [C5, 1], [B4, 2],
  [G4, .75], [G4, .25], [A4, 1], [G4, 1], [D5, 1], [C5, 2],
  [G4, .75], [G4, .25], [G5, 1], [E5, 1], [C5, 1], [B4, 2],
  [F5, .75], [F5, .25], [E5, 1], [C5, 1], [D5, 1], [C5, 3],
];
const BASS: [number, number, number][] = [[48, 0, 3], [43, 6, 3], [48, 12, 3], [53, 18, 3], [48, 21, 3]];
const BEAT = 0.62, SR = 32000;

function toWav(data: Float32Array): Blob {
  let peak = 0; for (const v of data) peak = Math.max(peak, Math.abs(v));
  const k = peak > 0 ? 0.9 / peak : 1;
  const buf = new ArrayBuffer(44 + data.length * 2), dv = new DataView(buf);
  const w = (o: number, s: string) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
  w(0, "RIFF"); dv.setUint32(4, 36 + data.length * 2, true); w(8, "WAVEfmt "); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true);
  dv.setUint16(22, 1, true); dv.setUint32(24, SR, true); dv.setUint32(28, SR * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
  w(36, "data"); dv.setUint32(40, data.length * 2, true);
  for (let i = 0; i < data.length; i++) dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, data[i] * k)) * 32767, true);
  return new Blob([buf], { type: "audio/wav" });
}

export async function renderBirthday(): Promise<{ url: string; duration: number }> {
  const beats = MEL.reduce((a, [, b]) => a + b, 0);
  const dur = beats * BEAT + 3;
  const ctx = new OfflineAudioContext(1, Math.ceil(SR * dur), SR);
  const out = ctx.createGain(); out.gain.value = 0.8; out.connect(ctx.destination);
  const d = ctx.createDelay(); d.delayTime.value = 0.27;
  const fb = ctx.createGain(); fb.gain.value = 0.32; const wet = ctx.createGain(); wet.gain.value = 0.35;
  out.connect(d); d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(ctx.destination);
  const tone = (t: number, midi: number, len: number, vol: number) => {
    for (const [mul, v, type] of [[1, vol, "sine"], [2, vol * 0.25, "triangle"]] as const) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.value = hz(midi) * mul;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + len * 1.5);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + len * 1.5 + 0.05);
    }
  };
  let t = 0.1; const start = t;
  for (const [m, b] of MEL) { tone(t, m, b * BEAT, 0.2); t += b * BEAT; }
  for (const [m, at, b] of BASS) tone(start + at * BEAT, m, b * BEAT, 0.12);
  const rendered = await ctx.startRendering();
  return { url: URL.createObjectURL(toWav(rendered.getChannelData(0))), duration: rendered.duration };
}
