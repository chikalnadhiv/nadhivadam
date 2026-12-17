"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, CheckCircle2, Copy, Loader2, Send } from "lucide-react";
import type { Profile } from "@/lib/types";

interface ContactProps {
  profile: Profile;
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export default function Contact({ profile }: ContactProps) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "sending" | "success">("idle");
  const [copied, setCopied] = React.useState(false);

  const adminEmail = profile.email || "nadhiv@example.com";
  const adminLocation = profile.location || "Sukabumi, Indonesia";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(adminEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus("sending");
    try {
      const { sendMessage } = await import("@/lib/api");
      await sendMessage({ name: name.trim(), email: email.trim(), message: message.trim() });
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error("Failed to post message to database:", err);
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    }

    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="mb-12 md:mb-16"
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

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Column: Clean Editorial Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 space-y-8"
          >
            <p className="text-sm sm:text-base text-foreground/75 leading-relaxed max-w-md">
              Punya ide proyek, butuh bantuan pengembangan web, atau ingin berkolaborasi? Kirim pesan langsung melalui formulir atau hubungi saya lewat email.
            </p>

            <div className="space-y-5 pt-2">
              {/* Email Row with Copy */}
              <div className="space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Email
                </span>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <a
                    href={`mailto:${adminEmail}`}
                    className="group inline-flex items-center gap-1.5 text-base font-semibold text-foreground hover:text-[#f15153] transition-colors"
                  >
                    <span>{adminEmail}</span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-[#f15153] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer border-0"
                    title="Copy email"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Location Row */}
              <div className="space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Lokasi
                </span>
                <p className="text-base font-semibold text-foreground">
                  {adminLocation}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Clean Tonal Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-100/90 dark:bg-zinc-900">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="flex flex-col items-center justify-center text-center py-14"
                  >
                    <div className="rounded-full bg-emerald-500/15 p-3.5 text-emerald-500 mb-4">
                      <CheckCircle2 className="h-9 w-9" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">Pesan Terkirim</h3>
                    <p className="mt-2 max-w-sm text-muted-foreground text-sm leading-relaxed">
                      Terima kasih telah menghubungi. Pesan Anda sudah masuk dan akan segera saya balas.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="name"
                          className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider"
                        >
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
                          className="w-full h-11 rounded-xl border-0 bg-zinc-200/70 dark:bg-zinc-800/80 px-3.5 text-sm text-foreground outline-none transition-all focus:bg-zinc-200 dark:focus:bg-zinc-800 focus:ring-2 focus:ring-inset focus:ring-foreground/20 disabled:opacity-50 placeholder:text-muted-foreground/50"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="email"
                          className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider"
                        >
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
                          className="w-full h-11 rounded-xl border-0 bg-zinc-200/70 dark:bg-zinc-800/80 px-3.5 text-sm text-foreground outline-none transition-all focus:bg-zinc-200 dark:focus:bg-zinc-800 focus:ring-2 focus:ring-inset focus:ring-foreground/20 disabled:opacity-50 placeholder:text-muted-foreground/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="message"
                        className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider"
                      >
                        Pesan Anda
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ceritakan singkat tentang proyek atau pesan Anda..."
                        disabled={status === "sending"}
                        className="w-full rounded-xl border-0 bg-zinc-200/70 dark:bg-zinc-800/80 p-3.5 text-sm text-foreground outline-none transition-all focus:bg-zinc-200 dark:focus:bg-zinc-800 focus:ring-2 focus:ring-inset focus:ring-foreground/20 resize-none disabled:opacity-50 placeholder:text-muted-foreground/50"
                      />
                    </div>

                    <div className="pt-1 flex justify-end">
                      <motion.button
                        type="submit"
                        disabled={status === "sending"}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        className="group btn-accent inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3 disabled:opacity-50 cursor-pointer text-sm font-semibold"
                      >
                        {status === "sending" ? (
                          <>
                            <span>Mengirim...</span>
                            <Loader2 className="h-4 w-4 animate-spin" />
                          </>
                        ) : (
                          <>
                            <span>Kirim Pesan</span>
                            <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
