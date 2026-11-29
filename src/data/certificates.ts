
import type { Certificate } from "@/types/portfolio";

// ==========================================
// CERTIFICATES DATA
//
// Tambahkan sertifikat baru di dalam array ini.
// Urutan mengikuti tampilan pada portfolio.
// ==========================================

export const certificates: Certificate[] = [

  // ========================================
  // 01. WEB DEVELOPMENT BOOTCAMP
  // ========================================

  {
    id: "web-development-bootcamp",

    title:
      "Web Development Bootcamp with HTML CSS PHP MySQL Wordpress",

    institution: "Udemy",

    issuedAt: "2026-11-03",

    category: {
      en: "Web Development",
      id: "Pengembangan Web",
    },

    description: {
      en: "Covers website development using HTML, CSS, PHP, MySQL, and WordPress, including foundational frontend and backend development.",

      id: "Mempelajari pengembangan website menggunakan HTML, CSS, PHP, MySQL, dan WordPress, mencakup dasar pengembangan frontend dan backend website.",
    },

    // MASUKKAN FOTO SERTIFIKAT DI SINI
    // "/images/certificates/web-development-bootcamp.webp"
    image: "/images/certificates/web-development-bootcamp.webp",
  },

  // ========================================
  // 02. CCNAv7: INTRODUCTION TO NETWORKS
  // ========================================

  {
    id: "ccnav7-introduction-to-networks",

    title: "CCNAv7: Introduction to Networks",

    institution: "Cisco Networking Academy",

    issuedAt: "2024-01-17",

    category: {
      en: "Computer Networking",
      id: "Jaringan Komputer",
    },

    description: {
      en: "Covers computer networking fundamentals, switch and router configuration, IPv4 and IPv6, Ethernet protocols, the OSI model, network security, and connectivity troubleshooting.",

      id: "Mempelajari dasar jaringan komputer, konfigurasi switch dan router, IPv4 dan IPv6, protokol Ethernet, model OSI, keamanan jaringan, serta troubleshooting konektivitas.",
    },

    // MASUKKAN FOTO SERTIFIKAT DI SINI
    // "/images/certificates/ccnav7-introduction-to-networks.webp"
    image: "/images/certificates/ccnav7-introduction-to-networks.webp",
  },

  // ========================================
  // 03. IT ESSENTIALS
  // ========================================

  {
    id: "it-essentials",

    title: "IT Essentials",

    institution: "Cisco Networking Academy",

    issuedAt: "2023-01-31",

    category: {
      en: "IT Support & Hardware",
      id: "Dukungan TI & Perangkat Keras",
    },

    description: {
      en: "Covers computer assembly, installation, maintenance, upgrades, and troubleshooting; Windows, Linux, and OS X operating systems; mobile devices, printers, and fundamental security and networking.",

      id: "Mempelajari perakitan, instalasi, pemeliharaan, upgrade dan troubleshooting komputer, sistem operasi Windows, Linux dan OS X, perangkat mobile, printer, serta dasar keamanan dan jaringan.",
    },

    // MASUKKAN FOTO SERTIFIKAT DI SINI
    // "/images/certificates/it-essentials.webp"
    image: "/images/certificates/it-essentials.webp",
  },

  // ========================================
  // 04. DATABASE DESIGN
  // ========================================

  {
    id: "database-design",

    title: "Database Design",

    institution: "Oracle Academy",

    issuedAt: "2024-03-29",

    category: {
      en: "Database Management",
      id: "Manajemen Basis Data",
    },

    description: {
      en: "Covers fundamental database concepts and the database design process, including designing database structures to support information storage and management.",

      id: "Mempelajari konsep dasar dan proses perancangan basis data, termasuk perancangan struktur database untuk mendukung penyimpanan dan pengelolaan informasi.",
    },

    // MASUKKAN FOTO SERTIFIKAT DI SINI
    // "/images/certificates/database-design.webp"
    image: "/images/certificates/database-design.webp",
  },

  // ========================================
  // 05. DATABASE FOUNDATIONS
  // ========================================

  {
    id: "database-foundations",

    title: "Database Foundations",

    institution: "Oracle Academy",

    issuedAt: "2024-06-08",

    category: {
      en: "Database Management",
      id: "Manajemen Basis Data",
    },

    description: {
      en: "Covers database fundamentals, relational database concepts, and foundational knowledge of database management and usage.",

      id: "Mempelajari fundamental database, konsep basis data relasional, serta pemahaman dasar pengelolaan dan penggunaan database.",
    },

    // MASUKKAN FOTO SERTIFIKAT DI SINI
    // "/images/certificates/database-foundations.webp"
    image: "/images/certificates/database-foundations.webp",
  },

  // ========================================
  // 06. INTRODUCTION TO IoT
  // ========================================

  {
    id: "introduction-to-iot",

    title:
      "Introduction to IoT and Digital Transformation",

    institution:
      "Computer Engineering Diponegoro University · Cisco Networking Academy",

    issuedAt: "2025-10-27",

    category: {
      en: "IoT & Digital Transformation",
      id: "IoT & Transformasi Digital",
    },

    description: {
      en: "Covers Internet of Things (IoT) concepts, device connectivity, and the role of IoT technology in supporting digital transformation.",

      id: "Mempelajari konsep Internet of Things (IoT), konektivitas perangkat, serta peran teknologi IoT dalam mendukung transformasi digital.",
    },

    // MASUKKAN FOTO SERTIFIKAT DI SINI
    // "/images/certificates/introduction-to-iot.webp"
    image: "/images/certificates/introduction-to-iot.webp",
  },

  // ========================================
  // 07. ENGLISH PROFICIENCY TEST
  // ========================================

  {
    id: "english-proficiency-test",

    title: "English Proficiency Test (EPT)",

    institution:
      "Service English Unit (SEU), Faculty of Humanities, Universitas Diponegoro",

    // Tanggal penerbitan sertifikat
    issuedAt: "2026-05-16",

    category: {
      en: "English Language Proficiency",
      id: "Kemampuan Bahasa Inggris",
    },

    description: {
      en: "English proficiency certification with an EPT score of 73 and a predicted TOEFL equivalent score of 591, based on the equivalency table provided. Test date: May 9, 2026. Certificate issued: May 16, 2026. Valid for two years from the test date, until May 9, 2028.",

      id: "Sertifikat kemampuan Bahasa Inggris dengan skor EPT 73 dan skor prediksi TOEFL 591 berdasarkan tabel ekuivalensi yang tercantum. Tanggal tes: 9 Mei 2026. Tanggal sertifikat: 16 Mei 2026. Berlaku selama dua tahun sejak tanggal tes, hingga 9 Mei 2028.",
    },

    // MASUKKAN FOTO SERTIFIKAT DI SINI
    // "/images/certificates/english-proficiency-test.webp"
    image: "/images/certificates/english-proficiency-test.webp",
  },

];
