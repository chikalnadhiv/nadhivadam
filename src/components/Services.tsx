"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Layout, Smartphone, Code2, Gauge } from "lucide-react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const serviceData = [
  {
    id: "web-app",
    index: "01",
    title: "Web App & Dashboard",
    description:
      "Pengembangan aplikasi web kustom, dashboard admin, dan platform SaaS modern dengan arsitektur yang scalable, aman, serta integrasi database real-time.",
    icon: Layout,
  },
  {
    id: "company-profile",
    index: "02",
    title: "Company Profile & Landing Page",
    description:
      "Pembuatan website profil perusahaan dan landing page berdesain modern, responsif di semua perangkat, serta dioptimasi untuk kecepatan dan aksesibilitas.",
    icon: Smartphone,
  },
  {
    id: "ui-ux-dev",
    index: "03",
    title: "Frontend & UI/UX Development",
    description:
      "Menerjemahkan desain visual menjadi kode Next.js & React yang presisi pixel, dilengkapi micro-interactions dan animasi halus menggunakan Motion.",
    icon: Code2,
  },
  {
    id: "seo-optimization",
    index: "04",
    title: "Optimasi Performa & Technical SEO",
    description:
      "Peningkatan kecepatan loading website (Core Web Vitals), perbaikan struktur HTML semantik, dan penerapan teknik SEO agar mudah ditemukan di mesin pencari.",
    icon: Gauge,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-background overflow-hidden">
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
            Services &amp;{" "}
            <span
              className="italic font-light text-[#f15153]"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              solutions.
            </span>
          </h2>
        </motion.div>

        {/* Services Grid — Alternating Left & Right One-by-One Reveal */}
        <div className="grid gap-6 md:grid-cols-2">
          {serviceData.map((service, idx) => {
            const Icon = service.icon;
            const fromLeft = idx % 2 === 0;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: fromLeft ? -48 : 48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.99 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.12,
                  ease: EASE_OUT_EXPO,
                  y: { type: "spring", stiffness: 320, damping: 24 },
                }}
                className="group flex flex-col justify-between p-8 sm:p-9 rounded-3xl bg-[#FAF8F5] dark:bg-[#0B0B0B] transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-7">
                    <div className="w-fit rounded-2xl bg-secondary dark:bg-muted/80 p-3.5 text-foreground/80 group-hover:text-[#f15153] group-hover:bg-[#f15153]/12 transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3">
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-muted-foreground/70 group-hover:text-[#f15153] transition-colors tracking-wider">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-foreground group-hover:text-[#f15153] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-foreground/75 dark:text-foreground/75 font-normal">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
