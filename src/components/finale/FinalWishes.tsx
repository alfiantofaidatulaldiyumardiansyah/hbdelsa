"use client";
import { useEffect, useRef, useState } from "react";
import { Fireworks } from "../Fireworks";
import { birthday, finalClosing, finalWishes } from "@/data/birthday-content";
import { bang } from "@/lib/sfx";

export function FinalWishes({ onReplay }: { onReplay: () => void }) {
  const [run, setRun] = useState(1);
  const root = useRef<HTMLDivElement>(null);
  // di layar pendek, gulirkan halus agar baris yang baru muncul selalu terlihat
  useEffect(() => {
    const ids = [...(root.current?.querySelectorAll<HTMLElement>(".fw-list li, .fw-close, .fw-sign, .fw-actions") ?? [])].map((el, i) => window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "nearest" }), (parseFloat(el.style.animationDelay) || 0) * 1000 + 900 + i));
    return () => ids.forEach(clearTimeout);
  }, []);
  return (
    <div className="fs center final" ref={root}>
      <Fireworks run={run} onBurst={() => bang(0.18)} />
      <h2 className="fs-title">Until Another Beautiful Chapter</h2>
      <ul className="fw-list">
        {finalWishes.map((t, i) => <li key={i} style={{ animationDelay: `${0.6 + i * 1.1}s` }}>{t}</li>)}
      </ul>
      <p className="fw-close" style={{ animationDelay: `${0.8 + finalWishes.length * 1.1}s` }}>{finalClosing}</p>
      {birthday.signature && <p className="fw-sign" style={{ animationDelay: `${1.4 + finalWishes.length * 1.1}s` }}>— {birthday.signature}</p>}
      <div className="fw-actions" style={{ animationDelay: `${1.8 + finalWishes.length * 1.1}s` }}>
        <button type="button" className="btn light" onClick={() => setRun((r) => r + 1)}>More Fireworks</button>
        <button type="button" className="btn light" onClick={onReplay}>Begin the Story Again</button>
      </div>
    </div>
  );
}
