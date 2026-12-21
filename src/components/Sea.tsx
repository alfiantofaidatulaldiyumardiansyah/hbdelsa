import type { CSSProperties } from "react";

export type DecoKind = "jelly" | "fish" | "bloom" | "forget" | "cloud" | "whale" | "star";
export type DecoItem = { k: DecoKind; size: number; t?: number; style: CSSProperties; cls?: string };

const PET = (n: number, rx: number, ry: number, cy: number, fill: string, off = 0) =>
  Array.from({ length: n }, (_, i) => <ellipse key={`${fill}${i}`} cx="0" cy={cy} rx={rx} ry={ry} fill={fill} transform={`rotate(${(360 / n) * i + off})`} />);

function Art({ k }: { k: DecoKind }) {
  switch (k) {
    case "jelly":
      return (
        <svg viewBox="0 0 120 170" fill="none">
          <path d="M10 70C10 30 34 8 60 8s50 22 50 62c0 8-6 12-14 12H24c-8 0-14-4-14-12Z" fill="#8fb4f2" />
          <circle cx="44" cy="52" r="6" fill="#0e2247" /><circle cx="76" cy="52" r="6" fill="#0e2247" />
          <circle cx="46" cy="50" r="2" fill="#fff" /><circle cx="78" cy="50" r="2" fill="#fff" />
          <g stroke="#8fb4f2" strokeWidth="5" strokeLinecap="round"><path d="M30 84c-8 20 8 28 0 48s6 24 2 34" /><path d="M50 84c-6 22 8 30 2 50" /><path d="M70 84c6 22-8 30-2 50" /><path d="M90 84c8 20-8 28 0 48s-6 24-2 34" /></g>
        </svg>
      );
    case "fish":
      return (
        <svg viewBox="0 0 140 70" fill="none">
          <path d="M8 35C28 6 78 4 104 35 78 66 28 64 8 35Z" fill="#6f9bea" /><path d="M100 35 134 10v50Z" fill="#4f8cff" />
          <circle cx="34" cy="30" r="6" fill="#fff" /><circle cx="32" cy="30" r="3" fill="#0e2247" />
          <path d="M60 16c8 10 8 28 0 38" stroke="#eaf1f9" strokeWidth="3" strokeLinecap="round" opacity=".8" />
        </svg>
      );
    case "bloom":
      return <svg viewBox="-50 -50 100 100">{PET(8, 13, 25, -26, "#6f9bea")}{PET(8, 8, 16, -17, "#bcd4f5", 22.5)}<circle r="9" fill="#f4d58d" /></svg>;
    case "forget":
      return <svg viewBox="-50 -50 100 100">{PET(5, 17, 20, -24, "#4f8cff")}<circle r="9" fill="#fff" /><circle r="5" fill="#f4d58d" /></svg>;
    case "cloud":
      return <svg viewBox="0 0 160 80" fill="#cfe0f8"><circle cx="45" cy="46" r="26" /><circle cx="78" cy="34" r="30" /><circle cx="112" cy="48" r="24" /><rect x="22" y="48" width="112" height="26" rx="13" /></svg>;
    case "whale":
      return (
        <svg viewBox="0 0 200 110" fill="none">
          <path d="M10 70C10 36 48 20 94 26c38 5 64 24 84 18 6-2 12-8 14-16 4 10 2 22-8 32-10 10-26 12-40 8-14 20-48 28-84 24C34 90 10 84 10 70Z" fill="#4f8cff" />
          <path d="M20 74c30 14 80 14 120-2-10 14-50 24-92 18-14-2-24-8-28-16Z" fill="#bcd4f5" />
          <circle cx="48" cy="56" r="5" fill="#fff" /><circle cx="47" cy="56" r="2.5" fill="#0e2247" />
          <g stroke="#9dbbf5" strokeWidth="4" strokeLinecap="round"><path d="M90 22c-4-10-12-14-12-20" /><path d="M100 22c0-10 6-14 10-18" /></g>
        </svg>
      );
    case "star":
      return <svg viewBox="-50 -50 100 100"><path d="M0-44 12-14 44-12 19 8 27 40 0 22-27 40-19 8-44-12-12-14Z" fill="#7fb0ff" /><g fill="#eaf1f9"><circle cy="-18" r="3" /><circle cx="14" cy="6" r="3" /><circle cx="-14" cy="6" r="3" /></g></svg>;
  }
}

/** Hiasan. unit "cqw" dipakai di dalam halaman buku (skala mengikuti lebar halaman). */
export function Deco({ items, unit = "px" }: { items: DecoItem[]; unit?: "px" | "cqw" }) {
  return (
    <>
      {items.map((d, i) => (
        <div key={i} className={d.cls ? `deco ${d.cls}` : "deco"} aria-hidden="true" style={{ width: `${d.size}${unit}`, ["--t" as string]: `${d.t ?? 9}s`, ...d.style }}>
          <Art k={d.k} />
        </div>
      ))}
    </>
  );
}
