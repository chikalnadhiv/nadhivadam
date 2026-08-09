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
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className={`rounded-full ${className}`}
      aria-label="Toggle Theme"
    >
      {!mounted ? (
        <span className="inline-block h-4 w-4" />
      ) : theme === "dark" ? (
        <SunMedium className="h-4 w-4 text-foreground" />
      ) : (
        <Moon className="h-4 w-4 text-foreground/60" />
      )}
    </button>
  );
}

const emptySubscribe = () => () => {};

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("home");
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

  // Lock body scroll when mobile menu is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full pointer-events-none">
      {/* Top Backdrop Blur Area Above Navbar Capsule */}
      <div
        className={`absolute top-0 left-0 right-0 h-16 pointer-events-none transition-all duration-300 ${
          scrolled
            ? "opacity-100 bg-white/60 dark:bg-[#0F0A1A]/70 backdrop-blur-xl"
            : "opacity-0 backdrop-blur-none"
        }`}
        style={{
          backdropFilter: scrolled ? "blur(16px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px) saturate(180%)" : "none",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 70%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 70%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs md:hidden pointer-events-auto"
          />
        )}
      </AnimatePresence>

      <div className="flex justify-center px-4 md:px-8">
        <div className="w-full max-w-6xl mx-auto relative z-40">
          <nav
            className={`
              my-3 md:my-4 rounded-full px-5 md:px-8 py-3
              flex items-center justify-between
              transition-all duration-300 ease-in-out
              w-full pointer-events-auto
              ${scrolled
                ? "bg-white/75 dark:bg-[#0F0A1A]/80 shadow-xl shadow-black/10 dark:shadow-black/40 backdrop-blur-xl"
                : "bg-white/40 dark:bg-[#0F0A1A]/40 backdrop-blur-md shadow-sm"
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
            <div className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = isNavItemActive(item.href, currentPathname, activeSection);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                      ${isActive
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                      }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-dot"
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#f15153]"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggleBtn theme={theme} setTheme={setTheme} mounted={mounted} />

              <a
                href="#contact"
                className="btn-accent !py-2 !px-5 !text-xs"
              >
                Contact
              </a>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggleBtn theme={theme} setTheme={setTheme} mounted={mounted} className="p-2 text-foreground/75 cursor-pointer" />

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="rounded-full p-2 text-foreground/75 cursor-pointer"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>

          {/* Mobile Menu Drawer */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.96 }}
                transition={{ type: "spring", damping: 25, stiffness: 280 }}
                className="absolute top-full left-0 right-0 mt-3 z-50 flex flex-col gap-1.5 rounded-3xl p-3.5 shadow-2xl md:hidden bg-[#FAF8F5]/95 dark:bg-[#130B1C]/95 backdrop-blur-2xl border-0 border-none outline-none"
              >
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
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.2 }}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold transition-all duration-200
                        ${isActive
                          ? 'text-[#f15153] dark:text-[#f15153] bg-[#f15153]/10 font-bold'
                          : 'text-foreground/80 hover:text-foreground hover:bg-foreground/5'
                        }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-[#f15153] shadow-xs" />
                      )}
                    </motion.a>
                  );
                })}

                {/* Mobile Contact Button */}
                <div className="pt-2 mt-1 border-none">
                  <a
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    className="btn-accent w-full !py-3 !text-sm font-semibold justify-center shadow-md rounded-2xl"
                  >
                    Contact
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

