"use client";
import { useEffect, useState } from "react";
import { bucket, type BucketItem } from "@/data/bucket";
import { Confetti } from "./Confetti";
import { chime, pop } from "@/lib/sfx";

const S = { width: 34, height: 34, viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
function Icon({ k }: { k: BucketItem["icon"] }) {
  switch (k) {
    case "film": return <svg {...S}><rect x="6" y="10" width="36" height="28" rx="3" /><path d="M14 10v28M34 10v28M6 18h8M6 30h8M34 18h8M34 30h8" /></svg>;
    case "game": return <svg {...S}><path d="M12 16h24a8 8 0 018 8v6a6 6 0 01-10 4l-4-4H18l-4 4a6 6 0 01-10-4v-6a8 8 0 018-8zM16 22v6M13 25h6M33 24h.01M37 27h.01" /></svg>;
    case "mic": return <svg {...S}><rect x="18" y="6" width="12" height="22" rx="6" /><path d="M12 24a12 12 0 0024 0M24 36v6M18 42h12" /></svg>;
    case "food": return <svg {...S}><path d="M8 24h32a16 16 0 01-32 0zM14 14c0-4 4-4 4-8M24 14c0-4 4-4 4-8M34 14c0-4 4-4 4-8" /></svg>;
    case "map": return <svg {...S}><circle cx="24" cy="24" r="17" /><path d="M7 24h34M24 7c-8 8-8 26 0 34M24 7c8 8 8 26 0 34" /></svg>;
    case "headphones": return <svg {...S}><path d="M8 30V24a16 16 0 0132 0v6M8 30h6v10H10a2 2 0 01-2-2zM40 30h-6v10h4a2 2 0 002-2z" /></svg>;
    case "camera": return <svg {...S}><path d="M6 16h8l3-5h14l3 5h8v22H6z" /><circle cx="24" cy="26" r="7" /></svg>;
    case "chat": return <svg {...S}><path d="M8 10h32a2 2 0 012 2v18a2 2 0 01-2 2H22l-9 8v-8H8a2 2 0 01-2-2V12a2 2 0 012-2zM16 19h16M16 25h10" /></svg>;
  }
}
const KEY = "elsa-bucket";

/** Daftar impian bersama: centang interaktif, progres, tersimpan di perangkat. */
export function Bucket() {
  const [done, setDone] = useState<string[]>([]);
  const [boom, setBoom] = useState(0);
  useEffect(() => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? "[]"); if (Array.isArray(v)) setDone(v.filter((x) => typeof x === "string")); } catch { /* abaikan */ } }, []);
  const toggle = (id: string, el: HTMLElement) => {
    const on = !done.includes(id), next = on ? [...done, id] : done.filter((x) => x !== id);
    setDone(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* abaikan */ }
    if (on) {
      pop(0.2); const r = el.getBoundingClientRect(); window.dispatchEvent(new CustomEvent("fx:burst", { detail: { x: r.left + 34, y: r.top + r.height / 2 } }));
      if (next.length === bucket.length) { chime(); setBoom((b) => b + 1); }
    }
  };
  const pct = Math.round((done.length / bucket.length) * 100);
  return (
    <div className="fs scrolly">
      <Confetti run={boom} />
      <h2 className="fs-title">Little Dreams, Beautiful Moments</h2>
      <div className="bk-prog" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Progres daftar impian">
        <div className="bk-bar"><i style={{ width: `${pct}%` }} /></div>
        <span>{done.length} dari {bucket.length} selesai · {pct}%</span>
      </div>
      <ul className="bk-list">
        {bucket.map((b) => {
          const on = done.includes(b.id);
          return (
            <li key={b.id}>
              <button type="button" role="checkbox" aria-checked={on} className={`bk-item${on ? " on" : ""}`} onClick={(e) => toggle(b.id, e.currentTarget)}>
                <span className="bk-ico"><Icon k={b.icon} /></span>
                <span className="bk-txt"><b>{b.title}</b><small>{b.text}</small></span>
                <span className="bk-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
