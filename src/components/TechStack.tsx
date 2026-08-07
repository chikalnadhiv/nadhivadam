"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import type { Skill } from "@/lib/supabase";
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
  GitBranch
} from "lucide-react";

const IconMap: Record<string, React.ComponentType<any>> = {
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

function getIconComponent(iconName: string) {
  return IconMap[iconName] || Code2;
}

const listVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.215, 0.61, 0.355, 1] as const,
    },
  },
};

interface TechStackProps {
  skills: Skill[];
}

export default function TechStack({ skills }: TechStackProps) {
  const categories = [
    {
      id: "frontend",
      title: "Frontend Development",
      items: skills.filter((s) => s.category === "frontend"),
    },
    {
      id: "backend",
      title: "Backend & Database",
      items: skills.filter((s) => s.category === "backend"),
    },
    {
      id: "tools",
      title: "Tools & Workflow",
      items: skills.filter((s) => s.category === "tools"),
    },
  ];

  return (
    <section id="skills" className="py-24 md:py-32 bg-[#FAF8F5] dark:bg-[#130B1C]/60 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 md:px-8">

        {/* Section Heading — Animated */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] as const }}
          className="mb-14 md:mb-18"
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

        {/* Categorized Skills Grid — Staggered One-by-One Reveal */}
        <div className="grid gap-12 lg:grid-cols-3">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: catIdx * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
              className="flex flex-col space-y-6"
            >
              {/* Category Header */}
              <div>
                <h3 className="text-lg font-bold tracking-tight text-foreground/90">
                  {cat.title}
                </h3>
              </div>

              {/* Category Skills List — Sequential Items Reveal */}
              <motion.div
                variants={listVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="flex flex-col space-y-2.5"
              >
                {cat.items.map((item) => {
                  const Icon = getIconComponent(item.icon);
                  return (
                    <motion.div
                      key={item.id}
                      variants={itemVariants}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      className="group flex items-center justify-between p-3.5 rounded-2xl bg-white/70 dark:bg-card/50 transition-all hover:bg-white dark:hover:bg-card hover:shadow-xs"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="rounded-xl bg-secondary/80 dark:bg-muted p-2 text-foreground/70 group-hover:text-[#f15153] group-hover:bg-[#f15153]/10 transition-colors">
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <span className="text-sm font-medium text-foreground group-hover:text-[#f15153] transition-colors">
                          {item.name}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
