
"use client";

import { useState } from "react";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

import {
  Plus,
  Minus,
} from "lucide-react";

import type { IconType } from "react-icons";

import {
  SiPhp,
  SiPython,
  SiGo,
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiNextdotjs,
  SiLaravel,
  SiTypescript,
  SiFigma,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiLinux,
} from "react-icons/si";

import {
  capabilities,
  technologySkills,
  type SkillIconName,
  type SkillItem,
} from "@/data/skills";

import { useLanguage } from "@/providers/language-provider";

// ==========================================
// TECHNOLOGY ICON MAPPING
//
// Logo menggunakan React Icons.
// Tidak membutuhkan file SVG atau CDN.
// ==========================================

const skillIcons: Record<
  SkillIconName,
  {
    icon: IconType;
    color: string;
  }
> = {
  php: {
    icon: SiPhp,
    color: "#777BB4",
  },

  python: {
    icon: SiPython,
    color: "#3776AB",
  },

  go: {
    icon: SiGo,
    color: "#00ADD8",
  },

  react: {
    icon: SiReact,
    color: "#149ECA",
  },

  javascript: {
    icon: SiJavascript,
    color: "#D6B600",
  },

  tailwindcss: {
    icon: SiTailwindcss,
    color: "#06B6D4",
  },

  nextjs: {
    icon: SiNextdotjs,
    color: "currentColor",
  },

  laravel: {
    icon: SiLaravel,
    color: "#FF2D20",
  },

  typescript: {
    icon: SiTypescript,
    color: "#3178C6",
  },

  figma: {
    icon: SiFigma,
    color: "#A259FF",
  },

  mysql: {
    icon: SiMysql,
    color: "#4479A1",
  },

  mongodb: {
    icon: SiMongodb,
    color: "#47A248",
  },

  postgresql: {
    icon: SiPostgresql,
    color: "#336791",
  },

  docker: {
    icon: SiDocker,
    color: "#2496ED",
  },

  linux: {
    icon: SiLinux,
    color: "currentColor",
  },
};

// ==========================================
// FLOATING SKILL ITEM
//
// Logo dan nama teknologi sejajar.
// ==========================================

function FloatingSkill({
  skill,
}: {
  skill: SkillItem;
}) {
  const logo = skillIcons[skill.icon];

  // Fallback agar nama teknologi tetap muncul
  // apabila mapping logo belum tersedia.

  const Icon = logo?.icon;

  return (
    <li
      className="
        flex min-h-16 w-44 shrink-0
        items-center justify-center
        gap-3 px-3 py-3
      "
    >

      {/* TECHNOLOGY LOGO */}

      {Icon && (
        <Icon
          color={logo.color}
          aria-hidden="true"
          className="
            size-7 shrink-0
            text-foreground
            sm:size-8
          "
        />
      )}

      {/* TECHNOLOGY NAME */}

      <span
        className="
          whitespace-nowrap
          text-sm font-medium
          tracking-tight
          text-secondary
        "
      >
        {skill.name}
      </span>

    </li>
  );
}

// ==========================================
// TECHNOLOGY MARQUEE ROW
//
// Infinite horizontal scrolling.
// Menggunakan Motion React tanpa styled-jsx.
// ==========================================

function TechnologyRow({
  skills,
  reverse = false,
  paused,
  reduceMotion,
  label,
}: {
  skills: SkillItem[];
  reverse?: boolean;
  paused: boolean;
  reduceMotion: boolean;
  label: string;
}) {

  // ========================================
  // ANIMATION STATE
  // ========================================

  const [hovered, setHovered] =
    useState(false);

  const progress = useMotionValue(0);

  // ========================================
  // ANIMATION SPEED
  //
  // 5000 = 5 detik per item.
  // Naikkan angka agar lebih lambat.
  // ========================================

  const duration =
    Math.max(skills.length, 1) * 5000;

  // ========================================
  // MOVEMENT DIRECTION
  // ========================================

  const x = useTransform(
    progress,
    [0, 1],
    reverse
      ? ["-50%", "0%"]
      : ["0%", "-50%"]
  );

  // ========================================
  // INFINITE ANIMATION
  // ========================================

  useAnimationFrame((_time, delta) => {
    if (
      paused ||
      hovered ||
      reduceMotion
    ) {
      return;
    }

    const nextProgress =
      (
        progress.get() +
        Math.min(delta, 64) / duration
      ) % 1;

    progress.set(nextProgress);
  });

  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={
        reduceMotion ? 0 : undefined
      }
      className={
        reduceMotion
          ? "min-w-0 overflow-x-auto"
          : "min-w-0 overflow-hidden motion-reduce:overflow-x-auto"
      }
      onMouseEnter={() =>
        setHovered(true)
      }
      onMouseLeave={() =>
        setHovered(false)
      }
    >

      <motion.div
        style={{
          x: reduceMotion ? 0 : x,
        }}
        className="
          flex w-max
          motion-reduce:transform-none!
        "
      >

        {/* ==================================
            ORIGINAL TECHNOLOGIES
            ================================== */}

        <ul
          className="
            flex shrink-0 items-center
          "
        >
          {skills.map((skill) => (
            <FloatingSkill
              key={skill.id}
              skill={skill}
            />
          ))}
        </ul>

        {/* ==================================
            DUPLICATE TECHNOLOGIES

            Digunakan untuk seamless loop.
            Tidak dibaca ulang screen reader.
            ================================== */}

        {!reduceMotion && (
          <ul
            aria-hidden="true"
            className="
              flex shrink-0 items-center
              motion-reduce:hidden
            "
          >
            {skills.map((skill) => (
              <FloatingSkill
                key={skill.id}
                skill={skill}
              />
            ))}
          </ul>
        )}

      </motion.div>

    </div>
  );
}

