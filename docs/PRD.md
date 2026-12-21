# Elsa — A Chapter of Eighteen

**Product Requirements Document**

| | |
|---|---|
| Versi | 0.2 — Draf |
| Status | Menunggu persetujuan sebelum Wireframe dan Prototipe. |
| Tanggal | 16 Desember 2026 |
| Pembaca situs | Elsa Nurfadilah |
| Peristiwa | Ulang tahun ke-18, 3 Januari 2027 |
| Pemberi | Pasangannya, pemilik proyek ini |
| Dokumen ini | Product Discovery dan PRD. Galeri foto masuk sebagai spesifikasi. Bukan wireframe, bukan komponen UI. |

---

## 1. Product Discovery

### 1.1 Masalah

Elsa akan membuka satu tautan pada hari yang secara emosional sudah penuh. Jika halaman itu terasa seperti template ucapan — kue, confetti, salju, kalimat yang bisa dikirim kepada siapa saja — hadiahnya gagal sebelum kalimat pertama selesai dibaca.

Yang dibutuhkan bukan situs perayaan. Yang dibutuhkan adalah sebuah bacaan pendek yang hanya masuk akal jika penerimanya Elsa: namanya, usianya, tanggalnya, lalu kata-kata yang benar-benar ditulis untuknya.

### 1.2 Fakta yang dikunci

Hanya ini yang dianggap benar. Selain daftar ini, tidak ada bahan pribadi yang boleh ditulis ke dalam produk.

- Nama lengkap: Elsa Nurfadilah
- Peristiwa: ulang tahun ke-18
- Tanggal: 3 Januari 2027
- Nama konsep: Elsa — A Chapter of Eighteen
- Hubungan produk: hadiah dari pasangannya, untuk dibaca oleh Elsa
- Arahan yang sudah dipilih pemberi: editorial romantic, interactive storytelling, anggun, sinematik, intim, emosional, timeless
- Musik: opsional
- Perangkat: mobile-first, tetap utuh di tablet dan desktop
- Tumpukan yang direncanakan: Next.js, React, TypeScript, Tailwind CSS, Motion
- Foto yang sudah diserahkan: 13 berkas di `public/images/`, `elsa-portrait-01.jpeg` sampai `elsa-selfie-05.jpeg`. Registry: `src/data/photos.ts`

### 1.3 Yang sengaja tidak ada

Belum tersedia, dan tidak akan dikarang:

- Surat, nada sapaan, atau cara mereka saling menyapa
- Kenangan, tanggal bersama, lelucon dalam, atau “cerita kita”
- Foto bersama (`together`) dan foto kenangan lain (`memories`)
- Catatan peristiwa di balik ketiga belas foto yang sudah ada. Caption di registry masih baris editorial sementara, bukan kenangan
- Seleranya atas warna, musik, makanan, atau tempat
- Nama yang dipakai pemberi untuk menandatangani surat
- File musik dan status hak pakainya
- Apakah orang lain (keluarga, teman) ikut menitip pesan

Setiap slot di atas, jika belum diisi, tetap menjadi placeholder atau bab itu tidak ikut terbit. Tidak ada stok foto, tidak ada potret buatan, tidak ada timeline romantis fiktif.

### 1.4 Artefak yang sudah ada di repositori

Repositori saat ini berisi halaman statis kecil (`js/config.js`, `js/app.js`): salju, lilin, dan kalimat umum. Tanggal di konfigurasi itu tertulis “December 16”, dengan lima lilin. Itu bertentangan dengan brief ini.

Halaman itu bukan sumber kebenaran dan bukan arah produk. Isi kalimatnya tidak diperlakukan sebagai kata-kata untuk Elsa. Penggantiannya baru dilakukan pada tahap implementasi, setelah desain disetujui.

Foto di `public/images/` adalah berkas asli yang diserahkan pemberi. Namanya memakai kategori (`portrait`, `selfie`, `candid`, `glasses`, `closeup`, `peace`) dan ekstensi `.jpeg`. Folder `public/images/elsa/` dan ekstensi `.jpg` tidak ada di repositori; registry mengikuti jalur yang benar-benar ada.

### 1.5 Pembaca dan pekerjaannya

Dua orang memakai produk ini, dengan pekerjaan yang berbeda.

**Elsa, pembaca.** Membuka tautan, hampir pasti dari pesan di ponsel, pada atau di sekitar 3 Januari 2027. Perhatiannya di awal singkat. Ia tidak datang untuk menjelajahi fitur. Tugasnya selesai jika ia dapat membaca sampai penutup, lalu membuka lagi nanti tanpa hadiah itu rusak atau “sekali pakai”.

Kita tidak mengetahui kesehariannya. Persona ini hanya kondisi pemakaian, bukan biografi.

**Pemberi, penulis.** Menyiapkan kejutan dan meninjau setiap tahap. Tugasnya adalah mengganti placeholder dengan kata-katanya sendiri, memutuskan apakah ada foto atau lagu, lalu mengirim satu tautan. Ia tidak seharusnya menyunting komponen tampilan hanya untuk mengubah satu kalimat.

