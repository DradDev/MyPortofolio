
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { useLanguage } from "@/providers/language-provider";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { dictionary } = useLanguage();

  // Mengganti tema berdasarkan tema yang sedang aktif.
  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dictionary.theme.toggle}
      title={dictionary.theme.toggle}
      className="
        inline-flex size-10
        items-center justify-center
        rounded-md
        border border-border
        bg-background text-foreground
        transition-colors duration-200
        hover:bg-muted
        motion-reduce:transition-none
      "
    >
      {/* Ikon bulan ketika light mode aktif. */}
      <Moon
        size={18}
        strokeWidth={1.5}
        aria-hidden="true"
        className="block dark:hidden"
      />

      {/* Ikon matahari ketika dark mode aktif. */}
      <Sun
        size={18}
        strokeWidth={1.5}
        aria-hidden="true"
        className="hidden dark:block"
      />
    </button>
  );
}
