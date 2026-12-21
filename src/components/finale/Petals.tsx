/** Kelopak bunga jatuh (CSS murni, ringan). Disembunyikan bila gerak dikurangi. */
export function Petals({ count = 9 }: { count?: number }) {
  return (
    <div className="petals" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <svg key={i} viewBox="0 0 20 30" style={{ left: `${(i * 97) % 100}%`, animationDuration: `${12 + (i % 5) * 2.4}s`, animationDelay: `${-i * 1.7}s`, width: 10 + (i % 3) * 5 }}>
          <path d="M10 0C20 8 20 22 10 30 0 22 0 8 10 0Z" fill={i % 3 === 0 ? "#eaf1f9" : i % 3 === 1 ? "#9dbbf5" : "#6f9bea"} opacity=".8" />
        </svg>
      ))}
    </div>
  );
}
