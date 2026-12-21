"use client";
import { useState } from "react";
import { treasure } from "@/data/treasure";
import { Confetti } from "./Confetti";
import { bang, chime, pop, wrong } from "@/lib/sfx";

type Spot = { id: string; msg: string; right?: boolean };
const SPOTS: Spot[] = [
  { id: "coral-p", msg: "Hanya karang merah muda dan gelembung-gelembung kecil. Coba tempat lain." },
  { id: "shell", msg: "Cangkang kosong. Kalau didengar pelan, ada suara ombak di dalamnya." },
  { id: "anchor", msg: "Jangkar tua yang sudah lama tertidur. Tidak ada apa-apa di bawahnya." },
  { id: "weed", msg: "Rumput laut menari mengikuti arus. Belum ada harta di sini." },
  { id: "coral-b", msg: "Pasirnya bergetar… ada sesuatu yang berkilau di bawah karang biru!", right: true },
];

/** Cari objek tersembunyi -> peti muncul -> masukkan kode -> hadiah rahasia. */
export function Treasure() {
  const [phase, setPhase] = useState<"search" | "locked" | "open">("search");
  const [note, setNote] = useState("");
  const [miss, setMiss] = useState(0);
  const [code, setCode] = useState("");
  const [fails, setFails] = useState(0);
  const [shake, setShake] = useState(false);
  const [boom, setBoom] = useState(0);

  const tap = (s: Spot) => {
    if (phase !== "search") return;
    if (s.right) { chime(); setNote(s.msg); window.setTimeout(() => setPhase("locked"), 900); }
    else { pop(0.2); setNote(s.msg); setMiss((m) => m + 1); }
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (treasure.codes.includes(code.replace(/\D/g, ""))) { bang(0.35); chime(); setPhase("open"); setBoom(1); return; }
    wrong(); setFails((f) => f + 1); setShake(true); setCode(""); window.setTimeout(() => setShake(false), 450);
  };
  return (
    <div className="fs scrolly">
      <Confetti run={boom} />
      <h2 className="fs-title">Hidden Treasure</h2>
      {phase === "search" && <p className="fs-hint">{treasure.clue}</p>}
      {phase === "locked" && <p className="fs-hint">{treasure.codeClue}</p>}
      <svg className={`tr-scene${phase !== "search" ? " found" : ""}${phase === "open" ? " open" : ""}`} viewBox="0 0 320 260" role="group" aria-label="Dasar laut">
        <defs><linearGradient id="trsand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a6fc8" /><stop offset="1" stopColor="#0f2f6e" /></linearGradient></defs>
        <path d="M0 190q60-26 120-8t110-4 90 10V260H0Z" fill="url(#trsand)" />
        <g transform="translate(222 186)"><g className="chest">
          <rect x="-26" y="0" width="52" height="30" rx="4" fill="#8a5a2b" /><rect x="-26" y="10" width="52" height="5" fill="#d9b27c" />
          <g className="clid"><path d="M-26 0a26 20 0 0152 0z" fill="#a06b34" /><rect x="-4" y="-6" width="8" height="10" rx="2" fill="#f4d58d" /></g>
          <circle className="lock" cx="0" cy="14" r="5" fill="#f4d58d" /><circle className="gleam" cx="0" cy="-4" r="46" fill="#ffe9a8" />
        </g></g>
        {SPOTS.map((s, i) => {
          const pos: [number, number][] = [[40, 196], [104, 214], [160, 196], [270, 214], [222, 176]];
          const [x, y] = pos[i];
          return (
            <g key={s.id} className={`spot${s.right && miss >= 3 && phase === "search" ? " tip" : ""}`} transform={`translate(${x} ${y})`} role="button" tabIndex={phase === "search" ? 0 : -1} aria-label={s.id.startsWith("coral-b") ? "Karang biru" : s.id.startsWith("coral-p") ? "Karang merah muda" : s.id === "shell" ? "Cangkang" : s.id === "anchor" ? "Jangkar" : "Rumput laut"} onClick={() => tap(s)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") tap(s); }}>
              <rect x="-26" y="-50" width="52" height="64" fill="transparent" />
              {s.id === "coral-p" && <path d="M0 0V-26M0-12l-10-14M0-18l10-14" stroke="#f8a5b8" strokeWidth="7" strokeLinecap="round" fill="none" />}
              {s.id === "shell" && <path d="M-16 0c0-16 32-16 32 0zM0 0V-12M-8 0l-4-10M8 0l4-10" fill="#eaf1f9" stroke="#9dbbf5" strokeWidth="2" />}
              {s.id === "anchor" && <path d="M0-30v32M-12-16h24M-18-6c2 12 10 16 18 16s16-4 18-16" stroke="#9dbbf5" strokeWidth="4.5" strokeLinecap="round" fill="none" />}
              {s.id === "weed" && <path d="M-6 0c-8-14 8-20 0-32M4 0c-8-14 8-20 0-32M12 0c-6-10 6-16 0-24" stroke="#4f9a86" strokeWidth="5" strokeLinecap="round" fill="none" />}
              {s.id === "coral-b" && <path className="cb" d="M0 0V-34M0-14l-12-16M0-22l12-18M-12-30l-6-8M12-40l5-8" stroke="#4f8cff" strokeWidth="8" strokeLinecap="round" fill="none" />}
            </g>
          );
        })}
        <path className="tbub" d="M300 120q-4-6 0-12" stroke="#cfe0f8" strokeWidth="2" fill="none" />
      </svg>
      {phase === "search" && <p className="tr-note" role="status">{note || "\u00a0"}{miss >= 3 && " " + treasure.extraHint}</p>}
      {phase === "locked" && (
        <form className={`tr-code${shake ? " shake" : ""}`} onSubmit={submit}>
          <label className="sr" htmlFor="tcode">Kode peti</label>
          <input id="tcode" inputMode="numeric" autoComplete="off" maxLength={10} value={code} onChange={(e) => setCode(e.target.value)} placeholder="· · · ·" />
          <button type="submit" className="btn light">Open the Chest</button>
          <p className="gate-msg" role="status">{fails > 0 ? treasure.hints[Math.min(fails, treasure.hints.length) - 1] : "\u00a0"}</p>
        </form>
      )}
      {phase === "open" && (
        <div className="tr-reward" aria-live="polite">
          <b>{treasure.rewardTitle}</b><p>{treasure.reward}</p><span className="voucher">{treasure.voucher}</span>
        </div>
      )}
    </div>
  );
}
