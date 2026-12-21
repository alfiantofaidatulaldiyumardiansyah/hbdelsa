/**
 * Playlist musik: satu lagu saja, Happy Birthday versi kotak musik yang pelan (berkas /audio).
 *
 * Menambah lagu: taruh berkas di public/audio/ lalu tambahkan entri, contoh:
 *   { id: "lagu-1", title: "Judul Lagu", artist: "Nama Artis", src: "/audio/lagu-1.mp3", cover: "/audio/lagu-1.jpg" }
 * `cover` opsional (jika kosong dipakai artwork bawaan bertema laut). Urutan di sini = urutan playlist.
 */
export type Track = { id: string; title: string; artist: string; src?: string; synth?: "birthday"; cover?: string };

export const playlist: Track[] = [
  { id: "happy-birthday-elsa-nurfadilah", title: "Happy Birthday, Elsa Nurfadilah", artist: "Instrumental kotak musik · untuk Elsa Nurfadilah", src: "/audio/happy-birthday-music-box.mp3" },
];
