/** How Well Do You Know Me? `answer` = indeks opsi yang benar (mulai dari 0).
 *  CATATAN ALFIAN: jawaban minuman di bawah ini masih tebakan awal.
 *  Cek tanda "// <- GANTI" dan sesuaikan `answer` + `fact` dengan yang sebenarnya. */
export type Q = { q: string; options: string[]; answer: number; fact: string };
export const quiz: Q[] = [
  { q: "Tanggal berapa aku berulang tahun?", options: ["3", "17", "21", "29"], answer: 1, fact: "Aku lahir tanggal 17." },
  { q: "Aku lahir di bulan apa?", options: ["Januari", "Maret", "September", "Desember"], answer: 2, fact: "September, bulan yang hangat." },
  { q: "Minuman yang paling aku suka?", options: ["Kopi", "Teh", "Matcha", "Cokelat panas"], answer: 0, fact: "Kopi. Teman setia di pagi hari dan malam yang panjang." }, // <- GANTI
  { q: "Kamu biasa memanggilku apa?", options: ["Tuan", "Bang", "Kakak", "Pak"], answer: 2, fact: "“Kak”, panggilan yang selalu kusukai." },
  { q: "Kalau lagi santai, aku paling betah...", options: ["Nonton film", "Main game", "Dengerin musik", "Tidur seharian"], answer: 2, fact: "Dengerin musik. Satu lagu bisa jadi teman paling setia." },
  { q: "Apa MBTI-ku?", options: ["INTJ", "INTP", "INFP", "ENTP"], answer: 1, fact: "INTP. Tenang di luar, tapi isi kepalanya tidak pernah berhenti bertanya." },
];
export const results = [
  { min: 6, title: "Kamu Benar-Benar Mengenalku", text: "Sampai ke hal-hal kecil, kamu tahu. Hatiku hangat sekali." },
  { min: 4, title: "Hampir Sempurna", text: "Kamu sudah cukup mengenalku. Sisanya biar kita ceritakan pelan-pelan." },
  { min: 0, title: "Masih Banyak Cerita", text: "Tidak apa-apa. Justru karena itu kita masih punya banyak hal untuk saling tahu." },
];
