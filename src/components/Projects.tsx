"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ArrowRight, FolderGit2, Volume2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/types";
import { soundEngine } from "@/lib/sound-engine";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

interface ProjectsProps {
  projects: Project[];
  showAllByDefault?: boolean;
}

export default function Projects({ projects, showAllByDefault = false }: ProjectsProps) {
  const INITIAL_COUNT = 3; // Shows 3 projects initially on home page
  const [activeBar, setActiveBar] = React.useState(3);
  const [designTab, setDesignTab] = React.useState(0);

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
                {showAllByDefault ? "projects." : "work."}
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

        {/* Featured Design & Animation Explorations */}
        {!showAllByDefault && (
          <div className="mt-10">
            <div className="grid gap-8 sm:grid-cols-2">
              {/* Design Card (No link — prominent visual preview) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                whileHover={{ y: -8 }}
                transition={{
                  duration: 0.6,
                  ease: EASE_OUT_EXPO,
                  y: { type: "spring", stiffness: 320, damping: 24 },
                }}
                className="group rounded-3xl overflow-hidden bg-[#FAF8F5] dark:bg-[#0B0B0B] shadow-2xs hover:shadow-md transition-shadow duration-300"
              >
                <div className="p-6 space-y-5">
                  <div className="relative flex h-44 items-center justify-center rounded-2xl bg-zinc-200/80 dark:bg-zinc-900 p-4 overflow-hidden">
                    {/* Prominent High-Contrast Miniature UI Showcase */}
                    <div className="flex h-full w-full max-w-[300px] overflow-hidden rounded-xl bg-white dark:bg-zinc-800 shadow-md">
                      <div className="w-20 bg-zinc-100 dark:bg-zinc-900 p-2.5 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#f15153]" />
                            <span className="h-1.5 w-8 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                          </div>
                          {[0, 1, 2].map((idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setDesignTab(idx)}
                              aria-label={`Preview layout ${idx + 1}`}
                              className={`flex w-full cursor-pointer items-center gap-1.5 rounded-md border-0 px-1.5 py-1 transition-colors ${
                                designTab === idx
                                  ? "bg-white dark:bg-zinc-800 shadow-xs"
                                  : "bg-transparent hover:bg-zinc-200/60 dark:hover:bg-zinc-800/50"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  designTab === idx
                                    ? "bg-[#f15153]"
                                    : "bg-zinc-400 dark:bg-zinc-600"
                                }`}
                              />
                              <span
                                className={`h-1.5 flex-1 rounded-full ${
                                  designTab === idx
                                    ? "bg-zinc-800 dark:bg-zinc-200"
                                    : "bg-zinc-300 dark:bg-zinc-600"
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                        <div className="h-2 w-10 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                      </div>

                      <div className="flex-1 p-3.5 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="h-2 w-16 rounded-full bg-zinc-800 dark:bg-zinc-200" />
                          <span className="h-3.5 w-9 rounded-full bg-[#f15153]" />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="h-12 rounded-lg bg-zinc-100 dark:bg-zinc-700/80 p-2 flex flex-col justify-between">
                            <span className="h-1.5 w-6 rounded-full bg-[#f15153]/80" />
                            <span className="h-2 w-10 rounded-full bg-zinc-400 dark:bg-zinc-400" />
                          </div>
                          <div className="h-12 rounded-lg bg-zinc-100 dark:bg-zinc-700/80 p-2 flex flex-col justify-between">
                            <span className="h-1.5 w-5 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                            <span className="h-2 w-8 rounded-full bg-zinc-300 dark:bg-zinc-500" />
                          </div>
                        </div>
                        <div className="h-2 w-3/4 rounded-full bg-zinc-200 dark:bg-zinc-700" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-foreground">
                        Design
                      </h3>
                      <p className="mt-2 text-sm text-foreground/75 dark:text-foreground/80 leading-relaxed">
                        Interactive interface patterns — sidebars, mobile navbars, editorial heroes, footers, and command surfaces.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {["10 Designs", "Light & Dark", "Interactive"].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-white/80 dark:bg-card/80 px-2.5 py-1 text-xs font-medium text-foreground/70 dark:text-foreground/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Animation Card (No link — interactive dial & harmonic bars right on landing page) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                whileHover={{ y: -8 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1,
                  ease: EASE_OUT_EXPO,
                  y: { type: "spring", stiffness: 320, damping: 24 },
                }}
                className="group rounded-3xl overflow-hidden bg-[#FAF8F5] dark:bg-[#0B0B0B] shadow-2xs hover:shadow-md transition-shadow duration-300"
              >
                <div className="p-6 space-y-5">
                  <div className="relative flex h-44 items-center justify-center rounded-2xl bg-zinc-200/80 dark:bg-zinc-900 p-4 overflow-hidden">
                    {/* Prominent Clickable Trigger Pill */}
                    <button
                      type="button"
                      onClick={() => {
                        const next = (activeBar + 1) % 6;
                        setActiveBar(next);
                        soundEngine.playChime(next);
                      }}
                      className="absolute top-3 right-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border-0 bg-[#f15153] px-3 py-1 text-[11px] font-medium text-white shadow-sm transition-transform hover:scale-105 active:scale-95"
                    >
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                      </span>
                      <Volume2 className="h-3 w-3" />
                      <span>Click · {["C5", "D5", "E5", "G5", "A5", "C6"][activeBar]}</span>
                    </button>

                    <span className="pointer-events-none absolute bottom-2.5 left-4 text-[10px] font-medium tracking-wide text-foreground/60">
                      Interactive — tap dial or bars
                    </span>

                    {/* Interactive Dial + Harmonic Bars */}
                    <div className="flex items-center gap-7">
                      <motion.button
                        type="button"
                        onClick={() => {
                          const next = (activeBar + 1) % 6;
                          setActiveBar(next);
                          soundEngine.playChime(next);
                        }}
                        animate={{ rotate: -90 + activeBar * 36 }}
                        transition={{ type: "spring", stiffness: 460, damping: 24 }}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        aria-label="Rotate interactive dial"
                        className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border-0 bg-white dark:bg-zinc-800 shadow-md ring-2 ring-black/5 dark:ring-white/10 hover:ring-[#f15153]/60 transition-shadow"
                      >
                        <div className="flex h-10 w-10 items-start justify-center rounded-full bg-zinc-100 dark:bg-zinc-900 pt-1.5">
                          <span className="h-2.5 w-1 rounded-full bg-[#f15153]" />
                        </div>
                      </motion.button>

                      <div className="flex h-14 items-end gap-2">
                        {[20, 34, 26, 46, 30, 22].map((h, i) => {
                          const isSelected = activeBar === i;
                          return (
                            <motion.button
                              key={i}
                              type="button"
                              onClick={() => {
                                setActiveBar(i);
                                soundEngine.playChime(i);
                              }}
                              animate={{
                                height: isSelected ? h + 8 : h,
                                scale: isSelected ? 1.1 : 1,
                              }}
                              whileHover={{ y: -3 }}
                              whileTap={{ scale: 0.9 }}
                              transition={{ type: "spring", stiffness: 480, damping: 22 }}
                              aria-label={`Play harmonic note ${i + 1}`}
                              className={`w-3 cursor-pointer rounded-full border-0 p-0 transition-colors ${
                                isSelected
                                  ? "bg-[#f15153] shadow-sm"
                                  : "bg-zinc-400/75 dark:bg-zinc-600 hover:bg-zinc-500 dark:hover:bg-zinc-400"
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-foreground">
                        Animation
                      </h3>
                      <p className="mt-2 text-sm text-foreground/75 dark:text-foreground/80 leading-relaxed">
                        Motion studies paired with real-time Web Audio micro-sounds, spring physics, and rhythm sequencers.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {["10 Studies", "Web Audio", "Framer Motion"].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-white/80 dark:bg-card/80 px-2.5 py-1 text-xs font-medium text-foreground/70 dark:text-foreground/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {/* Show More Button -> Navigates to /projects */}
        {hasMore && (
          <div className="mt-14 flex justify-center">
            <Link
              href="/projects"
              className="btn-accent inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Show More</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}
