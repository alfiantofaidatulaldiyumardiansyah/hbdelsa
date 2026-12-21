"use client";
import { useEffect, useRef } from "react";
import { player } from "@/lib/player";

/** Equalizer audio nyata (AnalyserNode). Berjalan hanya saat musik diputar; berhenti & menurun saat dijeda. */
export function Visualizer({ playing, bars = 28 }: { playing: boolean; bars?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const r = cv.getBoundingClientRect(); cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const W = r.width, H = r.height, lv = new Array(bars).fill(0.04);
    let raf = 0; const data = new Uint8Array(64);
    const frame = () => {
      const an = player.analyser; let moving = false;
      if (an && playing) an.getByteFrequencyData(data);
      for (let i = 0; i < bars; i++) {
        const target = an && playing ? (data[Math.floor((i / bars) * 40) + 1] / 255) ** 1.2 : 0.04;
        lv[i] += (target - lv[i]) * (playing ? 0.35 : 0.12); if (Math.abs(target - lv[i]) > 0.01) moving = true;
      }
      ctx.clearRect(0, 0, W, H);
      const bw = W / bars;
      const g = ctx.createLinearGradient(0, H, 0, 0); g.addColorStop(0, "#2a63e6"); g.addColorStop(1, "#7fe3ff");
      ctx.fillStyle = g; ctx.shadowColor = "rgba(127,227,255,.7)"; ctx.shadowBlur = 8;
      for (let i = 0; i < bars; i++) { const h = Math.max(3, lv[i] * H); ctx.beginPath(); ctx.roundRect(i * bw + bw * 0.18, H - h, bw * 0.64, h, 3); ctx.fill(); }
      if (playing || moving) raf = requestAnimationFrame(frame);
    };
    if (reduce) { for (let i = 0; i < bars; i++) lv[i] = 0.25 + 0.5 * Math.abs(Math.sin(i)); frame(); return; }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [playing, bars]);
  return <canvas ref={ref} className="mp-viz" aria-hidden="true" />;
}
