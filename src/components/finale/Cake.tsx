"use client";
import { useEffect, useRef, useState } from "react";
import { Confetti } from "./Confetti";
import { blow, chime, pop } from "@/lib/sfx";

const N = 18;
// 18 lilin di cincin elips di atas kue
const CANDLES = Array.from({ length: N }, (_, i) => { const a = (Math.PI * 2 * i) / N - Math.PI / 2; return { x: 150 + Math.cos(a) * 66, y: 96 + Math.sin(a) * 15 }; }).sort((a, b) => a.y - b.y);

export function Cake({ onNext }: { onNext: () => void }) {
  const [lit, setLit] = useState<boolean[]>(() => Array(N).fill(true));
  const [boom, setBoom] = useState(0);
  const [blowing, setBlowing] = useState(false);
  const timers = useRef<number[]>([]);
  const left = lit.filter(Boolean).length;
  const out = (i: number) => setLit((l) => { if (!l[i]) return l; const n = [...l]; n[i] = false; return n; });
  const snuff = (i: number) => { if (lit[i]) { pop(0.18); out(i); } };
  const blowAll = () => {
    if (!left || blowing) return;
    blow(); setBlowing(true);
    // nyala condong dulu, lalu padam bergelombang dari tengah ke tepi
    const order = lit.map((on, i) => (on ? i : -1)).filter((i) => i >= 0);
    order.forEach((i, k) => timers.current.push(window.setTimeout(() => out(i), 350 + k * 85)));
    timers.current.push(window.setTimeout(() => setBlowing(false), 350 + order.length * 85 + 300));
  };
  // geser jari melintasi nyala untuk memadamkannya
  const sweep = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === "mouse" && e.buttons === 0) return;
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest<SVGGElement>(".candle");
    const i = el ? Number(el.dataset.i) : -1;
    if (i >= 0) snuff(i);
  };
  useEffect(() => { if (left === 0 && boom === 0) { chime(); setBoom(1); } }, [left, boom]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return (
    <div className="fs center">
      <Confetti run={boom} />
      <p className={`wish-msg${left === 0 ? " done" : ""}`}>{left === 0 ? "Semoga harapan itu sampai kepadamu." : "Pejamkan mata, lalu bisikkan satu harapan."}</p>
      <svg className={`cake${blowing ? " blowing" : ""}`} viewBox="0 0 300 250" role="img" aria-label="Kue Happy Birthday 18th dengan 18 lilin" onPointerMove={sweep}>
        <ellipse cx="150" cy="226" rx="132" ry="14" fill="#0a1a3d" opacity=".55" />
        <rect x="30" y="160" width="240" height="62" rx="12" fill="#4f8cff" />
        <rect x="52" y="118" width="196" height="48" rx="10" fill="#7fb0ff" />
        <rect x="74" y="84" width="152" height="40" rx="9" fill="#cfe0f8" />
        <path d="M74 98q10 16 22 0t22 0 22 0 22 0 22 0 22 0v-8H74Z" fill="#fff" />
        <path d="M52 132q12 18 25 0t25 0 25 0 25 0 25 0 25 0 22 0v-9H52Z" fill="#eaf1f9" />
        {[60, 110, 150, 190, 240].map((x, i) => <g key={x} transform={`translate(${x} ${192 + (i % 2) * 6})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy="-6" rx="3.6" ry="6" fill="#eaf1f9" transform={`rotate(${r})`} />)}<circle r="2.6" fill="#f4d58d" /></g>)}
        {CANDLES.map((c, k) => {
          const i = CANDLES.length - 1 - k; // indeks stabil untuk state
          const on = lit[i];
          return (
            <g key={k} className={`candle${on ? "" : " off"}`} data-i={i} transform={`translate(${c.x} ${c.y})`} onClick={() => snuff(i)} role="button" tabIndex={0} aria-label={`Lilin ${k + 1}${on ? "" : ", padam"}`} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); snuff(i); } }}>
              <rect x="-2.4" y="-22" width="4.8" height="22" rx="1.5" fill={k % 2 ? "#eaf1f9" : "#9dbbf5"} />
              <ellipse className="flame" cx="0" cy="-28" rx="4.4" ry="8" fill="#ffd98a" style={{ animationDelay: `${(k % 6) * 0.13}s` }} />
              <ellipse className="flame core" cx="0" cy="-26.5" rx="2" ry="4.2" fill="#fff6d6" style={{ animationDelay: `${(k % 6) * 0.13}s` }} />
              <path className="smoke" d="M0 -26q-5-8 0-14t0-14" fill="none" stroke="#cfe0f8" strokeWidth="1.6" strokeLinecap="round" />
              <rect x="-9" y="-44" width="18" height="50" fill="transparent" />
            </g>
          );
        })}
      </svg>
      {left > 0 ? <button type="button" className="btn light big blowbtn" onClick={blowAll} disabled={blowing}>Blow the Candles</button> : <button type="button" className="btn light big pulse" onClick={onNext}>Continue Our Story</button>}
      {left > 0 && <p className="fs-hint small">atau geser jari di atas nyala lilin · {left} masih menyala</p>}
    </div>
  );
}
