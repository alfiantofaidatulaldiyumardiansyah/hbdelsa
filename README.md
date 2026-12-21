# Elsa — A Chapter of Eighteen

Hadiah ulang tahun ke-18 (3 Januari 2027). Next.js 15 (App Router, static export) + React 19 + TypeScript + Tailwind 3.
Alur: taman bibit tumbuh jadi bunga → petasan & HBD KE 18 → sandi **0301** → buku 3D (ucapan, album) → **14 tahap** Birthday Journey (laci Menu berkelompok): Birthday, Our Memories, Our Little Timeline, 12 Reasons, Moments We Keep, A Special Letter, Message in a Bottle, Our Little Bucket List, How Well Do You Know Me?, Make a Wish, A Thousand Wishes, Surprise Gift, Hidden Treasure (kode **2610**), Final Birthday Wishes.

## Jalankan
```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # hasil statis di out/
npm run start        # serve out/ secara lokal
npm run lint && npm run typecheck
```

## Konten
- `src/data/birthday-content.ts` — nama, tanggal, penutup, **tanda tangan** (`signature`, null = bagian disembunyikan).
- `src/data/photos.ts` — 13 foto (`public/images/`). Caption masih sementara.
- `src/data/album.ts` (caption foto), `birthday-content.ts` (ucapan, surat, doa) — semua draf teks bisa diubah.
- Bab tanpa data tidak diterbitkan (lihat `src/app/page.tsx`).

## Privasi
Arsip chat mentah tidak dipakai lagi oleh situs; folder `private/` tetap di `.gitignore`. Halaman `noindex`, tanpa analitik.
Halaman statis lama (salju/lilin) dipindah ke `legacy-static/` (PRD: tidak dilanjutkan).

## Deploy
Vercel: import repo, framework Next.js, tanpa env var. Atau unggah isi `out/` ke host statis mana pun.


## Musik
Pemutar melayang (pil compact + panel lengkap: playlist, seek, volume, mute, shuffle, repeat, visualizer) memakai **satu** elemen `<audio>` di `src/lib/player.ts`, sehingga posisi dan status putar tidak pernah reset saat berpindah bagian.
Lagu bawaan = musik ulang tahun yang sudah ada (disintesis di browser). **Menambah lagu**: taruh berkas di `public/audio/` lalu tambahkan entri di `src/data/playlist.ts` (`title`, `artist`, `src`, opsional `cover`). Autoplay yang diblokir browser ditangani dengan petunjuk "Ketuk ▶"; lagu gagal-muat otomatis dilewati.

## Konten yang bisa diganti (semua draf, di `src/data/`)
`timeline.ts`, `reasons.ts`, `moments.ts` (kategori, tanggal, video di `public/videos/`), `bucket.ts`, `quiz.ts`, `wishes.ts` (+ pesan rahasia), `treasure.ts` (kode & hadiah), `bottle.ts`, `birthday-content.ts` (ucapan, surat, doa).

Uji cepat (hanya aktif dengan `?debug`): `/?debug&stage=finale&step=0..13` atau `/?debug&stage=book`.
