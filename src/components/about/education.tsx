
"use client";

import { useState } from "react";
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
// Foto dapat ditambahkan nanti.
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

  return (
    <div
      className="
        relative aspect-[5/4] w-full
        shrink-0 overflow-hidden
        border border-border bg-surface
      "
    >
      {hasImage ? (
        <Image
          src={story.image}
          alt={story.imageAlt[language]}
          fill
          sizes="(max-width: 768px) 90vw, 40vw"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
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
              px-4 text-center font-mono
              text-[10px] tracking-widest uppercase
            "
          >
            {story.imagePlaceholder[language]}
          </span>
        </div>
      )}
    </div>
  );
}

// ==========================================
// EDUCATION DETAILS
// ==========================================

function EducationDetails({
  story,
}: {
  story: EducationStory;
}) {
  const { language } = useLanguage();

  return (
    <div className="min-w-0">
      <p
        className="
          mb-4 font-mono text-xs
          tracking-widest text-secondary
        "
      >
        {story.index} / {story.period}
      </p>

      <h3
        className="
          text-2xl font-bold
          leading-tight tracking-tight
          sm:text-3xl
        "
      >
        {story.title[language]}
        <span className="text-secondary">.</span>
      </h3>

      <p className="mt-4 text-sm font-medium sm:text-base">
        {story.qualification[language]}
      </p>

      <p className="mt-2 text-sm text-secondary">
        {story.institution}
      </p>

      <p
        className="
          mt-5 text-sm leading-relaxed
          text-secondary sm:text-base
        "
      >
        {story.description[language]}
      </p>
    </div>
  );
}

// ==========================================
// EDUCATION PANEL
//
// Panel kedua dalam Unified About Section.
// Tidak memiliki scroll controller sendiri.
// ==========================================

export default function Education() {
  const { language } = useLanguage();

  return (
    <div
      id="education"
      aria-labelledby="education-title"
      className="w-full"
    >
      <Container className="py-8 lg:py-0">

        {/* ======================================
            PANEL HEADER
            ====================================== */}

        <div
          className="
            mb-10 grid gap-4
            sm:grid-cols-2 sm:items-end
            lg:mb-12
          "
        >
          <div>
            <p
              className="
                mb-4 font-mono text-xs
                tracking-widest text-secondary
                uppercase
              "
            >
              02 / {language === "id"
                ? "PENDIDIKAN"
                : "EDUCATION"}
            </p>

            <h2
              id="education-title"
              className="
                text-4xl font-bold
                tracking-tighter sm:text-5xl
              "
            >
              {language === "id"
                ? "Pendidikan"
                : "Education"}
              <span className="text-secondary">.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-secondary">
            {language === "id"
              ? "Perjalanan akademik dan pencapaian pendidikan."
              : "An overview of my academic journey and achievements."}
          </p>
        </div>

        {/* ======================================
            EDUCATION CONTENT
            ====================================== */}

        <div
          className="
            grid gap-8
            md:grid-cols-2
            lg:gap-10
          "
        >
          {educationStories.map((story) => (
            <article
              key={story.id}
              className="
                grid min-w-0 gap-5
                sm:grid-cols-[0.85fr_1.15fr]
                sm:items-center
                sm:gap-6
              "
            >
              {/* PHOTO */}

              <EducationPhoto story={story} />

              {/* DETAILS */}

              <EducationDetails story={story} />
            </article>
          ))}
        </div>

      </Container>
    </div>
  );
}
