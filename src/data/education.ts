
type LocalizedText = {
  en: string;
  id: string;
};

export type EducationStory = {
  id: string;
  index: string;
  period: string;
  title: LocalizedText;
  qualification: LocalizedText;
  description: LocalizedText;
  institution: string;
  image: string;
  imageAlt: LocalizedText;
  imagePlaceholder: LocalizedText;
};

// ==========================================
// EDUCATION STORY
//
// Dua chapter visual dari satu riwayat
// pendidikan, bukan dua gelar berbeda.
// ==========================================

export const educationStories: EducationStory[] = [
  {
    id: "academic-journey",
    index: "01",
    period: "2022 — 2026",

    title: {
      en: "Academic Journey",
      id: "Perjalanan Akademik",
    },

    qualification: {
      en: "Bachelor of Computer Engineering",
      id: "Sarjana Teknik Komputer",
    },

    institution: "Diponegoro University",

    description: {
      en: "Pursued a Bachelor's degree in Computer Engineering at Diponegoro University.",
      id: "Menempuh pendidikan Sarjana Teknik Komputer di Universitas Diponegoro.",
    },

    // MASUKKAN FOTO KAMPUS DI SINI.
    // Contoh: "/images/education/campus.webp"
    image: "/images/education/campus.webp",

    imageAlt: {
      en: "Diponegoro University campus",
      id: "Foto kampus Universitas Diponegoro",
    },

    imagePlaceholder: {
      en: "ADD CAMPUS PHOTO",
      id: "MASUKKAN FOTO KAMPUS",
    },
  },

  {
    id: "graduation",
    index: "02",
    period: "2026",

    title: {
      en: "Graduation",
      id: "Kelulusan",
    },

    qualification: {
      en: "Bachelor of Computer Engineering",
      id: "Sarjana Teknik Komputer",
    },

    institution: "Diponegoro University",

    description: {
      en: "Graduated with a GPA of 3.67 / 4.00.",
      id: "Menyelesaikan pendidikan dengan IPK 3,67 / 4,00.",
    },

    // MASUKKAN FOTO WISUDA DI SINI.
    // Contoh: "/images/education/graduation.webp"
    image: "/images/education/graduation.webp",

    imageAlt: {
      en: "Graduation portrait",
      id: "Foto kelulusan",
    },

    imagePlaceholder: {
      en: "ADD GRADUATION PHOTO",
      id: "MASUKKAN FOTO WISUDA",
    },
  },
];
