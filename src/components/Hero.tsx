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

function TaglineScroll({ className = "" }: { className?: string }) {
  return (
    <motion.div variants={itemVariants} className={`flex items-end gap-3 sm:gap-4 md:gap-5 shrink-0 ${className}`}>
      <a
        href="#about"
        aria-label="Scroll to About"
        className="group flex items-center justify-center p-1 transition-transform duration-300 hover:translate-y-2 shrink-0"
      >
        <svg
          className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 text-[#0A0A0A] dark:text-[#ECECEC] stroke-[2]"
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

      <div className="text-xs font-black tracking-wider uppercase leading-snug max-w-[210px] sm:max-w-[240px] text-[#0A0A0A] dark:text-[#ECECEC]">
        I SUPPORT DESIGNERS AND AGENCIES WITH CREATIVE DEVELOPMENT
      </div>
    </motion.div>
  );
}

function NameHeading({ parts, className = "" }: { parts: string[]; className?: string }) {
  return (
    <motion.div variants={itemVariants} className={className}>
      <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[clamp(4.5rem,6vw,8.5rem)] font-black tracking-tighter leading-[0.84] uppercase font-sans text-right block">
        {parts.map((part, index) => (
          <span key={index} className="block">
            {part}
          </span>
        ))}
      </h2>
    </motion.div>
  );
}

export default function Hero({ profile }: HeroProps) {
  // Process full name into uppercase parts for line-by-line display
  const fullName = (profile.full_name || "NADHIV ADAM").toUpperCase();
  const nameParts = fullName.split(" ");

  return (
    <section
      id="home"
      className="relative h-[100svh] min-h-[100svh] w-full bg-[#E5E5E5] dark:bg-[#0E0E10] text-[#0A0A0A] dark:text-[#ECECEC] flex flex-col justify-between pt-20 sm:pt-24 lg:pt-24 pb-6 sm:pb-8 lg:pb-10 px-6 sm:px-10 lg:px-16 transition-colors duration-300 select-none overflow-x-hidden"
    >
      <motion.div
        variants={containerVariants}
        initial={false}
        animate="visible"
        className="w-full max-w-[1440px] mx-auto h-full flex flex-col justify-between"
      >
        {/* === MOBILE/TABLET LAYOUT (< 1024px) === */}
        <div className="flex flex-col lg:hidden h-full w-full justify-between">
          {/* Main Content Group — centered vertically with my-auto */}
          <div className="flex flex-col w-full my-auto gap-3 sm:gap-4 py-2">
            {/* Heading */}
            <motion.div variants={itemVariants} className="w-full shrink-0">
              <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[0.84] uppercase font-sans text-left">
                <span className="block">WEB</span>
                <span className="block">DEVELOPER</span>
              </h1>
            </motion.div>

            {/* Photo */}
            <motion.div
              variants={itemVariants}
              className="mx-auto relative w-[72%] sm:w-[65%] md:w-[55%] aspect-[1.25/1] sm:aspect-[1.3/1] max-h-[35svh] overflow-hidden bg-neutral-900 shadow-2xl group shrink-0 my-8 sm:my-6"
            >
              <Image
                src="/nadhiv-suit-original.webp"
                alt={profile.full_name || "Nadhiv Adam"}
                fill
                className="object-cover object-[center_20%] grayscale contrast-[1.1] brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 72vw, (max-width: 768px) 65vw, 55vw"
              />
            </motion.div>

            {/* Name */}
            <NameHeading parts={nameParts} className="w-full text-right shrink-0" />
          </div>

          {/* Tagline — stays pinned at the bottom */}
          <TaglineScroll className="pt-2" />
        </div>

        {/* === DESKTOP LAYOUT (>= 1024px, including iPad Pro) === */}
        {/* Desktop Top: Heading */}
        <motion.div variants={itemVariants} className="hidden lg:block w-full shrink-0">
          <h1 className="lg:text-[clamp(4.5rem,6vw,8.5rem)] font-black tracking-tighter leading-[0.84] uppercase font-sans text-left">
            <span className="block">WEB</span>
            <span className="block">DEVELOPER</span>
          </h1>
        </motion.div>

        {/* Desktop Middle: Photo (centered vertically in available middle space) */}
        <motion.div
          variants={itemVariants}
          className="hidden lg:flex items-center justify-center my-auto w-full flex-1 min-h-0 py-2"
        >
          <div className="relative w-auto h-full max-h-[38vh] xl:max-h-[44vh] aspect-[1.25/1] overflow-hidden bg-neutral-900 shadow-2xl group">
            <Image
              src="/nadhiv-suit-original.webp"
              alt={profile.full_name || "Nadhiv Adam"}
              fill
              className="object-cover object-[center_20%] grayscale contrast-[1.1] brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              priority
              fetchPriority="high"
              sizes="(max-width: 1280px) 420px, 520px"
            />
          </div>
        </motion.div>

        {/* Desktop Bottom: Tagline on Left + Name on Right */}
        <div className="hidden lg:flex flex-row items-end justify-between w-full gap-8 pb-1 shrink-0">
          {/* Bottom Left: Arrow + Tagline */}
          <TaglineScroll />

          {/* Bottom Right Name */}
          <NameHeading parts={nameParts} className="text-right w-auto" />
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




