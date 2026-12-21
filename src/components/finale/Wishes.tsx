"use client";
import { useEffect, useMemo, useState } from "react";
import { secretWish, wishes } from "@/data/wishes";
import { chime, pop } from "@/lib/sfx";

type Card = { kind: "wish" | "secret"; title?: string; text: string };

/** Langit malam: tiap bintang = satu doa. Setelah beberapa bintang disentuh, bintang emas membuka pesan rahasia. */
export function Wishes() {
  const [opened, setOpened] = useState<Set<number>>(new Set());
  const [card, setCard] = useState<Card | null>(null);
  const [secretSeen, setSecretSeen] = useState(false);
  const stars = useMemo(() => wishes.map((_, i) => ({ x: 7 + ((i * 41) % 84), y: 6 + ((i * 59) % 74), s: 14 + (i * 7) % 10, d: i * 0.09 })), []);
  const showSecret = opened.size >= secretWish.after;
  useEffect(() => { const id = window.setInterval(() => window.dispatchEvent(new CustomEvent("fx:shoot")), 3200); return () => clearInterval(id); }, []);
  const touch = (i: number) => {
    pop(0.2); window.dispatchEvent(new CustomEvent("fx:shoot"));
    setOpened((s) => new Set(s).add(i)); setCard({ kind: "wish", text: wishes[i] });
  };
  const secret = () => { chime(); setSecretSeen(true); setCard({ kind: "secret", title: secretWish.title, text: secretWish.text }); };
  return (
    <div className="fs wishes">
      <h2 className="fs-title">All the Wishes I Keep for You</h2>
      <p className="fs-hint">{opened.size === 0 ? "Sentuh sebuah bintang, dan baca doa yang tersimpan di dalamnya." : `${opened.size} dari ${wishes.length} doa sudah kamu temukan`}</p>
      <div className="sky">
        {stars.map((s, i) => (
          <button key={i} type="button" className={`wstar${opened.has(i) ? " on" : ""}`} style={{ left: `${s.x}%`, top: `${s.y}%`, ["--sz" as string]: `${s.s}px`, animationDelay: `${s.d}s` }} onClick={() => touch(i)} aria-label={`Bintang ${i + 1}${opened.has(i) ? ", sudah dibuka" : ""}`}>
            <svg viewBox="-50 -50 100 100" aria-hidden="true"><path d="M0-44 12-14 44-12 19 8 27 40 0 22-27 40-19 8-44-12-12-14Z" /></svg>
          </button>
        ))}
        {showSecret && (
          <button type="button" className={`wstar gold${secretSeen ? " on" : ""}`} style={{ left: "46%", top: "40%", ["--sz" as string]: "34px" }} onClick={secret} aria-label="Bintang emas rahasia">
            <svg viewBox="-50 -50 100 100" aria-hidden="true"><path d="M0-44 12-14 44-12 19 8 27 40 0 22-27 40-19 8-44-12-12-14Z" /></svg>
          </button>
        )}
      </div>
      <div className={`wcard${card?.kind === "secret" ? " secret" : ""}`} key={card?.text ?? "none"} aria-live="polite">
        {card ? <>{card.title && <b>{card.title}</b>}<p>{card.text}</p></> : <p className="dim">{showSecret ? "Ada bintang emas yang muncul di langit…" : "Doa-doa akan singgah di sini."}</p>}
      </div>
    </div>
  );
}
