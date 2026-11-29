
import type { Dictionary } from "@/types/language";

// Dictionary bahasa Indonesia.
const id: Dictionary = {
  // Menu navigasi utama.
  navigation: {
    home: "Beranda",
    about: "Tentang",
    projects: "Proyek",
    contact: "Kontak",
  },

  // Tombol dan label umum.
  common: {
    downloadCV: "Unduh CV",
    viewProject: "Lihat Proyek",
    verifyCredential: "Verifikasi Sertifikat",
    close: "Tutup",
    copyEmail: "Salin Email",
    emailCopied: "Email berhasil disalin",
  },

  // Pengaturan tema.
  theme: {
    toggle: "Ganti tema warna",
    light: "Mode Terang",
    dark: "Mode Gelap",
  },

  // Pengaturan bahasa.
  language: {
    toggle: "Ganti bahasa",
    english: "English",
    indonesian: "Bahasa Indonesia",
  },

  // Teks halaman pengujian sementara.
  // Nantinya bagian ini dapat dihapus setelah website selesai.
  preview: {
    title: "Portofolio Pribadi",
    description:
      "Website portofolio pribadi sedang dalam pengembangan.",
    primaryTypeface: "Font Utama",
    secondaryTypeface: "Font Sekunder",
    footer: "Sistem Desain — Tipografi, Tema & Bahasa",
  },
};

export default id;
