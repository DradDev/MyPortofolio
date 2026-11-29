
"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

import Container from "@/components/ui/container";

import {
  educationStories,
  type EducationStory,
} from "@/data/education";

import { useLanguage } from "@/providers/language-provider";

// ==========================================
// EDUCATION PHOTO
//
// Large visual documentation.
// ==========================================

function EducationPhoto({
  story,
}: {
  story: EducationStory;
}) {
  const { language } = useLanguage();

  const [failed, setFailed] = useState(false);

  const hasImage =
    story.image.trim() !== "" && !failed;

  const isGraduation =
    story.id === "graduation";

  return (
    <div
      className={`
        group relative w-full
        overflow-hidden
        border border-border
        bg-surface

        ${
          isGraduation
            ? "aspect-[4/3]"
            : "aspect-[16/10]"
        }

        md:aspect-auto
        md:h-[300px]

        lg:h-[clamp(160px,40dvh,360px)]
      `}
    >
      {hasImage ? (
        <Image
          src={story.image}
          alt={story.imageAlt[language]}
          fill
          sizes={
            isGraduation
              ? "(max-width: 767px) 90vw, 40vw"
              : "(max-width: 767px) 90vw, 60vw"
          }
          className={`
            object-cover
            transition-transform
            duration-700
            ease-out

            motion-safe:group-hover:scale-[1.035]
            motion-reduce:transition-none

            ${
              isGraduation
                ? "object-[center_35%]"
                : "object-center"
            }
          `}
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="
            absolute inset-0
            flex flex-col
            items-center justify-center
            gap-4 text-secondary
          "
        >
          <ImageIcon
            size={40}
            strokeWidth={1}
            aria-hidden="true"
          />

          <span
            className="
              px-4 text-center
              font-mono text-[10px]
              uppercase tracking-widest
            "
          >
            {story.imagePlaceholder[language]}
          </span>
        </div>
      )}

      {/* PHOTO INDEX */}

      <div
        aria-hidden="true"
        className="
          absolute bottom-0 left-0
          border-r border-t border-border
          bg-background
          px-3 py-2
          font-mono text-[10px]
          tracking-widest
          text-foreground
        "
      >
        / {story.index}
      </div>

    </div>
  );
}

// ==========================================
// EDUCATION DETAILS
//
// Information below each photograph.
// ==========================================

function EducationDetails({
  story,
}: {
  story: EducationStory;
}) {
  const { language } = useLanguage();

  return (
    <div className="min-w-0">

      {/* ==================================
          INDEX AND PERIOD
          ================================== */}

      <div
        className="
          flex items-center
          justify-between gap-4
          border-b border-border
          pb-3
        "
      >
        <span
          className="
            font-mono text-[10px]
            uppercase tracking-widest
            text-secondary
          "
        >
          {story.index} /{" "}
          {story.title[language]}
        </span>

        <span
          className="
            shrink-0
            font-mono text-[10px]
            tracking-wide
            text-secondary
            sm:text-xs
          "
        >
          {story.period}
        </span>
      </div>

      {/* ==================================
          CHAPTER TITLE
          ================================== */}

      <h3
        className="
          mt-4 text-2xl
          font-bold
          leading-tight
          tracking-tight
          sm:text-3xl
          lg:text-[clamp(1.5rem,2.2vw,2rem)]
        "
      >
        {story.title[language]}

        <span className="text-secondary">
          .
        </span>
      </h3>

      {/* ==================================
          QUALIFICATION
          ================================== */}

      <p
        className="
          mt-2
          text-sm font-semibold
          leading-relaxed
          sm:text-base
        "
      >
        {story.qualification[language]}
      </p>

      {/* INSTITUTION */}

      <p
        className="
          mt-1 text-sm
          text-secondary
        "
      >
        {story.institution}
      </p>

      {/* ==================================
          DESCRIPTION
          ================================== */}

      <p
        className="
          mt-3 max-w-xl
          text-xs leading-relaxed
          text-secondary
          sm:text-sm
        "
      >
        {story.description[language]}
      </p>

    </div>
  );
}

// ==========================================
// EDUCATION STORY
//
// Photo-first editorial composition.
// ==========================================

function EducationStoryItem({
  story,
}: {
  story: EducationStory;
}) {
  return (
    <article
      className="
        flex min-w-0
        flex-col
        gap-4
        sm:gap-5
      "
    >

      {/* DOCUMENTATION */}

      <EducationPhoto story={story} />

      {/* INFORMATION */}

      <EducationDetails story={story} />

    </article>
  );
}

// ==========================================
// EDUCATION PANEL
//
// Second panel within the unified
// horizontal About Section.
//
// No independent scroll controller.
// ==========================================

export default function Education() {
  const { language } = useLanguage();

  const headingId = useId();

  const content = {
    label:
      language === "id"
        ? "02 / PENDIDIKAN"
        : "02 / EDUCATION",

    title:
      language === "id"
        ? "Pendidikan"
        : "Education",

    description:
      language === "id"
        ? "Perjalanan akademik dan pencapaian pendidikan."
        : "An overview of my academic journey and achievements.",
  };

  return (
    <section
      aria-labelledby={headingId}
      className="w-full"
    >
      <Container
        className="
          py-10
          lg:py-3
        "
      >

        {/* ==================================
            EDUCATION HEADER
            ================================== */}

        <div
          className="
            mb-6
            grid gap-3

            md:grid-cols-2
            md:items-end

            lg:mb-7
          "
        >

          {/* TITLE */}

          <div>

            <p
              className="
                mb-2
                font-mono text-[10px]
                uppercase tracking-widest
                text-secondary
                sm:text-xs
              "
            >
              {content.label}
            </p>

            <h2
              id={headingId}
              className="
                text-4xl
                font-bold
                leading-tight
                tracking-tighter

                sm:text-5xl
              "
            >
              {content.title}

              <span className="text-secondary">
                .
              </span>
            </h2>

          </div>

          {/* INTRODUCTION */}

          <p
            className="
              max-w-xs
              text-sm
              leading-relaxed
              text-secondary

              md:justify-self-end
              md:text-right
            "
          >
            {content.description}
          </p>

        </div>

        {/* ==================================
            ASYMMETRIC EDUCATION GRID

            LEFT  : Academic Journey
            RIGHT : Graduation
            ================================== */}

        <div
          className="
            grid grid-cols-1
            gap-10

            md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]
            md:gap-6

            lg:gap-8
          "
        >
          {educationStories.map((story) => (
            <EducationStoryItem
              key={story.id}
              story={story}
            />
          ))}
        </div>

      </Container>
    </section>
  );
}
