/** Little Dreams, Beautiful Moments (edisi virtual). `icon` = salah satu dari: film game mic food map headphones camera chat */
export type BucketItem = { id: string; icon: "film" | "game" | "mic" | "food" | "map" | "headphones" | "camera" | "chat"; title: string; text: string };
export const bucket: BucketItem[] = [
  { id: "film", icon: "film", title: "Movie Night Together", text: "Menonton film bersama secara online." },
  { id: "game", icon: "game", title: "A Little Gaming Session", text: "Bermain game online bersama." },
  { id: "karaoke", icon: "mic", title: "Sing Our Hearts Out", text: "Karaoke bersama secara virtual." },
  { id: "dinner", icon: "food", title: "A Virtual Dinner Date", text: "Menikmati makanan masing-masing sambil video call." },
  { id: "travel", icon: "map", title: "Explore the World Together", text: "Menjelajahi dunia melalui Google Earth." },
  { id: "listen", icon: "headphones", title: "Create Our Own Playlist", text: "Membuat playlist lagu bersama." },
  { id: "talk", icon: "chat", title: "A Night of Endless Conversations", text: "Mengobrol sampai larut malam." },
  { id: "photo", icon: "camera", title: "Capture a Little Moment Together", text: "Mengabadikan momen melalui foto atau screenshot." },
];
