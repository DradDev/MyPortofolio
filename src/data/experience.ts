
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
    image: "/images/experience/mitra-mandiri.webp",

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
    image: "/images/experience/bps-garut.webp",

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
    image: "/images/experience/assistx.webp",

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


// ==========================================
// EDITORIAL EXPERIENCE TYPE
//
// Digunakan untuk Organizational dan Volunteer.
// Foto akan ditambahkan secara manual nanti.
// ==========================================

export type EditorialExperienceItem = {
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
  image: string;
  imageAlt: LocalizedText;
  imagePlaceholder: LocalizedText;
};

// ==========================================
// ORGANIZATIONAL EXPERIENCE
// ==========================================

export const organizationalExperienceItems: EditorialExperienceItem[] = [

  // ----------------------------------------
  // 01. HIMASKOM — JUNIOR STAFF
  // ----------------------------------------

  {
    id: "himaskom-junior-staff",
    index: "01",

    period: {
      en: "June 2023 – June 2024",
      id: "Juni 2023 – Juni 2024",
    },

    role: {
      en: "Junior Staff – Student Development Division",
      id: "Junior Staff – Divisi Pengembangan Mahasiswa",
    },

    company:
      "Himpunan Mahasiswa Teknik Komputer (HIMASKOM)",

    description: {
      en: "Supported student development initiatives through educational programs, student guidance, and division communication activities.",

      id: "Mendukung kegiatan pengembangan mahasiswa melalui program edukasi, pendampingan mahasiswa, dan aktivitas komunikasi divisi.",
    },

    responsibilities: {
      en: [
        "Supported the implementation of Giving Class programs.",
        "Provided guidance and assistance to students.",
        "Managed the division's social media content.",
        "Created and edited publication materials using Canva.",
      ],

      id: [
        "Mendukung pelaksanaan program Giving Class.",
        "Memberikan bimbingan dan pendampingan kepada mahasiswa.",
        "Mengelola konten media sosial divisi.",
        "Membuat dan mengedit materi publikasi menggunakan Canva.",
      ],
    },

    // MASUKKAN FOTO HIMASKOM JUNIOR STAFF DI SINI
    // "/images/experience/himaskom-junior.webp"
    image: "/images/experience/himaskom-junior.webp",

    imageAlt: {
      en: "HIMASKOM Junior Staff documentation",
      id: "Dokumentasi Junior Staff HIMASKOM",
    },

    imagePlaceholder: {
      en: "ADD ORGANIZATION PHOTO",
      id: "MASUKKAN FOTO ORGANISASI",
    },
  },

  // ----------------------------------------
  // 02. HIMASKOM — HEAD OF DIVISION
  // ----------------------------------------

  {
    id: "himaskom-head-division",
    index: "02",

    period: {
      en: "June 2024 – June 2025",
      id: "Juni 2024 – Juni 2025",
    },

    role: {
      en: "Head of Student Development Division",
      id: "Kepala Divisi Pengembangan Mahasiswa",
    },

    company:
      "Himpunan Mahasiswa Teknik Komputer (HIMASKOM)",

    description: {
      en: "Led student development initiatives and coordinated division activities, including monitoring HIMASKOM delegates involved in external organizations.",

      id: "Memimpin kegiatan pengembangan mahasiswa dan mengoordinasikan aktivitas divisi, termasuk pemantauan delegasi HIMASKOM yang terlibat dalam organisasi eksternal.",
    },

    responsibilities: {
      en: [
        'Planned and managed the "Forum Penjagaan" program to monitor HIMASKOM delegates involved in external organizations.',
        "Coordinated data collection, monitoring, and evaluation of delegate activities.",
        "Monitored student development-related content and social media activities.",
        "Coordinated with the executive board and other divisions in implementing programs.",
        "Guided and supported division members in carrying out their responsibilities.",
      ],

      id: [
        'Merencanakan dan mengelola program "Forum Penjagaan" untuk memantau delegasi HIMASKOM yang terlibat dalam organisasi eksternal.',
        "Mengoordinasikan pendataan, pemantauan, dan evaluasi aktivitas delegasi.",
        "Memantau konten dan aktivitas media sosial terkait pengembangan mahasiswa.",
        "Berkoordinasi dengan pengurus inti dan divisi lain dalam pelaksanaan program.",
        "Membimbing dan mendukung anggota divisi dalam menjalankan tanggung jawabnya.",
      ],
    },

    // MASUKKAN FOTO HIMASKOM HEAD DI SINI
    // "/images/experience/himaskom-head.webp"
    image: "/images/experience/himaskom-head.webp",

    imageAlt: {
      en: "HIMASKOM Head of Division documentation",
      id: "Dokumentasi Kepala Divisi HIMASKOM",
    },

    imagePlaceholder: {
      en: "ADD LEADERSHIP PHOTO",
      id: "MASUKKAN FOTO KEPEMIMPINAN",
    },
  },

  // ----------------------------------------
  // 03. BEMFT
  // ----------------------------------------

  {
    id: "bemft-media-information",
    index: "03",

    period: {
      en: "February 2024 – February 2025",
      id: "Februari 2024 – Februari 2025",
    },

    role: {
      en: "Expert Staff – Media and Information Unit",
      id: "Expert Staff – Unit Media dan Informasi",
    },

    company:
      "Badan Eksekutif Mahasiswa Fakultas Teknik (BEMFT)",

    description: {
      en: "Contributed to the faculty's communication and information activities through visual content design and media publication coordination.",

      id: "Berkontribusi dalam kegiatan komunikasi dan informasi fakultas melalui desain konten visual serta koordinasi publikasi media.",
    },

    responsibilities: {
      en: [
        "Designed weekly and monthly social media content using Figma.",
        "Handled scheduled and urgent content.",
        "Coordinated with the media team for content publication and information delivery.",
      ],

      id: [
        "Merancang konten media sosial mingguan dan bulanan menggunakan Figma.",
        "Menangani konten terjadwal maupun mendesak.",
        "Berkoordinasi dengan tim media untuk publikasi konten dan penyampaian informasi.",
      ],
    },

    // MASUKKAN FOTO BEMFT DI SINI
    // "/images/experience/bemft.webp"
    image: "/images/experience/bemft.webp",

    imageAlt: {
      en: "BEMFT Media and Information documentation",
      id: "Dokumentasi Unit Media dan Informasi BEMFT",
    },

    imagePlaceholder: {
      en: "ADD BEMFT PHOTO",
      id: "MASUKKAN FOTO BEMFT",
    },
  },

  // ----------------------------------------
  // 04. KEMBO
  // ----------------------------------------

  {
    id: "kembo-student-development",
    index: "04",

    period: {
      en: "October 2023 – October 2024",
      id: "Oktober 2023 – Oktober 2024",
    },

    role: {
      en: "Expert Staff – Student Development Division",
      id: "Expert Staff – Divisi Pengembangan Mahasiswa",
    },

    company:
      "Keluarga Mahasiswa Bogor Universitas Diponegoro (KEMBO)",

    description: {
      en: "Supported student development programs through student guidance, social media communication, and program evaluation activities.",

      id: "Mendukung program pengembangan mahasiswa melalui pendampingan mahasiswa, komunikasi media sosial, dan kegiatan evaluasi program.",
    },

    responsibilities: {
      en: [
        "Provided guidance and assistance to students.",
        "Designed social media content and Instagram posts using Canva.",
        "Supported the implementation and evaluation of student development programs.",
      ],

      id: [
        "Memberikan bimbingan dan pendampingan kepada mahasiswa.",
        "Merancang konten media sosial dan postingan Instagram menggunakan Canva.",
        "Mendukung pelaksanaan dan evaluasi program pengembangan mahasiswa.",
      ],
    },

    // MASUKKAN FOTO KEMBO DI SINI
    // "/images/experience/kembo.webp"
    image: "/images/experience/kembo.webp",

    imageAlt: {
      en: "KEMBO Student Development documentation",
      id: "Dokumentasi Divisi Pengembangan Mahasiswa KEMBO",
    },

    imagePlaceholder: {
      en: "ADD KEMBO PHOTO",
      id: "MASUKKAN FOTO KEMBO",
    },
  },
];

