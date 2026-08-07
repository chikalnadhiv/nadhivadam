"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import type { Profile } from "@/lib/supabase";

interface HeroProps {
  profile: Profile;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.215, 0.61, 0.355, 1] as const,
    },
  },
};

export default function Hero({ profile }: HeroProps) {
  // Process full name into uppercase parts for line-by-line display
  const fullName = (profile.full_name || "NADHIV ADAM").toUpperCase();
  const nameParts = fullName.split(" ");

  return (
    <section
      id="home"
      className="relative h-[100svh] min-h-[100svh] w-full bg-[#E5E5E5] dark:bg-[#0E0E10] text-[#0A0A0A] dark:text-[#ECECEC] flex flex-col justify-between pt-24 sm:pt-28 lg:pt-24 pb-6 sm:pb-8 lg:pb-8 px-6 sm:px-10 lg:px-16 overflow-hidden transition-colors duration-300 select-none"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[1440px] mx-auto h-full flex flex-col justify-between overflow-hidden"
      >
        {/* TOP SECTION: Headline + Photo Banner */}
        <div className="flex flex-col items-start w-full">
          {/* Top Left Title */}
          <motion.div variants={itemVariants} className="w-full">
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[6rem] xl:text-[7.25rem] 2xl:text-[8.5rem] font-black tracking-tighter leading-[0.84] uppercase font-sans text-left">
              <span className="block">CREATIVE</span>
              <span className="block">DEVELOPER</span>
            </h1>
          </motion.div>

          {/* Photo Banner */}
          <motion.div
            variants={itemVariants}
            className="mt-2.5 sm:mt-4 lg:mt-4 relative w-full max-w-[320px] sm:max-w-[400px] md:max-w-[460px] lg:max-w-[340px] xl:max-w-[380px] aspect-[1.3/1] sm:aspect-[1.5/1] lg:aspect-[1.85/1] overflow-hidden bg-neutral-900 border border-black/15 dark:border-white/15 shadow-2xl group"
          >
            <Image
              src="/nadhiv-suit-original.png"
              alt={profile.full_name || "Nadhiv Adam"}
              fill
              className="object-cover object-[center_20%] grayscale contrast-[1.1] brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              priority
              sizes="(max-width: 640px) 320px, (max-width: 768px) 400px, 380px"
            />
          </motion.div>
        </div>

        {/* MIDDLE SECTION FOR MOBILE: Name Aligned Right */}
        <motion.div
          variants={itemVariants}
          className="w-full text-right lg:hidden my-auto"
        >
          <h2 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[0.84] uppercase font-sans text-right block">
            {nameParts.map((part, index) => (
              <span key={index} className="block">
                {part}
              </span>
            ))}
          </h2>
        </motion.div>

        {/* BOTTOM SECTION: Arrow Tagline on Left + Desktop Name on Right */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between w-full gap-4 lg:gap-8 pb-1">
          {/* Bottom Left: Arrow + Tagline */}
          <motion.div
            variants={itemVariants}
            className="flex items-end gap-3 sm:gap-4 md:gap-5"
          >
            <a
              href="#about"
              aria-label="Scroll to About"
              className="group flex items-center justify-center p-1 transition-transform duration-300 hover:translate-y-2 shrink-0"
            >
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 lg:w-11 lg:h-11 text-[#0A0A0A] dark:text-[#ECECEC] stroke-[2]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"
                />
              </svg>
            </a>

            <div className="text-xs sm:text-xs md:text-xs font-black tracking-wider uppercase leading-snug max-w-[210px] sm:max-w-[240px] text-[#0A0A0A] dark:text-[#ECECEC]">
              I SUPPORT DESIGNERS AND AGENCIES WITH CREATIVE DEVELOPMENT
            </div>
          </motion.div>

          {/* Desktop Only Bottom Right Name */}
          <motion.div
            variants={itemVariants}
            className="hidden lg:block text-right w-auto"
          >
            <h2 className="lg:text-[6rem] xl:text-[7.25rem] 2xl:text-[8.5rem] font-black tracking-tighter leading-[0.84] uppercase font-sans">
              {nameParts.map((part, index) => (
                <span key={index} className="block">
                  {part}
                </span>
              ))}
            </h2>
          </motion.div>
        </div>

        {/* Hidden SEO Text */}
        <div className="sr-only">
          <p>
            As a <strong>Web Developer</strong> based in Sukabumi, Indonesia, I specialize in building high-performance digital experiences using modern technologies including <strong>React</strong>, <strong>Next.js</strong>, <strong>TypeScript</strong>, and <strong>Tailwind CSS</strong>.
          </p>
        </div>
      </motion.div>
    </section>
  );
}



