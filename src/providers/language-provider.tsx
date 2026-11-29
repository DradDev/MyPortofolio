
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import en from "@/locales/en";
import id from "@/locales/id";

import type {
  Language,
  Dictionary,
} from "@/types/language";

// Konfigurasi dasar bahasa.
const DEFAULT_LANGUAGE: Language = "en";
const STORAGE_KEY = "portfolio-language";
const LANGUAGE_CHANGE_EVENT = "portfolio-language-change";

// Menghubungkan setiap bahasa dengan dictionary.
const dictionaries: Record<Language, Dictionary> = {
  en,
  id,
};

// Tipe data yang disediakan oleh Language Provider.
type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  dictionary: Dictionary;
};

type LanguageProviderProps = {
  children: ReactNode;
};

// Context untuk menyimpan informasi bahasa global.
const LanguageContext =
  createContext<LanguageContextValue | undefined>(undefined);

// Membaca preferensi bahasa dari browser.
function getLanguage(): Language {
  try {
    const savedLanguage = localStorage.getItem(STORAGE_KEY);

    if (savedLanguage === "en" || savedLanguage === "id") {
      return savedLanguage;
    }
  } catch {
    // Gunakan bahasa default jika penyimpanan tidak tersedia.
  }

  return DEFAULT_LANGUAGE;
}

// Bahasa awal ketika halaman dirender oleh server.
function getServerLanguage(): Language {
  return DEFAULT_LANGUAGE;
}

// Memantau perubahan preferensi bahasa.
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, callback);
  };
}

// Menyimpan bahasa yang dipilih pengguna.
function setLanguage(language: Language) {
  localStorage.setItem(STORAGE_KEY, language);

  window.dispatchEvent(
    new Event(LANGUAGE_CHANGE_EVENT)
  );
}

// Provider utama untuk seluruh website.
export default function LanguageProvider({
  children,
}: LanguageProviderProps) {
  const language = useSyncExternalStore(
    subscribe,
    getLanguage,
    getServerLanguage
  );

  const dictionary = dictionaries[language];

  // Menyesuaikan atribut bahasa pada dokumen HTML.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        dictionary,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

// Hook untuk mengakses bahasa dari komponen lain.
export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used within LanguageProvider."
    );
  }

  return context;
}
