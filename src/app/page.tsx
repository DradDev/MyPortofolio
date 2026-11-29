
"use client";

import Navbar from "@/components/layout/navbar";
import HeroSection from "@/components/sections/hero-section";
import AboutSection from "@/components/sections/about-section";
import Container from "@/components/ui/container";
import ProjectsSection from "@/components/sections/projects-section";
import CertificationsSection from "@/components/sections/certifications-section";
import ContactSection from "@/components/sections/contact-section";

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
    ====================================== */}

<ProjectsSection />

{/* ======================================
    CERTIFICATIONS SECTION
    ====================================== */}

<CertificationsSection />

        {/* ======================================
    CONTACT SECTION
    ====================================== */}

<ContactSection />


      </main>
    </>
  );
}
