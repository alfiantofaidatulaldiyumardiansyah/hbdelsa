"use client";
import { useEffect, useRef } from "react";
import { Fireworks, Mercon } from "./Fireworks";
import { Deco } from "./Sea";
import { StarField } from "./finale/StarField";
import { birthday } from "@/data/birthday-content";
import { bang, pop } from "@/lib/sfx";

export type Phase = "idle" | "grow" | "party";
type Plant = { x: number; h: number; c: string; c2: string; s: number; d: number; t: "daisy" | "forget" };
const GY = 330;
const PLANTS: Plant[] = [
  { x: 34, h: 120, c: "#6f9bea", c2: "#bcd4f5", s: 0.85, d: 0, t: "daisy" },
  { x: 72, h: 78, c: "#ffffff", c2: "#9dbbf5", s: 0.7, d: 0.5, t: "forget" },
  { x: 104, h: 196, c: "#bcd4f5", c2: "#ffffff", s: 1.1, d: 0.15, t: "daisy" },
  { x: 146, h: 138, c: "#4f8cff", c2: "#9dbbf5", s: 0.95, d: 0.3, t: "forget" },
  { x: 200, h: 238, c: "#ffffff", c2: "#7fb0ff", s: 1.3, d: 0.1, t: "daisy" },
  { x: 252, h: 150, c: "#7fb0ff", c2: "#eaf1f9", s: 1, d: 0.4, t: "daisy" },
  { x: 296, h: 204, c: "#2f63d6", c2: "#8fb2f1", s: 1.1, d: 0.25, t: "forget" },
  { x: 332, h: 88, c: "#bcd4f5", c2: "#ffffff", s: 0.75, d: 0.55, t: "daisy" },
  { x: 368, h: 128, c: "#6f9bea", c2: "#ffffff", s: 0.9, d: 0.35, t: "forget" },
];
const R = 22;

function Head({ p }: { p: Plant }) {
  const n = p.t === "daisy" ? 8 : 5;
  return (
    <g className="hd" style={{ ["--s" as string]: p.s, ["--d" as string]: `${p.d + 1.5}s` }}>
      {Array.from({ length: n }, (_, i) => p.t === "daisy"
        ? <ellipse key={i} cy={-R * 0.55} rx={R * 0.3} ry={R * 0.55} fill={p.c} transform={`rotate(${(360 / n) * i})`} />
        : <ellipse key={i} cy={-R * 0.5} rx={R * 0.42} ry={R * 0.5} fill={p.c} transform={`rotate(${(360 / n) * i})`} />)}
      {p.t === "daisy" && Array.from({ length: 8 }, (_, i) => <ellipse key={`i${i}`} cy={-R * 0.36} rx={R * 0.2} ry={R * 0.36} fill={p.c2} transform={`rotate(${45 * i + 22.5})`} />)}
      <circle r={R * 0.22} fill={p.t === "daisy" ? "#f4d58d" : "#ffffff"} />
      {p.t === "forget" && <circle r={R * 0.1} fill="#f4d58d" />}
    </g>
  );
}

function Garden({ grow }: { grow: boolean }) {
  return (
    <svg className={`garden${grow ? " grow" : ""}`} viewBox="0 0 400 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {PLANTS.map((p, i) => (
        <g key={i}>
          <path className="stem" pathLength={1} style={{ ["--d" as string]: `${p.d}s` }} d={`M${p.x} ${GY} Q${p.x + (i % 2 ? 10 : -10)} ${GY - p.h / 2} ${p.x} ${GY - p.h}`} />
          <g transform={`translate(${p.x} ${GY - p.h * 0.45})`}>
            <g className="lf" style={{ ["--d" as string]: `${p.d + 1}s` }}><ellipse cx="-12" cy="0" rx="12" ry="5" fill="#4f9a86" transform="rotate(-25 -12 0)" /><ellipse cx="12" cy="-14" rx="12" ry="5" fill="#3f8a78" transform="rotate(25 12 -14)" /></g>
          </g>
          <g transform={`translate(${p.x} ${GY - p.h})`}><Head p={p} /></g>
          <ellipse className="seed" cx={p.x} cy={GY + 8} rx="5" ry="3.4" fill="#f4d58d" style={{ ["--d" as string]: `${p.d}s` }} />
        </g>
      ))}
      <path d="M-10 336Q60 322 130 332T260 330 410 334V370H-10Z" fill="#0c2a63" />
      <path d="M-10 350Q100 340 200 348T410 346V370H-10Z" fill="#08204e" />
    </svg>
  );
}

