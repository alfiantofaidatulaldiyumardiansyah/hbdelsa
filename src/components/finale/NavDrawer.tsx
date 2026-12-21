"use client";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { IClose } from "../music/Icons";

export type StepDef = { id: string; label: string; group: string };
type Props = { steps: StepDef[]; current: number; visited: Set<number>; onSelect: (i: number) => void; onClose: () => void };

/** Laci navigasi berkelompok: seluruh 14 bagian tanpa memenuhi layar; yang sudah dikunjungi bertanda centang. */
export function NavDrawer({ steps, current, visited, onSelect, onClose }: Props) {
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onClose]);
  const groups = Array.from(new Set(steps.map((s) => s.group)));
  return createPortal(
    <div className="dr-wrap" onClick={onClose}>
      <aside className="dr" role="dialog" aria-modal="true" aria-label="Daftar bagian" onClick={(e) => e.stopPropagation()}>
        <div className="dr-head"><b>Perjalanan</b><button type="button" className="mp-x" onClick={onClose} aria-label="Tutup menu" autoFocus><IClose /></button></div>
        <nav className="dr-body">
          {groups.map((g) => (
            <section key={g}>
              <h3>{g}</h3>
              <ol>
                {steps.map((s, i) => s.group === g && (
                  <li key={s.id}>
                    <button type="button" className={i === current ? "cur" : ""} aria-current={i === current ? "step" : undefined} onClick={() => onSelect(i)}>
                      <span className="dr-n">{String(i + 1).padStart(2, "0")}</span><span className="dr-l">{s.label}</span>
                      {visited.has(i) && i !== current && <span className="dr-ok" aria-label="sudah dikunjungi">✓</span>}
                    </button>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </nav>
      </aside>
    </div>,
    document.body
  );
}
