
export type LocalizedText = {
  en: string;
  id: string;
};

export type ExperienceItem = {
  id: string;
  index: string;
  period: LocalizedText;
  role: LocalizedText;
  company: string;
  description: LocalizedText;
  responsibilities: {
    en: string[];
    id: string[];
  };
  technologies: string[];
  image: string;
  imageAlt: LocalizedText;
  imagePlaceholder: LocalizedText;
};

// ==========================================
// PROFESSIONAL EXPERIENCE
//
// Foto dan link akan ditambahkan kemudian.
// Jangan mengisi image sekarang.
// ==========================================

export const experienceItems: ExperienceItem[] = [
  {
    id: "pt-mitra-mandiri",
    index: "01",

    period: {
      en: "February – October 2024",
      id: "Februari – Oktober 2024",
    },

    role: {
      en: "Full-Stack Web Developer Intern",
      id: "Magang Full-Stack Web Developer",
    },

    company: "PT Mitra Mandiri Informatika",

    description: {
      en: "Contributed to the development of a company profile website, working across frontend and backend implementation.",
      id: "Berkontribusi dalam pengembangan website company profile, mencakup implementasi frontend dan backend.",
    },

    responsibilities: {
      en: [
        "Developed a company profile website.",
        "Worked with Laravel, JavaScript, MySQL, and Figma.",
      ],
      id: [
        "Mengembangkan website company profile.",
        "Menggunakan Laravel, JavaScript, MySQL, dan Figma.",
      ],
    },

    technologies: [
      "Laravel",
      "JavaScript",
      "MySQL",
      "Figma",
    ],

    // MASUKKAN FOTO MAGANG PT MITRA DI SINI.
    // Contoh: "/images/experience/mitra-mandiri.webp"
    image: "",

    imageAlt: {
      en: "PT Mitra Mandiri Informatika internship",
      id: "Dokumentasi magang PT Mitra Mandiri Informatika",
    },

    imagePlaceholder: {
      en: "ADD INTERNSHIP PHOTO",
      id: "MASUKKAN FOTO MAGANG",
    },
  },

  {
    id: "bps-garut",
    index: "02",

    period: {
      en: "January – August 2025",
      id: "Januari – Agustus 2025",
    },

    role: {
      en: "Frontend Engineer Intern",
      id: "Magang Frontend Engineer",
    },

    company: "BPS Kabupaten Garut",

    description: {
      en: "Worked on user interface development and frontend integration with backend services.",
      id: "Berfokus pada pengembangan antarmuka pengguna dan integrasi frontend dengan layanan backend.",
    },

    responsibilities: {
      en: [
        "Designed UI/UX interfaces using Figma.",
        "Integrated JavaScript web interfaces with backend APIs.",
      ],
      id: [
        "Merancang antarmuka UI/UX menggunakan Figma.",
        "Mengintegrasikan antarmuka web JavaScript dengan backend API.",
      ],
    },

    technologies: [
      "JavaScript",
      "Figma",
      "REST API",
      "UI/UX",
    ],

    // MASUKKAN FOTO MAGANG BPS DI SINI.
    // Contoh: "/images/experience/bps-garut.webp"
    image: "",

    imageAlt: {
      en: "BPS Garut internship documentation",
      id: "Dokumentasi magang BPS Kabupaten Garut",
    },

    imagePlaceholder: {
      en: "ADD BPS PHOTO",
      id: "MASUKKAN FOTO BPS",
    },
  },

  {
    id: "assistx-enterprise",
    index: "03",

    period: {
      en: "January – November 2026",
      id: "Januari – November 2026",
    },

    role: {
      en: "Backend Developer Intern",
      id: "Magang Backend Developer",
    },

    company: "AssistX Enterprise",

    description: {
      en: "Contributed to backend development through RESTful API implementation, troubleshooting, and system maintenance.",
      id: "Berkontribusi dalam pengembangan backend melalui implementasi RESTful API, troubleshooting, dan pemeliharaan sistem.",
    },

    responsibilities: {
      en: [
        "Developed RESTful APIs using PHP and Laravel.",
        "Worked with MongoDB and Docker for development environments.",
        "Handled troubleshooting and system maintenance.",
      ],
      id: [
        "Mengembangkan RESTful API menggunakan PHP dan Laravel.",
        "Menggunakan MongoDB dan Docker untuk lingkungan pengembangan.",
        "Menangani troubleshooting dan pemeliharaan sistem.",
      ],
    },

    technologies: [
      "PHP",
      "Laravel",
      "MongoDB",
      "Docker",
    ],

    // MASUKKAN FOTO KEGIATAN ASSISTX DI SINI.
    // Contoh: "/images/experience/assistx.webp"
    image: "",

    imageAlt: {
      en: "AssistX Enterprise internship documentation",
      id: "Dokumentasi magang AssistX Enterprise",
    },

    imagePlaceholder: {
      en: "ADD ASSISTX PHOTO",
      id: "MASUKKAN FOTO ASSISTX",
    },
  },
];
    