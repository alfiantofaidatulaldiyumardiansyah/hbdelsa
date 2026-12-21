import type { Track } from "@/data/playlist";

/** Artwork: gambar `cover` bila ada, jika tidak artwork bawaan bertema laut. */
export function Cover({ track, className = "" }: { track: Track; className?: string }) {
  if (track.cover) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`mp-art ${className}`} src={track.cover} alt="" draggable={false} />;
  }
  return (
    <svg className={`mp-art ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <defs><linearGradient id={`cg-${track.id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4f8cff" /><stop offset="1" stopColor="#0a1a3d" /></linearGradient></defs>
      <rect width="100" height="100" fill={`url(#cg-${track.id})`} />
      <circle cx="74" cy="24" r="9" fill="#f4d58d" opacity=".9" />
      <path d="M0 70q15-10 30 0t30 0 30 0 10 0V100H0Z" fill="#7fb0ff" opacity=".55" /><path d="M0 80q15-8 30 0t30 0 30 0 10 0V100H0Z" fill="#cfe0f8" opacity=".5" />
      <path d="M34 62V36l24-6v26" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="30" cy="62" r="6" fill="#fff" /><circle cx="54" cy="56" r="6" fill="#fff" />
    </svg>
  );
}
