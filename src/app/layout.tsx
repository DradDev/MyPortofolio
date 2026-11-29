
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";

import ThemeProvider from "@/providers/theme-provider";
import LanguageProvider from "@/providers/language-provider";

import "./globals.css";

// Font utama untuk heading, body text, dan antarmuka.
const satoshi = localFont({
  src: [
    {
      path: "../fonts/Satoshi-Variable.woff2",
      weight: "300 900",
      style: "normal",
    },
    {
      path: "../fonts/Satoshi-VariableItalic.woff2",
      weight: "300 900",
      style: "italic",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

// Font untuk tanggal, kategori, dan informasi teknis.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Informasi dasar website.
// Masukkan deskripsi profesional kamu nantinya.
export const metadata: Metadata = {
  title: "Davin Raditya — Personal Portfolio",
  description: "Personal portfolio of Davin Raditya",
};

// Layout utama yang membungkus seluruh website.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${satoshi.variable} ${geistMono.variable} antialiased`}
      >
        {/* Mengaktifkan sistem tema dan bahasa. */}
        <ThemeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
