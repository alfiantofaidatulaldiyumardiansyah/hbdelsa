"use client";
import dynamic from "next/dynamic";
import { forwardRef, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BookCtx } from "./BookCtx";
import { Deco } from "./Sea";
import { StepNav } from "./StepNav";
import { buildPages } from "./BookPages";
import { flip } from "@/lib/sfx";

type PF = { flipNext(): void; flipPrev(): void; turnToPage(n: number): void };
type FlipProps = {
  width: number; height: number; size: "stretch"; minWidth: number; maxWidth: number; minHeight: number; maxHeight: number;
  showCover: boolean; mobileScrollSupport: boolean; maxShadowOpacity: number; drawShadow: boolean; flippingTime: number;
  usePortrait: boolean; startZIndex: number; autoSize: boolean; clickEventForward: boolean; useMouseEvents: boolean;
  swipeDistance: number; showPageCorners: boolean; disableFlipByClick: boolean; startPage: number;
  className: string; style: CSSProperties; onFlip: (e: { data: number }) => void; onInit: (e: { object: PF }) => void; children: ReactNode;
};
const FlipBook = dynamic(() => import("react-pageflip").then((m) => m.default as unknown as React.ComponentType<FlipProps>), { ssr: false });

const Pg = forwardRef<HTMLDivElement, { hard: boolean; children: ReactNode }>(function Pg({ hard, children }, ref) {
  return <div ref={ref} className="pgp" data-density={hard ? "hard" : "soft"}>{children}</div>;
});

type Props = { onClosed: () => void };

/** Ukuran buku dihitung dari layar: di HP satu halaman penuh (rasio mengikuti tinggi tersedia), desktop tetap 2:3. */
function measure() {
  const w = window.innerWidth, h = window.innerHeight, mob = w < 640;
  if (!mob) { const mh = Math.max(380, h - 160); return { mob, ratio: 1.5, maxW: Math.min(620, Math.floor(mh / 1.5)), opts: { budget: 470, first: 470, s: 1 } }; }
  const ah = h - 140;                                  // tinggi tersedia di antara bilah atas dan bawah
  const ratio = Math.min(1.8, Math.max(1.4, ah / w));
  const lines = (ratio * 100 - 30) / 7.6;              // baris muat di halaman (font 4,9cqw, line-height 1,55)
  const budget = Math.floor(lines * 35 * 0.66);
  const s = Math.min(1, (ratio * 100 - 16 - 3 - 18) / 106);
  return { mob, ratio, maxW: w, opts: { budget, first: Math.max(140, budget - 130), s } };
}

/** Buku 3D dengan efek lipatan kertas (page curl): tarik/geser tepi halaman, ketuk, atau tombol. */
export function Book({ onClosed }: Props) {
  const [m] = useState(measure);
  const defs = useMemo(() => buildPages(m.opts), [m]);
  const pf = useRef<PF | null>(null);
  const [cur, setCur] = useState(0);
  const closing = useRef<number>(0);
  const N = defs.length;

  // bab untuk indikator aktif (sampul belakang digabung ke "Penutup")
  const chapters = useMemo(() => {
    const out: { ch: string; idx: number }[] = [];
    defs.forEach((d, i) => { if (i === N - 1) return; if (!out.length || out[out.length - 1].ch !== d.ch) out.push({ ch: d.ch, idx: i }); });
    return out;
  }, [defs, N]);
  const active = chapters.reduce((a, c, i) => (c.idx <= cur ? i : a), 0);

  const ctx = useMemo(() => ({ cur, goto: (n: number) => pf.current?.turnToPage(n), last: N - 1 }), [cur, N]);
  const pages = useMemo(() => defs.map((d, i) => <Pg key={i} hard={!!d.hard}>{d.node(i)}</Pg>), [defs]);

  return (
    <BookCtx.Provider value={ctx}>
      <div className="bookbg" aria-hidden="true">
        <Deco items={[{ k: "cloud", size: 200, t: 40, style: { top: "3%", left: "-4%" } }, { k: "cloud", size: 150, t: 55, style: { top: "10%", right: "-3%" } }, { k: "whale", size: 150, t: 12, style: { bottom: "4%", left: "2%" } }, { k: "jelly", size: 90, t: 9, style: { top: "40%", right: "2%" } }, { k: "fish", size: 80, t: 7, style: { bottom: "12%", right: "6%" } }, { k: "forget", size: 70, t: 12, style: { bottom: "2%", right: "26%" } }, { k: "bloom", size: 70, t: 14, style: { top: "46%", left: "1%" } }, { k: "star", size: 60, t: 15, style: { bottom: "3%", left: "30%" } }]} />
        {Array.from({ length: 12 }, (_, i) => <span key={i} className="bub" style={{ left: `${(i * 83) % 100}%`, animationDelay: `${(i * 1.3) % 9}s`, width: 6 + (i % 4) * 4, height: 6 + (i % 4) * 4 }} />)}
      </div>
      <header className="hud-top">
        <span className="hud-ch">{chapters[active]?.ch} · {cur + 1}/{N}</span>
      </header>
      <div className={`bookwrap${m.mob ? " mob" : ""}`}>
        <FlipBook
          width={500} height={Math.round(500 * m.ratio)} size="stretch" minWidth={Math.min(240, m.maxW)} maxWidth={m.maxW} minHeight={300} maxHeight={1200}
          showCover mobileScrollSupport={false} maxShadowOpacity={0.55} drawShadow flippingTime={1100} usePortrait
          startZIndex={0} autoSize clickEventForward useMouseEvents swipeDistance={18} showPageCorners disableFlipByClick={false} startPage={0}
          className="flipbook" style={{}}
          onInit={(e) => { pf.current = e.object; }}
          onFlip={(e) => {
            setCur(e.data); flip();
            window.clearTimeout(closing.current);
            if (e.data >= N - 1) closing.current = window.setTimeout(onClosed, 1800);
          }}
        >
          {pages}
        </FlipBook>
      </div>
      <StepNav items={chapters.map((c) => c.ch)} active={active} onSelect={(i) => pf.current?.turnToPage(chapters[i].idx)}
        onPrev={() => pf.current?.flipPrev()} onNext={() => pf.current?.flipNext()} prevOff={cur === 0} nextOff={cur >= N - 1} counter={`${cur + 1} / ${N}`} />
    </BookCtx.Provider>
  );
}
