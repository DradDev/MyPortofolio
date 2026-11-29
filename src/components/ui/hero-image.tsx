
"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

import { profile } from "@/data/profile";
import { useLanguage } from "@/providers/language-provider";

export default function HeroImage() {
  const { language } = useLanguage();

  // Menyimpan sumber gambar yang gagal dimuat.
  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  // Lokasi foto diambil dari src/data/profile.ts.
  const imageSrc = profile.profileImage?.trim();

  // Memeriksa apakah foto tersedia.
  const hasImage =
    Boolean(imageSrc) && failedImage !== imageSrc;

  // Label dalam dua bahasa.
  const labels = {
    placeholder:
      language === "id"
        ? "Foto Profil"
        : "Profile Photo",

    imageAlt:
      language === "id"
        ? `Foto profil ${profile.name}`
        : `Profile photo of ${profile.name}`,
  };

  return (
    <div
      className="
        relative mx-auto aspect-3/4
        w-full max-w-100 overflow-hidden
        rounded-sm border border-border
        bg-surface
        transition-colors duration-300
        motion-reduce:transition-none
      "
    >
      {/* ======================================
          PROFILE IMAGE
          ====================================== */}

      {hasImage && imageSrc ? (
        <Image
          src={imageSrc}
          alt={labels.imageAlt}
          fill
          sizes="(max-width: 447px) 90vw, 400px"
          preload
          className="object-contain object-bottom"
          onError={() => setFailedImage(imageSrc)}
        />
      ) : (
        /* ======================================
           IMAGE FALLBACK
           Ditampilkan ketika foto belum tersedia
           atau gambar gagal dimuat.
           ====================================== */

        <div
          className="
            absolute inset-0 flex flex-col
            items-center justify-center gap-4
            text-secondary
          "
        >
          <ImageIcon
            size={36}
            strokeWidth={1}
            aria-hidden="true"
          />

          <span
            className="
              font-mono text-xs
              tracking-widest uppercase
            "
          >
            {labels.placeholder}
          </span>
        </div>
      )}
    </div>
  );
}
