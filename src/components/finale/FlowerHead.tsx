type Props = { c: string; c2: string; kind: "daisy" | "forget"; r?: number };
/** Kepala bunga (SVG) berpusat di (0,0). */
export function FlowerHead({ c, c2, kind, r = 22 }: Props) {
  const n = kind === "daisy" ? 8 : 5;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => kind === "daisy"
        ? <ellipse key={i} cy={-r * 0.55} rx={r * 0.3} ry={r * 0.55} fill={c} transform={`rotate(${(360 / n) * i})`} />
        : <ellipse key={i} cy={-r * 0.5} rx={r * 0.42} ry={r * 0.5} fill={c} transform={`rotate(${(360 / n) * i})`} />)}
      {kind === "daisy" && Array.from({ length: 8 }, (_, i) => <ellipse key={`i${i}`} cy={-r * 0.36} rx={r * 0.2} ry={r * 0.36} fill={c2} transform={`rotate(${45 * i + 22.5})`} />)}
      <circle r={r * 0.22} fill={kind === "daisy" ? "#f4d58d" : "#ffffff"} />
      {kind === "forget" && <circle r={r * 0.1} fill="#f4d58d" />}
    </g>
  );
}
