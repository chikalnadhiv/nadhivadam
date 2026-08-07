"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, FolderGit2, ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/lib/supabase";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.215, 0.61, 0.355, 1] as const,
    },
  },
};

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  // Handle scalability for > 3 or > 6 projects
  const [showAll, setShowAll] = React.useState(false);
  const INITIAL_COUNT = 6; // Shows up to 6 initially (or 3 if total is <= 6)
  
  const displayedProjects = showAll ? projects : projects.slice(0, INITIAL_COUNT);
  const hasMore = projects.length > INITIAL_COUNT;

  return (
    <section id="projects" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-6xl px-6 md:px-8">

        {/* Section Heading — Animated */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
          className="mb-14 md:mb-18 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
              Featured{" "}
              <span
                className="italic font-light text-[#f15153]"
                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
              >
                projects.
              </span>
            </h2>
          </div>
          {projects.length > 0 && (
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              Showing {displayedProjects.length} of {projects.length} Projects
            </span>
          )}
        </motion.div>

        {/* Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                variants={cardVariants}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                whileHover={{ y: -6 }}
                className="group flex flex-col justify-between rounded-3xl overflow-hidden bg-[#FAF8F5] dark:bg-[#130B1C]/60 shadow-2xs hover:shadow-md transition-all duration-300"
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
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More / Show Less Button (Appears if total projects > INITIAL_COUNT) */}
        {hasMore && (
          <div className="mt-14 flex justify-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="btn-accent inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{showAll ? "Show Less Projects" : `View All Projects (${projects.length})`}</span>
              {showAll ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