### 1.6 Asumsi yang perlu disahkan

| ID | Asumsi | Jika keliru |
|---|---|---|
| A1 | Bahasa isi adalah Bahasa Indonesia. Judul konsep tetap bahasa Inggris, karena itu nama karya yang dipilih pemberi. | Seluruh nada dan panjang baris berubah. |
| A2 | Estetika editorial romantic adalah pilihan pemberi untuk hadiah ini, belum tentu daftar selera Elsa. | Arah visual ditinjau ulang sebelum prototipe fidelitas tinggi. |
| A3 | Tidak ada pesan dari orang ketiga pada versi pertama. | Perlu bab baru dan aturan kredibilitas (siapa yang bicara). |
| A4 | Elsa boleh membuka situs kapan saja tautan dikirim. Situs tidak terkunci sampai lewat tengah malam tanggal 3. | Perlu perilaku “masih tertutup” dan keputusan soal apa yang ia lihat jika membuka terlalu awal. |
| A5 | Privasi dijaga dengan tautan yang tidak diindeks, bukan dengan kata sandi. | Perlu layar gerbang sebelum bacaan. |
| A6 | “Intim” berarti sapaan langsung, privasi, dan keheningan. Bukan deskripsi fisik, dan bukan suasana sensual. | Batas konten harus ditulis ulang sebelum naskah masuk. |

### 1.7 Prinsip produk

Prinsip ini mengikat tahap desain dan implementasi nanti.

1. **Satu orang di ujung kalimat.** Jika sebuah kalimat tetap benar setelah namanya diganti, kalimat itu belum layak terbit.
2. **Bacaan lebih dulu, suasana kemudian.** Tipografi, jeda, dan urutan bab mengerjakan emosi. Gerak hanya menjaga tempo.
3. **Bab kosong tidak diisi improvisasi.** Bab tanpa bahan asli disembunyikan, bukan dilengkapi cerita.
4. **Kunjungan kedua sama utuhnya.** Tidak ada kejutan yang habis setelah sekali diklik, tidak ada keadaan “permainan selesai”.
5. **Setiap kendali punya pekerjaan.** Lanjut, kembali, dan musik masing-masing mengubah cara ia membaca. Elemen yang hanya memperindah layar tidak masuk.
6. **Naskah terpisah dari tampilan.** Mengganti kata tidak memaksa perubahan layout.
7. **Layak dibaca bila gerak gagal.** Jika skrip animasi tidak jalan, suratnya tetap ada di halaman.

### 1.8 Anti-slop, diterapkan pada proyek ini

“Anti-slop” di sini adalah standar editorial, bukan gaya tambahan.

- Sistem visual dibangun dari kertas dan tinta: satu keluarga judul yang terasa sastra, satu wajah teks untuk bacaan panjang, satu warna aksen yang jarang dipakai. Token pastinya baru diputuskan di design system.
- Komposisi mengikuti ukuran baris bacaan, margin, dan jeda bab, seperti esai majalah. Bukan deretan kartu, bukan tiga kolom fitur, bukan hero dengan gradien.
- Interaksi adalah membaca vertikal dengan ambang bab yang disengaja. Bukan cerita geser horizontal, bukan kuis, bukan permainan lilin.
- Foto yang masuk hanya berkas yang diserahkan pemberi, lewat `src/data/photos.ts`. Tidak ada stok, tidak ada potret buatan. Grid foto diam. Gerak halus hanya pada buka dan tutup lightbox.
- Musik diam sampai ia meminta. Tidak ada pemutaran otomatis.
- Salju, confetti, hati mengambang, kursor khusus, parallax berat, dan jejak kursor tidak dipakai. Halaman lilin yang ada sekarang termasuk pola yang ditinggalkan.
- Pratinjau tautan tidak membocorkan isi surat.

### 1.9 Risiko

| Risiko | Dampak | Penanganan di dalam ruang lingkup |
|---|---|---|
| Naskah asli belum ada, sementara hari H sekitar 18 hari dari dokumen ini (3 Januari 2027). | Yang terbit masih placeholder, atau kejar tayang menurunkan kualitas baca. | Gerbang rilis: placeholder tidak boleh ikut ke tautan yang dikirim ke Elsa. Desain dapat dilanjutkan dengan label `[belum diisi]`. |
| Musik berhak cipta. | Hadiah memakai karya orang lain tanpa hak. | Tanpa file yang hak pakainya jelas, kendali musik tidak ditampilkan. |
| Tautan tersebar lebih luas dari yang dimaksud. | Surat pribadi terbaca orang lain. | `noindex`, tidak ada analitik pihak ketiga, pratinjau tautan netral. Kata sandi hanya jika A5 diubah. |
| Selera visual meleset dari Elsa (A2). | Hadiah terasa seperti milik pemberi, bukan untuknya. | Prototipe fidelitas tinggi wajib disetujui pemberi sebelum implementasi. |
| Implementasi nanti menambah gerak “agar lebih hidup”. | Suasana editorial pecah. | Daftar di luar ruang lingkup dan kriteria penerimaan menjadi pagar saat QA. |

