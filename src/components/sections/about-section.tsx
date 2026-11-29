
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

import { experienceItems } from "@/data/experience";

import Skills from "@/components/about/skills";

// ==========================================
// DYNAMIC PANEL CONFIGURATION
// ==========================================

// Biography + Education + All Experiences

const PANEL_COUNT = 2 + experienceItems.length;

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
        aria-label="About and professional journey"
        className="scroll-mt-16"
      >

        {/* ======================================
            REDUCED MOTION FALLBACK
            ====================================== */}

        {reduceMotion ? (

          <div className="space-y-20 py-20">
            <Container>
              <Biography />
            </Container>

            <Education />

            {experienceItems.map((item, index) => (
              <ExperiencePanel
                key={item.id}
                item={item}
                position={index}
                total={experienceItems.length}
              />
            ))}
          </div>

        ) : (

          <>

            {/* ==================================
                DESKTOP — VERTICAL SCROLL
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

                  {/* PANEL 01 — BIOGRAPHY */}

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

                  {/* PANEL 02 — EDUCATION */}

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

                  {/* PANEL 03+ — EXPERIENCES */}

                  {experienceItems.map((item, index) => (
                    <div
                      key={item.id}
                      style={{ width: panelWidth }}
                      className="
                        flex h-full shrink-0
                        items-center
                      "
                    >
                      <ExperiencePanel
                        item={item}
                        position={index}
                        total={experienceItems.length}
                      />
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

              {/* EXPERIENCE PANELS */}

              {experienceItems.map((item, index) => (
                <div
                  key={item.id}
                  className="
                    flex min-h-[calc(100dvh-4rem)]
                    w-screen shrink-0 snap-start
                    items-center
                  "
                >
                  <ExperiencePanel
                    item={item}
                    position={index}
                    total={experienceItems.length}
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
