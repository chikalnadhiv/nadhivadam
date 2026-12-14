"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#f15153]" />
          <p className="text-muted-foreground text-xs font-medium tracking-wide">
            Loading Admin Access...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row font-sans selection:bg-[#f15153]/20 overflow-x-hidden bg-background text-foreground">
      {/* LEFT COLUMN - Cohesive Dark Showcase Panel (Borderless) */}
      <div className="relative w-full lg:w-[46%] xl:w-[42%] min-h-[420px] lg:min-h-screen p-8 sm:p-12 flex flex-col justify-between overflow-hidden bg-[#09090b] text-white border-0">
        {/* Subtle Ambient Glow */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#f15153]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#8B5CF6]/10 blur-3xl" />

        {/* Top Brand Logo */}
        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl md:text-3xl font-bold italic tracking-tight text-white hover:opacity-90 transition-opacity select-none flex items-center gap-2.5"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            Nadhiv.
            <span className="text-zinc-500 not-italic font-sans text-sm font-medium">/ Admin</span>
          </Link>
        </div>

        {/* Center Graphic Showcase */}
        <div className="relative z-10 my-10 lg:my-auto py-4 flex flex-col items-center">
          <div className="text-center mb-6">
            <span className="text-[11px] font-bold tracking-widest text-zinc-400 uppercase">
              Powered By Modern Stack
            </span>
          </div>

          {/* Overlapping Badges Container */}
          <div className="relative w-full max-w-sm h-60 flex items-center justify-center">
            <div className="absolute top-4 left-6 w-16 h-16 bg-[#f15153] rounded-2xl rotate-12 shadow-xl opacity-90 transition-transform duration-500 hover:scale-105" />
            <div className="absolute top-2 right-8 w-20 h-20 bg-[#8B5CF6] rounded-3xl -rotate-6 shadow-xl opacity-90 transition-transform duration-500 hover:scale-105" />
            <div className="absolute bottom-6 left-12 w-24 h-16 bg-[#38BDF8] rounded-2xl rotate-6 shadow-xl opacity-90 transition-transform duration-500 hover:scale-105" />

            <div className="absolute top-3 right-6 z-20 bg-zinc-900/95 text-white border-0 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 -rotate-3 hover:rotate-0 transition-all duration-500 backdrop-blur-md">
              <Code2 className="h-4 w-4 text-[#f15153]" />
              <span className="text-xs font-bold font-mono">Next.js 16 App Router</span>
            </div>

            <div className="absolute top-16 left-4 z-30 bg-zinc-900/95 text-white border-0 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 rotate-3 hover:rotate-0 transition-all duration-500 backdrop-blur-md">
              <Layers className="h-4 w-4 text-sky-400" />
              <span className="text-xs font-bold font-mono">TypeScript & React</span>
            </div>

            <div className="absolute bottom-4 right-10 z-30 bg-zinc-900/95 text-white border-0 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 -rotate-2 hover:rotate-0 transition-all duration-500 backdrop-blur-md">
              <Terminal className="h-4 w-4 text-[#f15153]" />
              <span className="text-xs font-bold font-mono">Cloudflare Workers</span>
            </div>
          </div>
        </div>

        {/* Bottom Testimonial / Personal Note Card */}
        {activeQuote && (
          <div className="relative z-10 rounded-2xl bg-zinc-900/90 text-white border-0 p-5.5 shadow-xl min-h-[145px] flex flex-col justify-between backdrop-blur-md">
            <div className="min-h-[58px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={quoteIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="text-xs sm:text-sm text-zinc-200 leading-relaxed italic"
                >
                  &ldquo;{activeQuote.text}&rdquo;
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between pt-3 mt-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#f15153] text-white font-bold text-xs flex items-center justify-center shadow-xs">
                  {activeQuote.avatar || "NA"}
                </div>
                <div>
                  <div className="text-xs font-bold text-white">
                    {activeQuote.author}
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    {activeQuote.role}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {quotes.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setQuoteIndex(idx)}
                    className={`rounded-full transition-all duration-300 cursor-pointer border-0 ${
                      quoteIndex === idx
                        ? "w-4 h-2 bg-[#f15153]"
                        : "w-2 h-2 bg-zinc-700 hover:bg-zinc-500"
                    }`}
                    aria-label={`Go to quote ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* RIGHT COLUMN - Login Form Section */}
      <div className="relative flex-1 p-8 sm:p-12 lg:p-16 flex flex-col justify-between items-center min-h-[500px] lg:min-h-screen bg-background text-foreground">
        {/* Top Header Bar */}
        <div className="w-full flex items-center justify-between lg:justify-end gap-4 mb-6">
          <Link
            href="/"
            className="lg:hidden text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to Portfolio
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
            >
              Back to portfolio
            </Link>

            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="h-8 w-8 rounded-lg"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? (
                  <SunMedium className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Center Form */}
        <div className="w-full max-w-sm my-auto py-6">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground mb-2">
              Admin Login
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Welcome back! Please enter your credentials below.
            </p>
          </div>

          {isMocked && (
            <Card className="mb-6 p-3.5 text-xs text-muted-foreground">
              <div className="flex items-center justify-between font-bold mb-1 text-foreground">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  Demo Access
                </span>
                <Button
                  type="button"
                  variant="accent"
                  size="sm"
                  onClick={handleFillDemo}
                  className="h-7 px-2.5 text-[10px]"
                >
                  Auto-fill Demo
                </Button>
              </div>
              <p className="text-[11px] text-muted-foreground">
                User: <code className="font-mono font-semibold text-foreground">admin</code> | Pass: <code className="font-mono font-semibold text-foreground">password</code>
              </p>
            </Card>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Username
              </label>
              <Input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="h-11 font-medium"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-11 pr-10 font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground hover:text-foreground transition-colors cursor-pointer border-0 bg-transparent"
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

            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="w-full mt-2 rounded-lg"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </Button>
          </form>
        </div>

        {/* Footer */}
        <footer className="w-full text-center py-2 text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Nadhiv Portfolio. Private Administrator Access.
        </footer>
      </div>
    </div>
  );
}