---

## 2. Product Vision

Elsa — A Chapter of Eighteen adalah satu bab pendek yang dibuka seperti halaman pertama. Bukan pesta di layar, bukan kartu ucapan, bukan arsip kenangan yang diisi tebakan.

Elsa melihat namanya dan tanggalnya, lalu membaca surat yang disusun dalam beberapa bab. Setelah **Letters I'll Keep Forever**, ia melewati **Our Little Moments**: tiga belas fotonya, dalam susunan editorial, masih di guliran yang sama. Lalu, jika kata-katanya sudah diisi, **Things You Said**. Ia yang menentukan kapan masuk lebih dalam, termasuk kapan sebuah foto dibuka. Ruang kosong, ukuran huruf, dan perpindahan yang pelan membuat bacaan terasa dekat dan sinematik. Jika ada musik, itu pilihannya.

Kalimat yang terbit nanti adalah kalimat pemberi. Produk ini hanya wadah, tempo, dan suasana.

## 3. Product Goals

1. Elsa mengenali dari layar pertama bahwa halaman ini menyapa dirinya, pada ulang tahun ke-18, tanggal 3 Januari 2027.
2. Setelah naskah asli masuk, seluruh babaan selesai dalam sekali duduk di ponsel, kira-kira enam sampai sepuluh menit.
3. Tidak ada kalimat, foto, atau kenangan rekayasa pada kandidat yang dikirim kepadanya.
4. Ia dapat menutup situs dan membukanya lagi; posisi dan suasana tidak rusak.
5. Pemberi mengganti naskah dari satu sumber konten, tanpa menyunting komponen visual.
6. Halaman tetap nyaman dibaca dengan satu tangan, di lebar ponsel yang sempit, dan tidak terasa seperti versi ponsel dari layout desktop.

Yang tidak dijadikan tujuan: jumlah kunjungan, waktu di halaman sebagai metrik pertumbuhan, atau reaksi emosional yang dijamin. Keberhasilan qualitative-nya adalah ia sampai ke penutup, dan pemberi masih mengenali suaranya sendiri di dalam naskah.

## 4. Target Audience

Audiensnya satu orang.

Elsa Nurfadilah, pembaca tunggal hadiah ini. Konteks yang relevan untuk produk:

- Ia membuka tautan dari percakapan pribadi, bukan dari pencarian atau linimasa.
- Perangkat yang paling mungkin adalah ponsel.
- Ia berhak membaca pelan, berhenti, dan kembali.
- Ia tidak diminta membuat akun, mengisi formulir, atau “bermain” agar suratnya terbuka.

Pemberi adalah pengguna kedua, hanya pada masa persiapan. Setelah tautan dikirim, produk tidak lagi menyajikan alat sunting.

Tidak ada audiens publik, tamu undangan, atau mode “bagikan ke cerita”.

## 5. User Persona

### Elsa — pembaca

| | |
|---|---|
| Siapa | Elsa Nurfadilah. Fakta di luar nama, usia ke-18, dan tanggal lahir tidak dilengkapi di dokumen ini. |
| Situasi | Menerima satu tautan dari pasangannya pada momen ulang tahun. |
| Keadaan perhatian | Cepat menilai apakah ini serius atau sekadar template. Jika kalimat pertama generik, ia berhenti. Jika sapaan terasa tepat, ia bersedia membaca pelan. |
| Kebutuhan | Merasa disapa, dapat membaca tanpa petunjuk, dapat memilih soal musik, dapat kembali nanti. |
| Yang mengganggu | Gerak yang menunda teks, suara yang menyala sendiri, teka-teki sebelum surat, foto yang bukan dirinya, kenangan yang tidak pernah terjadi. |
| Definisi selesai | Sampai ke penutup tanpa bertanya bagaimana cara memakai situs. |

Tidak ada kutipan pura-pura yang dianggap sebagai suaranya. Tidak ada hobi, kota, atau rutinitas yang ditambahkan ke persona.

### Pemberi — penulis hadiah

| | |
|---|---|
| Siapa | Pasangan Elsa, pemilik proyek. Nama tanda tangan belum diberikan. |
| Situasi | Menyusun kejutan sebelum 3 Januari 2027 dan meninjau tahap demi tahap. |
| Kebutuhan | Wadah yang terasa dewasa dan spesifik, batas yang jelas agar tidak ada cerita palsu, cara mengganti teks yang aman. |
| Yang mengganggu | Diminta menyetujui “cerita kita” yang ditulis orang lain, atau menerima situs yang sudah dihias sebelum naskahnya ada. |
| Definisi selesai | Setiap placeholder sudah diganti atau babnya dihapus dari edisi yang dikirim, lalu ia mengirim satu tautan. |

