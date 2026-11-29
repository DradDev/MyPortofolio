
// Bahasa yang didukung oleh website.
export type Language = "en" | "id";

// Tipe untuk data personal yang memiliki dua bahasa.
export type LocalizedText = {
  en: string;
  id: string;
};

// Struktur terjemahan antarmuka website.
export type Dictionary = {
  navigation: {
    home: string;
    about: string;
    projects: string;
    contact: string;
  };

  common: {
    downloadCV: string;
    viewProject: string;
    verifyCredential: string;
    close: string;
    copyEmail: string;
    emailCopied: string;
  };

  theme: {
    toggle: string;
    light: string;
    dark: string;
  };

  language: {
    toggle: string;
    english: string;
    indonesian: string;
  };

  preview: {
    title: string;
    description: string;
    primaryTypeface: string;
    secondaryTypeface: string;
    footer: string;
  };
};
