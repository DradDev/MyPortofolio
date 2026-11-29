
"use client";

import { useState } from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Code2,
  Layers,
  Braces,
  Network,
  Database,
  Box,
  Palette,
  PenTool,
  Users,
  CalendarDays,
  BarChart3,
  ClipboardList,
  Package,
  ShieldCheck,
  Plus,
  Minus,
  type LucideIcon,
} from "lucide-react";

import {
  capabilities,
  technologySkills,
  type SkillIconName,
  type SkillItem,
} from "@/data/skills";

import { useLanguage } from "@/providers/language-provider";

// ==========================================
// ICON MAPPING
// ==========================================

const skillIcons: Record<SkillIconName, LucideIcon> = {
  code: Code2,
  layers: Layers,
  braces: Braces,
  network: Network,
  database: Database,
  box: Box,
  palette: Palette,
  "pen-tool": PenTool,
  users: Users,
  calendar: CalendarDays,
  chart: BarChart3,
  clipboard: ClipboardList,
  package: Package,
  shield: ShieldCheck,
};

// ==========================================
// FLOATING SKILL ITEM
// ==========================================

function FloatingSkill({
  skill,
  index,
  reduceMotion,
}: {
  skill: SkillItem;
  index: number;
  reduceMotion: boolean;
}) {
  const Icon = skillIcons[skill.icon];

  const floatDistance = 4 + (index % 3) * 1.5;
  const floatDuration = 3.8 + (index % 4) * 0.4;
  const floatDelay = (index % 6) * 0.12;

  return (
    <motion.li
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      animate={
        reduceMotion
          ? { y: 0 }
          : { y: [0, -floatDistance, 0] }
      }
      transition={{
        y: {
          duration: floatDuration,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
          delay: floatDelay,
        },
        opacity: {
          duration: 0.45,
          delay: index * 0.04,
        },
      }}
      viewport={{
        once: true,
        amount: 0.5,
      }}
      whileHover={
        reduceMotion
          ? undefined
          : { scale: 1.04 }
      }
      className="
        flex min-h-14 items-center
        gap-3 px-3 py-3
        text-secondary
        transition-colors duration-200
        hover:text-foreground
        motion-reduce:transition-none
      "
    >
      <Icon
        size={24}
        strokeWidth={1.6}
        className="shrink-0"
        aria-hidden="true"
      />

      <span
        className="
          text-xs font-medium
          tracking-tight sm:text-sm
        "
      >
        {skill.name}
      </span>
    </motion.li>
  );
}

// ==========================================
// MAIN SKILLS SECTION
// ==========================================