## 6. User Journey

Perjalanan ini linear dan pendek. Tidak ada cabang, tidak ada akhir alternatif.

### 6.1 Elsa

| Tahap | Yang ia lakukan | Yang sistem lakukan | Maksud |
|---|---|---|---|
| Menerima | Melihat pratinjau tautan di aplikasi pesan. | Menampilkan judul karya saja. Isi surat tidak masuk ke pratinjau. | Privasi, dan rasa penasaran yang sopan. |
| Tiba | Membuka halaman. | Halaman judul: nama, “A Chapter of Eighteen”, 3 Januari 2027, satu ajakan untuk mulai. Musik diam. | Mengukuhkan bahwa ini untuknya, pada hari itu. |
| Masuk | Memilih mulai. | Bab pertama yang benar-benar berisi tampil. Posisi dicatat di perangkat. | Ia yang membuka bab, bukan situs yang mendorongnya. |
| Membaca | Membaca **Letters I'll Keep Forever**, menggulir jika bab panjang, lalu memilih lanjut. | Satu bab menjadi fokus. Perpindahan singkat. Teks tidak meloncat karena animasi. | Tempo seperti halaman, bukan seperti umpan. |
| Galeri | Menggulir ke **Our Little Moments**. Melihat susunan yang tidak seragam. Mengetuk satu foto jika ingin lebih dekat. | Lightbox membuka foto itu beserta caption, lalu menutup kembali ke tempat yang sama. | Melihat tanpa meninggalkan surat, dalam suasana yang sama dengan surat dan chat. |
| Musik, jika ada | Menyalakan atau mematikan musik kapan saja. | Mengingat pilihan di perangkat itu. Tidak pernah menyala pada kunjungan pertama. | Suasana tanpa merebut perhatian. |
| Penutup | Membaca bab terakhir dan nama yang menandatangani. | Tidak ada layar “selesai”, tidak ada ajakan membagikan. Ia dapat kembali ke bab mana pun. | Surat dibiarkan tinggal, bukan ditutup seperti permainan. |
| Kembali nanti | Membuka tautan yang sama. | Halaman kembali ke bab terakhir yang ia tinggalkan, dengan cara kembali ke awal yang jelas. | Hadiah masih ada besok. |

Jika ia membuka tautan beberapa hari sebelum atau sesudah 3 Januari, bacaan yang sama tetap tersedia. Tanggal pada halaman judul tetap 3 Januari 2027. Tidak ada hitung mundur.

### 6.2 Pemberi, sebelum tautan dikirim

1. Menyetujui dokumen ini.
2. Pada tahap berikutnya, menyetujui peta perjalanan visual, wireframe, prototipe, design system, lalu arsitektur.
3. Mengisi sumber naskah, atau mencoret bab yang tidak ingin dipakai.
4. Jika punya foto atau lagu yang boleh dipakai, menyerahkannya beserta catatan izin. Jika tidak, edisi pertama terbit tanpa keduanya.
5. Membaca kandidat rilis di ponselnya sendiri, dari pembuka sampai penutup.
6. Mengirim tautan kepada Elsa pada saat yang ia tentukan.

Perjalanan pemberi sengaja tidak dijadikan produk terpisah. Tidak ada CMS dan tidak ada login.

## 7. Functional Requirements

Prioritas pada kolom terakhir dirinci lagi di bagian 9. “Harus” berarti versi yang dikirim ke Elsa tidak lengkap tanpanya.

