
"use client";

import {
  ArrowDown,
  ArrowUpRight,
  Download,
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
    contactMe:
      language === "id"
        ? "Hubungi Saya"
        : "Contact Me",

    scrollDown:
      language === "id"
        ? "Gulir ke bawah"
        : "Scroll down",

    sectionNumber:
      language === "id"
        ? "01 / PERKENALAN"
        : "01 / INTRODUCTION",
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

            {/* PORTFOLIO LABEL */}
            <p
              className="
                mb-6 font-mono text-xs
                tracking-widest text-secondary
                uppercase
              "
            >
              {dictionary.preview.title}
            </p>

            {/* PERSONAL NAME */}
            <h1
              id="hero-title"
              className="
                text-5xl font-bold
                leading-none tracking-tighter
                wrap-break-word
                sm:text-7xl lg:text-8xl
              "
            >
              {profile.name}
              <span className="text-secondary">.</span>
            </h1>

            {/* PROFESSIONAL HEADLINE */}
            {headline.trim() && (
              <p
                className="
                  mt-6 text-xl font-medium
                  leading-snug text-foreground
                  sm:text-2xl
                "
              >
                {headline}
              </p>
            )}

            {/* PERSONAL INTRODUCTION */}
            {introduction.trim() && (
              <p
                className="
                  mt-6 max-w-lg text-base
                  leading-relaxed text-secondary
                  sm:text-lg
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

              {/* DOWNLOAD CV */}
              {/* Masukkan link CV pada profile.ts. */}

              {profile.cvUrl?.trim() && (
                <a
                  href={profile.cvUrl}
                  download
                  className="
                    inline-flex min-h-12
                    items-center justify-center gap-2
                    rounded-md bg-foreground
                    px-5 py-3 text-sm font-semibold
                    text-background
                    transition-opacity duration-200
                    hover:opacity-80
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
                SOCIAL LINKS

                Masukkan link GitHub, LinkedIn,
                dan lainnya pada profile.ts.
                ====================================== */}

            {hasSocialLinks && (
              <div className="mt-8">
                <SocialLinks />
              </div>
            )}

          </motion.div>

          {/* ======================================
              PROFILE IMAGE

              Masukkan foto personal melalui
              properti profileImage pada profile.ts.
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

      {/* ======================================
          HERO BOTTOM INDICATOR
          ====================================== */}

      <Container>
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0 }
          }
          animate={{ opacity: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.4,
            delay: shouldReduceMotion ? 0 : 0.2,
          }}
          className="
            flex items-center justify-between
            border-t border-border py-5
          "
        >
          <span
            className="
              font-mono text-xs
              tracking-wider text-secondary
            "
          >
            {labels.sectionNumber}
          </span>

          <a
            href="#about"
            aria-label={labels.scrollDown}
            title={labels.scrollDown}
            className="
              inline-flex size-10 items-center
              justify-center rounded-full
              border border-border
              text-secondary
              transition-colors duration-200
              hover:bg-muted hover:text-foreground
              motion-reduce:transition-none
            "
          >
            <ArrowDown
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
