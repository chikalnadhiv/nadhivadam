"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, SunMedium, Moon, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
];

function isNavItemActive(href: string, pathname: string, activeSection: string): boolean {
  const isHashLink = href.startsWith("#");
  const sectionId = isHashLink ? href.substring(1) : "";
  if (pathname === "/") {
    if (isHashLink) return activeSection === sectionId;
    if (href === "/") return activeSection === "home";
  }
  return !isHashLink && pathname === href;
}

function FlipNavLabel({ label, flipped }: { label: string; flipped: boolean }) {
  return (
    <span
      className="relative z-10 inline-flex flex-col overflow-hidden h-[1.35em] leading-[1.35em]"
      style={{ perspective: "400px" }}
    >
      <motion.span
        aria-hidden={flipped}
        animate={{
          y: flipped ? "-100%" : "0%",
          rotateX: flipped ? 85 : 0,
          opacity: flipped ? 0 : 1,
        }}
        transition={{ duration: 0.62, ease: [0.25, 0.85, 0.35, 1] }}
        style={{ transformOrigin: "50% 0%", transformStyle: "preserve-3d" }}
        className="block will-change-transform"
      >
        {label}
      </motion.span>
      <motion.span
        aria-hidden={!flipped}
        animate={{
          y: flipped ? "-100%" : "0%",
          rotateX: flipped ? 0 : -85,
          opacity: flipped ? 1 : 0,
        }}
        transition={{ duration: 0.62, ease: [0.25, 0.85, 0.35, 1] }}
        style={{ transformOrigin: "50% 100%", transformStyle: "preserve-3d" }}
        className="block font-semibold text-foreground will-change-transform"
      >
        {label}
      </motion.span>
    </span>
  );
}

