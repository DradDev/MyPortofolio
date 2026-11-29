
"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

import Container from "@/components/ui/container";

import {
  organizationalExperienceItems,
  type EditorialExperienceItem,
} from "@/data/experience";

import { useLanguage } from "@/providers/language-provider";

// ==========================================
// ORGANIZATIONAL PANEL CONFIGURATION
//
// Two experiences per horizontal panel.
// ==========================================

const ITEMS_PER_PANEL = 2;

export const ORGANIZATIONAL_PANEL_COUNT = Math.ceil(
  organizationalExperienceItems.length / ITEMS_PER_PANEL
);

// ==========================================
// ORGANIZATION IMAGE
// ==========================================

function OrganizationImage({
  item,
}: {
  item: EditorialExperienceItem;
}) {
  const { language } = useLanguage();

  const [failed, setFailed] = useState(false);

  const hasImage =
    item.image.trim() !== "" && !failed;

  return (
    <div
      className="
        relative aspect-[16/10] w-full
        overflow-hidden
        border border-border
        bg-surface
        lg:aspect-auto
        lg:h-[clamp(140px,23vh,240px)]
      "
    >
      {hasImage ? (
        <Image
          src={item.image}
          alt={item.imageAlt[language]}
          fill
          sizes="(max-width: 640px) 100vw, 40vw"
          className="
            object-cover
            transition-transform duration-700
            motion-safe:hover:scale-[1.02]
            motion-reduce:transition-none
          "
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="
            absolute inset-0
            flex flex-col items-center
            justify-center gap-3
            text-secondary
          "
        >
          <ImageIcon
            size={30}
            strokeWidth={1}
            aria-hidden="true"
          />

          <span
            className="
              px-4 text-center
              font-mono text-[9px]
              uppercase tracking-widest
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
// ORGANIZATION ITEM
//
// LEFT  : Documentation
// RIGHT : Experience information
// ==========================================

function OrganizationItem({
  item,
}: {
  item: EditorialExperienceItem;
}) {
  const { language } = useLanguage();

  return (
    <article
      className="
        grid items-center
        gap-4
        sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]
        sm:gap-6
        lg:gap-10
      "
    >

      {/* ==================================
          LEFT — DOCUMENTATION PHOTO
          ================================== */}

      <OrganizationImage item={item} />

      {/* ==================================
          RIGHT — EXPERIENCE INFORMATION
          ================================== */}

      <div className="min-w-0">

        {/* PERIOD */}

        <p
          className="
            font-mono text-[10px]
            tracking-wide text-secondary
            sm:text-xs
          "
        >
          {item.period[language]}
        </p>

        {/* POSITION */}

        <h3
          className="
            mt-2 text-xl
            font-bold leading-tight
            tracking-tight
            sm:text-2xl
            lg:text-[clamp(1.25rem,2vw,1.75rem)]
          "
        >
          {item.role[language]}

          <span className="text-secondary">
            .
          </span>
        </h3>

        {/* ORGANIZATION */}

        <p
          className="
            mt-2 text-xs
            font-medium leading-relaxed
            sm:text-sm
          "
        >
          {item.company}
        </p>

        {/* DESCRIPTION */}

        <p
          className="
            mt-3 max-w-2xl
            text-xs leading-relaxed
            text-secondary
            sm:text-sm
          "
        >
          {item.description[language]}
        </p>

        {/* RESPONSIBILITIES */}

        {item.responsibilities[language].length > 0 && (
          <ul
            className="
              mt-3 space-y-1.5
            "
          >
            {item.responsibilities[language]
              .slice(0, 2)
              .map((responsibility, index) => (
                <li
                  key={`${item.id}-${index}`}
                  className="
                    flex items-start gap-2
                    text-[11px] leading-relaxed
                    text-secondary
                    sm:text-xs
                  "
                >
                  <span
                    className="
                      mt-1.5 size-1
                      shrink-0 rounded-full
                      bg-secondary
                    "
                  />

                  <span>
                    {responsibility}
                  </span>
                </li>
              ))}
          </ul>
        )}

      </div>

    </article>
  );
}

// ==========================================
// ORGANIZATIONAL EXPERIENCE PANEL
//
// Panel 01:
// - HIMASKOM Junior Staff
// - HIMASKOM Head of Division
//
// Panel 02:
// - BEMFT
// - KEMBO
// ==========================================

export default function OrganizationalExperience({
  panelIndex = 0,
}: {
  panelIndex?: number;
}) {
  const { language } = useLanguage();

  const startIndex =
    panelIndex * ITEMS_PER_PANEL;

  const items =
    organizationalExperienceItems.slice(
      startIndex,
      startIndex + ITEMS_PER_PANEL
    );

  const sectionLabel =
    language === "id"
      ? "04 / PENGALAMAN ORGANISASI"
      : "04 / ORGANIZATIONAL EXPERIENCE";

  return (
    <div className="w-full">
      <Container className="py-8 lg:py-0">

        {/* ==================================
            SECTION INDICATOR
            ================================== */}

        <div
          className="
            mb-5 flex items-center
            justify-between gap-4
            sm:mb-6
          "
        >

          <p
            className="
              font-mono text-[10px]
              tracking-widest
              text-secondary uppercase
              sm:text-xs
            "
          >
            {sectionLabel}
          </p>

          <span
            className="
              shrink-0 font-mono
              text-[10px] tabular-nums
              text-secondary
              sm:text-xs
            "
          >
            {String(panelIndex + 1).padStart(2, "0")}
            {" / "}
            {String(
              ORGANIZATIONAL_PANEL_COUNT
            ).padStart(2, "0")}
          </span>

        </div>

        {/* ==================================
            EXPERIENCE LIST
            ================================== */}

        <div className="flex flex-col">

          {items.map((item, index) => (
            <div
              key={item.id}
              className={
                index > 0
                  ? "mt-5 border-t border-border pt-5 lg:mt-6 lg:pt-6"
                  : ""
              }
            >
              <OrganizationItem item={item} />
            </div>
          ))}

        </div>

      </Container>
    </div>
  );
}
