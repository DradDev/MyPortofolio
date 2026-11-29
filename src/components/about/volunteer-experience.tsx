
"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

import Container from "@/components/ui/container";

import {
  volunteerExperienceItems,
  type EditorialExperienceItem,
} from "@/data/experience";

import { useLanguage } from "@/providers/language-provider";

// ==========================================
// VOLUNTEER PANEL CONFIGURATION
//
// Three experiences per horizontal panel.
// ==========================================

const ITEMS_PER_PANEL = 3;

export const VOLUNTEER_PANEL_COUNT = Math.ceil(
  volunteerExperienceItems.length / ITEMS_PER_PANEL
);

// ==========================================
// VOLUNTEER IMAGE
// ==========================================

function VolunteerImage({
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
        relative aspect-[16/9] w-full
        overflow-hidden
        border border-border
        bg-surface
        lg:aspect-auto
        lg:h-[clamp(100px,17vh,180px)]
      "
    >
      {hasImage ? (
        <Image
          src={item.image}
          alt={item.imageAlt[language]}
          fill
          sizes="(max-width: 640px) 100vw, 35vw"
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
            justify-center gap-2
            text-secondary
          "
        >
          <ImageIcon
            size={26}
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
// VOLUNTEER ITEM
//
// LEFT  : Documentation
// RIGHT : Experience information
// ==========================================

function VolunteerItem({
  item,
}: {
  item: EditorialExperienceItem;
}) {
  const { language } = useLanguage();

  return (
    <article
      className="
        grid items-center gap-4
        sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]
        sm:gap-6
        lg:gap-10
      "
    >

      {/* ==================================
          LEFT — DOCUMENTATION PHOTO
          ================================== */}

      <VolunteerImage item={item} />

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
            mt-1.5 text-lg
            font-bold leading-tight
            tracking-tight
            sm:text-xl
            lg:text-[clamp(1.125rem,1.7vw,1.5rem)]
          "
        >
          {item.role[language]}

          <span className="text-secondary">
            .
          </span>
        </h3>

        {/* EVENT NAME */}

        <p
          className="
            mt-1.5 text-xs
            font-medium leading-relaxed
            sm:text-sm
          "
        >
          {item.company}
        </p>

        {/* DESCRIPTION */}

        <p
          className="
            mt-2 max-w-2xl
            text-xs leading-relaxed
            text-secondary
            sm:text-sm
          "
        >
          {item.description[language]}
        </p>

      </div>

    </article>
  );
}

// ==========================================
// VOLUNTEER EXPERIENCE PANEL
//
// Panel 01:
// - TheBFF 2026
// - TheBFF 2025
// - Semarang X Beauty 2024
// ==========================================

export default function VolunteerExperience({
  panelIndex = 0,
}: {
  panelIndex?: number;
}) {
  const { language } = useLanguage();

  const startIndex =
    panelIndex * ITEMS_PER_PANEL;

  const items =
    volunteerExperienceItems.slice(
      startIndex,
      startIndex + ITEMS_PER_PANEL
    );

  const sectionLabel =
    language === "id"
      ? "05 / PENGALAMAN VOLUNTEER"
      : "05 / VOLUNTEER EXPERIENCE";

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
              VOLUNTEER_PANEL_COUNT
            ).padStart(2, "0")}
          </span>

        </div>

        {/* ==================================
            VOLUNTEER EXPERIENCE LIST
            ================================== */}

        <div className="flex flex-col">

          {items.map((item, index) => (
            <div
              key={item.id}
              className={
                index > 0
                  ? "mt-4 border-t border-border pt-4 lg:mt-5 lg:pt-5"
                  : ""
              }
            >
              <VolunteerItem item={item} />
            </div>
          ))}

        </div>

      </Container>

    </div>
  );
}