// ==========================================
// VOLUNTEER EXPERIENCE
// ==========================================

export const volunteerExperienceItems: EditorialExperienceItem[] = [

  // ----------------------------------------
  // 01. THE BEAUTY AND FRAGRANCE 2026
  // ----------------------------------------

  {
    id: "thebff-2026",
    index: "01",

    period: {
      en: "June 2026",
      id: "Juni 2026",
    },

    role: {
      en: "Main Power – General Affair",
      id: "Main Power – General Affair",
    },

    company: "The Beauty and Fragrance 2026 (TheBFF)",

    description: {
      en: "Supported event operations through team coordination, inventory management, and logistical preparation.",

      id: "Mendukung operasional acara melalui koordinasi tim, pengelolaan inventaris, dan persiapan kebutuhan logistik.",
    },

    responsibilities: {
      en: [
        "Coordinated team members according to assigned responsibilities.",
        "Managed incoming and outgoing inventory.",
        "Ensured the availability and condition of event equipment.",
        "Supported operational and logistical needs during events.",
        "Prepared periodic inventory and operational reports.",
      ],

      id: [
        "Mengoordinasikan anggota tim sesuai tanggung jawab yang diberikan.",
        "Mengelola inventaris barang masuk dan keluar.",
        "Memastikan ketersediaan dan kondisi perlengkapan acara.",
        "Mendukung kebutuhan operasional dan logistik selama acara.",
        "Menyusun laporan inventaris dan operasional secara berkala.",
      ],
    },

    // MASUKKAN FOTO THEBFF 2026 DI SINI
    // "/images/experience/thebff-2026.webp"
    image: "/images/experience/thebff-2026.webp",

    imageAlt: {
      en: "The Beauty and Fragrance 2026 volunteer documentation",
      id: "Dokumentasi volunteer The Beauty and Fragrance 2026",
    },

    imagePlaceholder: {
      en: "ADD EVENT PHOTO",
      id: "MASUKKAN FOTO ACARA",
    },
  },

  // ----------------------------------------
  // 02. THE BEAUTY AND FRAGRANCE 2025
  // ----------------------------------------

  {
    id: "thebff-2025",
    index: "02",

    period: {
      en: "August 2025",
      id: "Agustus 2025",
    },

    role: {
      en: "Staff – General Affair",
      id: "Staff – General Affair",
    },

    company: "The Beauty and Fragrance 2025 (TheBFF)",

    description: {
      en: "Supported event operations and logistics through inventory management and equipment preparation.",

      id: "Mendukung operasional dan logistik acara melalui pengelolaan inventaris serta persiapan perlengkapan.",
    },

    responsibilities: {
      en: [
        "Managed incoming and outgoing inventory.",
        "Ensured the availability and condition of event equipment.",
        "Supported event operations and logistics.",
      ],

      id: [
        "Mengelola inventaris barang masuk dan keluar.",
        "Memastikan ketersediaan dan kondisi perlengkapan acara.",
        "Mendukung operasional dan logistik acara.",
      ],
    },

    // MASUKKAN FOTO THEBFF 2025 DI SINI
    // "/images/experience/thebff-2025.webp"
    image: "/images/experience/thebff-2025.webp",

    imageAlt: {
      en: "The Beauty and Fragrance 2025 volunteer documentation",
      id: "Dokumentasi volunteer The Beauty and Fragrance 2025",
    },

    imagePlaceholder: {
      en: "ADD EVENT PHOTO",
      id: "MASUKKAN FOTO ACARA",
    },
  },

  // ----------------------------------------
  // 03. SEMARANG X BEAUTY 2024
  // ----------------------------------------

  {
    id: "semarang-x-beauty-2024",
    index: "03",

    period: {
      en: "September 2024",
      id: "September 2024",
    },

    role: {
      en: "Staff – General Affair",
      id: "Staff – General Affair",
    },

    company: "Semarang X Beauty 2024",

    description: {
      en: "Contributed to event operations through inventory management, team coordination, and logistical support.",

      id: "Berkontribusi dalam operasional acara melalui pengelolaan inventaris, koordinasi tim, dan dukungan logistik.",
    },

    responsibilities: {
      en: [
        "Managed incoming and outgoing inventory.",
        "Coordinated team members according to assigned responsibilities.",
        "Ensured the availability and condition of event equipment.",
        "Supported event operations and logistics.",
        "Prepared inventory and operational reports.",
      ],

      id: [
        "Mengelola inventaris barang masuk dan keluar.",
        "Mengoordinasikan anggota tim sesuai tanggung jawab yang diberikan.",
        "Memastikan ketersediaan dan kondisi perlengkapan acara.",
        "Mendukung operasional dan logistik acara.",
        "Menyusun laporan inventaris dan operasional.",
      ],
    },

    // MASUKKAN FOTO SEMARANG X BEAUTY DI SINI
    // "/images/experience/semarang-x-beauty-2024.webp"
    image: "/images/experience/semarang-x-beauty-2024.webp",

    imageAlt: {
      en: "Semarang X Beauty 2024 volunteer documentation",
      id: "Dokumentasi volunteer Semarang X Beauty 2024",
    },

    imagePlaceholder: {
      en: "ADD EVENT PHOTO",
      id: "MASUKKAN FOTO ACARA",
    },
  },
];

