"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FlowerHead } from "./FlowerHead";
import { Confetti } from "./Confetti";
import { bang, chime, pop } from "@/lib/sfx";

type F = { x: number; y: number; s: number; c: string; c2: string; k: "daisy" | "forget"; d: number };
const FL: F[] = [
  { x: 110, y: 118, s: 0.95, c: "#6f9bea", c2: "#bcd4f5", k: "daisy", d: 0.1 },
  { x: 190, y: 118, s: 0.95, c: "#bcd4f5", c2: "#ffffff", k: "forget", d: 0.2 },
  { x: 62, y: 170, s: 0.8, c: "#4f8cff", c2: "#9dbbf5", k: "forget", d: 0.35 },
  { x: 238, y: 170, s: 0.8, c: "#ffffff", c2: "#7fb0ff", k: "daisy", d: 0.45 },
  { x: 150, y: 60, s: 1.35, c: "#ffffff", c2: "#7fb0ff", k: "daisy", d: 0 },
  { x: 150, y: 150, s: 0.85, c: "#2f63d6", c2: "#8fb2f1", k: "forget", d: 0.3 },
];

/** Kotak hadiah -> tutup terlempar -> bunga mekar -> bunga yang bersinar menyimpan kejutan terakhir. */
export function Gift({ onNext }: { onNext: () => void }) {
  const [open, setOpen] = useState(false);
  const [shake, setShake] = useState(false);
  const [hint, setHint] = useState(false);
  const [secret, setSecret] = useState(false);
  const [boom, setBoom] = useState(0);
  useEffect(() => { if (!open) return; const t = window.setTimeout(() => setHint(true), 3400); return () => clearTimeout(t); }, [open]);
  const unwrap = () => {
    if (open || shake) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { bang(0.3); setOpen(true); setBoom(1); return; }
    setShake(true); pop(0.25);
    window.setTimeout(() => { setShake(false); bang(0.3); setOpen(true); setBoom(1); }, 850);
  };
  const reveal = () => { setSecret(true); chime(); pop(0.2); };

  return (
    <div className="fs center">
      <Confetti run={boom} />
      <h2 className="fs-title">Something Special Awaits</h2>
      <p className="fs-hint">{!open ? (shake ? "Tunggu sebentar…" : "Sebuah kotak kecil menunggumu. Ketuk untuk membukanya.") : hint && !secret ? "Masih ada satu kejutan. Sentuh bunga yang bersinar." : "\u00a0"}</p>
      <svg className={`gift${open ? " open" : ""}${shake ? " shake" : ""}`} viewBox="-10 -10 320 350" role="img" aria-label="Kotak hadiah berisi bunga">
        <defs><radialGradient id="gl"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".45" stopColor="#7fe3ff" stopOpacity=".55" /><stop offset="1" stopColor="#7fe3ff" stopOpacity="0" /></radialGradient></defs>
        <circle className="burst" cx="150" cy="235" r="120" fill="url(#gl)" />
        <g className="rays" transform="translate(150 235)">{Array.from({ length: 12 }, (_, i) => <path key={i} d="M-5 0L0 -170 5 0Z" fill="#cfe0f8" opacity=".35" transform={`rotate(${i * 30})`} />)}</g>
        {FL.map((f, i) => (
          <g key={i}>
            <path className="gstem" pathLength={1} style={{ ["--d" as string]: `${f.d + 0.5}s` }} d={`M150 236Q${(150 + f.x) / 2} ${(236 + f.y) / 2 + 12} ${f.x} ${f.y + 8}`} />
            <g transform={`translate(${f.x} ${f.y})`}>
              <g className={`ghead${i === 4 ? " glow" : ""}`} style={{ ["--s" as string]: f.s, ["--d" as string]: `${f.d + 1.1}s` }} onClick={i === 4 && hint ? reveal : undefined} role={i === 4 && hint ? "button" : undefined} tabIndex={i === 4 && hint ? 0 : undefined} aria-label={i === 4 && hint ? "Bunga yang bersinar" : undefined} onKeyDown={i === 4 && hint ? (e) => { if (e.key === "Enter" || e.key === " ") reveal(); } : undefined}>
                <FlowerHead c={f.c} c2={f.c2} kind={f.k} />
                {i === 4 && hint && <circle r="34" fill="transparent" />}
              </g>
            </g>
          </g>
        ))}
        <g className="box" onClick={unwrap} role="button" tabIndex={open ? -1 : 0} aria-label="Unwrap Your Surprise" onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") unwrap(); }}>
          <rect x="70" y="230" width="160" height="92" rx="6" fill="#2a63e6" />
          <rect x="140" y="230" width="20" height="92" fill="#eaf1f9" />
          <g className="lid">
            <rect x="62" y="204" width="176" height="32" rx="6" fill="#4f8cff" />
            <rect x="140" y="204" width="20" height="32" fill="#eaf1f9" />
            <path d="M150 204C120 170 96 184 110 202c10 10 30 4 40 2 10 2 30 8 40-2 14-18-10-32-40 2Z" fill="#eaf1f9" />
            <circle cx="150" cy="202" r="7" fill="#9dbbf5" />
          </g>
          <ellipse className="boxglow" cx="150" cy="236" rx="74" ry="6" fill="#7fe3ff" />
        </g>
      </svg>
      {secret && createPortal(
        <div className="secret" role="dialog" aria-modal="true" aria-label="Kejutan terakhir" onClick={() => setSecret(false)}>
          <figure className="vpol" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/elsa-portrait-02.jpeg" alt="Foto Elsa" draggable={false} />
            <figcaption>Satu kejutan terakhir: di taman ini, kamulah bunga yang paling indah.</figcaption>
          </figure>
          <button type="button" className="nav" onClick={() => setSecret(false)}>Close</button>
        </div>,
        document.body
      )}
      {open && <button type="button" className="btn light big" onClick={onNext}>Continue Our Story</button>}
    </div>
  );
}
