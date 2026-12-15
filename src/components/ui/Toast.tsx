"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, AlertTriangle, Check, Info, X } from "lucide-react";

export type ToastType = "success" | "error" | "warning" | "info";

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  toast: {
    success: (message: string) => void;
    error: (message: string) => void;
    warning: (message: string) => void;
    info: (message: string) => void;
  };
}

const ToastContext = React.createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  const addToast = React.useCallback((message: string, type: ToastType) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto-remove after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toastHelpers = React.useMemo(
    () => ({
      success: (msg: string) => addToast(msg, "success"),
      error: (msg: string) => addToast(msg, "error"),
      warning: (msg: string) => addToast(msg, "warning"),
      info: (msg: string) => addToast(msg, "info"),
    }),
    [addToast]
  );

  return (
    <ToastContext.Provider value={{ toast: toastHelpers }}>
      {children}

      {/* Floating Banners Portal Container */}
      <div className="fixed bottom-5 right-5 z-55 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => {
            const accent =
              toast.type === "success"
                ? {
                    label: "Success",
                    badge:
                      "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/25",
                    glow: "from-emerald-500/10 via-emerald-500/[0.02] to-transparent",
                    bar: "bg-emerald-500",
                    icon: <Check className="h-4 w-4 stroke-[2.5]" />,
                  }
                : toast.type === "error"
                ? {
                    label: "Error",
                    badge:
                      "bg-rose-500/15 text-rose-600 dark:text-rose-400 ring-1 ring-rose-500/25",
                    glow: "from-rose-500/10 via-rose-500/[0.02] to-transparent",
                    bar: "bg-rose-500",
                    icon: <AlertCircle className="h-4 w-4" />,
                  }
                : toast.type === "warning"
                ? {
                    label: "Warning",
                    badge:
                      "bg-amber-500/15 text-amber-600 dark:text-amber-400 ring-1 ring-amber-500/25",
                    glow: "from-amber-500/10 via-amber-500/[0.02] to-transparent",
                    bar: "bg-amber-500",
                    icon: <AlertTriangle className="h-4 w-4" />,
                  }
                : {
                    label: "Info",
                    badge:
                      "bg-sky-500/15 text-sky-600 dark:text-sky-400 ring-1 ring-sky-500/25",
                    glow: "from-sky-500/10 via-sky-500/[0.02] to-transparent",
                    bar: "bg-sky-500",
                    icon: <Info className="h-4 w-4" />,
                  };

            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 24, scale: 0.96, transition: { duration: 0.15 } }}
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                className="relative overflow-hidden pointer-events-auto flex items-center gap-3.5 rounded-2xl border-0 ring-1 ring-zinc-200/90 dark:ring-white/10 bg-white/95 dark:bg-[#111113]/95 backdrop-blur-xl px-4 py-3.5 shadow-2xl shadow-black/15 dark:shadow-black/60"
              >
                {/* Subtle left ambient glow */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${accent.glow}`}
                />

                {/* Icon Badge */}
                <span
                  className={`relative z-10 shrink-0 flex h-8 w-8 items-center justify-center rounded-full ${accent.badge}`}
                >
                  {accent.icon}
                </span>

                {/* Message content */}
                <div className="relative z-10 flex-1 min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 leading-none mb-1">
                    {accent.label}
                  </p>
                  <p className="text-[13px] font-medium leading-snug text-zinc-900 dark:text-zinc-100">
                    {toast.message}
                  </p>
                </div>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => removeToast(toast.id)}
                  aria-label="Dismiss notification"
                  className="relative z-10 shrink-0 rounded-lg p-1.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors cursor-pointer border-0 bg-transparent"
                >
                  <X className="h-3.5 w-3.5" />
                </button>

                {/* Auto-dismiss progress bar */}
                <motion.span
                  initial={{ scaleX: 1 }}
                  animate={{ scaleX: 0 }}
                  transition={{ duration: 4, ease: "linear" }}
                  className={`absolute bottom-0 left-0 right-0 h-[2px] origin-left opacity-80 ${accent.bar}`}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context.toast;
}
