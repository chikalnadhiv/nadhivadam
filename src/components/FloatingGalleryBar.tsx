"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Moon, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";

export type GalleryRoute = "projects" | "design" | "animation";

const ROUTE_PILL: Record<GalleryRoute, string> = {
  projects: "Projects",
  design: "Design",
  animation: "Animation",
};

interface FloatingGalleryBarProps {
  activeRoute: GalleryRoute;
  onSound?: () => void;
}

const emptySubscribe = () => () => {};

export default function FloatingGalleryBar({ activeRoute, onSound }: FloatingGalleryBarProps) {
  const { theme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handleScroll = () => setMenuOpen(false);
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [menuOpen]);

  return (
    <div ref={menuRef} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-40 rounded-xl bg-zinc-900/95 dark:bg-white/95 backdrop-blur-md text-white dark:text-zinc-900 p-1 shadow-xl flex flex-col gap-0.5"
          >
            <Link
              href="/design"
              onClick={() => {
                onSound?.();
                setMenuOpen(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeRoute === "design"
                  ? "bg-white/15 text-white dark:bg-black/10 dark:text-black"
                  : "text-zinc-400 hover:text-white hover:bg-white/5 dark:text-zinc-500 dark:hover:text-black dark:hover:bg-black/5"
              }`}
            >
              Design
            </Link>
            <Link
              href="/animation"
              onClick={() => {
                onSound?.();
                setMenuOpen(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeRoute === "animation"
                  ? "bg-white/15 text-white dark:bg-black/10 dark:text-black"
                  : "text-zinc-400 hover:text-white hover:bg-white/5 dark:text-zinc-500 dark:hover:text-black dark:hover:bg-black/5"
              }`}
            >
              Animation
            </Link>
            <Link
              href="/projects"
              onClick={() => {
                onSound?.();
                setMenuOpen(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeRoute === "projects"
                  ? "bg-white/15 text-white dark:bg-black/10 dark:text-black"
                  : "text-zinc-400 hover:text-white hover:bg-white/5 dark:text-zinc-500 dark:hover:text-black dark:hover:bg-black/5"
              }`}
            >
              Project
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="inline-flex items-center gap-1 rounded-full bg-zinc-900/95 dark:bg-white/95 backdrop-blur-md text-white dark:text-zinc-900 p-1.5 shadow-xl">
        <Link
          href="/#projects"
          onClick={() => onSound?.()}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-300 hover:text-white hover:bg-white/10 dark:text-zinc-600 dark:hover:text-black dark:hover:bg-black/10 transition-colors"
          aria-label="Back to home"
          title="Back to Home"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>

        <button
          type="button"
          onClick={() => {
            onSound?.();
            setMenuOpen((prev) => !prev);
          }}
          className="px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/20 dark:bg-black/10 dark:hover:bg-black/15 text-xs font-medium text-white dark:text-black transition-colors cursor-pointer border-0"
          aria-expanded={menuOpen}
        >
          {ROUTE_PILL[activeRoute]}
        </button>

        {mounted && (
          <button
            type="button"
            onClick={() => {
              onSound?.();
              setTheme(theme === "dark" ? "light" : "dark");
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-300 hover:text-white hover:bg-white/10 dark:text-zinc-600 dark:hover:text-black dark:hover:bg-black/10 transition-colors cursor-pointer border-0 bg-transparent"
            aria-label="Toggle theme"
            title="Toggle Theme"
          >
            {theme === "dark" ? (
              <SunMedium className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
