import { playlist, type Track } from "@/data/playlist";
import { renderBirthday } from "@/lib/synth";

export type Repeat = "off" | "all" | "one";
export type PState = {
  index: number; playing: boolean; loading: boolean; time: number; duration: number;
  volume: number; muted: boolean; shuffle: boolean; repeat: Repeat; error: string | null; blocked: boolean; started: boolean;
};
const INIT: PState = { index: 0, playing: false, loading: false, time: 0, duration: 0, volume: 0.8, muted: false, shuffle: false, repeat: "all", error: null, blocked: false, started: false };

/**
 * Satu elemen <audio> untuk seluruh pengalaman. Hidup di luar React sehingga pindah bagian/halaman/mode
 * tidak mereset lagu, posisi, maupun status putar. Tidak pernah ada dua audio bersamaan.
 */
class Engine {
  tracks: Track[] = playlist;
  private st: PState = INIT;
  private subs = new Set<() => void>();
  private a?: HTMLAudioElement; private ctx?: AudioContext; private gain?: GainNode; private an?: AnalyserNode;
  private tok = 0; private cache = new Map<string, { url: string; duration: number }>(); private order: number[] = []; private errRun = 0;
  private loadedIdx = -1;

  subscribe = (f: () => void) => { this.subs.add(f); return () => { this.subs.delete(f); }; };
  getState = () => this.st;
  serverState = () => INIT;
  private set(p: Partial<PState>) { this.st = { ...this.st, ...p }; this.subs.forEach((f) => f()); }
  get analyser() { return this.an; }

