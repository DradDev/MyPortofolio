
"use client";

import {
  Code2,
  BriefcaseBusiness,
  Camera,
  Play,
  Globe,
  ExternalLink,
  Mail,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import type { SocialPlatform } from "@/types/portfolio";

import { profile } from "@/data/profile";
import { useLanguage } from "@/providers/language-provider";

// ==========================================
// SOCIAL MEDIA ICONS
// ==========================================

// Menggunakan icon umum karena brand icons
// sudah tidak tersedia pada Lucide versi 1.
//
// Nantinya dapat diganti dengan logo SVG resmi
// dari masing-masing platform.

const socialIcons: Record<SocialPlatform, LucideIcon> = {
  github: Code2,
  linkedin: BriefcaseBusiness,
  instagram: Camera,
  youtube: Play,
  website: Globe,
  other: ExternalLink,
};

// Styling seluruh social link.
const linkClassName = `
  inline-flex size-11
  items-center justify-center
  rounded-md border border-border
  text-secondary
  transition-colors duration-200
  hover:bg-muted hover:text-foreground
  motion-reduce:transition-none
`;

export default function SocialLinks() {
  const { language } = useLanguage();

  // Mengambil social media yang memiliki URL.
  const socialLinks = profile.socialLinks.filter(
    (social) => social.url.trim() !== ""
  );

  // Mengambil alamat email.
  const email = profile.email.trim();

  // Label dalam dua bahasa.
  const labels = {
    socialMedia:
      language === "id"
        ? "Media sosial"
        : "Social media",

    sendEmail:
      language === "id"
        ? "Kirim email"
        : "Send email",

    openLink:
      language === "id"
        ? "Buka"
        : "Open",
  };

  // Sembunyikan komponen jika data masih kosong.
  if (socialLinks.length === 0 && !email) {
    return null;
  }

  return (
    <div
      role="group"
      aria-label={labels.socialMedia}
      className="flex flex-wrap items-center gap-3"
    >
      {/* ======================================
          SOCIAL MEDIA LINKS
          Data berasal dari src/data/profile.ts.
          ====================================== */}

      {socialLinks.map((social) => {
        const Icon = socialIcons[social.platform];

        return (
          <a
            key={`${social.platform}-${social.url}`}
            href={social.url.trim()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${labels.openLink} ${social.label}`}
            title={social.label}
            className={linkClassName}
          >
            <Icon
              size={19}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </a>
        );
      })}

      {/* ======================================
          EMAIL LINK
          Ditampilkan jika email tersedia.
          ====================================== */}

      {email && (
        <a
          href={`mailto:${email}`}
          aria-label={labels.sendEmail}
          title={labels.sendEmail}
          className={linkClassName}
        >
          <Mail
            size={19}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </a>
      )}
    </div>
  );
}
