"use client";

import * as React from "react";
import { ChevronDown, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export type AccentId = "coral" | "amber" | "cobalt" | "emerald" | "violet" | "slate";

export interface AccentItem {
  id: AccentId;
  label: string;
  hex: string;
}

export const ACCENT_GROUPS: { group: string; items: AccentItem[] }[] = [
  {
    group: "Warm",
    items: [
      { id: "coral", label: "Coral", hex: "#f15153" },
      { id: "amber", label: "Amber", hex: "#f59e0b" },
    ],
  },
  {
    group: "Cool",
    items: [
      { id: "cobalt", label: "Cobalt", hex: "#3b82f6" },
      { id: "emerald", label: "Emerald", hex: "#10b981" },
      { id: "violet", label: "Violet", hex: "#8b5cf6" },
    ],
  },
  {
    group: "Neutral",
    items: [{ id: "slate", label: "Slate", hex: "#71717a" }],
  },
];

export const ALL_ACCENTS: AccentItem[] = ACCENT_GROUPS.flatMap((g) => g.items);

interface AccentColorMenuProps {
  accentId: AccentId;
  onChange: (id: AccentId) => void;
  onSound?: () => void;
}

export default function AccentColorMenu({
  accentId,
  onChange,
  onSound,
}: AccentColorMenuProps) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  const active = ALL_ACCENTS.find((a) => a.id === accentId) ?? ALL_ACCENTS[0];

  React.useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onScroll = () => setOpen(false);
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => {
          onSound?.();
          setOpen((o) => !o);
        }}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-[11px] font-medium text-foreground transition-colors hover:bg-zinc-200/80 dark:hover:bg-zinc-800"
        aria-expanded={open}
        aria-label="Select accent color"
      >
        <span
          className="h-3 w-3 rounded-full shrink-0"
          style={{ backgroundColor: active.hex }}
        />
        <span>{active.label}</span>
        <ChevronDown
          className={`h-3 w-3 text-muted-foreground transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="absolute right-0 top-full mt-2 z-50 w-44 rounded-2xl bg-white dark:bg-zinc-900 p-2 shadow-xl space-y-2"
          >
            {ACCENT_GROUPS.map((section) => (
              <div key={section.group} className="space-y-1">
                <div className="px-2 pt-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/80">
                  {section.group}
                </div>
                <div className="space-y-0.5">
                  {section.items.map((item) => {
                    const selected = item.id === accentId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onChange(item.id);
                          onSound?.();
                          setOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg border-0 px-2 py-1.5 text-xs transition-colors ${
                          selected
                            ? "bg-zinc-100 dark:bg-zinc-800 font-medium text-foreground"
                            : "bg-transparent text-foreground/80 hover:bg-zinc-100/70 dark:hover:bg-zinc-800/60"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: item.hex }}
                          />
                          {item.label}
                        </span>
                        {selected && <Check className="h-3 w-3 text-foreground" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
