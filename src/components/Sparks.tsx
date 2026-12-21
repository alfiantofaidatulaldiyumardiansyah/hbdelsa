"use client";
import { useEffect, useRef } from "react";
import { pop } from "@/lib/sfx";

type P = { x: number; y: number; vx: number; vy: number; life: number; c: string };
const COL = ["#ffffff", "#9dbbf5", "#4f8cff", "#7fe3ff", "#ffd98a"];

/** Sentuh di mana saja: percikan petasan kecil + suara. Tidak aktif di tombol/input. */
export function Sparks() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const fit = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    fit(); addEventListener("resize", fit);
    const ps: P[] = []; let raf = 0, last = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      ctx.clearRect(0, 0, innerWidth, innerHeight); ctx.globalCompositeOperation = "lighter";
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i]; p.vy += 220 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
        if (p.life <= 0) { ps.splice(i, 1); continue; }
        ctx.globalAlpha = Math.min(1, p.life * 2); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = ps.length ? requestAnimationFrame(loop) : 0;
    };
    const burst = (x: number, y: number) => {
      const c = COL[Math.floor(Math.random() * COL.length)];
      for (let i = 0; i < 34; i++) { const a = (Math.PI * 2 * i) / 34, s = 90 + Math.random() * 150; ps.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 40, life: 0.7 + Math.random() * 0.5, c: i % 4 ? c : "#fff" }); }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };
    let down: { x: number; y: number } | null = null;
    const onDown = (e: PointerEvent) => { down = { x: e.clientX, y: e.clientY }; };
    const onUp = (e: PointerEvent) => {
      const d = down; down = null;
      if (!d || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10) return;
      if ((e.target as HTMLElement).closest("button,a,input,textarea,label")) return;
      pop(0.2 + Math.random() * 0.1);
      if (!reduce) burst(e.clientX, e.clientY);
    };
    const onFx = (e: Event) => { const d = (e as CustomEvent<{ x: number; y: number }>).detail; if (!reduce) burst(d.x, d.y); };
    addEventListener("pointerdown", onDown); addEventListener("pointerup", onUp); addEventListener("fx:burst", onFx);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", fit); removeEventListener("pointerdown", onDown); removeEventListener("pointerup", onUp); removeEventListener("fx:burst", onFx); };
  }, []);
  return <canvas ref={ref} className="spark" aria-hidden="true" />;
}
