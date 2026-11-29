
"use client";

import { useRef } from "react";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

import Container from "@/components/ui/container";

import Biography from "@/components/about/biography";
import Education from "@/components/about/education";

import {
  ExperiencePanel,
} from "@/components/about/experience";

import OrganizationalExperience, {
  ORGANIZATIONAL_PANEL_COUNT,
} from "@/components/about/organizational-experience";

import VolunteerExperience, {
  VOLUNTEER_PANEL_COUNT,
} from "@/components/about/volunteer-experience";

import { experienceItems } from "@/data/experience";

import Skills from "@/components/about/skills";

// ==========================================
// DYNAMIC PANEL CONFIGURATION
// ==========================================

// 2 — Biography & Education
// 3 — Professional Experience
// 2 — Organizational Experience
// 1 — Volunteer Experience

const PANEL_COUNT =
  2 +
  experienceItems.length +
  ORGANIZATIONAL_PANEL_COUNT +
  VOLUNTEER_PANEL_COUNT;

// ==========================================
// ORGANIZATIONAL PANEL INDEXES
// ==========================================

const organizationalPanels = Array.from(
  { length: ORGANIZATIONAL_PANEL_COUNT },
  (_, index) => index
);

// ==========================================
// VOLUNTEER PANEL INDEXES
// ==========================================

const volunteerPanels = Array.from(
  { length: VOLUNTEER_PANEL_COUNT },
  (_, index) => index
);

