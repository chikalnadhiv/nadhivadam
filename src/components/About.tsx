"use client";

import * as React from "react";
import { motion, useInView, animate } from "framer-motion";
import type { Profile } from "@/lib/types";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

function AnimatedCounter({ value }: { value: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  // Parse numeric prefix and non-numeric suffix (e.g. "25+" -> 25 and "+")
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";
  const [displayValue, setDisplayValue] = React.useState(target !== null ? `0${suffix}` : value);

  React.useEffect(() => {
    if (!isInView || target === null) return;

    const controls = animate(0, target, {
      duration: 1.2,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        setDisplayValue(`${Math.round(latest)}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [isInView, target, suffix]);

  return <span ref={ref}>{target !== null ? displayValue : value}</span>;
}

interface AboutProps {
  profile: Profile;
}

export default function About({ profile }: AboutProps) {
  const stats = [
    {
      index: "01",
      label: "Years Experience",
      caption: "Building modern web apps & interfaces",
      value: profile.exp_years || "4+",
    },
    {
      index: "02",
      label: "Completed Projects",
      caption: "From landing pages to full-stack dashboards",
      value: profile.completed_projects || "25+",
    },
    {
      index: "03",
      label: "Websites Launched",
      caption: "Live in production & optimized for speed",
      value: profile.websites_launched || "15+",
    },
  ];

  const location = profile.location || "Sukabumi, Indonesia";
  const role = profile.title || "Web Developer";

  return (
    <section id="about" className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="mb-14 md:mb-18"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
            About{" "}
            <span
              className="italic font-light text-[#f15153]"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              me.
            </span>
          </h2>
        </motion.div>

        {/* Balanced Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Narrative Card — Slide from Left */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 flex flex-col justify-between p-8 sm:p-10 rounded-3xl bg-[#FAF8F5] dark:bg-[#0B0B0B]"
          >
            <div className="space-y-5 text-foreground/80 dark:text-foreground/85 text-base sm:text-[17px] leading-relaxed font-normal">
              <p>
                {profile.bio_p1 || "Saya Nadhiv Adam, seorang Web Developer yang berdomisili di Sukabumi, Indonesia. Saya berfokus dalam merancang dan menguji aplikasi web modern yang cepat, responsif, dan mudah digunakan."}
              </p>

              <p>
                {profile.bio_p2 || "Perjalanan saya di dunia web development dimulai dari rasa ingin tahu bagaimana sebuah ide dapat diubah menjadi produk digital yang berguna. Saya terbiasa bekerja dengan teknologi modern seperti React, Next.js, TypeScript, Tailwind CSS, serta integrasi backend Prisma & Neon PostgreSQL."}
              </p>

              <p>
                {profile.bio_p3 || "Saya selalu memperhatikan detail tampilan, kerapihan struktur kode, serta performa aplikasi agar pengguna mendapatkan pengalaman terbaik."}
              </p>
            </div>

            {/* Clean Editorial Metadata Row */}
            <div className="mt-10 pt-6 flex flex-wrap gap-x-10 gap-y-4 border-t-0">
              <div>
                <div className="text-[11px] uppercase font-medium tracking-widest text-muted-foreground">
                  Location
                </div>
                <div className="text-sm font-semibold text-foreground mt-1">
                  {location}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase font-medium tracking-widest text-muted-foreground">
                  Role
                </div>
                <div className="text-sm font-semibold text-foreground mt-1">
                  {role}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats Column — 3 Crisp Cards Sliding from Right */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 sm:gap-5">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.index}
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: EASE_OUT_EXPO,
                  y: { type: "spring", stiffness: 340, damping: 24 },
                }}
                className="group flex-1 flex flex-col justify-between p-7 sm:p-8 rounded-3xl bg-[#FAF8F5] dark:bg-[#0B0B0B] hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="text-5xl sm:text-6xl font-extrabold text-foreground tracking-tight tabular-nums leading-none group-hover:text-[#f15153] transition-colors">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <span className="font-mono text-xs font-bold text-[#f15153]/80 tracking-wider">
                    {stat.index}
                  </span>
                </div>

                <div className="mt-5">
                  <div className="text-xs uppercase font-bold tracking-wider text-foreground/90">
                    {stat.label}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {stat.caption}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
