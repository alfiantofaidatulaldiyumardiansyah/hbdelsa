"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { photos } from "@/data/photos";
import { PRAISE, WORDS } from "@/data/album";
import { chime, pop } from "@/lib/sfx";

// posisi tumpukan polaroid (kiri%, atas%, putar deg); kiri+lebar ≤ 98% agar tidak keluar layar
const SPOT: [number, number, number][] = [[2, 0, -6], [27, 2, 5], [52, 0, -4], [75, 3, 6], [2, 24, 5], [27, 26, -5], [52, 24, 4], [75, 27, -6], [3, 48, -4], [28, 50, 6], [52, 48, -3], [75, 51, 4], [38, 72, -3]];

export function Memories() {
  const [open, setOpen] = useState<number | null>(null);
  const [ui, setUi] = useState(true);
  const opener = useRef<HTMLElement | null>(null);
  const sx = useRef<number | null>(null);
  const N = photos.length;

  const show = (i: number, el: HTMLElement) => {
    opener.current = el; setOpen(i); setUi(true); chime();
    const r = el.getBoundingClientRect();
    window.dispatchEvent(new CustomEvent("fx:burst", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 } }));
  };
  const close = () => { setOpen(null); opener.current?.focus(); };
  const step = (d: number) => { setOpen((o) => ((o ?? 0) + d + N) % N); pop(0.2); };

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <div className="fs mem">
      <h2 className="fs-title">Fragments of Beautiful Moments</h2>
      <p className="fs-hint">Ketuk sebuah foto untuk melihatnya lebih dekat.</p>
      <div className="pile">
        {photos.map((p, i) => (
          <button key={p.id} type="button" className="pola" style={{ left: `${SPOT[i][0]}%`, top: `${SPOT[i][1]}%`, ["--r" as string]: `${SPOT[i][2]}deg`, animationDelay: `${i * 0.06}s` }} onClick={(e) => show(i, e.currentTarget)} aria-label={`Buka foto ${i + 1}: ${WORDS[i]}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt="" loading="lazy" draggable={false} />
            <span>{WORDS[i]}</span>
          </button>
        ))}
      </div>
      {open !== null && createPortal(
        <div className="viewer" role="dialog" aria-modal="true" aria-label={`Foto ${open + 1} dari ${N}`}
          onPointerDown={(e) => { sx.current = e.clientX; }}
          onPointerUp={(e) => { const s = sx.current; sx.current = null; if (s === null) return; const dx = e.clientX - s; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); else if (!(e.target as HTMLElement).closest("button")) setUi((u) => !u); }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={open} className="vimg" src={photos[open].src} alt={`Foto Elsa ${open + 1}`} draggable={false} />
          <div className={`vtop${ui ? "" : " hide"}`}>
            <span className="vno">{String(open + 1).padStart(2, "0")} / {N}</span>
            <button type="button" className="vclose" onClick={close} aria-label="Tutup foto" autoFocus>×</button>
          </div>
          <div className={`vcap${ui ? "" : " hide"}`}>
            <p>{PRAISE[open]}</p>
            <div className="vnav">
              <button type="button" className="nav" onClick={() => step(-1)} aria-label="Foto sebelumnya"><span className="chev">‹</span></button>
              <button type="button" className="nav" onClick={() => step(1)} aria-label="Foto berikutnya"><span className="chev">›</span></button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
