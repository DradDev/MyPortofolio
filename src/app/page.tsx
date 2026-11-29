
"use client";

import Navbar from "@/components/layout/navbar";
import HeroSection from "@/components/sections/hero-section";
import AboutSection from "@/components/sections/about-section";
import Container from "@/components/ui/container";

import { useLanguage } from "@/providers/language-provider";

export default function Home() {
  const { dictionary } = useLanguage();

  return (
    <>
      {/* ======================================
          NAVBAR
          ====================================== */}

      <Navbar />

      <main>

        {/* ======================================
            HOME / HERO SECTION
            ====================================== */}

        <HeroSection />

        {/* ======================================
    ABOUT SECTION
    ====================================== */}

<AboutSection />

        {/* ======================================
            PROJECTS SECTION

            Akan diganti dengan ProjectsSection
            pada tahap 11.
            ====================================== */}

        <section
          id="projects"
          className="min-h-dvh border-t border-border"
        >
          <Container className="py-20 lg:py-28">
            <h2 className="text-4xl font-bold sm:text-5xl">
              {dictionary.navigation.projects}
            </h2>
          </Container>
        </section>

        {/* ======================================
            CONTACT SECTION

            Akan diganti dengan ContactSection
            pada tahap 12.
            ====================================== */}

        <section
          id="contact"
          className="min-h-dvh border-t border-border"
        >
          <Container className="py-20 lg:py-28">
            <h2 className="text-4xl font-bold sm:text-5xl">
              {dictionary.navigation.contact}
            </h2>
          </Container>
        </section>

      </main>
    </>
  );
}
