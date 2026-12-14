"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import type { Skill } from "@/lib/types";
import {
  Cpu,
  Boxes,
  Code2,
  Layers,
  Sparkles,
  Terminal,
  CloudLightning,
  Database,
  Workflow,
  GitBranch,
  type LucideIcon,
} from "lucide-react";

const IconMap: Record<string, LucideIcon> = {
  Cpu,
  Boxes,
  Code2,
  Layers,
  Sparkles,
  Terminal,
  CloudLightning,
  Database,
  Workflow,
  GitBranch,
};

function getIconComponent(iconName: string): LucideIcon {
  return IconMap[iconName] || Code2;
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const createListVariants = (): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
});

const createItemVariants = (fromRight: boolean): Variants => ({
  hidden: { opacity: 0, x: fromRight ? 36 : -36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      ease: EASE_OUT_EXPO,
    },
  },
});

interface TechStackProps {
  skills: Skill[];
}

export default function TechStack({ skills }: TechStackProps) {
  const categories = [
    {
      id: "frontend",
      index: "01",
      title: "Frontend Development",
      subtitle: "Antarmuka responsif, modern, dan interaktif.",
      items: skills.filter((s) => s.category === "frontend"),
    },
    {
      id: "backend",
      index: "02",
      title: "Backend & Database",
      subtitle: "API, arsitektur data, dan integrasi server.",
      items: skills.filter((s) => s.category === "backend"),
    },
    {
      id: "tools",
      index: "03",
      title: "Tools & Workflow",
      subtitle: "Kolaborasi, version control, dan deployment.",
      items: skills.filter((s) => s.category === "tools"),
    },
  ].filter((cat) => cat.items.length > 0);

  return (
    <section
      id="skills"
      className="py-24 md:py-32 bg-[#FAF8F5] dark:bg-[#050505] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {/* Section Heading — Left & Right entrance */}
        <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
              Skills &amp;{" "}
              <span
                className="italic font-light text-[#f15153]"
                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
              >
                stack.
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="text-xs font-semibold uppercase tracking-widest text-muted-foreground"
          >
            {skills.length} Technologies · {categories.length} Categories
          </motion.p>
        </div>

        {/* Balanced Category Rows — Alternating Left/Right Reveal */}
        <div className="flex flex-col">
          {categories.map((cat, catIdx) => {
            const headerFromLeft = catIdx % 2 === 0;
            const itemsFromRight = headerFromLeft;

            return (
              <div
                key={cat.id}
                className="relative py-8 md:py-10 first:pt-2 last:pb-2"
              >
                {/* Animated Top Divider */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
                  className={`absolute top-0 left-0 right-0 h-px bg-foreground/10 dark:bg-white/10 ${
                    headerFromLeft ? "origin-left" : "origin-right"
                  }`}
                />

                <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                  {/* Category Header */}
                  <motion.div
                    initial={{ opacity: 0, x: headerFromLeft ? -44 : 44 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                    className="lg:col-span-4 space-y-1.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#f15153] tracking-wider">
                        {cat.index}
                      </span>
                      <span className="h-px w-5 bg-[#f15153]/40" />
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                        {cat.items.length} {cat.items.length === 1 ? "Tool" : "Skills"}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-foreground/65 dark:text-foreground/70 max-w-xs">
                      {cat.subtitle}
                    </p>
                  </motion.div>

                  {/* Skill Pills Grid */}
                  <motion.div
                    variants={createListVariants()}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="lg:col-span-8 flex flex-wrap gap-3"
                  >
                    {cat.items.map((item) => {
                      const Icon = getIconComponent(item.icon);
                      return (
                        <motion.div
                          key={item.id}
                          variants={createItemVariants(itemsFromRight)}
                          whileHover={{ y: -3, scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ type: "spring", stiffness: 380, damping: 24 }}
                          className="group inline-flex items-center gap-2.5 pl-2.5 pr-4.5 py-2 rounded-full bg-[#0A0A0A] text-white dark:bg-white dark:text-[#000000] shadow-xs hover:shadow-md transition-all cursor-default"
                        >
                          <div className="rounded-full bg-white/12 dark:bg-black/8 p-1.5 text-white/90 dark:text-[#000000]/85 group-hover:text-[#f15153] group-hover:bg-[#f15153]/15 transition-all duration-200 group-hover:rotate-6 group-hover:scale-105">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="text-sm font-semibold group-hover:text-[#f15153] transition-colors whitespace-nowrap">
                            {item.name}
                          </span>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
