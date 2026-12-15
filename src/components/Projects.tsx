"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ArrowRight, FolderGit2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/types";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

interface ProjectsProps {
  projects: Project[];
  showAllByDefault?: boolean;
}

export default function Projects({ projects, showAllByDefault = false }: ProjectsProps) {
  const INITIAL_COUNT = 3; // Shows 3 projects initially on home page

  const displayedProjects = showAllByDefault ? projects : projects.slice(0, INITIAL_COUNT);
  const hasMore = !showAllByDefault && projects.length > INITIAL_COUNT;

  return (
    <section id="projects" className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 md:px-8">

        {/* Section Heading — Left & Right entrance */}
        <div className="mb-14 md:mb-18 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          >
            {showAllByDefault && (
              <Link
                href="/#projects"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors mb-4"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Home
              </Link>
            )}
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
              {showAllByDefault ? "All" : "Featured"}{" "}
              <span
                className="italic font-light text-[#f15153]"
                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
              >
                projects.
              </span>
            </h2>
          </motion.div>
          {projects.length > 0 && (
            <motion.span
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="text-xs font-semibold text-muted-foreground uppercase tracking-widest"
            >
              Showing {displayedProjects.length} of {projects.length} Projects
            </motion.span>
          )}
        </div>

        {/* Card Grid — Directional Left / Center / Right Cascade */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => {
              const col = index % 3;
              const initialX = col === 0 ? -44 : col === 2 ? 44 : 0;
              const initialY = col === 1 ? 36 : 14;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, x: initialX, y: initialY }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                  whileHover={{ y: -8 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{
                    duration: 0.6,
                    delay: col * 0.1,
                    ease: EASE_OUT_EXPO,
                    y: { type: "spring", stiffness: 320, damping: 24 },
                    layout: { type: "spring", stiffness: 300, damping: 28 },
                  }}
                  className="group flex flex-col justify-between rounded-3xl overflow-hidden bg-[#FAF8F5] dark:bg-[#0B0B0B] shadow-2xs hover:shadow-md transition-shadow duration-300"
                >
                  {/* Project Image Link */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-full aspect-[16/10] overflow-hidden bg-secondary/80 dark:bg-muted block"
                  >
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                        style={{ imageRendering: "auto" }}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                        <FolderGit2 className="h-12 w-12 opacity-30" />
                      </div>
                    )}

                    {/* Top-Right Floating Direct External Arrow Button */}
                    <div className="absolute top-3.5 right-3.5 h-9 w-9 rounded-full bg-white/90 dark:bg-card/90 backdrop-blur-md flex items-center justify-center text-foreground group-hover:text-white group-hover:bg-[#f15153] shadow-xs transition-all duration-300">
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </a>

                  {/* Project Details Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      {/* Title with Link Hover */}
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xl font-bold tracking-tight text-foreground group-hover:text-[#f15153] transition-colors"
                      >
                        <span>{project.title}</span>
                      </a>

                      {/* Description */}
                      <p className="mt-2.5 text-sm text-foreground/75 dark:text-foreground/80 line-clamp-3 leading-relaxed font-normal">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-2">
                      {/* Tech Stack Badges */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((techItem) => (
                          <span
                            key={techItem}
                            className="rounded-lg bg-white/80 dark:bg-card/80 px-2.5 py-1 text-xs font-medium text-foreground/70 dark:text-foreground/80"
                          >
                            {techItem}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Show More Button -> Navigates to /projects */}
        {hasMore && (
          <div className="mt-14 flex justify-center">
            <Link
              href="/projects"
              className="btn-accent inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Show More ({projects.length})</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}
