# Sitemap — Elsa — A Chapter of Eighteen

| | |
|---|---|
| Versi | 0.2 — Draf |
| Status | Menunggu persetujuan. Bukan wireframe. |
| Tanggal | 16 Desember 2026 |
| Bentuk | Satu halaman, bacaan vertikal |

Satu alamat pengalaman: `/`

Bab bukan halaman terpisah. Posisi bab tercermin di hash agar bisa dipulihkan dan diuji. Hash tidak masuk pratinjau tautan sebagai cuplikan isi.

Tidak ada `/gallery`, `/about`, `/rsvp`, atau `/quiz`. Galeri tinggal di dalam bacaan, pada `#moments`.

Halaman teknis di luar pengalaman Elsa, baru pada implementasi: halaman tidak ditemukan, satu kalimat tenang, jalan kembali ke `/`.

## Urutan section

| Urutan | Section | Hash | Peran | Syarat tampil |
|---|---|---|---|---|
| 0 | Halaman judul | `#opening` | Nama, karya, 3 Januari 2027. | Selalu |
| 1 | Persembahan | `#dedication` | Sapaan pendek, dari siapa. | Ada kalimat asli |
| 2 | Letters I'll Keep Forever | `#letters` | Badan surat. | Ada paragraf asli |
| 3 | Our Little Moments | `#moments` | Galeri foto Elsa. | Ada butir di `src/data/photos.ts` |
| 4 | Things You Said | `#things-you-said` | Kata-kata yang memang pernah ia ucapkan. | Ada butir asli dari pemberi |
| 5 | Delapan belas | `#eighteen` | Catatan yang menghadap ke tahun ini. | Ada kalimat asli |
| 6 | Penutup | `#close` | Tanda tangan dan tanggal. | Ada tanda tangan asli |

**Our Little Moments** duduk di antara **Letters I'll Keep Forever** dan **Things You Said**. Surat lebih dulu, lalu wajahnya, lalu kata-katanya. Galeri tidak membuka situs dan tidak menutupnya.

## Our Little Moments

- Sumber data satu-satunya: `src/data/photos.ts`
- Isi sekarang: 13 foto, `elsa-01` sampai `elsa-13`
- Kategori yang terisi: `portrait`, `selfie`, `candid`, `glasses`, `closeup`, `peace`
- Kategori yang sudah disiapkan namanya, belum ada berkas: `together`, `memories`
- Menambah foto nanti berarti menambah objek di array yang sama, tanpa halaman baru
- Caption yang ada sekarang adalah baris editorial sementara, bukan kenangan peristiwa

## Yang tidak menjadi alamat

- Satu foto tidak punya URL halaman sendiri
- Lightbox tidak mengubah alamat menjadi rute baru
- Foto bersama dan memori belum punya section terpisah; keduanya nanti masuk galeri yang sama lewat kategori
