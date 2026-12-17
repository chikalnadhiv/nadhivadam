"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import type { Project } from "@/lib/types";
import FloatingGalleryBar, { type GalleryRoute } from "./FloatingGalleryBar";

export type { GalleryRoute };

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
      <FloatingGalleryBar activeRoute={activeRoute} />
    </div>
  );
}
