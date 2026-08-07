"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("home");
  const [scrolled, setScrolled] = React.useState(false);
  const [currentPathname, setCurrentPathname] = React.useState("");

  React.useEffect(() => {
    setMounted(true);
    const pathname = window.location.pathname;
    setCurrentPathname(pathname);

    // Set active section based on pathname initial state
    if (pathname === "/") {
      setActiveSection("home");
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    // IntersectionObserver scrollspy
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

  if (!mounted) return null;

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
            <a
              href="/"
              className="text-xl md:text-2xl font-bold italic tracking-tight text-foreground hover:opacity-80 transition-opacity select-none"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Nadhiv.
            </a>

            {/* Desktop Nav Items */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isHashLink = item.href.startsWith("#");
                const sectionId = isHashLink ? item.href.substring(1) : "";
                let isActive = false;
                if (currentPathname === "/") {
                  isActive = isHashLink && activeSection === sectionId;
                  if (!isHashLink && item.href === "/") {
                    isActive = activeSection === "home";
                  }
                } else {
                  isActive = !isHashLink && currentPathname === item.href;
                }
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
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-full p-2 text-foreground/60 hover:text-foreground transition-colors duration-200 cursor-pointer"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4 text-foreground/60" />
                )}
              </button>

              <a
                href="#contact"
                className="btn-accent !py-2 !px-5 !text-xs"
              >
                Contact
              </a>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-full p-2 text-foreground/75 cursor-pointer"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4 text-foreground/60" />
                )}
              </button>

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
                initial={{ opacity: 0, y: -15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 220 }}
                className="absolute top-full left-0 right-0 mt-2 z-50 flex flex-col gap-1 rounded-3xl p-4 shadow-xl md:hidden bg-white/85 dark:bg-[#0F0A1A]/85 backdrop-blur-2xl border border-white/30 dark:border-white/10"
              >
                {NAV_ITEMS.map((item, idx) => {
                  const isHashLink = item.href.startsWith("#");
                  const sectionId = isHashLink ? item.href.substring(1) : "";
                  let isActive = false;
                  if (typeof window !== "undefined" && window.location.pathname === "/") {
                    isActive = isHashLink && activeSection === sectionId;
                    if (!isHashLink && item.href === "/") {
                      isActive = activeSection === "home";
                    }
                  }
                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * idx, duration: 0.2 }}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                        ${isActive
                          ? 'text-foreground bg-primary/5'
                          : 'text-muted-foreground hover:text-foreground hover:bg-foreground/5'
                        }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f15153]" />
                      )}
                    </motion.a>
                  );
                })}

                {/* Mobile Contact Button */}
                <div className="pt-3 mt-2 border-t border-border/30">
                  <a
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    className="btn-accent w-full !text-xs justify-center"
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
