
"use client";

import {
  ArrowUpRight,
  Download,
  MapPin,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import Container from "@/components/ui/container";
import HeroImage from "@/components/ui/hero-image";
import SocialLinks from "@/components/ui/social-links";

import { profile } from "@/data/profile";
import { useLanguage } from "@/providers/language-provider";

export default function HeroSection() {
  const { language, dictionary } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  // ==========================================
  // PROFILE DATA
  // ==========================================

  const headline = profile.headline[language];
  const introduction = profile.introduction[language];

  const hasSocialLinks =
    profile.socialLinks.some(
      (social) => social.url.trim() !== ""
    ) || Boolean(profile.email.trim());

  // ==========================================
  // LOCALIZED LABELS
  // ==========================================

  const labels = {
    exploreWork:
      language === "id"
        ? "Jelajahi Proyek"
        : "Explore My Work",

    contactMe:
      language === "id"
        ? "Mulai Percakapan"
        : "Start a Conversation",

    availability:
      language === "id"
        ? "Terbuka untuk kolaborasi"
        : "Open to collaboration",
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="
        relative flex min-h-[calc(100dvh-64px)]
        flex-col justify-center
      "
    >
      <Container className="flex flex-1 flex-col justify-center">

        {/* ======================================
            HERO MAIN CONTENT
            ====================================== */}

        <div
          className="
            grid items-center gap-10
            py-12 sm:py-16
            lg:grid-cols-[1.1fr_0.9fr]
            lg:gap-16 lg:py-20
          "
        >

          {/* ======================================
              PERSONAL INFORMATION
              ====================================== */}

          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 16 }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              ease: "easeOut",
            }}
            className="min-w-0"
          >

            {/* ======================================
                PERSONAL NAME
                ====================================== */}

            <h1
              id="hero-title"
              className="
                text-[clamp(3rem,7vw,5rem)]
                font-bold leading-[1.05] tracking-tight
                text-balance wrap-break-word
              "
            >
              {profile.name}
              <span className="text-secondary">.</span>
            </h1>

            {/* ======================================
                PROFESSIONAL HEADLINE
                ====================================== */}

            {headline.trim() && (
              <p
                className="
                  mt-5 max-w-lg
                  text-xl font-medium leading-snug
                  sm:text-2xl lg:text-[26px]
                "
              >
                {headline}
              </p>
            )}

            {/* ======================================
                PERSONAL INTRODUCTION
                ====================================== */}

            {introduction.trim() && (
              <p
                className="
                  mt-4 max-w-lg text-[15px]
                  leading-relaxed text-secondary
                  sm:text-base
                "
              >
                {introduction}
              </p>
            )}

            {/* ======================================
                CALL TO ACTION
                ====================================== */}

            <div
              className="
                mt-8 flex flex-col gap-3
                sm:flex-row sm:flex-wrap
              "
            >

              {/* PROJECTS BUTTON */}

              <a
                href="#projects"
                className="
                  group inline-flex min-h-12
                  items-center justify-center gap-2
                  rounded-md bg-foreground
                  px-5 py-3 text-sm font-semibold
                  text-background
                  transition-opacity duration-200
                  hover:opacity-80
                  motion-reduce:transition-none
                "
              >
                {labels.exploreWork}

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    motion-safe:transition-transform
                    motion-safe:group-hover:-translate-y-0.5
                    motion-safe:group-hover:translate-x-0.5
                  "
                />
              </a>

              {/* CONTACT BUTTON */}

              <a
                href="#contact"
                className="
                  inline-flex min-h-12
                  items-center justify-center gap-2
                  rounded-md border border-border
                  px-5 py-3 text-sm font-semibold
                  text-foreground
                  transition-colors duration-200
                  hover:bg-muted
                  motion-reduce:transition-none
                "
              >
                {labels.contactMe}

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* ======================================
                LOCATION & AVAILABILITY
                ====================================== */}

            <div
              className="
                mt-6 flex flex-wrap items-center
                gap-x-3 gap-y-2
                text-xs text-secondary sm:text-sm
              "
            >
              {profile.location?.trim() && (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      size={15}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />

                    {profile.location}
                  </span>

                  <span aria-hidden="true">·</span>
                </>
              )}

              <span className="inline-flex items-center gap-2">
                <span
                  className="
                    size-2 shrink-0 rounded-full
                    bg-emerald-500
                  "
                  aria-hidden="true"
                />

                {labels.availability}
              </span>
            </div>

            {/* ======================================
                OPTIONAL DOWNLOAD CV
                ====================================== */}

            
{profile.cvUrl?.trim() && (
  <a
    href={profile.cvUrl}
    download="CV_Davin Raditya.pdf"
    className="
      mt-5 inline-flex items-center gap-2
      text-sm font-medium text-secondary
      transition-colors
      hover:text-foreground
      motion-reduce:transition-none
    "
  >
    <Download
      size={17}
      strokeWidth={1.7}
      aria-hidden="true"
    />

    {dictionary.common.downloadCV}
  </a>
)}


            {/* ======================================
                SOCIAL LINKS

                Masukkan link melalui profile.ts.
                ====================================== */}

            {hasSocialLinks && (
              <div className="mt-5">
                <SocialLinks />
              </div>
            )}

          </motion.div>

          {/* ======================================
              PROFILE IMAGE

              Foto personal diatur melalui
              src/data/profile.ts.
              ====================================== */}

          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 16 }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.6,
              delay: shouldReduceMotion ? 0 : 0.1,
              ease: "easeOut",
            }}
            className="min-w-0"
          >
            <HeroImage />
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
