
"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

// Tipe data untuk komponen yang berada di dalam provider.
type ThemeProviderProps = {
  children: ReactNode;
};

// Provider untuk mengelola tema seluruh website.
export default function ThemeProvider({
  children,
}: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="portfolio-theme"
      enableColorScheme
    >
      {children}
    </NextThemesProvider>
  );
}
