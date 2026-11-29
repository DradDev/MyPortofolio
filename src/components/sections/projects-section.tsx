
"use client";

import Image from "next/image";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  Code2,
  Monitor,
} from "lucide-react";

import Container from "@/components/ui/container";

import { useLanguage } from "@/providers/language-provider";

import { projects } from "@/data/projects";

import type { Project } from "@/types/portfolio";

// ==========================================
// TYPES
// ==========================================

type ProjectLanguage = "en" | "id";

type ProjectSectionLabels = {
  eyebrow: string;
  title: string;
  description: string;
  project: string;
  role: string;
  technologies: string;
  screenshotPending: string;
  screenshotHint: string;
  emptyTitle: string;
  emptyDescription: string;
};

// ==========================================
// MAIN PROJECTS SECTION
// ==========================================

export default function ProjectsSection() {
  const { language } = useLanguage();

  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion ?? false;

  // ========================================
  // BILINGUAL CONTENT
  // ========================================

  const labels: ProjectSectionLabels = {
    eyebrow:
      language === "id"
        ? "05 / KARYA TERPILIH"
        : "05 / SELECTED WORKS",

    title:
      language === "id"
        ? "Proyek Pilihan"
        : "Selected Projects",

    description:
      language === "id"
        ? "Kumpulan karya dan solusi digital yang dikembangkan melalui pengalaman profesional, akademik, dan eksplorasi pribadi."
        : "A collection of digital works and solutions developed through professional experience, academic work, and personal exploration.",

    project:
      language === "id"
        ? "PROYEK"
        : "PROJECT",

    role:
      language === "id"
        ? "KONTRIBUSI"
        : "CONTRIBUTION",

    technologies:
      language === "id"
        ? "TEKNOLOGI & TOOLS"
        : "TECHNOLOGIES & TOOLS",

    screenshotPending:
      language === "id"
        ? "Screenshot belum ditambahkan"
        : "Screenshot not added yet",

    screenshotHint:
      language === "id"
        ? "Tambahkan path gambar di data/projects.ts"
        : "Add image path in data/projects.ts",

    emptyTitle:
      language === "id"
        ? "Belum ada proyek ditampilkan."
        : "No projects displayed yet.",

    emptyDescription:
      language === "id"
        ? "Tambahkan data proyek melalui src/data/projects.ts."
        : "Add project entries through src/data/projects.ts.",
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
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
            id="projects-title"
            className="
              text-3xl font-semibold
              tracking-tight
              sm:text-4xl
              lg:text-5xl
            "
          >
            {labels.title}
            <span className="text-secondary">.</span>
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

          {/* PROJECT COUNT */}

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
              {String(projects.length).padStart(2, "0")}{" "}
              {language === "id" ? "PROYEK" : "PROJECTS"}
            </span>
          </div>

        </div>

        {/* ======================================
            PROJECT GRID
            ====================================== */}

        {projects.length > 0 ? (

          <div
            className="
              grid grid-cols-1
              gap-x-8 gap-y-16
              md:grid-cols-12
              md:gap-x-8
              md:gap-y-24
              lg:gap-x-12
              lg:gap-y-28
            "
          >

            {projects.map((project, index) => (

              <ProjectItem
                key={project.id}
                project={project}
                index={index}
                total={projects.length}
                language={language}
                reduceMotion={reduceMotion}
                labels={labels}
              />

            ))}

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
              PROJECT INDEX / 00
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
                text-secondary sm:text-sm
              "
            >
              {labels.emptyDescription}
            </p>

          </div>

        )}

      </Container>
    </section>
  );
}

// ==========================================
// PROJECT ITEM
// ==========================================