// ==========================================
// UNIFIED ABOUT SECTION
// ==========================================

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const shouldReduceMotion = useReducedMotion();

  const reduceMotion = shouldReduceMotion ?? false;

  const panelWidth = `${100 / PANEL_COUNT}%`;

  // ========================================
  // MAIN SCROLL CONTROLLER
  // ========================================

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [
      "0%",
      `-${((PANEL_COUNT - 1) / PANEL_COUNT) * 100}%`,
    ]
  );

  return (
    <>
      <section
        id="about"
        aria-label="About and experience journey"
        className="scroll-mt-16"
      >

        {/* ======================================
            REDUCED MOTION FALLBACK
            NORMAL VERTICAL LAYOUT
            ====================================== */}

        {reduceMotion ? (

          <div className="space-y-20 py-20">

            {/* BIOGRAPHY */}

            <Container>
              <Biography />
            </Container>

            {/* EDUCATION */}

            <Education />

            {/* PROFESSIONAL EXPERIENCE */}

            {experienceItems.map((item, index) => (
              <ExperiencePanel
                key={item.id}
                item={item}
                position={index}
                total={experienceItems.length}
              />
            ))}

            {/* ORGANIZATIONAL EXPERIENCE */}

            {organizationalPanels.map((panelIndex) => (
              <OrganizationalExperience
                key={`organization-${panelIndex}`}
                panelIndex={panelIndex}
              />
            ))}

            {/* VOLUNTEER EXPERIENCE */}

            {volunteerPanels.map((panelIndex) => (
              <VolunteerExperience
                key={`volunteer-${panelIndex}`}
                panelIndex={panelIndex}
              />
            ))}

          </div>

        ) : (

          <>

            {/* ==================================
                DESKTOP
                VERTICAL SCROLL
                TO HORIZONTAL MOVEMENT
                ================================== */}

            <div
              ref={sectionRef}
              className="hidden lg:block"
              style={{
                height: `${PANEL_COUNT * 100}dvh`,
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
                    width: `${PANEL_COUNT * 100}%`,
                  }}
                  className="
                    flex h-full
                    will-change-transform
                  "
                >

                  {/* ==================================
                      PANEL 01 — BIOGRAPHY
                      ================================== */}

                  <div
                    style={{ width: panelWidth }}
                    className="
                      flex h-full shrink-0
                      items-center
                      border-r border-border
                    "
                  >
                    <Container className="w-full">
                      <Biography />
                    </Container>
                  </div>

                  {/* ==================================
                      PANEL 02 — EDUCATION
                      ================================== */}

                  <div
                    style={{ width: panelWidth }}
                    className="
                      flex h-full shrink-0
                      items-center
                      border-r border-border
                    "
                  >
                    <Education />
                  </div>

                  {/* ==================================
                      PROFESSIONAL EXPERIENCE
                      ONE EXPERIENCE PER PANEL
                      ================================== */}

                  {experienceItems.map((item, index) => (
                    <div
                      key={item.id}
                      style={{ width: panelWidth }}
                      className="
                        flex h-full shrink-0
                        items-center
                        border-r border-border
                      "
                    >
                      <ExperiencePanel
                        item={item}
                        position={index}
                        total={experienceItems.length}
                      />
                    </div>
                  ))}

                  {/* ==================================
                      ORGANIZATIONAL EXPERIENCE
                      TWO EXPERIENCES PER PANEL
                      ================================== */}

                  {organizationalPanels.map((panelIndex) => (
                    <div
                      key={`organization-${panelIndex}`}
                      style={{ width: panelWidth }}
                      className="
                        flex h-full min-h-0 shrink-0
                        flex-col overflow-y-auto
                        border-r border-border
                        py-5
                      "
                    >
                      <div className="my-auto w-full shrink-0">
                        <OrganizationalExperience
                          panelIndex={panelIndex}
                        />
                      </div>
                    </div>
                  ))}

                  {/* ==================================
                      VOLUNTEER EXPERIENCE
                      THREE EXPERIENCES PER PANEL
                      ================================== */}

                  {volunteerPanels.map((panelIndex) => (
                    <div
                      key={`volunteer-${panelIndex}`}
                      style={{ width: panelWidth }}
                      className={`
                        flex h-full min-h-0 shrink-0
                        flex-col overflow-y-auto
                        py-5
                        ${
                          panelIndex <
                          VOLUNTEER_PANEL_COUNT - 1
                            ? "border-r border-border"
                            : ""
                        }
                      `}
                    >
                      <div className="my-auto w-full shrink-0">
                        <VolunteerExperience
                          panelIndex={panelIndex}
                        />
                      </div>
                    </div>
                  ))}

                </motion.div>
              </div>
            </div>

            {/* ==================================
                MOBILE — TOUCH SWIPE
                NO VISIBLE SCROLLBAR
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

              {/* BIOGRAPHY */}

              <div
                className="
                  flex min-h-[calc(100dvh-4rem)]
                  w-screen shrink-0 snap-start
                  items-center border-r border-border
                "
              >
                <Container className="py-16">
                  <Biography />
                </Container>
              </div>

              {/* EDUCATION */}

              <div
                className="
                  flex min-h-[calc(100dvh-4rem)]
                  w-screen shrink-0 snap-start
                  items-center border-r border-border
                "
              >
                <Education />
              </div>

              {/* PROFESSIONAL EXPERIENCE */}

              {experienceItems.map((item, index) => (
                <div
                  key={item.id}
                  className="
                    flex min-h-[calc(100dvh-4rem)]
                    w-screen shrink-0 snap-start
                    items-center
                    border-r border-border
                  "
                >
                  <ExperiencePanel
                    item={item}
                    position={index}
                    total={experienceItems.length}
                  />
                </div>
              ))}

              {/* ORGANIZATIONAL EXPERIENCE */}

              {organizationalPanels.map((panelIndex) => (
                <div
                  key={`organization-${panelIndex}`}
                  className="
                    flex min-h-[calc(100dvh-4rem)]
                    w-screen shrink-0 snap-start
                    items-center
                    border-r border-border
                  "
                >
                  <OrganizationalExperience
                    panelIndex={panelIndex}
                  />
                </div>
              ))}

              {/* VOLUNTEER EXPERIENCE */}

              {volunteerPanels.map((panelIndex) => (
                <div
                  key={`volunteer-${panelIndex}`}
                  className={`
                    flex min-h-[calc(100dvh-4rem)]
                    w-screen shrink-0 snap-start
                    items-center
                    ${
                      panelIndex <
                      VOLUNTEER_PANEL_COUNT - 1
                        ? "border-r border-border"
                        : ""
                    }
                  `}
                >
                  <VolunteerExperience
                    panelIndex={panelIndex}
                  />
                </div>
              ))}

            </div>

          </>
        )}

      </section>

      {/* ======================================
          SKILLS — NORMAL VERTICAL SCROLL
          ====================================== */}

      <Skills />

    </>
  );
}