| ID | Persyaratan | Maksud | Prioritas |
|---|---|---|---|
| FR-01 | Halaman judul menampilkan “Elsa Nurfadilah”, “A Chapter of Eighteen”, dan “3 Januari 2027”, plus satu tindakan untuk mulai. | Mengunci fakta dan menetapkan bentuk karya. | Harus |
| FR-02 | Nama, tanggal, dan urutan bab dibaca dari satu konfigurasi. | Agar fakta tidak tercecer di banyak komponen. | Harus |
| FR-03 | Bab ditampilkan satu per satu, berurutan, dalam satu pengalaman berkelanjutan. | Menjaga tempo dan mencegah situs terasa seperti banyak halaman pemasaran. | Harus |
| FR-04 | Di dalam bab yang panjang, pembaca menggulir. Perpindahan bab memakai satu tindakan “lanjut” dan satu tindakan “kembali”. | Membagi kendali: gulir untuk membaca, tindakan untuk berpindah bab. | Harus |
| FR-05 | Hanya bab yang statusnya siap terbit yang masuk urutan. | Mencegah kenangan palsu dan placeholder lolos ke Elsa. | Harus |
| FR-06 | Posisi bab terakhir disimpan di perangkat dan dipulihkan saat dibuka lagi, disertai cara yang jelas untuk kembali ke halaman judul. | Kunjungan kedua tetap hormat dan mudah. | Harus |
| FR-07 | Jika file musik sah tersedia, ada kendali mulai, jeda, dan senyap yang terlihat konsisten di semua bab. Keadaan awal adalah diam. Pilihan diingat di perangkat. | Musik sebagai suasana pilihan. | Harus, bersyarat |
| FR-08 | Jika tidak ada file musik sah, kendali musik tidak ada di antarmuka. | Tidak menjanjikan suasana yang tidak bisa dipenuhi. | Harus |
| FR-09 | Naskah tiap bab berada di sumber konten terpisah dari komponen visual. | Pemberi mengubah kata tanpa membongkar layout. | Harus |
| FR-10 | Placeholder memakai label tetap `[belum diisi]` dan gagal pada gerbang rilis. | Draf boleh jujur; kiriman ke Elsa tidak boleh setengah jadi. | Harus |
| FR-11 | Pratinjau tautan hanya menampilkan judul karya, tanpa cuplikan surat. Halaman meminta agar tidak diindeks. | Privasi isi. | Harus |
| FR-12 | Seluruh bab dapat dijangkau dengan keyboard, dan fokus terlihat. | Hormat pada cara baca yang tidak hanya sentuhan. | Harus |
| FR-13 | Jika pengguna meminta gerak dikurangi, perpindahan bab terjadi tanpa animasi dan teks langsung tersedia. | Gerak adalah tambahan, bukan syarat membaca. | Harus |
| FR-14 | Tidak ada akun, formulir, komentar, atau unggahan dari pembaca. | Elsa tidak diminta bekerja, dan tidak ada data yang dikumpulkan. | Harus |
| FR-15 | Section **Our Little Moments** menampilkan hanya foto dari `src/data/photos.ts`, dalam urutan array. Jika array kosong, section tidak terbit. | Galeri punya satu sumber, dan tidak diisi foto lain. | Harus |
| FR-19 | Mengetuk atau mengklik satu foto membuka lightbox dengan foto itu dan caption-nya. Menutup lightbox mengembalikan fokus dan posisi gulir ke foto yang sama. | Satu foto bisa dibaca lebih jelas tanpa meninggalkan bab. | Harus |
| FR-20 | Susunan galeri asimetris: rasio dan jeda bervariasi. Di ponsel tetap satu alur vertikal. | Komposisi editorial, bukan kisi yang seragam. | Harus |
| FR-21 | **Things You Said** hanya menampilkan kata yang diisi pemberi. Jika kosong, section tidak terbit. | Kata-katanya tidak dikarang agar galeri punya tetangga. | Harus |
| FR-16 | Penutup menampilkan tanda tangan dari sumber konten dan tanggal karya. | Surat berakhir pada seseorang, bukan pada logo. | Harus |
| FR-17 | Gerbang kata sandi sebelum bacaan. | Lapisan privasi tambahan jika tautan bocor. | Ditunda, menunggu A5 |
| FR-18 | Kunci tanggal: sebelum 3 Januari 2027 hanya terlihat halaman tertutup. | Menjaga kejutan jika tautan terkirim terlalu awal. | Ditunda, menunggu A4 |

### 7.1 Jenis bab

Struktur ini adalah wadah. Judul bab di bawah adalah usulan nama kerja, bukan naskah, dan boleh diganti saat pemberi menulis.

| Urutan | Jenis | Peran | Isi pada draf | Syarat terbit |
|---|---|---|---|---|
| 0 | Judul | Menetapkan nama, karya, tanggal. | Fakta yang sudah dikunci. | Selalu |
| 1 | Persembahan | Satu sapaan pendek: untuk siapa, dari siapa. | `[belum diisi]` | Ada kalimat asli |
| 2 | Letters I'll Keep Forever | Badan surat. Satu suara. | `[belum diisi]` | Ada paragraf asli |
| 3 | Our Little Moments | Galeri foto dari `src/data/photos.ts`. | 13 foto, caption editorial sementara | Array berisi minimal satu foto |
| 4 | Things You Said | Kata yang memang pernah Elsa ucapkan. | `[belum diisi]` | Ada butir asli |
| 5 | Delapan belas | Catatan yang menghadap ke tahun ini, ditulis pemberi. | `[belum diisi]` | Ada kalimat asli |
| 6 | Penutup | Ruang hening, tanda tangan, tanggal. | Tanda tangan `[belum diisi]` | Ada tanda tangan asli |

Our Little Moments berdiri di antara Letters I'll Keep Forever dan Things You Said. Pemberi boleh memecah surat menjadi dua bab jika naskahnya minta jeda. Ia tidak menambah bab lain hanya agar halaman terasa lebih penuh. Detail galeri ada di bagian 11. Peta singkat ada di `docs/SITEMAP.md`. Perjalanan baca ada di `docs/USER-JOURNEY.md`.

### 7.2 Label placeholder

Bentuk yang sah di dalam sumber konten:

- `[belum diisi]` — teks yang wajib diganti atau babnya ditarik
- `[foto: belum diserahkan]` — tidak dirender sebagai gambar. Tidak dipakai untuk ketiga belas foto yang sudah ada. Dipakai jika suatu entri gallery kehilangan berkasnya.
- `[musik: belum diserahkan]` — kendali musik disembunyikan

