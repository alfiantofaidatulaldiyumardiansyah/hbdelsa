/** Our Little Timeline. Tanggal diambil dari arsip chat; foto = pilihan dari galeri (bukan tanggal foto). */
export type TLItem = { date: string; title: string; story: string; photo: number };
export const timeline: TLItem[] = [
  { date: "2026-10-26", title: "Awal obrolan", story: "Semuanya bermula dari obrolan biasa di penghujung Oktober, penuh canda dan salah ketik. Tak ada yang tahu, percakapan sesederhana itu akan jadi awal dari banyak hal.", photo: 0 },
  { date: "2026-11-28", title: "Delapan belas tahun?", story: "Kamu bilang mana ada bayi yang umurnya 18 tahun. Dan aku tetap keras kepala menjawab: di mataku, kamu tetap bayi kecil yang menggemaskan.", photo: 3 },
  { date: "2026-12-03", title: "Pertanyaan kecil", story: "Kamu bertanya kapan ulang tahunku. Pertanyaan sesederhana itu, tapi entah kenapa hatiku hangat sepanjang hari.", photo: 6 },
  { date: "2026-12-15", title: "Pesan pukul 23.50", story: "Kamu menulis “5 things I love 'bout u” di larut malam. Kubaca berulang-ulang, lalu tidur dengan senyum yang enggan pergi.", photo: 9 },
  { date: "2027-01-03", title: "Hari spesialmu", story: "Happy Birthday 18th. Hari ini bab barumu dimulai, dan aku bahagia bisa ikut merayakannya, meski dari jauh.", photo: 12 },
];