type Props = { phase: Phase; run: number; onStart: () => void; onAgain: () => void; onNext: () => void };

/** Pembuka: sentuh tanah -> bibit tumbuh jadi banyak bunga -> petasan, mercon, Happy Birthday 18th. */
export function Scene({ phase, run, onStart, onAgain, onNext }: Props) {
  const lastBang = useRef(0);
  useEffect(() => {
    if (!run || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ids: number[] = [];
    bang(0.45);
    for (let c = 0; c < 4; c++) for (let i = 0; i < 8; i++) {
      ids.push(window.setTimeout(() => pop(0.2), c * 2600 + i * 160 + 90));
      ids.push(window.setTimeout(() => pop(0.14), c * 2600 + i * 160 + 150));
    }
    return () => ids.forEach(clearTimeout);
  }, [run]);
  const onBurst = () => { const n = performance.now(); if (n - lastBang.current > 220) { lastBang.current = n; bang(0.26); } };

  return (
    <div className={`scene ${phase}`}>
      <StarField />
      <Fireworks run={run} onBurst={onBurst} />
      <Deco items={[
        { k: "cloud", size: 120, t: 14, style: { top: "24%", left: "-5%" } }, { k: "cloud", size: 90, t: 18, style: { top: "31%", right: "-4%" } },
        { k: "whale", size: 110, t: 10, style: { top: "40%", right: "6%", opacity: 0.6 } }, { k: "jelly", size: 54, t: 8, style: { top: "42%", left: "6%", opacity: 0.55 } },
        { k: "fish", size: 52, cls: "swim", style: { top: "47%", left: "-60px", opacity: 0.7 } }, { k: "fish", size: 40, cls: "swim s2", style: { top: "56%", left: "-60px", opacity: 0.55 } },
      ]} />
      {phase !== "party" && (
        <div className="intro-top">
          <p className="intro-eyebrow">{birthday.tagline}</p>
          <p className="intro-title">{birthday.title}</p>
          <p className="intro-for">{birthday.firstName} · {birthday.dateDisplay}</p>
        </div>
      )}
      {phase === "party" && <><Mercon key={`l${run}`} side="l" /><Mercon key={`r${run}`} side="r" /></>}
      <h1 className="sr">{birthday.name} — {birthday.title}</h1>
      {phase === "idle" && <><p className="hint">Sebuah bibit kecil sedang menunggu.<br />Sentuh tanahnya, dan musik akan mulai mengalun.</p><span className="tapring" aria-hidden="true" /></>}
      {phase === "party" && (
        <div className="hello" aria-live="polite">
          <h2 className="hbd" aria-label="Happy Birthday 18th"><span>Happy Birthday</span><span className="n">18th</span></h2>
          <p className="hello-greet">{birthday.closing}</p>
          <p className="hello-name" aria-hidden="true">{birthday.firstName}</p>
          <p className="hello-title">{birthday.chapter} · {birthday.dateDisplay}</p>
          <div className="hello-actions">
            <button type="button" className="btn light" onClick={onNext}>Continue Our Story</button>
            <button type="button" className="btn light" onClick={onAgain}>Let&rsquo;s Celebrate Again</button>
          </div>
        </div>
      )}
      <button type="button" className="soil" onClick={onStart} aria-label={phase === "idle" ? "Sentuh tanah untuk menumbuhkan bibit" : "Taman bunga"} tabIndex={phase === "idle" ? 0 : -1}>
        <Garden grow={phase !== "idle"} />
      </button>
    </div>
  );
}
