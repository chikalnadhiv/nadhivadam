"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FolderGit2, Moon, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/lib/types";

export type GalleryRoute = "projects" | "design" | "animation";

interface ProjectsGalleryProps {
  projects: Project[];
  activeRoute?: GalleryRoute;
}

const ROUTE_META: Record<GalleryRoute, { pill: string; heading: string; description: string }> = {
  projects: {
    pill: "Projects",
    heading: "Selected projects",
    description: "A curated collection of web applications, interfaces, and full-stack builds I've crafted.",
  },
  design: {
    pill: "Design",
    heading: "Design",
    description: "UI explorations, design systems, and visual craft.",
  },
  animation: {
    pill: "Animation",
    heading: "Animation",
    description: "Motion studies, interactive transitions, and micro-interactions.",
  },
};

function getDomainLabel(url?: string): string {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "") + (parsed.pathname !== "/" ? parsed.pathname : "");
  } catch {
    return url.replace(/^https?:\/\//, "");
  }
}

export default function ProjectsGallery({ projects, activeRoute = "projects" }: ProjectsGalleryProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Close popover on outside click or Escape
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
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const meta = ROUTE_META[activeRoute];
  const isComingSoon = activeRoute === "design" || activeRoute === "animation";

  return (
    <div className="min-h-screen bg-background text-foreground pb-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 pt-6 sm:pt-8">
        {isComingSoon ? (
          <div className="min-h-[calc(100svh-9rem)] flex flex-col justify-between">
            <div>
              <Link
                href="/"
                className="text-xl font-bold italic tracking-tight text-foreground hover:opacity-75 transition-opacity select-none"
                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
              >
                Nadhiv.
              </Link>
            </div>

            <div className="my-auto py-16 flex flex-col items-center text-center max-w-sm mx-auto space-y-2.5">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                {meta.heading}
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {meta.description}
              </p>
              <span className="pt-2 text-xs font-medium tracking-widest uppercase text-muted-foreground/70">
                Coming soon
              </span>
            </div>

            <div />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10">
            {/* Slot 1 (Top-Left): Minimal Editorial Intro */}
            <div className="flex flex-col justify-between min-h-[260px] md:min-h-0 md:aspect-[16/10] pb-2">
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  className="text-xl font-bold italic tracking-tight text-foreground hover:opacity-75 transition-opacity select-none"
                  style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                >
                  Nadhiv.
                </Link>
              </div>

              <div className="space-y-2 max-w-xs pt-12 md:pt-0">
                <h1 className="text-base font-semibold tracking-tight text-foreground">
                  {meta.heading}
                </h1>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {meta.description}
                </p>
                <p className="text-xs text-muted-foreground/70 pt-1">
                  {projects.length} {projects.length === 1 ? "project" : "projects"}
                </p>
              </div>
            </div>

            {projects.map((project, index) => {
              const domainLabel = getDomainLabel(project.link);
              return (
                <a
                  key={project.id}
                  href={project.link || "#"}
                  target={project.link ? "_blank" : undefined}
                  rel={project.link ? "noopener noreferrer" : undefined}
                  className="group block space-y-3"
                >
                  {/* Large Preview Frame */}
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 shadow-xs transition-shadow duration-300 group-hover:shadow-md">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        loading={index === 0 ? "eager" : "lazy"}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-muted-foreground/40">
                        <FolderGit2 className="h-10 w-10" />
                      </div>
                    )}
                  </div>

                  {/* Minimal Metadata Row Below Frame */}
                  <div className="space-y-1.5 px-0.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-8 w-8 rounded-lg bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-xs font-bold text-foreground/80 shrink-0">
                          {project.title.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-foreground truncate group-hover:text-[#f15153] transition-colors">
                            {project.title}
                          </div>
                          {domainLabel && (
                            <div className="text-xs text-muted-foreground truncate">
                              {domainLabel}
                            </div>
                          )}
                        </div>
                      </div>

                      <ArrowUpRight className="h-4 w-4 text-muted-foreground/60 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>

                    {project.description && (
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 pl-11">
                        {project.description}
                      </p>
                    )}
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Bottom Pill Bar with Clean Upward Menu */}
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
                onClick={() => setMenuOpen(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeRoute === "design"
                  ? "bg-white/15 text-white dark:bg-black/10 dark:text-black"
                  : "text-zinc-400 hover:text-white hover:bg-white/5 dark:text-zinc-500 dark:hover:text-black dark:hover:bg-black/5"
                  }`}
              >
                Design
              </Link>
              <Link
                href="/animation"
                onClick={() => setMenuOpen(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeRoute === "animation"
                  ? "bg-white/15 text-white dark:bg-black/10 dark:text-black"
                  : "text-zinc-400 hover:text-white hover:bg-white/5 dark:text-zinc-500 dark:hover:text-black dark:hover:bg-black/5"
                  }`}
              >
                Animation
              </Link>
              <Link
                href="/projects"
                onClick={() => setMenuOpen(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeRoute === "projects"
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-300 hover:text-white hover:bg-white/10 dark:text-zinc-600 dark:hover:text-black dark:hover:bg-black/10 transition-colors"
            aria-label="Back to home"
            title="Back to Home"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/20 dark:bg-black/10 dark:hover:bg-black/15 text-xs font-medium text-white dark:text-black transition-colors cursor-pointer border-0"
            aria-expanded={menuOpen}
          >
            {meta.pill}
          </button>

          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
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
    </div>
  );
}
