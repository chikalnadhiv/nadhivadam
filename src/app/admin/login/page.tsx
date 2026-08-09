"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/components/ui/Toast";
import {
  Loader2,
  Eye,
  EyeOff,
  Sparkles,
  Sun,
  SunMedium,
  Moon,
  Code2,
  Layers,
  Terminal,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useTheme } from "next-themes";

import { getStoredQuotes, QuoteItem } from "@/lib/quotes";

export default function AdminLoginPage() {
  const router = useRouter();
  const { user, loading: authLoading, signIn, isMocked } = useAuth();
  const toast = useToast();
  const { theme, setTheme } = useTheme();

  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const [quotes, setQuotes] = React.useState<QuoteItem[]>([]);
  const [quoteIndex, setQuoteIndex] = React.useState(0);

  React.useEffect(() => {
    setMounted(true);
    setQuotes(getStoredQuotes());

    const handleQuotesChange = () => {
      setQuotes(getStoredQuotes());
    };

    window.addEventListener("nadhiv-quotes-change", handleQuotesChange);
    return () => {
      window.removeEventListener("nadhiv-quotes-change", handleQuotesChange);
    };
  }, []);

  // Auto rotate quotes every 6 seconds
  React.useEffect(() => {
    if (quotes.length === 0) return;
    const timer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [quotes.length]);

  // Redirect if authenticated
  React.useEffect(() => {
    if (!authLoading && user) {
      router.replace("/admin/dashboard");
    }
  }, [user, authLoading, router]);

  const handleFillDemo = () => {
    const defaultUser =
      (typeof window !== "undefined" &&
        localStorage.getItem("nadhiv_admin_username")) ||
      "admin";
    const defaultPass =
      (typeof window !== "undefined" &&
        localStorage.getItem("nadhiv_admin_password")) ||
      "password";
    setUsername(defaultUser);
    setPassword(defaultPass);
    toast.success("Demo credentials loaded!");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error("Please enter both username and password.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await signIn(username, password);
      if (error) {
        toast.error(error.message);
      } else {
        toast.success("Welcome back, Administrator!");
        router.replace("/admin/dashboard");
      }
    } catch (err: any) {
      toast.error(err.message || "An unexpected error occurred.");
    } finally {
      setSubmitting(false);
    }
  };

  const activeQuote = quotes[quoteIndex] || quotes[0];

  if (authLoading || user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F0A1A] text-white">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#f15153]" />
          <p className="text-zinc-400 text-xs font-medium tracking-wide">
            Loading Admin Access...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row font-sans selection:bg-zinc-500/30 overflow-hidden">
      {/* LEFT COLUMN - Animated Swapping Brand Section (Black in Light, White in Dark) */}
      <div className="relative w-full lg:w-[46%] xl:w-[42%] min-h-[420px] lg:min-h-screen p-8 sm:p-12 flex flex-col justify-between overflow-hidden transition-all duration-700 ease-in-out bg-[#09090b] dark:bg-white text-white dark:text-black">
        {/* Top Brand Logo */}
        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl md:text-3xl font-bold italic tracking-tight text-white dark:text-black hover:opacity-90 transition-colors duration-700 select-none"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            Nadhiv.
          </Link>
        </div>

        {/* Center Graphic Showcase */}
        <div className="relative z-10 my-10 lg:my-auto py-4 flex flex-col items-center">
          <div className="text-center mb-6">
            <span className="text-xs font-bold tracking-widest text-zinc-400 dark:text-zinc-500 uppercase">
              Powered By Modern Stack
            </span>
          </div>

          {/* Overlapping Badges Container */}
          <div className="relative w-full max-w-sm h-60 flex items-center justify-center">
            {/* Background Geometric Accent Blocks */}
            <div className="absolute top-4 left-6 w-16 h-16 bg-[#f15153] rounded-2xl rotate-12 shadow-xl opacity-90 transition-transform duration-500 hover:scale-105" />
            <div className="absolute top-2 right-8 w-20 h-20 bg-[#8B5CF6] rounded-3xl -rotate-6 shadow-xl opacity-90 transition-transform duration-500 hover:scale-105" />
            <div className="absolute bottom-6 left-12 w-24 h-16 bg-[#38BDF8] rounded-2xl rotate-6 shadow-xl opacity-90 transition-transform duration-500 hover:scale-105" />

            {/* Foreground Badge 1: Next.js */}
            <div className="absolute top-3 right-6 z-20 bg-[#121215] dark:bg-white text-white dark:text-black border-0 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 -rotate-3 hover:rotate-0 transition-all duration-700">
              <Code2 className="h-4 w-4 text-[#f15153]" />
              <span className="text-xs font-bold font-mono">Next.js 16 App Router</span>
            </div>

            {/* Foreground Badge 2: Full-Stack */}
            <div className="absolute top-16 left-4 z-30 bg-[#121215] dark:bg-white text-white dark:text-black border-0 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 rotate-3 hover:rotate-0 transition-all duration-700">
              <Layers className="h-4 w-4 text-sky-400" />
              <span className="text-xs font-bold font-mono">TypeScript & React</span>
            </div>

            {/* Foreground Badge 3: Supabase & Security */}
            <div className="absolute bottom-4 right-10 z-30 bg-[#121215] dark:bg-white text-white dark:text-black border-0 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 -rotate-2 hover:rotate-0 transition-all duration-700">
              <Terminal className="h-4 w-4 text-[#f15153]" />
              <span className="text-xs font-bold font-mono">Supabase Storage</span>
            </div>
          </div>
        </div>

        {/* Bottom Testimonial / Personal Note Card */}
        {activeQuote && (
          <div className="relative z-10 rounded-2xl bg-zinc-900/90 dark:bg-zinc-100 text-white dark:text-black border-0 p-5.5 shadow-xl min-h-[145px] flex flex-col justify-between transition-all duration-700">
            <div className="min-h-[58px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={quoteIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="text-xs sm:text-sm text-zinc-200 dark:text-zinc-800 leading-relaxed italic transition-colors duration-700"
                >
                  &ldquo;{activeQuote.text}&rdquo;
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-zinc-800 dark:border-zinc-200 mt-2 transition-colors duration-700">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white dark:bg-black text-black dark:text-white font-bold text-xs flex items-center justify-center shadow-xs transition-colors duration-700">
                  {activeQuote.avatar || "NA"}
                </div>
                <div>
                  <div className="text-xs font-bold text-white dark:text-black transition-colors duration-700">
                    {activeQuote.author}
                  </div>
                  <div className="text-[11px] text-zinc-400 dark:text-zinc-600 transition-colors duration-700">
                    {activeQuote.role}
                  </div>
                </div>
              </div>

              {/* Interactive Animated Pagination Dots */}
              <div className="flex items-center gap-1.5">
                {quotes.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setQuoteIndex(idx)}
                    className={`rounded-full transition-all duration-300 cursor-pointer border-0 ${
                      quoteIndex === idx
                        ? "w-4 h-2 bg-white dark:bg-black"
                        : "w-2 h-2 bg-zinc-700 dark:bg-zinc-300 hover:bg-zinc-500"
                    }`}
                    aria-label={`Go to quote ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* RIGHT COLUMN - Animated Swapping Login Form Section (White in Light, Black in Dark) */}
      <div className="relative flex-1 p-8 sm:p-12 lg:p-16 flex flex-col justify-between items-center min-h-[500px] lg:min-h-screen transition-all duration-700 ease-in-out bg-white dark:bg-[#09090b] text-black dark:text-white">
        {/* Top Header Bar */}
        <div className="w-full flex items-center justify-between lg:justify-end gap-4 mb-6">
          <Link
            href="/"
            className="lg:hidden text-xs font-bold text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors duration-700"
          >
            ← Back to Portfolio
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="hidden lg:inline-flex items-center gap-1 text-xs font-bold text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors duration-700 underline underline-offset-4"
            >
              Back to Portfolio
            </Link>

            {mounted && (
              <motion.button
                whileTap={{ scale: 0.85, rotate: 180 }}
                transition={{ duration: 0.4 }}
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2.5 rounded-full border-0 bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:scale-105 transition-all cursor-pointer shadow-xs"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? (
                  <SunMedium className="h-4 w-4 text-zinc-100" />
                ) : (
                  <Moon className="h-4 w-4 text-zinc-600" />
                )}
              </motion.button>
            )}
          </div>
        </div>

        {/* Center Form */}
        <div className="w-full max-w-sm my-auto py-6">
          {/* Header Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-black dark:text-white mb-2 transition-colors duration-700">
              Admin Login
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 transition-colors duration-700">
              Welcome back! Please enter your details below.
            </p>
          </div>

          {/* Demo Mode Banner */}
          {isMocked && (
            <div className="mb-6 rounded-2xl border-0 bg-zinc-100 dark:bg-zinc-900 p-3.5 text-xs text-zinc-600 dark:text-zinc-300 transition-colors duration-700">
              <div className="flex items-center justify-between font-bold mb-1 text-black dark:text-white">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  Demo Access
                </span>
                <button
                  type="button"
                  onClick={handleFillDemo}
                  className="px-2.5 py-1 rounded-lg bg-black dark:bg-white text-white dark:text-black font-bold text-[10px] hover:opacity-90 transition-all cursor-pointer border-0"
                >
                  Auto-fill Demo
                </button>
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 transition-colors duration-700">
                User: <code className="font-mono font-semibold text-zinc-800 dark:text-zinc-200">admin</code> | Pass: <code className="font-mono font-semibold text-zinc-800 dark:text-zinc-200">password</code>
              </p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 transition-colors duration-700">
                Username
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full px-4 py-3.5 rounded-xl border-0 bg-zinc-100 dark:bg-zinc-900 text-sm text-black dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all duration-700 font-medium"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 transition-colors duration-700">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-4 pr-10 py-3.5 rounded-xl border-0 bg-zinc-100 dark:bg-zinc-900 text-sm text-black dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all duration-700 font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer border-0"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* High Contrast Monochrome Pill Button (Black in Light, White in Dark) */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-2 py-3.5 px-6 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-sm tracking-wide shadow-sm hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-[0.99] transition-all duration-700 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none border-0"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <footer className="w-full text-center py-2 text-xs text-zinc-400 dark:text-zinc-500 transition-colors duration-700">
          &copy; {new Date().getFullYear()} Nadhiv Portfolio. Private Administrator Access.
        </footer>
      </div>
    </div>
  );
}