function ProjectItem({
  project,
  index,
  total,
  language,
  reduceMotion,
  labels,
}: {
  project: Project;
  index: number;
  total: number;
  language: ProjectLanguage;
  reduceMotion: boolean;
  labels: ProjectSectionLabels;
}) {

  // ========================================
  // ASYMMETRICAL GRID CONFIGURATION
  // ========================================

  const isWide =
    index % 4 === 0 ||
    index % 4 === 3;

  const isLastSingle =
    total % 2 !== 0 &&
    index === total - 1;

  const columnClass = isLastSingle
    ? "md:col-span-8 md:col-start-3"
    : isWide
      ? "md:col-span-7"
      : "md:col-span-5";

  const offsetClass =
    project.layout === "offset"
      ? "md:mt-20"
      : "";

  const imageRatioClass =
    isWide || isLastSingle
      ? "aspect-[16/10]"
      : "aspect-[4/3]";

  // ========================================
  // PROJECT IMAGE
  // ========================================

  const hasImage =
    Boolean(project.image?.trim());

  const galleryImages =
    project.gallery?.filter(
      (image) => image.trim().length > 0
    ) ?? [];

  // ========================================
  // PROJECT LINKS
  // ========================================

  const availableLinks =
    project.links?.filter(
      (link) => link.url.trim().length > 0
    ) ?? [];

  return (

    <motion.article
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 24,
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
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              duration: 0.6,
              delay: (index % 2) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }
      }
      className={`
        group relative min-w-0
        ${columnClass}
        ${offsetClass}
      `}
    >

      {/* ======================================
          PROJECT METADATA
          ====================================== */}

      <div
        className="
          mb-3 flex items-center
          justify-between gap-3
        "
      >

        <span
          className="
            font-mono text-[10px]
            tracking-widest
            text-secondary uppercase
          "
        >
          {labels.project} /{" "}
          {String(index + 1).padStart(2, "0")}
        </span>

        {project.year && (
          <span
            className="
              font-mono text-[10px]
              tracking-wider
              text-secondary
            "
          >
            {project.year}
          </span>
        )}

      </div>

      {/* ======================================
          MAIN PROJECT IMAGE
          ====================================== */}

      <div
        className={`
          relative overflow-hidden
          border border-border
          bg-muted
          ${imageRatioClass}
        `}
      >

        {hasImage ? (

          <Image
            src={project.image!}
            alt={`${project.title} project preview`}
            fill
            sizes="
              (max-width: 768px) 100vw,
              (max-width: 1200px) 60vw,
              50vw
            "
            className="
              object-cover
              transition-transform
              duration-700
              ease-out
              group-hover:scale-[1.025]
            "
          />

        ) : (

          <div
            className="
              absolute inset-0
              flex flex-col
              items-center justify-center
              gap-3
              text-secondary
            "
          >

            <Monitor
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
              {labels.screenshotPending}
            </span>

            <span className="text-[10px]">
              {labels.screenshotHint}
            </span>

          </div>

        )}

      </div>

      {/* ======================================
          ADDITIONAL PROJECT GALLERY
          ====================================== */}

      {galleryImages.length > 0 && (

        <div
          className="
            mt-3 grid grid-cols-2
            gap-3
          "
        >

          {galleryImages.map(
            (image, imageIndex) => (

              <div
                key={`${project.id}-gallery-${imageIndex}`}
                className="
                  relative aspect-[16/10]
                  overflow-hidden
                  border border-border
                  bg-muted
                "
              >

                <Image
                  src={image}
                  alt={`${project.title} additional preview ${imageIndex + 1}`}
                  fill
                  sizes="
                    (max-width: 768px) 45vw,
                    25vw
                  "
                  className="
                    object-cover
                    transition-transform
                    duration-500
                    group-hover:scale-[1.015]
                  "
                />

              </div>

            )
          )}

        </div>

      )}

      {/* ======================================
          PROJECT INFORMATION
          ====================================== */}

      <div className="mt-6">

        {/* TITLE & CATEGORY */}

        <div
          className="
            flex flex-wrap
            items-start
            justify-between gap-3
          "
        >

          <h3
            className="
              text-xl font-semibold
              tracking-tight
              sm:text-2xl
              lg:text-3xl
            "
          >
            {project.title}
          </h3>

          <span
            className="
              border-b border-border
              pb-1
              text-[10px]
              text-secondary
            "
          >
            {project.category[language]}
          </span>

        </div>

        {/* DESCRIPTION */}

        <p
          className="
            mt-4 max-w-2xl
            text-xs leading-6
            text-secondary
            sm:text-sm sm:leading-7
          "
        >
          {project.description[language]}
        </p>

        {/* CONTRIBUTION */}

        {project.contribution && (

          <div
            className="
              mt-5 grid
              grid-cols-[5.5rem_minmax(0,1fr)]
              gap-3
            "
          >

            <span
              className="
                pt-0.5
                font-mono text-[9px]
                tracking-wider
                text-secondary uppercase
              "
            >
              {labels.role}
            </span>

            <p
              className="
                text-xs leading-6
                text-foreground
                sm:text-sm
              "
            >
              {project.contribution[language]}
            </p>

          </div>

        )}

      </div>

      {/* ======================================
          TECHNOLOGIES & TOOLS
          ====================================== */}

      {project.technologies.length > 0 && (

        <div className="mt-6">

          <p
            className="
              mb-3
              font-mono text-[9px]
              tracking-widest
              text-secondary uppercase
            "
          >
            {labels.technologies}
          </p>

          <div
            className="
              flex flex-wrap
              items-center gap-x-2
              gap-y-2
            "
          >

            {project.technologies.map(
              (technology, technologyIndex) => (

                <span
                  key={`${project.id}-${technology}`}
                  className="
                    text-[11px]
                    font-medium
                    text-secondary
                    sm:text-xs
                  "
                >
                  {technology}

                  {technologyIndex <
                    project.technologies.length - 1 && (
                    <span
                      className="ml-2 text-border"
                      aria-hidden="true"
                    >
                      /
                    </span>
                  )}

                </span>

              )
            )}

          </div>

        </div>

      )}

      {/* ======================================
          EXTERNAL PROJECT LINKS
          ====================================== */}

      {availableLinks.length > 0 && (

        <div
          className="
            mt-6 flex flex-wrap
            items-center gap-x-6
            gap-y-3 border-t
            border-border pt-5
          "
        >

          {availableLinks.map((link) => (

            <a
              key={`${project.id}-${link.platform}-${link.label}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} — ${project.title}`}
              className="
                inline-flex items-center
                gap-2
                text-xs font-medium
                text-foreground
                transition-colors
                duration-200
                hover:text-secondary
              "
            >

              {link.platform === "github" && (
                <Code2
                  size={14}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              )}

              <span>{link.label}</span>

              <ArrowUpRight
                size={13}
                strokeWidth={1.7}
                aria-hidden="true"
              />

            </a>

          ))}

        </div>

      )}

    </motion.article>
  );
}
