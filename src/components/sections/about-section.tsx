
"use client";

import { useRef, type ReactNode } from "react";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "motion/react";

import Container from "@/components/ui/container";

import Biography from "@/components/about/biography";
import Education from "@/components/about/education";
import { ExperiencePanel } from "@/components/about/experience";

import OrganizationalExperience, {
  ORGANIZATIONAL_PANEL_COUNT,
} from "@/components/about/organizational-experience";

import VolunteerExperience, {
  VOLUNTEER_PANEL_COUNT,
} from "@/components/about/volunteer-experience";

import Skills from "@/components/about/skills";

import { experienceItems } from "@/data/experience";
import { useLanguage } from "@/providers/language-provider";

// ==========================================
// PANEL TYPE
// ==========================================

type AboutPanel = {
  id: string;
  content: ReactNode;
};

// ==========================================
// DESKTOP PANEL TRANSITION
// ==========================================

function DesktopPanel({
  children,
  index,
  count,
  progress,
}: {
  children: ReactNode;
  index: number;
  count: number;
  progress: MotionValue<number>;
}) {
  const step = 1 / Math.max(count - 1, 1);

  const center = index * step;

  const range = [
    center - step,
    center,
    center + step,
  ];

  // SOFT FADE

  const opacity = useTransform(
    progress,
    range,
    [0.78, 1, 0.78]
  );

  // SUBTLE PARALLAX

  const x = useTransform(
    progress,
    range,
    [18, 0, -18]
  );

  // SOFT SCALE

  const scale = useTransform(
    progress,
    range,
    [0.985, 1, 0.985]
  );

  return (
    <div
      style={{
        width: `${100 / count}%`,
      }}
      className="
        flex h-full min-h-0 shrink-0
        flex-col overflow-x-hidden
        overflow-y-auto py-5
      "
    >
      <motion.div
        style={{
          opacity,
          x,
          scale,
        }}
        className="
          my-auto w-full shrink-0
        "
      >
        {children}
      </motion.div>
    </div>
  );
}

// ==========================================
// DESKTOP HORIZONTAL JOURNEY
// ==========================================

function DesktopJourney({
  panels,
}: {
  panels: AboutPanel[];
}) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const count = panels.length;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 64px", "end end"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [
      "0%",
      `-${((count - 1) / count) * 100}%`,
    ]
  );

  return (
    <div
      ref={sectionRef}
      className="hidden lg:block"
      style={{
        height: `${count * 100}dvh`,
      }}
    >
      <div
        className="
          sticky top-16
          h-[calc(100dvh-4rem)]
          overflow-hidden
        "
      >
        <motion.div
          style={{
            x,
            width: `${count * 100}%`,
          }}
          className="
            flex h-full
            will-change-transform
          "
        >
          {panels.map((panel, index) => (
            <DesktopPanel
              key={panel.id}
              index={index}
              count={count}
              progress={scrollYProgress}
            >
              {panel.content}
            </DesktopPanel>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// ==========================================
// UNIFIED ABOUT SECTION
// ==========================================

export default function AboutSection() {
  const { language } = useLanguage();

  const reduceMotion =
    useReducedMotion() ?? false;

  // ========================================
  // PANEL CONFIGURATION
  //
  // 1 Biography
  // 1 Education
  // 3 Professional Experience
  // 2 Organizational Experience
  // 1 Volunteer Experience
  //
  // TOTAL: 8 PANELS
  // ========================================

  const panels: AboutPanel[] = [
    {
      id: "biography",
      content: (
        <Container className="py-16 lg:py-0">
          <Biography />
        </Container>
      ),
    },

    {
      id: "education",
      content: <Education />,
    },

    // PROFESSIONAL EXPERIENCE

    ...experienceItems.map((item) => ({
      id: item.id,

      content: (
        <ExperiencePanel item={item} />
      ),
    })),

    // ORGANIZATIONAL EXPERIENCE

    ...Array.from(
      { length: ORGANIZATIONAL_PANEL_COUNT },
      (_, index) => ({
        id: `organization-${index}`,

        content: (
          <OrganizationalExperience
            panelIndex={index}
          />
        ),
      })
    ),

    // VOLUNTEER EXPERIENCE

    ...Array.from(
      { length: VOLUNTEER_PANEL_COUNT },
      (_, index) => ({
        id: `volunteer-${index}`,

        content: (
          <VolunteerExperience
            panelIndex={index}
          />
        ),
      })
    ),
  ];

  return (
    <>
      <section
        id="about"
        aria-label={
          language === "id"
            ? "Tentang saya dan pengalaman"
            : "About and experience journey"
        }
        className="scroll-mt-16"
      >

        {/* ==================================
            REDUCED MOTION
            NORMAL VERTICAL LAYOUT
            ================================== */}

        {reduceMotion ? (
          <div className="space-y-20 py-20">
            {panels.map((panel) => (
              <div key={panel.id}>
                {panel.content}
              </div>
            ))}
          </div>
        ) : (
          <>

            {/* ==================================
                DESKTOP
                HORIZONTAL SCROLL
                ================================== */}

            <DesktopJourney panels={panels} />

            {/* ==================================
                MOBILE
                NATIVE HORIZONTAL SWIPE
                ================================== */}

            <div
              className="
                flex snap-x snap-mandatory
                overflow-x-auto
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
                lg:hidden
              "
            >
              {panels.map((panel) => (
                <div
                  key={panel.id}
                  className="
                    flex min-h-[calc(100dvh-4rem)]
                    w-screen shrink-0
                    snap-start items-center
                  "
                >
                  {panel.content}
                </div>
              ))}
            </div>

          </>
        )}
      </section>

      {/* ======================================
          SKILLS
          NORMAL VERTICAL SCROLL
          ====================================== */}

      <Skills />
    </>
  );
}