Tidak ada teks contoh yang berdalih sebagai surat untuk Elsa.

## 8. Non-Functional Requirements

| ID | Persyaratan | Ambang |
|---|---|---|
| NFR-01 | Mobile-first. | Lebar 320px tetap terbaca tanpa gulir horizontal. Nyaman pada ponsel umum, tablet, dan desktop. |
| NFR-02 | Ukuran baris. | Badan surat memiliki ukuran baca yang sempit dan stabil, tidak membentang selebar monitor. |
| NFR-03 | Kontras. | Teks utama memenuhi WCAG 2.2 AA terhadap latarnya. |
| NFR-04 | Sentuh. | Sasaran sentuh minimal 44 × 44 px. |
| NFR-05 | Kinerja baca. | Teks bab pertama terlihat cepat pada koneksi seluler biasa. Target LCP di bawah 2,5 detik pada ponsel menengah. Tidak ada video latar. |
| NFR-06 | Kestabilan layout. | Font dan gambar yang menyusul tidak mendorong baris yang sedang dibaca. |
| NFR-07 | Gerak. | Perpindahan bab pendek, sekali, dan tidak berulang terus-menerus. Hormati `prefers-reduced-motion`. |
| NFR-08 | Audio. | Tidak ada suara tanpa tindakan pengguna. Kendali dapat dijangkau tanpa mencari. |
| NFR-09 | Privasi. | Tidak ada analitik pihak ketiga, tidak ada penyimpanan server tentang perilaku Elsa. Penyimpanan lokal hanya posisi bab dan keadaan musik. |
| NFR-10 | Ketahanan. | Jika pustaka gerak gagal dimuat, seluruh naskah bab yang terbit tetap ada dan dapat dibaca. |
| NFR-11 | Bahasa. | Antarmuka dan naskah surat Bahasa Indonesia. Pengecualian yang sudah diminta: judul karya, dan caption galeri yang sementara berbahasa Inggris. |
| NFR-12 | Browser. | Dua versi terbaru Safari iOS, Chrome Android saat ini, serta Chrome, Safari, Edge, dan Firefox desktop saat ini. |
| NFR-13 | Hormat konten. | Tidak ada konten seksual, deskripsi tubuh, atau lelucon yang merendahkan. Usia yang dirayakan adalah 18; nadanya sayang dan sopan. |

## 9. Feature Prioritization

### Harus ada

| Fitur | Maksud |
|---|---|
| Halaman judul dengan tiga fakta | Elsa tahu ini untuknya, hari ini, sebagai sebuah bab. |
| Bacaan bab per bab | Tempo dan keseriusan. |
| Lanjut dan kembali | Ia menguasai seberapa dalam ia masuk. |
| Sumber naskah terpisah | Suara pemberi bisa masuk tanpa merusak desain. |
| Galeri dari `src/data/photos.ts` | Tiga belas foto Elsa tampil sebagai Our Little Moments, dengan lightbox. |
| Sembunyikan bab kosong | Tidak ada kebohongan yang terlihat seperti kenangan. |
| Ingat posisi di perangkat | Surat bisa dilanjutkan. |
| Musik opt-in, atau absen total | Suasana tidak memaksa, dan tidak pura-pura ada. |
| Pratinjau tautan yang rapat dan noindex | Isi tidak bocor lewat aplikasi pesan atau mesin cari. |
| Reduced motion dan keyboard | Baca tidak tergantung efek. |

### Sebaiknya ada, jika tidak menggeser yang di atas

| Fitur | Maksud |
|---|---|
| Tautan bab di akhir, sebagai daftar kecil “isi” | Kembali ke suatu bab tanpa menekan kembali berulang kali. Hanya bab yang terbit. |
| Kredit musik satu baris di penutup | Kejujuran jika lagu orang lain dipakai dengan hak yang jelas. |

### Ditunda sampai ada keputusan

| Fitur | Menunggu |
|---|---|
| Kata sandi pembuka | Asumsi A5 |
| Situs tertutup sebelum tanggalnya | Asumsi A4 |
| Kategori `together` dan `memories` | Berkasnya belum ada. Slotnya sudah disiapkan di spesifikasi galeri. |
| Pesan orang lain | Asumsi A3 |

### Di luar versi ini

- Hitung mundur sebagai isi utama
- Kue, lilin, confetti, salju, hati, kursor khusus
- Kuis, permainan, atau “seberapa kamu mengenalnya”
- Buku tamu, komentar, RSVP, akun
- CMS dengan login
- Mode berbagi ke media sosial
- Beberapa bahasa yang dapat diganti pengunjung
- Analitik kunjungan
- Gambar buatan yang menyerupai Elsa

## 10. Information Architecture

Satu karya. Satu urutan. Tidak ada navigasi global, footer tautan, atau halaman samping.

