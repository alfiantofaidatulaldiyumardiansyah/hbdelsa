"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { categories, moments, type Moment } from "@/data/moments";
import { longDate } from "@/lib/format";
import { chime, pop } from "@/lib/sfx";

/** Galeri berkategori bergaya polaroid + lightbox layar penuh (foto & video, caption, tanggal, prev/next, balik kartu). */
export function Moments() {
  const [cat, setCat] = useState("Semua");
  const [open, setOpen] = useState<number | null>(null);
  const [back, setBack] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const sx = useRef<number | null>(null);
  const list = useMemo<Moment[]>(() => (cat === "Semua" ? moments : moments.filter((m) => m.category === cat)), [cat]);
  const N = list.length;

  const show = (i: number, el: HTMLElement) => { opener.current = el; setOpen(i); setBack(false); chime(); };
  const close = () => { setOpen(null); opener.current?.focus(); };
  const step = (d: number) => { setOpen((o) => ((o ?? 0) + d + N) % N); setBack(false); pop(0.2); };
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }); // eslint-disable-line react-hooks/exhaustive-deps
  const m = open !== null ? list[open] : null;

  return (
    <div className="fs scrolly">
      <h2 className="fs-title">Moments We Keep</h2>
      <div className="chips" role="tablist" aria-label="Kategori">
        {categories.map((c) => <button key={c} type="button" role="tab" aria-selected={c === cat} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <ul className="mm-grid">
        {list.map((it, i) => (
          <li key={it.src} style={{ ["--r" as string]: `${(i % 2 ? 1 : -1) * (1.5 + (i % 3))}deg`, animationDelay: `${i * 0.05}s` }}>
            <button type="button" className="mm-pol" onClick={(e) => show(i, e.currentTarget)} aria-label={`Buka ${it.type === "video" ? "video" : "foto"}: ${it.caption}`}>
              {it.type === "video" ? <span className="mm-vid"><img src={it.poster ?? ""} alt="" />▶</span> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={it.src} alt="" loading="lazy" draggable={false} />}
              <span>{it.date ? longDate(it.date) : it.category}</span>
            </button>
          </li>
        ))}
      </ul>
      {m && createPortal(
        <div className="viewer" role="dialog" aria-modal="true" aria-label={`${m.type === "video" ? "Video" : "Foto"} ${open! + 1} dari ${N}`}
          onPointerDown={(e) => { sx.current = e.clientX; }}
          onPointerUp={(e) => { const s = sx.current; sx.current = null; if (s !== null && Math.abs(e.clientX - s) > 60) step(e.clientX < s ? 1 : -1); }}>
          <div className="vtop"><span className="vno">{String(open! + 1).padStart(2, "0")} / {N} · {m.category}</span><button type="button" className="vclose" onClick={close} aria-label="Tutup" autoFocus>×</button></div>
          <div className="flipwrap">
            <div className={`flipper${back ? " back" : ""}`} key={m.src}>
              <div className="ff front">
                {m.type === "video" ? <video src={m.src} poster={m.poster} controls playsInline preload="metadata" /> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={m.src} alt={m.caption} draggable={false} />}
              </div>
              <div className="ff rear"><p>{m.caption}</p><small>{m.date ? longDate(m.date) : m.category}</small></div>
            </div>
          </div>
          <div className="vcap static">
            <button type="button" className="btn light" onClick={() => setBack((b) => !b)}>{back ? "See the Photo" : "Flip the Card"}</button>
            <div className="vnav">
              <button type="button" className="nav" onClick={() => step(-1)} aria-label="Sebelumnya"><span className="chev">‹</span></button>
              <button type="button" className="nav" onClick={() => step(1)} aria-label="Berikutnya"><span className="chev">›</span></button>
            </div>
          </div>
        </div>, document.body)}
    </div>
  );
}
