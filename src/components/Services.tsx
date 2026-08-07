"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import { Layout, Smartphone, Code2, Gauge } from "lucide-react";

const serviceData = [
  {
    id: "web-app",
    title: "Web App & Dashboard",
    description:
      "Pengembangan aplikasi web kustom, dashboard admin, dan platform SaaS modern dengan arsitektur yang scalable, aman, serta integrasi database real-time.",
    icon: Layout,
  },
  {
    id: "company-profile",
    title: "Company Profile & Landing Page",
    description:
      "Pembuatan website profil perusahaan dan landing page berdesain modern, responsif di semua perangkat, serta dioptimasi untuk kecepatan dan aksesibilitas.",
    icon: Smartphone,
  },
  {
    id: "ui-ux-dev",
    title: "Frontend & UI/UX Development",
    description:
      "Menerjemahkan desain visual menjadi kode Next.js & React yang presisi pixel, dilengkapi micro-interactions dan animasi halus menggunakan Framer Motion.",
    icon: Code2,
  },
  {
    id: "seo-optimization",
    title: "Optimasi Performa & Technical SEO",
    description:
      "Peningkatan kecepatan loading website (Core Web Vitals), perbaikan struktur HTML semantik, dan penerapan teknik SEO agar mudah ditemukan di mesin pencari.",
    icon: Gauge,
  },
];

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

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.215, 0.61, 0.355, 1] as const,
    },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-background overflow-hidden">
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
            Services &amp;{" "}
            <span
              className="italic font-light text-[#f15153]"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              solutions.
            </span>
          </h2>
        </motion.div>

        {/* Services Grid — Staggered Card Reveal */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-2"
        >
          {serviceData.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="group flex flex-col justify-between p-8 rounded-3xl bg-[#FAF8F5] dark:bg-[#130B1C]/60 transition-all hover:shadow-xs"
              >
                <div>
                  <div className="mb-6 w-fit rounded-2xl bg-secondary dark:bg-muted p-4 text-foreground/80 group-hover:text-[#f15153] group-hover:bg-[#f15153]/10 transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground group-hover:text-[#f15153] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/75 dark:text-foreground/80 font-normal">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