```
Karya
└── Bab yang statusnya terbit, berurutan
    ├── Judul
    ├── Persembahan          (jika naskah ada)
    ├── Letters I'll Keep Forever   (jika naskah ada)
    ├── Our Little Moments          (jika photos.ts berisi foto)
    ├── Things You Said             (jika ada kata asli)
    ├── Delapan belas               (jika naskah ada)
    └── Penutup              (jika tanda tangan ada)
```

Objek konten yang perlu ada nanti, tanpa menentukan implementasi:

| Objek | Isi |
|---|---|
| Karya | Judul konsep, nama penerima, tanggal tampilan, bahasa, kalimat ajakan mulai |
| Bab | Id, jenis, kicker, judul, tubuh teks, status terbit |
| Foto | `id`, `src`, `category`, `caption` di `src/data/photos.ts`. Kategori sekarang: portrait, selfie, candid, glasses, closeup, peace. Nanti: together, memories. |
| Musik | Ada atau tidak, berkas, judul kredit, keadaan awal senyap |
| Tanda tangan | Nama atau sapaan penutup, tempat dan tanggal jika pemberi menginginkannya |

Aturan status terbit:

- `siap` masuk urutan
- `kosong` tidak dirender dan tidak masuk daftar isi
- `draf` terlihat hanya pada build draf, dengan label `[belum diisi]`, dan tidak lolos gerbang rilis

Tidak ada pencarian dan tidak ada tag yang terlihat pengunjung. Kategori foto hanya hidup di data, untuk urutan dan caption, bukan sebagai filter yang harus Elsa operasikan.

Jumlah section yang terbit mengikuti naskah yang benar-benar ada, ditambah galeri selama registrynya berisi foto. Menyembunyikan section kosong lebih penting daripada menggenapkan jumlah.

## 11. Sitemap

Versi pertama punya satu alamat.

| Alamat | Isi |
|---|---|
| `/` | Seluruh pengalaman baca |

Bab tidak menjadi halaman terpisah. Alasan: musik dan perhatian tidak terputus oleh pemuatan ulang, dan tidak muncul peta situs mini yang mengundang orang “berkeliling”.

Agar posisi dapat dipulihkan dan diuji, bab yang sedang dibuka tercermin pada URL hash, misalnya `/#surat`. Hash bukan halaman baru dan tidak masuk pratinjau sebagai cuplikan isi.

Tidak ada `/gallery`, `/about`, `/rsvp`, atau `/quiz`.

Halaman yang secara teknis wajib pada saat implementasi nanti, tetapi bukan bagian pengalaman Elsa:

| Alamat | Isi |
|---|---|
| Tidak ditemukan | Satu kalimat tenang dan jalan kembali ke `/`, tanpa lelucon template |

## 12. Technical Requirements

Keputusan implementasi rinci ditunda ke dokumen arsitektur, setelah desain disetujui. Yang mengikat dari sekarang:

| ID | Kebutuhan |
|---|---|
| TR-01 | Aplikasi Next.js dengan React dan TypeScript. |
| TR-02 | Gaya dengan Tailwind CSS. Token visual menyusul design system; tidak ada palet improvisasi di komponen. |
| TR-03 | Gerak dengan Motion, terbatas pada perpindahan bab dan keadaan kendali. Tidak ada animasi dekoratif berkelanjutan. |
| TR-04 | Naskah dan konfigurasi fakta hidup di luar komponen tampilan, bertipe, sehingga bab kosong dapat tidak ikut terbit. |
| TR-05 | Tidak ada basis data, autentikasi, atau API milik proyek pada versi pertama. |
| TR-06 | Berkas musik, jika ada, statis dan diputar lewat kendali eksplisit. |
| TR-07 | Penyimpanan posisi bab dan keadaan musik hanya di perangkat pembaca. |
| TR-08 | Metadata sosial statis, judulnya nama karya, tanpa mengutip surat. `noindex`. |
| TR-09 | Siap di-deploy sebagai aplikasi web modern. Rekomendasi host: Vercel, karena jejaknya sudah ada di `.gitignore`. Host final menunggu persetujuan, dan tidak dipasang pada tahap ini. |
| TR-10 | Pemeriksaan tipe dan build bersih menjadi syarat tahap QA nanti. |
| TR-11 | Dukungan `prefers-reduced-motion` ditangani di tingkat pengalaman, bukan per komponen secara ad hoc. |

Yang belum diputuskan, dan tidak boleh diam-diam dipilih saat coding:

- Jenis font spesifik dan lisensinya
- Nilai warna
- Apakah outputnya static export atau server Next.js biasa (versi ini tidak membutuhkan server)
- Nama domain
- Berkas audio final

## 13. Acceptance Criteria

### Pengalaman

