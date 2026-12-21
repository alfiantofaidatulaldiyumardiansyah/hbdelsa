"use client";
import { useRef, useState } from "react";
import { bottle } from "@/data/bottle";
import { bang, chime, pop } from "@/lib/sfx";

/** Botol mengapung di laut; disentuh -> gabus terlontar, gelembung & cahaya, gulungan surat terbuka. */
export function Bottle() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const openIt = () => {
    if (open) return; setOpen(true); pop(0.3); window.setTimeout(() => { bang(0.12); chime(); }, 250);
    const r = ref.current?.getBoundingClientRect(); if (r) window.dispatchEvent(new CustomEvent("fx:burst", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 3 } }));
  };
  return (
    <div className="fs scrolly">
      <h2 className="fs-title">A Message Across the Ocean</h2>
      <div className={`sea-sc${open ? " opened" : ""}`}>
        <div className="sea-bubbles" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ left: `${8 + i * 9}%`, animationDelay: `${i * 0.45}s`, width: 6 + (i % 3) * 4, height: 6 + (i % 3) * 4 }} />)}</div>
        <div className="sea-glow" aria-hidden="true" />
        <button type="button" ref={ref} className="bottle-btn" onClick={openIt} aria-label={open ? "Botol sudah terbuka" : "Buka botol"} tabIndex={open ? -1 : 0}>
          <svg viewBox="0 0 120 200" className="bottle">
            <defs><linearGradient id="bg" x1="0" x2="1"><stop offset="0" stopColor="#cfe0f8" stopOpacity=".9" /><stop offset="1" stopColor="#7fb0ff" stopOpacity=".55" /></linearGradient></defs>
            <path d="M46 40h28v20c0 10 22 16 22 40v70c0 12-10 22-22 22H46c-12 0-22-10-22-22v-70c0-24 22-30 22-40z" fill="url(#bg)" stroke="#eaf1f9" strokeWidth="3" />
            <rect className="scroll" x="46" y="96" width="28" height="62" rx="4" fill="#f6faff" /><path d="M52 108h16M52 118h16M52 128h12" stroke="#7fb0ff" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M34 112c0-8 6-12 12-14" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" fill="none" />
            <rect className="cork" x="48" y="22" width="24" height="24" rx="5" fill="#d9b27c" />
          </svg>
        </button>
        <svg className="waves-f" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path className="w1" d="M0 30q50-24 100 0t100 0 100 0 100 0 100 0V60H0Z" fill="#4f8cff" opacity=".8" /><path className="w2" d="M0 38q50-20 100 0t100 0 100 0 100 0 100 0V60H0Z" fill="#2a63e6" /></svg>
      </div>
      {!open ? <p className="fs-hint">{bottle.hint}</p> : (
        <article className="scroll-letter" aria-live="polite">
          {bottle.paragraphs.map((t, i) => <p key={i} style={{ animationDelay: `${0.5 + i * 0.7}s` }}>{t}</p>)}
          <p className="sig" style={{ animationDelay: `${0.5 + bottle.paragraphs.length * 0.7}s` }}>— {bottle.sign}</p>
        </article>
      )}
    </div>
  );
}
