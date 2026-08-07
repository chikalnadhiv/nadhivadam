"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import type { Profile } from "@/lib/supabase";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.215, 0.61, 0.355, 1] as const,
    },
  },
};

interface AboutProps {
  profile: Profile;
}

export default function About({ profile }: AboutProps) {
  const stats = [
    { label: "Years Experience", value: profile.exp_years || "4+" },
    { label: "Completed Projects", value: profile.completed_projects || "25+" },
    { label: "Websites Launched", value: profile.websites_launched || "15+" },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 md:px-8">

        {/* Section Heading — Animated */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] as const }}
          className="mb-14 md:mb-20"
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

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          
          {/* Narrative Body — Staggered One-by-One Reveal */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 space-y-6 text-foreground/80 dark:text-foreground/90 text-base sm:text-lg leading-relaxed font-normal"
          >
            <motion.p variants={itemVariants}>
              {profile.bio_p1 || "Saya Nadhiv Adam, seorang Web Developer yang berdomisili di Sukabumi, Indonesia. Saya berfokus dalam merancang dan menguji aplikasi web modern yang cepat, responsif, dan mudah digunakan."}
            </motion.p>

            <motion.p variants={itemVariants}>
              {profile.bio_p2 || "Perjalanan saya di dunia web development dimulai dari rasa ingin tahu bagaimana sebuah ide dapat diubah menjadi produk digital yang berguna. Saya terbiasa bekerja dengan teknologi modern seperti React, Next.js, TypeScript, Tailwind CSS, serta integrasi backend Supabase."}
            </motion.p>

            <motion.p variants={itemVariants}>
              {profile.bio_p3 || "Saya selalu memperhatikan detail tampilan, kerapihan struktur kode, serta performa aplikasi agar pengguna mendapatkan pengalaman terbaik."}
            </motion.p>
          </motion.div>

          {/* Stats Column — Staggered One-by-One Reveal */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8 pt-4 lg:pt-0"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="pb-6"
              >
                <div className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs uppercase font-medium tracking-wider text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
