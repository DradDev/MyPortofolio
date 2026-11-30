
"use client";

import { useId } from "react";

import { biographyContent } from "@/data/about";
import { useLanguage } from "@/providers/language-provider";

export default function Biography() {
  const { language } = useLanguage();

  const headingId = useId();

  const paragraphs =
    biographyContent.paragraphs[language];

  return (
    <div
      aria-labelledby={headingId}
      className="
        grid w-full gap-8
        lg:grid-cols-[0.8fr_1.2fr]
        lg:gap-16
      "
    >

      {/* ======================================
          BIOGRAPHY HEADING
          ====================================== */}

      <div>
        <h2
          id={headingId}
          className="
            text-4xl font-bold
            tracking-tight sm:text-5xl
          "
        >
          {biographyContent.title[language]}
          <span className="text-secondary">.</span>
        </h2>
      </div>

      {/* ======================================
          BIOGRAPHY DESCRIPTION
          ====================================== */}

      <div className="max-w-2xl space-y-6">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="
              text-base leading-relaxed
              text-secondary sm:text-lg
            "
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
