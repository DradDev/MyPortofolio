
"use client";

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
  type LucideIcon,
} from "lucide-react";

import {
  technologySkills,
  operationalSkills,
  type SkillIconName,
  type SkillItem,
} from "@/data/skills";

import { useLanguage } from "@/providers/language-provider";

// ==========================================
// ICON MAPPING
//
// Logo resmi dapat ditambahkan kemudian.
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

  // Natural floating variation.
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
// OPERATIONAL SKILL ITEM
// ==========================================

function OperationalSkillItem({
  skill,
}: {
  skill: (typeof operationalSkills)[number];
}) {
  const { language } = useLanguage();

  return (
    <span
      className="
        border border-border
        px-3 py-2 text-xs
        text-secondary
        transition-colors duration-200
        hover:border-foreground/40
        hover:text-foreground
      "
    >
      {skill.name[language]}
    </span>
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
  // BILINGUAL CONTENT
  // ========================================

  const labels = {
    eyebrow:
      language === "id"
        ? "04 / KOMPETENSI"
        : "04 / SKILLS",

    title:
      language === "id"
        ? "Teknologi & Tools"
        : "Technologies & Tools",

    description:
      language === "id"
        ? "Teknologi dan tools yang digunakan dalam pengembangan solusi digital dan pekerjaan profesional."
        : "Technologies and tools used in building digital solutions and professional work.",

    operational:
      language === "id"
        ? "PROFESSIONAL & OPERASIONAL"
        : "PROFESSIONAL & OPERATIONAL",

    operationalDescription:
      language === "id"
        ? "Kemampuan koordinasi, pengelolaan, dan pelaksanaan pekerjaan."
        : "Coordination, management, and execution capabilities.",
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

        <div className="mb-10">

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
            {labels.title}
            <span className="text-secondary">.</span>
          </h2>

          <p
            className="
              mt-3 max-w-lg
              text-xs leading-6
              text-secondary sm:text-sm
            "
          >
            {labels.description}
          </p>

        </div>

        {/* ======================================
            FLOATING TECHNOLOGY GRID
            ====================================== */}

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

        {/* ======================================
            OPERATIONAL SKILLS
            ====================================== */}

        <div className="mt-10">

          <p
            className="
              font-mono text-[10px]
              tracking-widest text-secondary
              uppercase sm:text-xs
            "
          >
            {labels.operational}
          </p>

          <p
            className="
              mt-3 max-w-lg
              text-xs leading-6
              text-secondary sm:text-sm
            "
          >
            {labels.operationalDescription}
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {operationalSkills.map((skill) => (
              <OperationalSkillItem
                key={skill.id}
                skill={skill}
              />
            ))}
          </div>

        </div>

        {/* ======================================
            BOTTOM INDICATOR
            ====================================== */}

        <div
          className="
            mt-14 flex items-center
            justify-between border-t
            border-border pt-5
          "
        >
          <span
            className="
              font-mono text-[10px]
              tracking-widest text-secondary
              uppercase sm:text-xs
            "
          >
            SKILLS & EXPERTISE
          </span>

          <span
            className="
              font-mono text-[10px]
              text-secondary sm:text-xs
            "
          >
            04
          </span>
        </div>

      </div>
    </section>
  );
}
