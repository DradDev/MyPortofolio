
"use client";

import { useState } from "react";

import {
  ArrowUpRight,
  Mail,
  Copy,
  Check,
} from "lucide-react";

import Container from "@/components/ui/container";

import { useLanguage } from "@/providers/language-provider";

// ==========================================
// CONTACT CONFIGURATION
// ==========================================

// UBAH ALAMAT EMAIL DI SINI.
const EMAIL = "radityadavin0118@gmail.com";

// UBAH LINK LINKEDIN DI SINI.
const LINKEDIN =
  "https://www.linkedin.com/in/davinraditya/";

// Opens Gmail Compose with a predefined recipient.
const GMAIL_URL =
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;

// ==========================================
// CONTACT SECTION
// ==========================================

export default function ContactSection() {
  const { language } = useLanguage();

  const [copyStatus, setCopyStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const content = {
    eyebrow:
      language === "id"
        ? "KONTAK / HUBUNGI SAYA"
        : "CONTACT / GET IN TOUCH",

    title:
      language === "id"
        ? "Punya sesuatu dalam pikiran?"
        : "Have something in mind?",

    subtitle:
      language === "id"
        ? "Mari berdiskusi."
        : "Let's talk.",

    description:
      language === "id"
        ? "Terbuka untuk peluang profesional, kolaborasi, dan diskusi yang bermakna. Jangan ragu untuk menghubungi saya."
        : "Open to professional opportunities, collaborations, and meaningful conversations. Feel free to reach out.",

    emailButton:
      language === "id"
        ? "Kirim email melalui Gmail"
        : "Send me an email",

    copy:
      language === "id"
        ? "Salin alamat email"
        : "Copy email address",

    copied:
      language === "id"
        ? "Email berhasil disalin."
        : "Email address copied.",

    copyError:
      language === "id"
        ? "Tidak dapat menyalin. Silakan salin email secara manual."
        : "Unable to copy. Please copy the email manually.",

    linkedin:
      language === "id"
        ? "Terhubung dengan saya"
        : "Connect with me",

    otherEmail:
      language === "id"
        ? "Gunakan aplikasi email lain"
        : "Use another email app",

    backToTop:
      language === "id"
        ? "Kembali ke atas"
        : "Back to top",

    footer:
      language === "id"
        ? "Dirancang dan dikembangkan secara personal."
        : "Personally designed and developed.",
  };

  // ========================================
  // COPY EMAIL
  // ========================================

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);

      setCopyStatus("success");
    } catch {
      setCopyStatus("error");
    }
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="
        scroll-mt-16
        border-t border-border
      "
    >
      <Container>

        {/* ==================================
            MAIN CONTACT CONTENT
            ================================== */}

        <div
          className="
            grid gap-12
            py-20
            sm:py-24
            lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]
            lg:items-center
            lg:gap-16
            lg:py-32
          "
        >

          {/* ==================================
              LEFT — INTRODUCTION
              ================================== */}

          <div className="min-w-0">

            {/* SECTION LABEL */}

            <p
              className="
                mb-6
                font-mono text-[10px]
                uppercase tracking-widest
                text-secondary
                sm:text-xs
              "
            >
              {content.eyebrow}
            </p>

            {/* MAIN HEADING */}

            <h2
              id="contact-title"
              className="
                text-4xl font-bold
                leading-[1.1]
                tracking-tight
                sm:text-5xl
                lg:text-[clamp(3rem,5vw,4.5rem)]
              "
            >
              {content.title}

              <span
                className="
                  mt-2 block
                  text-secondary
                "
              >
                {content.subtitle}
              </span>
            </h2>

            {/* DESCRIPTION */}

            <p
              className="
                mt-6 max-w-md
                text-sm leading-relaxed
                text-secondary
                sm:text-base
              "
            >
              {content.description}
            </p>

            {/* GMAIL BUTTON */}

            <a
              href={GMAIL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group mt-8
                inline-flex items-center
                justify-center gap-5
                border border-border
                bg-foreground
                px-6 py-4
                text-sm font-semibold
                text-background
                transition-opacity duration-300
                hover:opacity-80
              "
            >
              <Mail
                size={17}
                strokeWidth={1.7}
                aria-hidden="true"
              />

              {content.emailButton}

              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="
                  transition-transform
                  duration-300
                  motion-safe:group-hover:-translate-y-0.5
                  motion-safe:group-hover:translate-x-0.5
                  motion-reduce:transition-none
                "
              />
            </a>

            {/* OTHER EMAIL CLIENTS */}

            <div className="mt-4">
              <a
                href={`mailto:${EMAIL}`}
                className="
                  text-xs text-secondary
                  underline underline-offset-4
                  transition-colors duration-300
                  hover:text-foreground
                "
              >
                {content.otherEmail}
              </a>
            </div>

          </div>

          {/* ==================================
              RIGHT — CONTACT INFORMATION
              ================================== */}

          <div className="min-w-0">

            {/* ==================================
                EMAIL
                ================================== */}

            <div
              className="
                flex items-center gap-4
                border-y border-border
                py-6
              "
            >

              <Mail
                size={23}
                strokeWidth={1.4}
                className="shrink-0"
                aria-hidden="true"
              />

              <div className="min-w-0 flex-1">

                <p
                  className="
                    font-mono text-[10px]
                    uppercase tracking-widest
                    text-secondary
                  "
                >
                  Email
                </p>

                <a
                  href={GMAIL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    mt-2 block
                    break-all
                    text-sm font-medium
                    transition-colors duration-300
                    hover:text-secondary
                  "
                >
                  {EMAIL}
                </a>

              </div>

              {/* COPY BUTTON */}

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={content.copy}
                title={
                  copyStatus === "success"
                    ? content.copied
                    : content.copy
                }
                className="
                  flex size-10 shrink-0
                  items-center justify-center
                  border border-border
                  text-secondary
                  transition-colors duration-300
                  hover:bg-surface
                  hover:text-foreground
                "
              >
                {copyStatus === "success" ? (
                  <Check
                    size={17}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                ) : (
                  <Copy
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                )}
              </button>

            </div>

            {/* ==================================
                LINKEDIN
                ================================== */}

            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group flex items-center
                gap-4
                border-b border-border
                py-6
              "
            >

<svg
  xmlns="http://www.w3.org/2000/svg"
  width="23"
  height="23"
  viewBox="0 0 24 24"
  fill="currentColor"
  className="shrink-0"
  aria-hidden="true"
>
  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V8.997h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.289zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V8.997h3.564v11.455zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
</svg>

              <div className="min-w-0 flex-1">

                <p
                  className="
                    font-mono text-[10px]
                    uppercase tracking-widest
                    text-secondary
                  "
                >
                  LinkedIn
                </p>

                <p
                  className="
                    mt-2 text-sm font-medium
                    transition-colors duration-300
                    group-hover:text-secondary
                  "
                >
                  {content.linkedin}
                </p>

                <p
                  className="
                    mt-1 text-xs
                    text-secondary
                  "
                >
                  /in/davinraditya
                </p>

              </div>

              <ArrowUpRight
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
                className="
                  shrink-0 text-secondary
                  transition-transform duration-300
                  motion-safe:group-hover:-translate-y-1
                  motion-safe:group-hover:translate-x-1
                  motion-reduce:transition-none
                "
              />

            </a>

            {/* COPY FEEDBACK */}

            <p
              role="status"
              aria-live="polite"
              className="
                mt-3 min-h-5
                text-xs text-secondary
              "
            >
              {copyStatus === "success"
                ? content.copied
                : copyStatus === "error"
                  ? content.copyError
                  : ""}
            </p>

          </div>

        </div>

        {/* ==================================
            MINIMAL FOOTER
            ================================== */}

        <footer
          className="
            flex flex-col gap-5
            border-t border-border
            py-7
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          <div>

            <p className="text-xs font-semibold">
              © {new Date().getFullYear()} Davin Raditya.
            </p>

            <p
              className="
                mt-2 text-[11px]
                text-secondary
              "
            >
              {content.footer}
            </p>

          </div>

          {/* BACK TO TOP */}

          <a
            href="#"
            className="
              group inline-flex
              items-center gap-2
              self-start
              text-xs text-secondary
              transition-colors duration-300
              hover:text-foreground
              sm:self-auto
            "
          >
            {content.backToTop}

            <ArrowUpRight
              size={14}
              strokeWidth={1.5}
              aria-hidden="true"
              className="
                transition-transform duration-300
                motion-safe:group-hover:-translate-y-0.5
                motion-safe:group-hover:translate-x-0.5
                motion-reduce:transition-none
              "
            />

          </a>

        </footer>

      </Container>
    </section>
  );
}