export default function Skills() {
  const { language } = useLanguage();

  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion ?? false;

  // ========================================
  // ACCORDION STATE
  // ========================================

  const [activeCapability, setActiveCapability] =
    useState<string | null>(null);

  // ========================================
  // BILINGUAL CONTENT
  // ========================================

  const labels = {
    eyebrow:
      language === "id"
        ? "04 / KOMPETENSI"
        : "04 / SKILLS",

    capabilitiesTitle:
      language === "id"
        ? "Kapabilitas"
        : "Capabilities",

    capabilitiesDescription:
      language === "id"
        ? "Bidang kemampuan dan keahlian yang saya kembangkan melalui pengalaman profesional, proyek, dan kolaborasi."
        : "Areas of expertise developed through professional experience, projects, and collaboration.",

    technologiesTitle:
      language === "id"
        ? "Teknologi & Tools"
        : "Technologies & Tools",

    technologiesDescription:
      language === "id"
        ? "Teknologi dan tools yang digunakan dalam pengembangan solusi digital dan pekerjaan profesional."
        : "Technologies and tools used in building digital solutions and professional work.",
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-t border-border"
    >
      <div
        className="
          mx-auto w-full max-w-7xl
          px-5 py-16 sm:px-8
          sm:py-20 lg:px-12 lg:py-24
        "
      >
        {/* ======================================
            SECTION HEADER
            ====================================== */}

        <div className="mb-10 sm:mb-14">

          <p
            className="
              mb-4 font-mono text-[10px]
              tracking-widest text-secondary
              uppercase sm:text-xs
            "
          >
            {labels.eyebrow}
          </p>

          <h2
            id="skills-title"
            className="
              text-2xl font-semibold
              tracking-tight
              sm:text-3xl lg:text-4xl
            "
          >
            {labels.capabilitiesTitle}
            <span className="text-secondary">.</span>
          </h2>

          <p
            className="
              mt-3 max-w-lg
              text-xs leading-6
              text-secondary sm:text-sm
            "
          >
            {labels.capabilitiesDescription}
          </p>

        </div>

        {/* ======================================
            CAPABILITIES — EDITORIAL ACCORDION
            ====================================== */}

        <ol
          className="
            overflow-hidden
            border-y border-border
          "
        >
          {capabilities.map((capability) => {
            const isOpen =
              activeCapability === capability.id;

            return (
              <motion.li
                key={capability.id}
                layout={!reduceMotion}
                className="
                  grid grid-cols-[2.5rem_minmax(0,1fr)]
                  gap-x-3
                  border-b border-border
                  px-3
                  last:border-b-0
                  sm:grid-cols-[4rem_minmax(0,1fr)]
                  sm:gap-x-5
                  sm:px-5
                "
              >

                {/* ACCORDION HEADER */}

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`capability-${capability.id}`}
                  onClick={() =>
                    setActiveCapability(
                      isOpen ? null : capability.id
                    )
                  }
                  className="
                    col-span-2
                    grid w-full
                    grid-cols-[2.5rem_minmax(0,1fr)_1.5rem]
                    items-center gap-x-3
                    py-7 text-left
                    sm:grid-cols-[4rem_minmax(0,1fr)_2rem]
                    sm:gap-x-5
                    sm:py-9
                    lg:py-11
                    group
                  "
                >

                  {/* NUMBER */}

                  <span
                    className="
                      text-sm font-medium
                      tabular-nums
                      text-secondary
                      sm:text-base
                    "
                  >
                    {capability.index}
                  </span>

                  {/* TITLE */}

                  <span
                    className="
                      min-w-0
                      text-2xl font-medium
                      leading-tight tracking-tight
                      transition-colors duration-200
                      group-hover:text-secondary
                      sm:text-3xl
                      lg:text-4xl
                      xl:text-5xl
                    "
                  >
                    {capability.title[language]}
                  </span>

                  {/* TOGGLE ICON */}

                  <span
                    className="
                      flex items-center
                      justify-center
                      text-secondary
                      transition-transform
                      duration-300
                    "
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus
                        size={20}
                        strokeWidth={1.5}
                      />
                    ) : (
                      <Plus
                        size={20}
                        strokeWidth={1.5}
                      />
                    )}
                  </span>

                </button>

                {/* ACCORDION CONTENT */}

                <motion.div
                  id={`capability-${capability.id}`}
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  aria-hidden={!isOpen}
                  className="
                    col-start-2
                    min-w-0 overflow-hidden
                  "
                >
                  <p
                    className="
                      max-w-4xl
                      pb-7
                      text-xs leading-6
                      text-secondary
                      sm:pb-9
                      sm:text-sm
                      sm:leading-7
                    "
                  >
                    {capability.description[language]}
                  </p>
                </motion.div>

              </motion.li>
            );
          })}
        </ol>

        {/* ======================================
            TECHNOLOGIES & TOOLS
            FLOATING GRID — TEMPORARY
            ====================================== */}

        <div className="mt-16 sm:mt-20">

          <div className="mb-8">

            <h3
              className="
                text-xl font-semibold
                tracking-tight
                sm:text-2xl lg:text-3xl
              "
            >
              {labels.technologiesTitle}
              <span className="text-secondary">.</span>
            </h3>

            <p
              className="
                mt-3 max-w-lg
                text-xs leading-6
                text-secondary sm:text-sm
              "
            >
              {labels.technologiesDescription}
            </p>

          </div>

          {/* FLOATING GRID */}

          <div
            className="
              border-y border-border
              py-6 sm:py-8
            "
          >

            <ul
              className="
                grid grid-cols-2
                gap-x-3 gap-y-4
                sm:grid-cols-3
                lg:grid-cols-4
                xl:grid-cols-6
                sm:gap-x-5
                sm:gap-y-7
              "
            >
              {technologySkills.map((skill, index) => (
                <FloatingSkill
                  key={skill.id}
                  skill={skill}
                  index={index}
                  reduceMotion={reduceMotion}
                />
              ))}
            </ul>

          </div>

        </div>
      </div>
    </section>
  );
}
