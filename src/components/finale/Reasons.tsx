"use client";
import { useState } from "react";
import { reasons } from "@/data/reasons";
import { pop } from "@/lib/sfx";

/** 12 kartu flip: ketuk untuk membuka pesan di baliknya. */
export function Reasons() {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const flip = (i: number) => { pop(0.18); setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; }); };
  return (
    <div className="fs scrolly">
      <h2 className="fs-title">Twelve Little Reasons</h2>
      <p className="fs-hint">{open.size === 0 ? "Ketuk sebuah kartu untuk membaca alasannya." : `${open.size} dari ${reasons.length} alasan sudah kamu baca`}</p>
      <ul className="rs-grid">
        {reasons.map((t, i) => (
          <li key={i}>
            <button type="button" className={`rs-card${open.has(i) ? " flipped" : ""}`} onClick={() => flip(i)} aria-pressed={open.has(i)} aria-label={`Alasan nomor ${i + 1}${open.has(i) ? `: ${t}` : ""}`}>
              <span className="rs-face rs-front" aria-hidden="true">
                <b>{String(i + 1).padStart(2, "0")}</b>
                <svg viewBox="-50 -50 100 100" width="34" height="34">{Array.from({ length: 5 }, (_, k) => <ellipse key={k} cy="-24" rx="17" ry="20" fill="#bcd4f5" transform={`rotate(${k * 72})`} />)}<circle r="9" fill="#f4d58d" /></svg>
              </span>
              <span className="rs-face rs-back"><small>{String(i + 1).padStart(2, "0")}</small>{t}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
