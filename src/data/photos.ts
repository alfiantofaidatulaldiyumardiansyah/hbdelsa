/**
 * Registry foto Elsa untuk "Our Little Moments".
 *
 * Caption adalah baris editorial sementara, menurut kategori,
 * bukan catatan peristiwa. Pemberi dapat menggantinya.
 *
 * Kategori yang disiapkan kemudian, dan belum punya berkas:
 * "together", "memories".
 *
 * Berkas fisik saat ini: public/images/*.jpeg
 */

export const photoCategories = [
  "portrait",
  "selfie",
  "candid",
  "glasses",
  "closeup",
  "peace",
] as const;

export type PhotoCategory = (typeof photoCategories)[number];

export type ElsaPhoto = {
  id: string;
  src: string;
  category: PhotoCategory;
  caption: string;
};

export const photos: ElsaPhoto[] = [
  {
    id: "elsa-01",
    src: "/images/elsa-portrait-01.jpeg",
    category: "portrait",
    caption: "A quiet moment of grace.",
  },
  {
    id: "elsa-02",
    src: "/images/elsa-selfie-01.jpeg",
    category: "selfie",
    caption: "A look she chose to keep.",
  },
  {
    id: "elsa-03",
    src: "/images/elsa-candid-01.jpeg",
    category: "candid",
    caption: "Captured candidly, beautifully you.",
  },
  {
    id: "elsa-04",
    src: "/images/elsa-closeup-01.jpeg",
    category: "closeup",
    caption: "Near enough to read the calm.",
  },
  {
    id: "elsa-05",
    src: "/images/elsa-portrait-02.jpeg",
    category: "portrait",
    caption: "Stillness, set in soft light.",
  },
  {
    id: "elsa-06",
    src: "/images/elsa-glasses-01.jpeg",
    category: "glasses",
    caption: "Poise, held behind clear glass.",
  },
  {
    id: "elsa-07",
    src: "/images/elsa-peace-01.jpeg",
    category: "peace",
    caption: "A small sign, lightly given.",
  },
  {
    id: "elsa-08",
    src: "/images/elsa-selfie-02.jpeg",
    category: "selfie",
    caption: "Her frame, her timing.",
  },
  {
    id: "elsa-09",
    src: "/images/elsa-portrait-03.jpeg",
    category: "portrait",
    caption: "The chapter pauses on her.",
  },
  {
    id: "elsa-10",
    src: "/images/elsa-selfie-03.jpeg",
    category: "selfie",
    caption: "Close to the lens, unhurried.",
  },
  {
    id: "elsa-11",
    src: "/images/elsa-peace-02.jpeg",
    category: "peace",
    caption: "Ease, offered without a pose.",
  },
  {
    id: "elsa-12",
    src: "/images/elsa-selfie-04.jpeg",
    category: "selfie",
    caption: "An hour, kept at arm's length.",
  },
  {
    id: "elsa-13",
    src: "/images/elsa-selfie-05.jpeg",
    category: "selfie",
    caption: "Soft, direct, and entirely hers.",
  },
];
