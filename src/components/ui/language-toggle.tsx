
"use client";

import { useLanguage } from "@/providers/language-provider";
import type { Language } from "@/types/language";

// Daftar bahasa yang tersedia pada website.
const languages: Language[] = ["en", "id"];

export default function LanguageToggle() {
  const { language, setLanguage, dictionary } = useLanguage();

  return (
    <div
      role="group"
      aria-label={dictionary.language.toggle}
      className="
        inline-flex h-10 items-center gap-1
        rounded-md border border-border
        bg-background p-1
      "
    >
      {languages.map((item) => {
        // Memeriksa apakah bahasa sedang aktif.
        const isActive = language === item;

        return (
          <button
            key={item}
            type="button"
            onClick={() => setLanguage(item)}
            aria-pressed={isActive}
            aria-label={
              item === "en"
                ? dictionary.language.english
                : dictionary.language.indonesian
            }
            lang={item}
            className={`
              inline-flex h-8 min-w-8
              items-center justify-center
              rounded-sm px-2
              text-xs font-semibold
              transition-colors duration-200
              motion-reduce:transition-none
              ${
                isActive
                  ? "bg-foreground text-background"
                  : "text-secondary hover:bg-muted hover:text-foreground"
              }
            `}
          >
            {item.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
