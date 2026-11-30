
"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import Container from "@/components/ui/container";
import LanguageToggle from "@/components/ui/language-toggle";
import ThemeToggle from "@/components/ui/theme-toggle";

import { useLanguage } from "@/providers/language-provider";

// ID section yang tersedia pada halaman utama.
const sectionIds = [
  "home",
  "about",
  "projects",
  "contact",
] as const;

type SectionId = (typeof sectionIds)[number];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] =
    useState<SectionId>("home");

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const { dictionary, language } = useLanguage();

  // Mengikuti preferensi animasi pengguna.
  const shouldReduceMotion = useReducedMotion();

  // Navigasi menggunakan dictionary bahasa aktif.
  const navItems = sectionIds.map((id) => ({
    id,
    label: dictionary.navigation[id],
    href: `#${id}`,
  }));

  // Label aksesibilitas sementara.
  // Nantinya dapat dipindahkan ke dictionary.
  const labels =
    language === "id"
      ? {
          navigation: "Navigasi utama",
          mobileNavigation: "Navigasi seluler",
          openMenu: "Buka menu navigasi",
          closeMenu: "Tutup menu navigasi",
        }
      : {
          navigation: "Main navigation",
          mobileNavigation: "Mobile navigation",
          openMenu: "Open navigation menu",
          closeMenu: "Close navigation menu",
        };

  // ==========================================
  // ACTIVE SECTION
  // Mendeteksi section berdasarkan posisi scroll.
  // ==========================================

  useEffect(() => {
    function updateActiveSection() {
      const offset = 120;
      let currentSection: SectionId = "home";

      for (const id of sectionIds) {
        const section = document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top <= offset
        ) {
          currentSection = id;
        }
      }

      // Memastikan Contact aktif ketika mencapai
      // bagian paling bawah halaman.
      const isAtBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;

      if (
        isAtBottom &&
        document.getElementById("contact")
      ) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    }

    updateActiveSection();

    window.addEventListener(
      "scroll",
      updateActiveSection,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      updateActiveSection
    );

    return () => {
      window.removeEventListener(
        "scroll",
        updateActiveSection
      );

      window.removeEventListener(
        "resize",
        updateActiveSection
      );
    };
  }, []);

  // ==========================================
  // MOBILE MENU
  // Menutup menu menggunakan Escape.
  // ==========================================

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isMenuOpen]);

  // Menutup menu saat layar berubah ke desktop.
  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 1024px)"
    );

    function handleScreenChange() {
      if (desktop.matches) {
        setIsMenuOpen(false);
      }
    }

    desktop.addEventListener(
      "change",
      handleScreenChange
    );

    return () => {
      desktop.removeEventListener(
        "change",
        handleScreenChange
      );
    };
  }, []);

  // Menutup menu setelah pengguna memilih navigasi.
  function handleNavigation() {
    setIsMenuOpen(false);
  }

  return (
    <motion.header
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: -8 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.35,
        ease: "easeOut",
      }}
      className="
        sticky top-0 z-50 w-full
        border-b border-border
        bg-background
        transition-colors duration-200
        motion-reduce:transition-none
      "
    >
      <Container className="flex h-16 items-center justify-between gap-3">

        {/* ======================================
            BRAND / LOGO
            ====================================== */}

        <a
          href="#home"
          onClick={handleNavigation}
          aria-label={`Davin Raditya — ${dictionary.navigation.home}`}
          className="
            shrink-0 text-xl font-bold
            tracking-tight text-foreground
          "
        >
          DradDev<span className="text-secondary">.</span>
        </a>

        {/* ======================================
            DESKTOP NAVIGATION
            ====================================== */}

        <nav
          aria-label={labels.navigation}
          className="hidden items-center gap-8 lg:flex"
        >
          {navItems.map((item) => {
            const isActive =
              activeSection === item.id;

            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={
                  isActive ? "location" : undefined
                }
                className={`
                  relative py-2 text-sm font-medium
                  transition-colors duration-200
                  motion-reduce:transition-none
                  ${
                    isActive
                      ? "text-foreground"
                      : "text-secondary hover:text-foreground"
                  }
                `}
              >
                {item.label}

                {/* Active section indicator */}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="
                      absolute inset-x-0 bottom-0
                      h-0.5 bg-foreground
                    "
                    transition={{
                      duration: shouldReduceMotion
                        ? 0
                        : 0.25,
                      ease: "easeOut",
                    }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* ======================================
            NAVBAR ACTIONS
            ====================================== */}

        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />

          {/* Tombol menu untuk mobile dan tablet */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() =>
              setIsMenuOpen((previous) => !previous)
            }
            aria-label={
              isMenuOpen
                ? labels.closeMenu
                : labels.openMenu
            }
            aria-expanded={isMenuOpen}
            aria-controls={
              isMenuOpen
                ? "mobile-navigation"
                : undefined
            }
            className="
              inline-flex size-10 items-center
              justify-center rounded-md
              border border-border
              text-foreground
              transition-colors duration-200
              hover:bg-muted
              motion-reduce:transition-none
              lg:hidden
            "
          >
            {isMenuOpen ? (
              <X
                size={19}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            ) : (
              <Menu
                size={19}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </Container>

      {/* ======================================
          MOBILE NAVIGATION
          ====================================== */}

      <AnimatePresence initial={false}>
        {isMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label={labels.mobileNavigation}
            initial={
              shouldReduceMotion
                ? false
                : { height: 0, opacity: 0 }
            }
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: shouldReduceMotion
                ? 0
                : 0.25,
              ease: "easeOut",
            }}
            className="
              overflow-hidden border-t
              border-border lg:hidden
            "
          >
            <Container className="flex flex-col gap-1 py-4">
              {navItems.map((item) => {
                const isActive =
                  activeSection === item.id;

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleNavigation}
                    aria-current={
                      isActive
                        ? "location"
                        : undefined
                    }
                    className={`
                      rounded-md px-3 py-3
                      text-sm font-medium
                      transition-colors duration-200
                      motion-reduce:transition-none
                      ${
                        isActive
                          ? "bg-muted text-foreground"
                          : "text-secondary hover:bg-muted hover:text-foreground"
                      }
                    `}
                  >
                    {item.label}
                  </a>
                );
              })}
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
