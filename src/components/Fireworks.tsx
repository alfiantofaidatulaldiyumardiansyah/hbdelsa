"use client";
import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; c: string };
const COL = ["#ffffff", "#9dbbf5", "#4f8cff", "#7fe3ff", "#ffd98a", "#b9a8ff"];

/** Petasan di canvas: roket naik lalu meledak. Hanya jalan setelah sentuhan (run > 0) dan bila gerak diizinkan. */
export function Fireworks({ run, onBurst }: { run: number; onBurst?: () => void }) {
  const cb = useRef(onBurst);
  cb.current = onBurst;
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!run || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current!, ctx = cv.getContext("2d")!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const fit = () => { const r = cv.getBoundingClientRect(); cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    fit(); window.addEventListener("resize", fit);
    const W = () => cv.width / dpr, H = () => cv.height / dpr;
    const rockets: { x: number; y: number; vy: number; ty: number; c: string }[] = [];
    const ps: P[] = [];
    const t0 = performance.now(); let last = t0, next = t0 + 200, raf = 0;
    const burst = (x: number, y: number, c: string) => {
      cb.current?.();
      const n = 70 + Math.floor(Math.random() * 40), sp = 120 + Math.random() * 120;
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n, s = sp * (0.55 + Math.random() * 0.45);
        ps.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1.4 + Math.random() * 0.6, max: 2, c: Math.random() < 0.25 ? "#ffffff" : c });
      }
    };
    const frame = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      const el = (now - t0) / 1000;
      if (el < 9 && now >= next) {
        const ty = H() * (0.1 + Math.random() * 0.4);
        rockets.push({ x: W() * (0.08 + Math.random() * 0.84), y: H(), ty, vy: -(H() - ty) / 0.9, c: COL[Math.floor(Math.random() * COL.length)] });
        next = now + 280 + Math.random() * 380;
      }
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.fillRect(0, 0, W(), H());
      ctx.globalCompositeOperation = "lighter";
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]; r.y += r.vy * dt;
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(r.x, r.y, 2, 0, 7); ctx.fill();
        if (r.y <= r.ty) { burst(r.x, r.y, r.c); rockets.splice(i, 1); }
      }
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i]; p.vy += 110 * dt; p.vx *= 0.99; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
        if (p.life <= 0) { ps.splice(i, 1); continue; }
        ctx.globalAlpha = Math.min(1, p.life / 0.8); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (el < 9 || ps.length || rockets.length) raf = requestAnimationFrame(frame); else ctx.clearRect(0, 0, W(), H());
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", fit); };
  }, [run]);
  return <canvas ref={ref} className="fw" aria-hidden="true" />;
}

/** Mercon: untaian petasan yang meletup berurutan dari atas ke bawah. */
export function Mercon({ side }: { side: "l" | "r" }) {
  const words = side === "l" ? ["DOR!", "PRAK!"] : ["DUAR!", "DOR!"];
  return (
    <div className={`mercon ${side}`} aria-hidden="true">
      <svg viewBox="0 0 30 220"><path d="M15 0V220" className="fuse" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x="8" y={10 + i * 26} width="14" height="20" rx="3" className={i % 2 ? "cr a" : "cr b"} />)}
      </svg>
      {Array.from({ length: 8 }, (_, i) => <span key={i} className="flash" style={{ top: `${((20 + i * 26) / 220) * 100}%`, animationDelay: `${i * 0.16}s` }} />)}
      <b className="dor d1">{words[0]}</b><b className="dor d2">{words[1]}</b>
    </div>
  );
}
