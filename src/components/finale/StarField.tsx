"use client";
import { useEffect, useRef } from "react";

/** Latar bintang berkedip + partikel melayang (statis bila gerak dikurangi). */
export function StarField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 640, dpr = Math.min(small ? 1.5 : 2, window.devicePixelRatio || 1);
    let W = 0, H = 0;
    const fit = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    fit(); addEventListener("resize", fit);
    const stars = Array.from({ length: small ? 55 : 90 }, () => ({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.6, p: Math.random() * 6.28, s: 0.8 + Math.random() * 1.8 }));
    const parts = Array.from({ length: small ? 12 : 26 }, () => ({ x: Math.random(), y: Math.random(), r: 2 + Math.random() * 5, v: 0.01 + Math.random() * 0.03, d: Math.random() * 6.28, a: 0.12 + Math.random() * 0.22 }));
    type Streak = { x: number; y: number; vx: number; vy: number; life: number };
    const streaks: Streak[] = []; let nextShoot = 4;
    const shoot = () => { const a = 0.45 + Math.random() * 0.3; const sp = 520 + Math.random() * 280; streaks.push({ x: Math.random() * W * 0.8, y: Math.random() * H * 0.4, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1 }); };
    const onShoot = () => { if (!reduce) shoot(); };
    addEventListener("fx:shoot", onShoot);
    let raf = 0, last = performance.now(); const t0 = last;
    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);
      for (const s of stars) { ctx.globalAlpha = reduce ? 0.7 : 0.35 + 0.65 * Math.abs(Math.sin(t * s.s + s.p)); ctx.fillStyle = "#eaf1f9"; ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, 7); ctx.fill(); }
      for (const p of parts) {
        const y = reduce ? p.y : (p.y - t * p.v + 10) % 1, x = p.x + Math.sin(t * 0.4 + p.d) * 0.02;
        const g = ctx.createRadialGradient(x * W, y * H, 0, x * W, y * H, p.r * 3);
        g.addColorStop(0, `rgba(127,227,255,${p.a})`); g.addColorStop(1, "rgba(127,227,255,0)");
        ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x * W, y * H, p.r * 3, 0, 7); ctx.fill();
      }
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!reduce) {
        if (t > nextShoot) { shoot(); nextShoot = t + 7 + Math.random() * 7; }
        for (let i = streaks.length - 1; i >= 0; i--) {
          const k = streaks[i]; k.x += k.vx * dt; k.y += k.vy * dt; k.life -= dt * 1.1;
          if (k.life <= 0) { streaks.splice(i, 1); continue; }
          const g = ctx.createLinearGradient(k.x, k.y, k.x - k.vx * 0.12, k.y - k.vy * 0.12);
          g.addColorStop(0, `rgba(255,255,255,${k.life})`); g.addColorStop(1, "rgba(127,227,255,0)");
          ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(k.x, k.y); ctx.lineTo(k.x - k.vx * 0.12, k.y - k.vy * 0.12); ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const vis = () => { if (reduce) return; if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(draw); };
    document.addEventListener("visibilitychange", vis);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", fit); removeEventListener("fx:shoot", onShoot); document.removeEventListener("visibilitychange", vis); };
  }, []);
  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
