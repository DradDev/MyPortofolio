
import type { Project } from "@/types/portfolio";

// ==========================================
// PROJECTS DATA
//
// Tambahkan project baru di dalam array ini.
// Urutan project mengikuti urutan array.
// ==========================================

export const projects: Project[] = [

  // ========================================
  // 01. LMSKU
  // ========================================

  {
    id: "lmsku",

    title: "LMSku",

    category: {
      en: "Learning Management System",
      id: "Sistem Manajemen Pembelajaran",
    },

    description: {
      en: "A web-based Learning Management System built with Laravel, designed to provide a centralized environment for digital learning activities and educational resource management.",

      id: "Sistem Learning Management System berbasis web yang dibangun menggunakan Laravel, dirancang untuk menyediakan lingkungan terpusat bagi aktivitas pembelajaran digital dan pengelolaan sumber belajar.",
    },

    technologies: [
      "PHP",
      "Laravel 13",
      "Tailwind CSS",
      "Alpine.js",
      "Vite",
      "Laravel DomPDF",
    ],

    // MASUKKAN SCREENSHOT UTAMA LMSKU DI SINI
    // Contoh: "/images/projects/lmsku.webp"
    image: "/images/projects/lmsku.webp",

    // MASUKKAN SCREENSHOT TAMBAHAN LMSKU DI SINI
    gallery: [],

    links: [
      {
        platform: "github",
        label: "GitHub Repository",
        url: "https://github.com/DradDev/lmsku",
      },
    ],

    layout: "standard",
  },

  // ========================================
  // 02. TIKET KONSER
  // ========================================

  {
    id: "tiket-konser",

    title: "TiketKonser",

    category: {
      en: "Concert Ticketing System",
      id: "Sistem Pemesanan Tiket Konser",
    },

    year: "2025",

    description: {
      en: "A web-based concert ticketing project developed as the final assignment for the 2025 Database Systems Practicum. Built with Laravel, incorporating QR code and PDF generation libraries within its technology stack.",

      id: "Project pemesanan tiket konser berbasis web yang dikembangkan sebagai tugas akhir Praktikum Sistem Basis Data tahun 2025. Dibangun menggunakan Laravel dengan dukungan library untuk pembuatan QR Code dan dokumen PDF.",
    },

    technologies: [
      "PHP",
      "Laravel 10",
      "Laravel Sanctum",
      "Simple QRCode",
      "Laravel DomPDF",
      "Vite",
    ],

    // MASUKKAN SCREENSHOT TIKET KONSER DI SINI
    // Contoh: "/images/projects/tiket-konser.webp"
    image: "/images/projects/tiket-konser.webp",

    // MASUKKAN SCREENSHOT TAMBAHAN DI SINI
    gallery: [],

    links: [
      {
        platform: "github",
        label: "GitHub Repository",
        url: "https://github.com/Dapin118/TiketKonser",
      },
    ],

    layout: "offset",
  },

  // ========================================
  // 03. TUGAS KP
  // ========================================

  {
    id: "tugas-kp",

    title: "Tugas KP",

    category: {
      en: "Web Application",
      id: "Aplikasi Web",
    },

    description: {
      en: "A Laravel-based web application project utilizing Filament as its administrative panel framework. The project incorporates a structured backend environment with additional authentication and API-related dependencies.",

      id: "Project aplikasi web berbasis Laravel yang menggunakan Filament sebagai framework panel administrasi. Project ini mengintegrasikan lingkungan backend terstruktur dengan dukungan dependency autentikasi dan API.",
    },

    technologies: [
      "PHP",
      "Laravel 10",
      "Filament 3",
      "Laravel Sanctum",
      "Vite",
    ],

    // MASUKKAN SCREENSHOT TUGAS KP DI SINI
    // Contoh: "/images/projects/tugas-kp.webp"
    image: "/images/projects/tugas-kp.webp",

    // MASUKKAN SCREENSHOT TAMBAHAN DI SINI
    gallery: [],

    links: [
      {
        platform: "github",
        label: "GitHub Repository",
        url: "https://github.com/Dapin118/TugasKP",
      },
    ],

    layout: "standard",
  },

  // ========================================
  // 04. MOTOGP APP
  // ========================================

  {
    id: "motogp-app",

    title: "MotoGP App",

    category: {
      en: "Mobile Application",
      id: "Aplikasi Mobile",
    },

    year: "2024",

    description: {
      en: "A mobile application project themed around MotoGP, developed as a final assignment for the 2024 Mobile Programming Practicum. The linked repository uses React Native and Expo.",

      id: "Project aplikasi mobile bertema MotoGP yang dikembangkan sebagai tugas akhir Praktikum Pemrograman Perangkat Bergerak tahun 2024. Repository yang tersedia menggunakan React Native dan Expo.",
    },

    technologies: [
      "JavaScript",
      "React Native",
      "Expo",
    ],

    // MASUKKAN SCREENSHOT MOTOGP APP DI SINI
    // Contoh: "/images/projects/motogp-app.webp"
    image: "/images/projects/motogp-app.webp",

    // MASUKKAN SCREENSHOT TAMBAHAN DI SINI
    gallery: [],

    links: [
      {
        platform: "github",
        label: "GitHub Repository",
        url: "https://github.com/Dapin118/MotoGpApp",
      },
    ],

    layout: "offset",
  },


  
// ========================================
// 05. RECOMMENDATION SYSTEM
// ========================================

{
  id: "recommendation-system",

  title: "Recommendation System",

  category: {
    en: "Machine Learning",
    id: "Pembelajaran Mesin",
  },

  description: {
    en: "A machine learning project for personalized course and project recommendations in a learning management system. It compares Logistic Regression, Random Forest, and XGBoost through data preprocessing, model training, and performance evaluation.",

    id: "Proyek machine learning untuk rekomendasi course dan project yang dipersonalisasi pada sistem manajemen pembelajaran. Proyek ini membandingkan Logistic Regression, Random Forest, dan XGBoost melalui prapemrosesan data, pelatihan model, dan evaluasi kinerja.",
  },

  technologies: [
    "Python",
    "Jupyter Notebook",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "XGBoost",
    "Matplotlib",
    "Seaborn",
  ],

  // MASUKKAN GAMBAR HASIL PERBANDINGAN MODEL
  image: "/images/projects/recommendation-system.png",

  // MASUKKAN GAMBAR TAMBAHAN JIKA TERSEDIA
  gallery: [],

  links: [
    {
      platform: "github",
      label: "GitHub Repository",
      url: "https://github.com/DradDev/RekomendationSystem",
    },
  ],

  layout: "standard",
},


];