function ThemeToggleBtn({
  theme,
  setTheme,
  mounted,
  className = "p-2 text-foreground/60 hover:text-foreground transition-colors duration-200 cursor-pointer",
}: {
  theme?: string;
  setTheme: (t: string) => void;
  mounted?: boolean;
  className?: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className={`rounded-full ${className}`}
      aria-label="Toggle Theme"
    >
      <AnimatePresence mode="wait" initial={false}>
        {!mounted ? (
          <span key="placeholder" className="inline-block h-4 w-4" />
        ) : theme === "dark" ? (
          <motion.span
            key="sun"
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="inline-flex"
          >
            <SunMedium className="h-4 w-4 text-foreground" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="inline-flex"
          >
            <Moon className="h-4 w-4 text-foreground/60" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

const emptySubscribe = () => () => {};

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("home");
  const [hoveredNav, setHoveredNav] = React.useState<string | null>(null);
  const [scrolled, setScrolled] = React.useState(false);
  const [currentPathname, setCurrentPathname] = React.useState("");

  React.useEffect(() => {
    const pathname = window.location.pathname;
    setCurrentPathname(pathname);

    if (pathname === "/") {
      setActiveSection("home");
    }

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    let observer: IntersectionObserver | null = null;
    if (pathname === "/") {
      const sections = ["home", "about", "skills", "services", "projects", "contact"];
      const elements = sections.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-25% 0px -55% 0px",
          threshold: 0,
        }
      );

      elements.forEach((el) => observer?.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer?.disconnect();
    };
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;
    const closeOnScroll = () => setIsOpen(false);
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", closeOnScroll);
  }, [isOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full pointer-events-none">
      {/* Top Backdrop Blur Area Above Navbar Capsule */}
      <div
        className={`absolute top-0 left-0 right-0 h-16 pointer-events-none transition-all duration-300 ${
          scrolled
            ? "opacity-100 bg-white/60 dark:bg-black/75 backdrop-blur-xl"
            : "opacity-0 backdrop-blur-none"
        }`}
        style={{
          backdropFilter: scrolled ? "blur(16px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px) saturate(180%)" : "none",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 70%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 70%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Mobile Menu Backdrop — pure scrim fade (no backdrop-filter blur repaint lag) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-30 bg-black/55 dark:bg-black/75 touch-none md:hidden pointer-events-auto"
          />
        )}
      </AnimatePresence>

      <div className="flex justify-center px-4 md:px-8">
        <div className="w-full max-w-6xl mx-auto relative z-40">
          <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`
              my-3 md:my-4 rounded-full px-5 md:px-8 py-3
              flex items-center justify-between
              transition-all duration-300 ease-in-out
              w-full pointer-events-auto
              ${scrolled
                ? "bg-white/75 dark:bg-black/85 shadow-xl shadow-black/10 dark:shadow-black/40 backdrop-blur-xl"
                : "bg-white/40 dark:bg-black/50 backdrop-blur-md shadow-sm"
              }
            `}
            style={{
              backdropFilter: scrolled ? "blur(16px) saturate(180%)" : "blur(8px)",
              WebkitBackdropFilter: scrolled ? "blur(16px) saturate(180%)" : "blur(8px)",
            }}
          >
            {/* Logo */}
            <Link
              href="/"
              className="text-xl md:text-2xl font-bold italic tracking-tight text-foreground hover:opacity-80 transition-opacity select-none"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Nadhiv.
            </Link>

            {/* Desktop Nav Items */}
            <div
              className="hidden md:flex items-center gap-1"
              onMouseLeave={() => setHoveredNav(null)}
            >
              {NAV_ITEMS.map((item, idx) => {
                const isActive = isNavItemActive(item.href, currentPathname, activeSection);
                const isHovered = hoveredNav === item.href;
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setHoveredNav(item.href)}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.1 + idx * 0.055,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.94 }}
                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200
                      ${isActive
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                      }`}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.06] dark:bg-white/[0.09]"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    <FlipNavLabel label={item.label} flipped={isHovered || isActive} />
                    {isActive && (
                      <motion.div
                        layoutId="nav-dot"
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#f15153]"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </motion.a>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggleBtn theme={theme} setTheme={setTheme} mounted={mounted} />

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="btn-accent !py-2 !px-5 !text-xs"
              >
                Contact
              </motion.a>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggleBtn theme={theme} setTheme={setTheme} mounted={mounted} className="p-2 text-foreground/75 cursor-pointer" />

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="rounded-full p-2 text-foreground/75 cursor-pointer"
                aria-label="Toggle Menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex"
                    >
                      <X className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex"
                    >
                      <Menu className="h-5 w-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.nav>

          {/* Mobile Menu — Navlinks Appear One by One (zero-blur GPU-smooth, uniform capsule width) */}
          <AnimatePresence>
            {isOpen && (
              <div className="absolute top-full left-0 right-0 mt-2.5 z-50 flex flex-col items-end gap-2.5 px-1 md:hidden pointer-events-none">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = isNavItemActive(
                    item.href,
                    currentPathname,
                    activeSection
                  );
                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{
                        opacity: 0,
                        x: 12,
                        transition: { delay: (NAV_ITEMS.length - idx) * 0.02, duration: 0.12, ease: "easeIn" },
                      }}
                      transition={{
                        delay: idx * 0.045,
                        duration: 0.22,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileTap={{ scale: 0.96 }}
                      className={`pointer-events-auto relative w-40 inline-flex items-center justify-center py-3 px-5 rounded-full text-sm font-semibold shadow-sm will-change-transform
                        ${isActive
                          ? "bg-[#0A0A0A] text-white dark:bg-white dark:text-[#0A0A0A]"
                          : "bg-white text-[#0A0A0A] dark:bg-[#050507] dark:text-white/95"
                        }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="absolute right-4 w-1.5 h-1.5 rounded-full bg-[#f15153]" />
                      )}
                    </motion.a>
                  );
                })}

                {/* Mobile Contact Capsule */}
                <motion.a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{
                    opacity: 0,
                    x: 12,
                    transition: { delay: 0, duration: 0.12, ease: "easeIn" },
                  }}
                  transition={{
                    delay: NAV_ITEMS.length * 0.045,
                    duration: 0.22,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileTap={{ scale: 0.96 }}
                  className="pointer-events-auto w-40 inline-flex items-center justify-center py-3 px-5 rounded-full text-sm font-semibold bg-[#f15153] text-white shadow-sm will-change-transform"
                >
                  Contact
                </motion.a>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

