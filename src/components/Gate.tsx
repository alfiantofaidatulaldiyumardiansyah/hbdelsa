"use client";
import { useState } from "react";
import { chime, wrong } from "@/lib/sfx";

// Kode = ulang tahun Elsa, 3 Januari (HHBB; boleh dengan tahun lahir 2009). Ini permainan, bukan keamanan.
const OK = ["0301", "030109", "03012009"];
const HINTS = [
  "Belum tepat. Petunjuk: kodenya adalah tanggal lahirmu sendiri, Elsa.",
  "Hampir. Cukup tanggal dan bulan saja, empat angka (HHBB).",
  "Petunjuk terakhir: Happy Birthday 18th jatuh pada 3 Januari.",
];

export function Gate({ onPass, onCancel }: { onPass: () => void; onCancel: () => void }) {
  const [v, setV] = useState("");
  const [fails, setFails] = useState(0);
  const [shake, setShake] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (OK.includes(v.replace(/\D/g, ""))) { chime(); onPass(); return; }
    wrong(); setFails((f) => f + 1); setShake(true); setV("");
    window.setTimeout(() => setShake(false), 500);
  };
  return (
    <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-t">
      <form className={`gate-card${shake ? " shake" : ""}`} onSubmit={submit}>
        <p className="gate-eyebrow">A Little Secret</p>
        <h2 id="gate-t">Enter the Secret Code</h2>
        <p className="gate-sub">Ada angka yang kamu rayakan setiap tahun. Masukkan untuk membuka bukunya.</p>
        <label className="sr" htmlFor="code">Kode sandi</label>
        <input id="code" inputMode="numeric" autoComplete="off" maxLength={12} value={v} onChange={(e) => setV(e.target.value)} placeholder="· · · ·" aria-describedby="gate-msg" autoFocus />
        <button type="submit" className="btn light">Open Our Little Book</button>
        <button type="button" className="gate-back" onClick={onCancel}>Go Back</button>
        <p id="gate-msg" className="gate-msg" role="status" aria-live="polite">{fails > 0 ? HINTS[Math.min(fails, HINTS.length) - 1] : ""}</p>
      </form>
    </div>
  );
}
