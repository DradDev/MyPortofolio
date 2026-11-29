
"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

import Container from "@/components/ui/container";

import type { ExperienceItem } from "@/data/experience";

import { useLanguage } from "@/providers/language-provider";

// ==========================================
// EXPERIENCE IMAGE
// ==========================================

function ExperienceImage({
  item,
}: {
  item: ExperienceItem;
}) {
  const { language } = useLanguage();
  const [failed, setFailed] = useState(false);

  const hasImage =
    item.image.trim() !== "" && !failed;

  return (
    <div
      className="
        relative aspect-[16/10] w-full
        overflow-hidden border border-border
        bg-surface
        lg:aspect-auto lg:h-[62vh]
      "
    >
      {hasImage ? (
        <Image
          src={item.image}
          alt={item.imageAlt[language]}
          fill
          sizes="(max-width: 1024px) 100vw, 65vw"
          className="
            object-cover
            transition-transform duration-700
            hover:scale-[1.02]
          "
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="
            absolute inset-0 flex
            flex-col items-center
            justify-center gap-4
            text-secondary
          "
        >
          <ImageIcon
            size={38}
            strokeWidth={1}
            aria-hidden="true"
          />

          <span
            className="
              px-4 text-center font-mono
              text-[10px] tracking-widest uppercase
            "
          >
            {item.imagePlaceholder[language]}
          </span>
        </div>
      )}
    </div>
  );
}

// ==========================================
// EXPERIENCE PANEL
//
// One experience = one horizontal panel.
// The parent controls all scrolling.
// ==========================================

export function ExperiencePanel({
  item,
  position,
  total,
}: {
  item: ExperienceItem;
  position: number;
  total: number;
}) {
  const { language } = useLanguage();

  return (
    <div className="w-full">
      <Container className="py-8 lg:py-0">

        <div
          className="
            grid items-center gap-7
            lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.75fr)]
            lg:gap-10
          "
        >

          {/* ==================================
              LEFT — DOCUMENTATION PHOTO
              ================================== */}

          <ExperienceImage item={item} />

          {/* ==================================
              RIGHT — EXPERIENCE DESCRIPTION
              ================================== */}

          <div className="min-w-0">

            <p
              className="
                font-mono text-[10px]
                tracking-widest text-secondary
                sm:text-xs
              "
            >
              03 / PROFESSIONAL EXPERIENCE
              {" — "}
              {String(position + 1).padStart(2, "0")}
              / {String(total).padStart(2, "0")}
            </p>

            {/* PERIOD */}

            <p
              className="
                mt-5 text-sm font-semibold
                tracking-tight
              "
            >
              {item.period[language]}
            </p>

            {/* POSITION */}

            <h2
              className="
                mt-2 text-3xl font-bold
                leading-tight tracking-tight
                sm:text-4xl
              "
            >
              {item.role[language]}
              <span className="text-secondary">.</span>
            </h2>

            {/* ORGANIZATION */}

            <p className="mt-3 text-sm font-medium">
              {item.company}
            </p>

            {/* DESCRIPTION */}

            <p
              className="
                mt-6 text-sm leading-relaxed
                text-secondary sm:text-base
              "
            >
              {item.description[language]}
            </p>

            {/* RESPONSIBILITIES */}

            {item.responsibilities[language].length > 0 && (
              <ul className="mt-5 space-y-2">
                {item.responsibilities[language].map(
                  (responsibility, index) => (
                    <li
                      key={index}
                      className="
                        flex items-start gap-2
                        text-xs leading-relaxed
                        text-secondary
                      "
                    >
                      <span
                        className="
                          mt-1.5 size-1 shrink-0
                          rounded-full bg-secondary
                        "
                      />

                      {responsibility}
                    </li>
                  )
                )}
              </ul>
            )}

            {/* TECHNOLOGIES */}

            {item.technologies.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {item.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="
                      border border-border
                      px-2.5 py-1 text-[10px]
                      text-secondary
                    "
                  >
                    {technology}
                  </span>
                ))}
              </div>
            )}

          </div>
        </div>
      </Container>
    </div>
  );
}