  private audio(): HTMLAudioElement {
    if (this.a) return this.a;
    const a = new Audio(); a.preload = "auto"; this.a = a;
    a.addEventListener("loadedmetadata", () => this.set({ duration: isFinite(a.duration) ? a.duration : 0, loading: false }));
    a.addEventListener("timeupdate", () => this.set({ time: a.currentTime }));
    a.addEventListener("play", () => this.set({ playing: true }));
    a.addEventListener("pause", () => this.set({ playing: false }));
    a.addEventListener("waiting", () => this.set({ loading: true }));
    a.addEventListener("canplay", () => this.set({ loading: false }));
    a.addEventListener("ended", () => this.ended());
    a.addEventListener("error", () => this.fail());
    return a;
  }
  private graph() {
    if (this.ctx || !this.a) return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AC(); const src = ctx.createMediaElementSource(this.a);
      const gain = ctx.createGain(); const an = ctx.createAnalyser(); an.fftSize = 128; an.smoothingTimeConstant = 0.78;
      src.connect(gain); gain.connect(an); an.connect(ctx.destination);
      this.ctx = ctx; this.gain = gain; this.an = an; this.applyVol(true);
    } catch { /* tanpa visualizer; volume lewat elemen */ }
  }
  private applyVol(now = false) {
    const v = this.st.muted ? 0 : this.st.volume;
    if (this.gain && this.ctx) { if (now) this.gain.gain.value = v; else this.gain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05); }
    else if (this.a) this.a.volume = v;
  }
  private fade(to: number, ms: number) {
    if (!this.gain || !this.ctx) return;
    const g = this.gain.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to, t + ms / 1000);
  }
  private async source(i: number): Promise<string> {
    const t = this.tracks[i];
    if (t.src) return t.src;
    const c = this.cache.get(t.id) ?? (await renderBirthday());
    this.cache.set(t.id, c);
    return c.url;
  }
  private async load(i: number, token: number): Promise<boolean> {
    const a = this.audio(); this.set({ index: i, loading: true, error: null, time: 0, duration: this.cache.get(this.tracks[i].id)?.duration ?? 0 });
    try {
      const url = await this.source(i);
      if (token !== this.tok) return false;
      a.src = url; a.load(); this.loadedIdx = i; return true;
    } catch { if (token === this.tok) this.fail(); return false; }
  }
  private fail() {
    this.set({ loading: false, playing: false, error: "Musiknya belum bisa dimuat. Ketuk ▶ untuk mencoba lagi." });
    if (this.tracks.length > 1 && ++this.errRun < this.tracks.length) window.setTimeout(() => void this.go(this.nextIndex(), true), 1200);
  }
  private ended() {
    if (this.st.repeat === "one") { this.a!.currentTime = 0; void this.a!.play(); return; }
    const last = !this.st.shuffle && this.st.index === this.tracks.length - 1;
    if (last && this.st.repeat === "off") { this.set({ playing: false, time: 0 }); return; }
    void this.go(this.nextIndex(), true);
  }
  private nextIndex(step = 1): number {
    const n = this.tracks.length;
    if (this.st.shuffle && n > 1) {
      if (!this.order.length) this.order = this.shuffled();
      let p = this.order.indexOf(this.st.index); p = (p + step + n) % n; return this.order[p];
    }
    return (this.st.index + step + n) % n;
  }
  private shuffled() { const o = this.tracks.map((_, i) => i); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; }

  /** Pindah lagu dengan fade out → ganti → fade in (tanpa overlap karena satu elemen). */
  async go(i: number, autoplay: boolean) {
    const token = ++this.tok; const a = this.audio();
    if (i === this.loadedIdx && this.tracks.length === 1) { a.currentTime = 0; if (autoplay) await this.play(); return; }
    if (this.st.playing) { this.fade(0, 260); await new Promise((r) => setTimeout(r, 280)); if (token !== this.tok) return; }
    a.pause();
    if (!(await this.load(i, token))) return;
    if (autoplay) await this.play(true);
  }
  async play(fromGo = false) {
    const a = this.audio();
    try {
      this.graph(); if (this.ctx?.state === "suspended") await this.ctx.resume();
      if (this.loadedIdx < 0) { const tk = ++this.tok; if (!(await this.load(this.st.index, tk))) return; }
      if (this.gain && this.ctx) { this.gain.gain.cancelScheduledValues(this.ctx.currentTime); this.gain.gain.setValueAtTime(0.0001, this.ctx.currentTime); }
      await a.play(); this.errRun = 0;
      this.set({ started: true, blocked: false, error: null }); this.fade(this.st.muted ? 0 : this.st.volume, fromGo ? 700 : 450);
    } catch (e) {
      if ((e as DOMException)?.name === "NotAllowedError") this.set({ blocked: true, playing: false });
      else if ((e as DOMException)?.name !== "AbortError") this.set({ error: "Musik tidak dapat diputar.", playing: false });
    }
  }
  pause() { this.fade(0, 220); window.setTimeout(() => { if (!this.st.playing || this.gain?.gain.value === 0) { /* noop */ } this.a?.pause(); }, 230); }
  toggle() { if (this.st.playing) this.pause(); else void this.play(); }
  next() { void this.go(this.nextIndex(1), this.st.playing || !this.st.started ? true : false); }
  prev() { if (this.st.time > 3 && this.a) { this.a.currentTime = 0; return; } void this.go(this.nextIndex(-1), true); }
  select(i: number) { if (i === this.st.index && this.loadedIdx === i) { if (!this.st.playing) void this.play(); return; } void this.go(i, true); }
  seek(t: number) { if (this.a && isFinite(t)) { this.a.currentTime = t; this.set({ time: t }); } }
  setVolume(v: number) { this.set({ volume: v, muted: v === 0 ? true : false }); this.applyVol(); }
  toggleMute() { this.set({ muted: !this.st.muted }); this.applyVol(); }
  toggleShuffle() { this.order = []; this.set({ shuffle: !this.st.shuffle }); }
  cycleRepeat() { this.set({ repeat: this.st.repeat === "all" ? "one" : this.st.repeat === "one" ? "off" : "all" }); }
  /** untuk pengujian */
  setTracks(t: Track[]) { this.tracks = t; this.order = []; this.loadedIdx = -1; this.set({ index: 0 }); }
}

export const player = new Engine();
if (typeof window !== "undefined" && window.location.search.includes("debug")) (window as unknown as { __player: Engine }).__player = player;
