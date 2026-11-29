
import type { Dictionary } from "@/types/language";

// Dictionary bahasa Inggris.
// Bahasa Inggris digunakan sebagai bahasa default website.
const en: Dictionary = {
  // Menu navigasi utama.
  navigation: {
    home: "Home",
    about: "About",
    projects: "Projects",
    contact: "Contact",
  },

  // Tombol dan label umum.
  common: {
    downloadCV: "Download CV",
    viewProject: "View Project",
    verifyCredential: "Verify Credential",
    close: "Close",
    copyEmail: "Copy Email",
    emailCopied: "Email copied",
  },

  // Pengaturan tema.
  theme: {
    toggle: "Toggle color theme",
    light: "Light Mode",
    dark: "Dark Mode",
  },

  // Pengaturan bahasa.
  language: {
    toggle: "Change language",
    english: "English",
    indonesian: "Bahasa Indonesia",
  },

  // Teks halaman pengujian sementara.
  // Nantinya bagian ini dapat dihapus setelah website selesai.
  preview: {
    title: "Personal Portfolio",
    description:
      "Personal portfolio website currently in development.",
    primaryTypeface: "Primary Typeface",
    secondaryTypeface: "Secondary Typeface",
    footer: "Design System — Typography, Theme & Language",
  },
};

export default en;