- AC-01 Diberikan pembukaan pertama, terlihat nama Elsa Nurfadilah, judul karya, tanggal 3 Januari 2027, dan satu cara untuk mulai. Tidak ada musik.
- AC-02 Diberikan aksi mulai, bab terbit pertama tampil dan bab lain tidak berebut perhatian.
- AC-03 Diberikan aksi lanjut dan kembali, urutan bab terbit konsisten, termasuk di lebar 320px.
- AC-04 Diberikan penyegaran halaman di tengah bab, pembaca kembali ke bab itu, dan dapat menuju halaman judul tanpa menghapus data secara manual.
- AC-05 Diberikan tidak ada berkas musik sah, tidak ada tombol musik di mana pun.
- AC-06 Diberikan berkas musik sah, suara hanya dimulai setelah tindakan pengguna, dapat dijeda, dan pilihan itu bertahan setelah penyegaran.
- AC-07 Diberikan preferensi gerak dikurangi, bab berganti tanpa animasi dan teksnya langsung terbaca.
- AC-08 Diberikan hanya keyboard, setiap bab terbit dapat dicapai dan tindakan utamanya terlihat saat fokus.
- AC-09 Diberikan kegagalan skrip gerak, naskah bab yang terbit tetap ada di halaman.

### Konten dan privasi

- AC-10 Diberikan sumber konten yang masih berisi `[belum diisi]`, kandidat rilis gagal. Build draf boleh menampilkan label itu.
- AC-11 Diberikan bab momen tanpa butir, bab itu tidak muncul pada edisi rilis.
- AC-12 Diberikan pratinjau tautan, yang terbaca hanyalah identitas karya, bukan paragraf surat.
- AC-13 Diberikan pencarian atas URL yang dipublikasikan, halaman meminta tidak diindeks.
- AC-14 Diberikan penelusuran atas edisi rilis, tidak ada foto stok, potret buatan, timeline fiktif, atau kalimat contoh yang berperan sebagai kenangan Elsa.
- AC-15 Diberikan edisi rilis, tidak ada akun, formulir, komentar, atau skrip analitik pihak ketiga.

### Kesiapan kirim

Gerbang ini milik pemberi, bukan otomatisasi semata.

- AC-16 Pemberi telah membaca edisi rilis sampai selesai di ponsel.
- AC-17 Pemberi menyatakan bahwa setiap kalimat adalah miliknya atau telah ia setujui.
- AC-18 Tanggal, nama, dan usia cocok dengan bagian 1.2.

## 14. Project Scope

### Di dalam dokumen ini

Product discovery dan PRD versi 0.1.

### Di dalam produk versi pertama, setelah tahap berikut disetujui

Satu pengalaman baca seperti bagian 6–11, dibangun dengan tumpukan pada bagian 12, diisi naskah pemberi, lalu diperiksa dengan bagian 13.

### Di luar sekarang

- Wireframe, prototipe, design system, dokumen arsitektur, kode situs, pengujian implementasi, dan deployment. Masing-masing menunggu persetujuan tahap sebelumnya.
- Semua butir “di luar versi ini” pada bagian 9.
- Mengarang atau “membantu menulis sekadar contoh” surat yang seolah ditujukan kepada Elsa. Bantuan menyunting baru dibahas jika pemberi menyerahkan drafnya sendiri.
- Menghapus atau mengganti halaman lama di `js/` pada tahap ini.

### Urutan kerja yang tetap berlaku

1. Product Discovery — dokumen ini
2. PRD — dokumen ini
3. Sitemap dan user journey sebagai artefak desain — menyusul, memakai bagian 6 dan 11 sebagai kontrak, bukan sebagai gambar
4. Wireframe fidelitas rendah
5. Prototipe fidelitas tinggi
6. Design system
7. Arsitektur teknis
8. Implementasi
9. Pengujian dan QA
10. Deployment

Tahap 3 tidak dimulai sebelum draf ini disetujui.

### Keputusan yang diminta sebelum tahap berikutnya

Jawaban dapat berupa “setuju dengan asumsi” atau koreksi per butir.

1. **A1 Bahasa.** Isi Bahasa Indonesia, judul karya tetap “Elsa — A Chapter of Eighteen”.
2. **A2 Estetika.** Editorial romantic dilanjutkan sebagai arah hadiah, dengan pemahaman bahwa itu pilihan pemberi.
3. **A3 Suara.** Hanya suara pemberi. Tidak ada pesan teman atau keluarga.
4. **A4 Waktu.** Situs dapat dibaca kapan pun tautan dibuka. Tidak dikunci sampai 3 Januari 2027.
5. **A5 Privasi.** Tautan tidak diindeks, tanpa kata sandi.
6. **Bab.** Wadah pada bagian 7.1 diterima sebagai urutan awal, dengan bab momen yang boleh tidak terbit.
7. **Perjalanan.** Satu halaman, baca vertikal, pindah bab dengan lanjut/kembali. Bukan slide horizontal.
8. **Halaman lama.** Pola lilin dan salju tidak dilanjutkan.

Setelah ketujuh butir (dan A1–A5) dijawab, tahap berikutnya adalah sitemap dan user journey dalam bentuk artefak yang dapat ditinjau secara visual, masih tanpa kode situs.
