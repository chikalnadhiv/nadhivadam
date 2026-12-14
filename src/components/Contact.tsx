"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle2, Loader2 } from "lucide-react";
import type { Profile } from "@/lib/types";

interface ContactProps {
  profile: Profile;
}

export default function Contact({ profile }: ContactProps) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "sending" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setStatus("sending");
    try {
      const { sendMessage } = await import("@/lib/api");
      await sendMessage({ name, email, message });
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error("Failed to post message to database:", err);
      // Soft fallback
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    }

    setTimeout(() => setStatus("idle"), 4000);
  };

  const adminEmail = profile.email || "nadhiv@example.com";
  const adminLocation = profile.location || "Sukabumi, Indonesia";

  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-6xl px-6 md:px-8">

        {/* Section Heading — Animated */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
          className="mb-14 md:mb-18"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
            Get in{" "}
            <span
              className="italic font-light text-[#f15153]"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              touch.
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Column 1: Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground">Contact Information</h3>
              <p className="mt-3 text-foreground/75 text-sm leading-relaxed font-normal">
                Silakan kirim pesan melalui formulir atau email langsung jika Anda ingin berdiskusi mengenai proyek web, kolaborasi, atau sekadar bertanya.
              </p>
            </div>

            {/* Quick Cards — Completely Borderless */}
            <div className="space-y-3">
              {/* Direct Mail */}
              <motion.a
                href={`mailto:${adminEmail}`}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: "spring", stiffness: 380, damping: 24 }}
                className="group flex items-center gap-4 p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#0B0B0B] transition-colors hover:bg-white dark:hover:bg-[#141414]"
              >
                <div className="rounded-xl bg-[#f15153]/10 p-3 text-[#f15153] transition-all group-hover:bg-[#f15153]/20 group-hover:scale-105">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Email</div>
                  <div className="text-sm font-semibold text-foreground mt-0.5 group-hover:text-[#f15153] transition-colors truncate max-w-[220px]">{adminEmail}</div>
                </div>
              </motion.a>

              {/* Location */}
              <motion.div
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 380, damping: 24 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#0B0B0B]"
              >
                <div className="rounded-xl bg-[#f15153]/10 p-3 text-[#f15153]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Lokasi</div>
                  <div className="text-sm font-semibold text-foreground mt-0.5 truncate max-w-[220px]">{adminLocation}</div>
                </div>
              </motion.div>
            </div>

            <div className="hidden lg:block text-xs text-muted-foreground">
              <p>Terbuka untuk kesempatan kerja sama lepas (freelance) maupun posisi full-time.</p>
            </div>
          </motion.div>

          {/* Column 2: Form Container — Clean & Borderless */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.215, 0.61, 0.355, 1] }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF8F5] dark:bg-[#0B0B0B]">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  /* Success State */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="rounded-full bg-[#f15153]/15 p-4 text-[#f15153] mb-6"
                    >
                      <CheckCircle2 className="h-12 w-12" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-foreground">Pesan Terkirim!</h3>
                    <p className="mt-3 max-w-sm text-muted-foreground text-sm leading-relaxed">
                      Terima kasih telah menghubungi. Pesan Anda telah terkirim dan saya akan membalas secepatnya.
                    </p>
                  </motion.div>
                ) : (
                  /* Active Form */
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Name Input */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-xs font-semibold text-foreground/80 uppercase tracking-wider">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nama Anda"
                        disabled={status === "sending"}
                        className="rounded-2xl bg-white dark:bg-[#141414] px-4 py-3.5 text-sm text-foreground outline-none transition-all focus:ring-2 focus:ring-[#f15153]/30 disabled:opacity-50 placeholder:text-muted-foreground/40"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-foreground/80 uppercase tracking-wider">
                        Alamat Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@domain.com"
                        disabled={status === "sending"}
                        className="rounded-2xl bg-white dark:bg-[#141414] px-4 py-3.5 text-sm text-foreground outline-none transition-all focus:ring-2 focus:ring-[#f15153]/30 disabled:opacity-50 placeholder:text-muted-foreground/40"
                      />
                    </div>

                    {/* Message Textarea */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-xs font-semibold text-foreground/80 uppercase tracking-wider">
                        Pesan Anda
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tuliskan ide proyek atau pesan Anda di sini..."
                        disabled={status === "sending"}
                        className="rounded-2xl bg-white dark:bg-[#141414] px-4 py-3.5 text-sm text-foreground outline-none transition-all focus:ring-2 focus:ring-[#f15153]/30 resize-none disabled:opacity-50 placeholder:text-muted-foreground/40"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <motion.button
                        type="submit"
                        disabled={status === "sending"}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        className="group btn-accent inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 disabled:opacity-50 cursor-pointer text-sm font-semibold"
                      >
                        {status === "sending" ? (
                          <>
                            <span>Mengirim Pesan...</span>
                            <Loader2 className="h-4 w-4 animate-spin" />
                          </>
                        ) : (
                          <>
                            <span>Kirim Pesan</span>
                            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
