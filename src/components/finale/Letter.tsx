"use client";
import { useEffect, useRef, useState } from "react";
import { thanks } from "@/data/birthday-content";
import { chime, pop } from "@/lib/sfx";

const TEXT = thanks.paragraphs.join("\n\n");
type Phase = "closed" | "flap" | "rise" | "read";

/** Amplop: penutup terbuka -> surat naik -> membesar jadi kartu baca -> teks diketik bertahap. */
export function Letter({ onNext }: { onNext: () => void }) {
  const [phase, setPhase] = useState<Phase>("closed");
  const [n, setN] = useState(0);
  const done = n >= TEXT.length;
  const iv = useRef<number>(0);
  const sc = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const openIt = () => {
    if (phase !== "closed") return;
    chime();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPhase("read"); setN(TEXT.length); return; }
    setPhase("flap");
    timers.current.push(window.setTimeout(() => setPhase("rise"), 750), window.setTimeout(() => setPhase("read"), 1500));
  };
  useEffect(() => {
    if (phase !== "read" || n >= TEXT.length) return;
    const t = window.setTimeout(() => { iv.current = window.setInterval(() => setN((x) => { if (x >= TEXT.length) { clearInterval(iv.current); return x; } if (x % 5 === 0) pop(0.04); return x + 1; }), 30); }, 800);
    return () => { clearTimeout(t); clearInterval(iv.current); };
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (sc.current) sc.current.scrollTop = sc.current.scrollHeight; }, [n]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return (
    <div className="fs center letter-step">
      <h2 className="fs-title">A Letter Written from the Heart</h2>
      {phase === "closed" && <p className="fs-hint">Sebuah surat menunggumu. Ketuk amplopnya untuk membacanya.</p>}
      <div className={`env ${phase}`}>
        <button type="button" className="env-hit" onClick={openIt} aria-label="Read My Little Letter" tabIndex={phase === "closed" ? 0 : -1} />
        <div className="env-body">
          <div className="env-back" />
          <div className="env-front" />
          <div className="env-flap" />
          <span className="env-seal" aria-hidden="true" />
        </div>
        <div className="paper-l" ref={sc} aria-live="polite">
          <p className="typed">{TEXT.slice(0, n)}{!done && phase === "read" && <i className="caret" />}</p>
          {done && <p className="typed sign">— {thanks.signature}</p>}
        </div>
      </div>
      {phase === "read" && !done && <button type="button" className="skip" onClick={() => setN(TEXT.length)}>Show the Whole Letter</button>}
      {done && <button type="button" className="btn light pulse" onClick={onNext}>Continue Our Story</button>}
    </div>
  );
}