// ==========================================
// MAIN SKILLS SECTION
// ==========================================

export default function Skills() {
  const { language } = useLanguage();

  const reduceMotion =
    useReducedMotion() ?? false;

  // ========================================
  // ACCORDION STATE
  // ========================================

  const [
    activeCapability,
    setActiveCapability,
  ] = useState<string | null>(null);

  // ========================================
  // MARQUEE STATE
  // ========================================

  const paused = false;

  // ========================================
  // BILINGUAL CONTENT
  // ========================================

  const labels = {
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
        ? "Teknologi & Perangkat"
        : "Technologies & Tools",

    technologiesDescription:
      language === "id"
        ? "Teknologi dan perangkat yang digunakan dalam pengembangan solusi digital dan pekerjaan profesional."
        : "Technologies and tools used in building digital solutions and professional work.",

    pause:
      language === "id"
        ? "Jeda animasi"
        : "Pause animation",

    resume:
      language === "id"
        ? "Lanjutkan animasi"
        : "Resume animation",

    firstRow:
      language === "id"
        ? "Teknologi baris pertama"
        : "Technologies first row",

    secondRow:
      language === "id"
        ? "Teknologi baris kedua"
        : "Technologies second row",
  };

  // ========================================
  // SPLIT TECHNOLOGIES INTO TWO ROWS
  // ========================================

  const midpoint = Math.ceil(
    technologySkills.length / 2
  );

  const firstRow =
    technologySkills.slice(0, midpoint);

  const secondRow =
    technologySkills.slice(midpoint);

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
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

          <h2
            id="skills-title"
            className="
              text-2xl font-semibold
              tracking-tight
              sm:text-3xl lg:text-4xl
            "
          >
            {labels.capabilitiesTitle}
            <span className="text-secondary">
              .
            </span>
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
                      isOpen
                        ? null
                        : capability.id
                    )
                  }
                  className="
                    group col-span-2
                    grid w-full
                    grid-cols-[2.5rem_minmax(0,1fr)_1.5rem]
                    items-center gap-x-3
                    py-7 text-left
                    sm:grid-cols-[4rem_minmax(0,1fr)_2rem]
                    sm:gap-x-5
                    sm:py-9 lg:py-11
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

                  {/* CAPABILITY TITLE */}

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
                    duration: reduceMotion
                      ? 0
                      : 0.3,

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
                      max-w-4xl pb-7
                      text-xs leading-6
                      text-secondary
                      sm:pb-9 sm:text-sm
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
            ====================================== */}

        <div className="mt-16 sm:mt-20">

          {/* SECTION HEADER */}

          <div
            className="
              mb-8 flex items-start
              justify-between gap-4
            "
          >
            <div>

              <h3
                className="
                  text-xl font-semibold
                  tracking-tight
                  sm:text-2xl lg:text-3xl
                "
              >
                {labels.technologiesTitle}
                <span className="text-secondary">
                  .
                </span>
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

            {/* PAUSE / RESUME BUTTON */}


          </div>

          {/* ======================================
              TWO ROWS INFINITE MARQUEE

              Baris pertama bergerak ke kiri.
              Baris kedua bergerak ke kanan.
              ====================================== */}

          <div className="space-y-3 sm:space-y-5">

            {/* FIRST ROW */}

            <TechnologyRow
              skills={firstRow}
              paused={paused}
              reduceMotion={reduceMotion}
              label={labels.firstRow}
            />

            {/* SECOND ROW */}

            <TechnologyRow
              skills={secondRow}
              reverse
              paused={paused}
              reduceMotion={reduceMotion}
              label={labels.secondRow}
            />

          </div>

        </div>

      </div>
    </section>
  );
}
