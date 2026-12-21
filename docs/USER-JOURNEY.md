# User Journey — Elsa — A Chapter of Eighteen

| | |
|---|---|
| Versi | 0.2 — Draf |
| Status | Menunggu persetujuan. Bukan wireframe. |
| Tanggal | 16 Desember 2026 |
| Pembaca | Elsa Nurfadilah |
| Bentuk | Satu guliran vertikal di ponsel, utuh juga di tablet dan desktop |

Perjalanan ini linear. Tidak ada cabang, tidak ada akhir alternatif, tidak ada permainan.

## Sebelum galeri

| Tahap | Yang Elsa lakukan | Yang halaman lakukan |
|---|---|---|
| Menerima tautan | Melihat pratinjau di aplikasi pesan. | Hanya judul karya. Isi surat dan foto tidak masuk pratinjau. |
| Tiba | Membuka `/`. | Halaman judul: nama, “A Chapter of Eighteen”, 3 Januari 2027. Musik diam. |
| Masuk | Memilih mulai. | Bab pertama yang berisi menjadi fokus. |
| Membaca surat | Menggulir di dalam **Letters I'll Keep Forever**, lalu melanjutkan. | Satu section yang sedang dibaca yang memimpin. |

Section tanpa naskah asli tidak muncul, jadi ia tidak melewati placeholder.

## Di galeri — Our Little Moments

Section ini tiba setelah surat dan sebelum **Things You Said**.

1. **Menggulir masuk.** Elsa melanjutkan bacaan dan sampai ke Our Little Moments. Tidak ada tombol “buka galeri”, tidak ada halaman baru. Galeri adalah bagian dari guliran yang sama dengan surat.
2. **Melihat susunan yang tidak monoton.** Foto tidak tersusun sebagai kotak yang ukurannya sama. Portrait, selfie, candid, closeup, glasses, dan peace bergiliran dalam komposisi editorial yang asimetris. Di ponsel susunan tetap satu alur yang mudah diikuti; variasinya ada pada ukuran dan jeda, bukan pada teka-teki layout.
3. **Membuka satu foto.** Ia mengetuk atau mengklik sebuah foto. Lightbox membuka foto itu saja, dengan caption yang lebih jelas daripada yang tersirat di grid. Caption yang ada sekarang adalah baris editorial sementara dari `src/data/photos.ts`, misalnya “A quiet moment of grace.”
4. **Menutup dan kembali.** Menutup lightbox mengembalikannya ke foto yang sama, pada guliran yang sama. Dari sana ia dapat membuka foto lain, atau melanjutkan ke Things You Said.
5. **Suasana yang sama.** Tipografi caption, warna, dan tempo buka-tutup lightbox terasa satu keluarga dengan surat di atasnya dan bagian chat di bawahnya. Galeri tidak berganti menjadi feed, album aplikasi, atau halaman pesta.

Jika ia hanya menggulir tanpa membuka lightbox, section itu tetap selesai sebagai rangkaian gambar. Lightbox memperdalam satu foto; ia bukan syarat untuk melanjutkan bacaan.

Gerak buka dan tutup lightbox singkat. Jika perangkat meminta gerak dikurangi, foto dan caption tetap ada tanpa animasi.

## Setelah galeri

| Tahap | Yang terjadi |
|---|---|
| Things You Said | Hanya muncul jika pemberi sudah mengisi kata-kata yang memang pernah diucapkan. Sebelum itu, section ini tidak ada di perjalanan, dan galeri langsung berbatasan dengan section berikutnya yang siap. |
| Delapan belas, lalu penutup | Bacaan menghadap ke tahun ini, lalu berhenti pada tanda tangan. Tidak ada layar “selesai”. |
| Kembali nanti | Tautan yang sama membuka kembali bab terakhir, termasuk jika bab itu `#moments`. |

## Pemberi, sebelum tautan dikirim

Pemberi membaca guliran yang sama di ponselnya: surat, lalu ketiga belas foto, lalu section berikutnya yang sudah terisi. Ia memeriksa apakah setiap caption masih layak, atau diganti dengan kalimatnya sendiri. Foto kategori `together` dan `memories` tidak diharapkan ada pada pemeriksaan ini sampai berkasnya masuk ke `src/data/photos.ts`.
