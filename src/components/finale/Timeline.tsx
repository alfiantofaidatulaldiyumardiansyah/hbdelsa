"use client";
import { useEffect, useRef, useState } from "react";
import { timeline } from "@/data/timeline";
import { photos } from "@/data/photos";
import { longDate } from "@/lib/format";

/** Garis waktu vertikal: garis terisi mengikuti scroll, tiap kenangan muncul saat masuk layar. */
export function Timeline() {
  const root = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = root.current, sc = el?.closest<HTMLElement>(".fin-step");
    if (!el || !sc) return;
    const upd = () => { const r = el.getBoundingClientRect(), s = sc.getBoundingClientRect(); setP(Math.max(0, Math.min(1, (s.top + s.height * 0.7 - r.top) / r.height))); };
    upd(); sc.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { root: sc, threshold: 0.15 });
    el.querySelectorAll(".tl2-item").forEach((n) => io.observe(n));
    return () => { sc.removeEventListener("scroll", upd); window.removeEventListener("resize", upd); io.disconnect(); };
  }, []);
  return (
    <div className="fs scrolly">
      <h2 className="fs-title">Every Moment Led Us Here</h2>
      <p className="fs-hint">Gulir pelan-pelan, dan telusuri cerita kita.</p>
      <ol className="tl2" ref={root}>
        <span className="tl2-line" aria-hidden="true"><i style={{ transform: `scaleY(${p})` }} /></span>
        {timeline.map((t, i) => (
          <li key={t.date} className="tl2-item reveal-s" style={{ ["--i" as string]: i % 2 }}>
            <span className="tl2-dot" aria-hidden="true" />
            <time dateTime={t.date}>{longDate(t.date)}</time>
            <h3>{t.title}</h3>
            <figure className="tl2-pol">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photos[t.photo].src} alt={`Foto Elsa untuk ${t.title}`} loading="lazy" draggable={false} />
            </figure>
            <p>{t.story}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
