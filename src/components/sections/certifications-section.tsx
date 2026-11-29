
"use client";

import Image from "next/image";

import {
  useEffect,
  useState,
} from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Award,
  Expand,
  X,
} from "lucide-react";

import Container from "@/components/ui/container";

import { useLanguage } from "@/providers/language-provider";

import { certificates } from "@/data/certificates";

import type { Certificate } from "@/types/portfolio";

// ==========================================
// TYPES
// ==========================================

type CertificationLabels = {
  eyebrow: string;
  title: string;
  description: string;
  preview: string;
  imagePending: string;
  imageHint: string;
  emptyTitle: string;
  emptyDescription: string;
};

// ==========================================
// DATE FORMATTER
// ==========================================

function getCertificateYear(issuedAt: string) {
  const match = issuedAt.match(/\b\d{4}\b/);

  return match?.[0] ?? issuedAt;
}

// ==========================================
// MAIN CERTIFICATIONS SECTION
// ==========================================

export default function CertificationsSection() {
  const { language } = useLanguage();

  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion ?? false;

  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);

  // ========================================
  // BILINGUAL CONTENT
  // ========================================

  const labels: CertificationLabels = {
    eyebrow:
      language === "id"
        ? "06 / SERTIFIKASI"
        : "06 / CERTIFICATIONS",

    title:
      language === "id"
        ? "Sertifikasi"
        : "Certifications",

    description:
      language === "id"
        ? "Sertifikasi dan pencapaian yang merepresentasikan proses pembelajaran serta pengembangan kompetensi profesional."
        : "Certifications and achievements representing continuous learning and professional development.",

    preview:
      language === "id"
        ? "Lihat sertifikat"
        : "Open preview",

    imagePending:
      language === "id"
        ? "PREVIEW SERTIFIKAT"
        : "CERTIFICATE PREVIEW",

    imageHint:
      language === "id"
        ? "Gambar akan ditambahkan"
        : "Image will be added",

    emptyTitle:
      language === "id"
        ? "Sertifikat akan ditampilkan di sini."
        : "Certificates will appear here.",

    emptyDescription:
      language === "id"
        ? "Tambahkan sertifikat melalui src/data/certificates.ts."
        : "Add certificates through src/data/certificates.ts.",
  };

  // ========================================
  // MODAL INTERACTION
  // ========================================

  useEffect(() => {
    if (!selectedCertificate?.image) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [selectedCertificate]);

  return (
    <>
      <section
        id="certifications"
        aria-labelledby="certifications-title"
        className="
          scroll-mt-16
          border-t border-border
        "
      >
        <Container
          className="
            py-20 sm:py-24
            lg:py-28
          "
        >

          {/* ======================================
              SECTION HEADER
              ====================================== */}

          <div className="mb-12 sm:mb-16">

            <p
              className="
                mb-4
                font-mono text-[10px]
                tracking-widest
                text-secondary uppercase
                sm:text-xs
              "
            >
              {labels.eyebrow}
            </p>

            <h2
              id="certifications-title"
              className="
                text-3xl font-semibold
                tracking-tight
                sm:text-4xl
                lg:text-5xl
              "
            >
              {labels.title}
              <span className="text-secondary">
                .
              </span>
            </h2>

            <p
              className="
                mt-4 max-w-xl
                text-xs leading-6
                text-secondary
                sm:text-sm sm:leading-7
              "
            >
              {labels.description}
            </p>

            {/* CERTIFICATE COUNT */}

            <div
              className="
                mt-7 flex items-center
                gap-3
              "
            >
              <span
                className="
                  h-px w-8
                  bg-foreground
                "
              />

              <span
                className="
                  font-mono text-[10px]
                  tracking-widest
                  text-secondary
                "
              >
                {String(certificates.length).padStart(2, "0")}{" "}
                {language === "id"
                  ? "SERTIFIKAT"
                  : "CREDENTIALS"}
              </span>
            </div>

          </div>

          {/* ======================================
              CERTIFICATE GALLERY
              THREE COLUMN GRID
              ====================================== */}

          {certificates.length > 0 ? (

            <div
              className="
                grid grid-cols-1
                gap-x-7 gap-y-12
                sm:grid-cols-2
                lg:grid-cols-3
                lg:gap-x-8
                lg:gap-y-14
              "
            >

              {certificates.map(
                (certificate, index) => (

                  <motion.article
                    key={certificate.id}
                    initial={
                      reduceMotion
                        ? false
                        : {
                            opacity: 0,
                            y: 18,
                          }
                    }
                    whileInView={
                      reduceMotion
                        ? undefined
                        : {
                            opacity: 1,
                            y: 0,
                          }
                    }
                    viewport={{
                      once: true,
                      amount: 0.15,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.5,
                      delay: reduceMotion
                        ? 0
                        : (index % 3) * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                      group min-w-0
                    "
                  >

                    {/* CERTIFICATE IMAGE */}

                    {certificate.image ? (

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedCertificate(
                            certificate
                          )
                        }
                        aria-label={`${labels.preview}: ${certificate.title}`}
                        className="
                          relative block
                          aspect-[1.4/1]
                          w-full overflow-hidden
                          border border-border
                          bg-muted
                          p-3 sm:p-4
                          text-left
                        "
                      >

                        <Image
                          src={certificate.image}
                          alt={certificate.title}
                          fill
                          sizes="
                            (max-width: 640px) 100vw,
                            (max-width: 1024px) 50vw,
                            33vw
                          "
                          className="
                            object-contain
                            p-3
                            transition-transform
                            duration-500
                            ease-out
                            group-hover:scale-[1.025]
                          "
                        />

                      </button>

                    ) : (

                      /* IMAGE PLACEHOLDER */

                      <div
                        className="
                          relative flex
                          aspect-[1.4/1]
                          w-full flex-col
                          items-center justify-center
                          gap-3
                          border border-border
                          bg-muted
                          text-secondary
                        "
                      >

                        <Award
                          size={30}
                          strokeWidth={1.2}
                        />

                        <span
                          className="
                            font-mono text-[9px]
                            tracking-widest
                            uppercase
                          "
                        >
                          {labels.imagePending}
                        </span>

                        <span className="text-[10px]">
                          {labels.imageHint}
                        </span>

                      </div>

                    )}

                    {/* CERTIFICATE INFORMATION */}

                    <div className="mt-5">

                      {/* INSTITUTION & YEAR */}

                      <p
                        className="
                          mb-3
                          text-[10px]
                          font-medium
                          tracking-widest
                          text-secondary
                          uppercase
                          sm:text-xs
                        "
                      >
                        {certificate.institution}
                        {" · "}
                        {getCertificateYear(
                          certificate.issuedAt
                        )}
                      </p>

                      {/* CERTIFICATE TITLE */}

                      <h3
                        className="
                          max-w-sm
                          text-base font-medium
                          leading-snug
                          tracking-tight
                          sm:text-lg
                        "
                      >
                        {certificate.title}
                      </h3>

                      {/* OPEN PREVIEW */}

                      {certificate.image && (

                        <button
                          type="button"
                          onClick={() =>
                            setSelectedCertificate(
                              certificate
                            )
                          }
                          className="
                            mt-5 inline-flex
                            items-center gap-2
                            border-b border-border
                            pb-2
                            text-xs font-medium
                            text-foreground
                            transition-colors
                            duration-200
                            hover:text-secondary
                          "
                        >

                          <span>
                            {labels.preview}
                          </span>

                          <Expand
                            size={13}
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />

                        </button>

                      )}

                    </div>

                  </motion.article>

                )
              )}

            </div>

          ) : (

            /* ======================================
                EMPTY STATE
                ====================================== */

            <div
              className="
                border-y border-border
                py-12 sm:py-16
              "
            >

              <p
                className="
                  font-mono text-[10px]
                  tracking-widest
                  text-secondary uppercase
                "
              >
                CERTIFICATE INDEX / 00
              </p>

              <h3
                className="
                  mt-5 text-xl
                  font-medium tracking-tight
                  sm:text-2xl
                "
              >
                {labels.emptyTitle}
              </h3>

              <p
                className="
                  mt-3 max-w-md
                  text-xs leading-6
                  text-secondary
                  sm:text-sm
                "
              >
                {labels.emptyDescription}
              </p>

            </div>

          )}

        </Container>
      </section>

      {/* ==========================================
          CERTIFICATE IMAGE MODAL
          IMAGE ONLY — NO DESCRIPTION
          ========================================== */}

      <AnimatePresence>
        {selectedCertificate?.image && (

          <motion.div
            key="certificate-modal"
            initial={
              reduceMotion
                ? false
                : { opacity: 0 }
            }
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.22,
            }}
            onClick={() =>
              setSelectedCertificate(null)
            }
            className="
              fixed inset-0 z-50
              flex items-center
              justify-center
              bg-black/70
              p-4 sm:p-6
            "
            role="presentation"
          >

            {/* MODAL IMAGE CONTAINER */}

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      scale: 0.96,
                      y: 12,
                    }
              }
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 0.96,
                      y: 12,
                    }
              }
              transition={{
                duration: reduceMotion ? 0 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(event) =>
                event.stopPropagation()
              }
              role="dialog"
              aria-modal="true"
              aria-label={
                language === "id"
                  ? "Pratinjau gambar sertifikat"
                  : "Certificate image preview"
              }
              className="
                relative
                h-[78dvh]
                max-h-[760px]
                w-[92vw]
                max-w-[960px]
                overflow-hidden
                bg-background
              "
            >

              {/* CERTIFICATE PHOTO ONLY */}

              <Image
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                fill
                priority
                sizes="92vw"
                className="
                  object-contain
                "
              />

              {/* CLOSE BUTTON */}

              <button
                type="button"
                onClick={() =>
                  setSelectedCertificate(null)
                }
                aria-label={
                  language === "id"
                    ? "Tutup pratinjau"
                    : "Close preview"
                }
                className="
                  absolute right-3 top-3
                  z-10 flex size-9
                  items-center justify-center
                  rounded-full
                  bg-black/65
                  text-white
                  transition-colors
                  duration-200
                  hover:bg-black
                "
              >

                <X
                  size={18}
                  strokeWidth={1.8}
                />

              </button>

            </motion.div>

          </motion.div>

        )}
      </AnimatePresence>

    </>
  );
}
