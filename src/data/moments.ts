import { photos } from "@/data/photos";
import { PRAISE } from "@/data/album";

/**
 * Moments We Keep. Foto diambil dari registry photos.ts. `date` opsional (format YYYY-MM-DD) — isi jika tanggal fotonya diketahui.
 * Video: tambahkan ke `videos` (berkas di public/videos/), contoh:
 *   { type: "video", src: "/videos/liburan.mp4", poster: "/videos/liburan.jpg", caption: "Liburan", category: "Video", date: "2027-01-01" }
 */
export type Moment = { type: "photo" | "video"; src: string; poster?: string; caption: string; category: string; date?: string };
const CAT: Record<number, string> = { 0: "Potret", 4: "Potret", 8: "Potret", 2: "Potret", 3: "Potret", 1: "Selfie", 7: "Selfie", 9: "Selfie", 11: "Selfie", 12: "Selfie", 5: "Ceria", 6: "Ceria", 10: "Ceria" };
const DATES: Record<number, string> = {};
export const videos: Moment[] = [];
export const moments: Moment[] = [
  ...photos.map((p, i): Moment => ({ type: "photo", src: p.src, caption: PRAISE[i], category: CAT[i] ?? "Lainnya", date: DATES[i] })),
  ...videos,
];
export const categories = ["Semua", ...Array.from(new Set(moments.map((m) => m.category)))];
