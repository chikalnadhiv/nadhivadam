"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  PanelLeftClose,
  PanelLeftOpen,
  Inbox,
  Layers,
  Compass,
  Settings,
  Menu,
  X,
  Home,
  Briefcase,
  FileText,
  User,
  ArrowUpRight,
  ArrowUp,
  Search,
  Check,
  Bell,
  Play,
  Pause,
} from "lucide-react";
import FloatingGalleryBar from "./FloatingGalleryBar";
import AccentColorMenu, { ALL_ACCENTS, type AccentId } from "./AccentColorMenu";

/* -------------------------------------------------------------------------- */
/* 01. Collapsible Workspace Sidebar                                          */
/* -------------------------------------------------------------------------- */
const SIDEBAR_ITEMS = [
  { id: "inbox", label: "Inbox", icon: Inbox, badge: "4" },
  { id: "projects", label: "Projects", icon: Layers },
  { id: "roadmap", label: "Roadmap", icon: Compass },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

function SidebarSpecimen() {
  const [collapsed, setCollapsed] = React.useState(false);
  const [active, setActive] = React.useState<string>("inbox");

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>01 / SIDEBAR NAVIGATION</span>
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-0 bg-zinc-200/90 dark:bg-zinc-800 px-2.5 py-1 text-[11px] font-medium text-foreground shadow-xs transition-colors hover:bg-zinc-300 dark:hover:bg-zinc-700"
        >
          {collapsed ? <PanelLeftOpen className="h-3 w-3" /> : <PanelLeftClose className="h-3 w-3" />}
          {collapsed ? "Expand" : "Collapse"}
        </button>
      </div>

      {/* Specimen Frame */}
      <div className="my-4 flex h-64 overflow-hidden rounded-xl bg-white dark:bg-zinc-950 shadow-sm">
        <motion.aside
          animate={{ width: collapsed ? 56 : 196 }}
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
          className="flex shrink-0 flex-col justify-between bg-zinc-50 dark:bg-zinc-900/90 p-2"
        >
          <div className="space-y-1">
            <div className="flex h-9 items-center gap-2.5 px-2">
              <div className="h-5 w-5 shrink-0 rounded-md bg-foreground text-background flex items-center justify-center text-[10px] font-bold">
                N
              </div>
              {!collapsed && (
                <span className="truncate text-xs font-semibold text-foreground">
                  Studio OS
                </span>
              )}
            </div>

            <div className="pt-2 space-y-0.5">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(item.id)}
                    className={`relative flex w-full cursor-pointer items-center gap-2.5 rounded-lg border-0 px-2.5 py-2 text-xs transition-colors ${
                      isActive
                        ? "text-foreground font-medium"
                        : "bg-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="sidebar-specimen-active"
                        transition={{ type: "spring", stiffness: 460, damping: 34 }}
                        className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-950 shadow-xs"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                    {!collapsed && (
                      <span className="relative z-10 flex-1 truncate text-left">
                        {item.label}
                      </span>
                    )}
                    {!collapsed && "badge" in item && item.badge && (
                      <span className="relative z-10 rounded-full bg-zinc-200/80 dark:bg-zinc-800 px-1.5 py-0.5 font-medium tabular-nums text-[9px] text-foreground">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-2 pt-2.5 pb-1">
            <span className="h-5 w-5 shrink-0 rounded-full bg-[var(--lab-accent)]/15 text-[var(--lab-accent)] flex items-center justify-center font-medium tabular-nums text-[10px] font-semibold">
              NA
            </span>
            {!collapsed && (
              <div className="min-w-0">
                <div className="truncate text-[11px] font-medium text-foreground">Nadhiv</div>
                <div className="truncate text-[9px] text-muted-foreground">Designer</div>
              </div>
            )}
          </div>
        </motion.aside>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div className="flex items-center justify-between pb-2.5">
            <span className="text-xs font-medium capitalize text-foreground">{active}</span>
            <span className="font-medium tabular-nums text-[10px] text-muted-foreground">
              w:{collapsed ? "56px" : "196px"}
            </span>
          </div>
          <div className="space-y-2 py-3">
            <div className="h-2.5 w-2/3 rounded bg-zinc-100 dark:bg-zinc-800/80" />
            <div className="h-2.5 w-1/2 rounded bg-zinc-100 dark:bg-zinc-800/80" />
            <div className="h-14 w-full rounded-lg bg-zinc-100/70 dark:bg-zinc-900/60" />
          </div>
          <div className="font-medium tabular-nums text-[10px] text-muted-foreground/70">
            Active route: /{active}
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Collapsible rail with shared-layout active indicator and compact icon mode.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 02. Mobile Navbar & Drawer                                                 */
/* -------------------------------------------------------------------------- */
const MOBILE_TABS = [
  { id: "home", label: "Home", icon: Home },
  { id: "work", label: "Work", icon: Briefcase },
  { id: "notes", label: "Notes", icon: FileText },
  { id: "profile", label: "About", icon: User },
] as const;

function MobileNavbarSpecimen() {
  const [variant, setVariant] = React.useState<"drawer" | "dock">("drawer");
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [tab, setTab] = React.useState<string>("home");

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>02 / MOBILE NAVBAR</span>
        <div className="flex items-center gap-1 rounded-lg bg-zinc-200/90 dark:bg-zinc-800 p-1">
          {(["drawer", "dock"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => {
                setVariant(v);
                setDrawerOpen(false);
              }}
              className={`cursor-pointer rounded-md border-0 px-2.5 py-1 font-medium tabular-nums text-[11px] font-medium capitalize transition-colors ${
                variant === v
                  ? "bg-foreground text-background shadow-xs"
                  : "bg-transparent text-foreground/70 hover:text-foreground"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Viewport Frame */}
      <div className="my-4 flex justify-center">
        <div className="relative flex h-64 w-[270px] flex-col justify-between overflow-hidden rounded-2xl bg-white dark:bg-zinc-950 shadow-sm">
          {/* Top Bar */}
          <div className="flex items-center justify-between px-3.5 py-2.5">
            <span
              className="text-sm font-bold italic text-foreground"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Nadhiv.
            </span>
            {variant === "drawer" ? (
              <button
                type="button"
                onClick={() => setDrawerOpen((o) => !o)}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border-0 bg-zinc-100 dark:bg-zinc-900 text-foreground"
                aria-label="Toggle mobile menu"
              >
                {drawerOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
              </button>
            ) : (
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
            )}
          </div>

          {/* Screen Body */}
          <div className="relative flex-1 p-3.5">
            <div className="space-y-2">
              <div className="font-medium tabular-nums text-[10px] uppercase tracking-wider text-muted-foreground">
                /{tab}
              </div>
              <div className="text-sm font-medium text-foreground">
                Clean mobile hierarchy
              </div>
              <div className="h-16 rounded-lg bg-zinc-100/80 dark:bg-zinc-900/80" />
            </div>

            {/* Slide-down Drawer */}
            <AnimatePresence>
              {variant === "drawer" && drawerOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute inset-x-2 top-2 z-20 rounded-xl bg-zinc-50/95 dark:bg-zinc-900/95 backdrop-blur-md p-2 shadow-lg"
                >
                  {MOBILE_TABS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setTab(item.id);
                        setDrawerOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-lg border-0 px-2.5 py-2 text-xs transition-colors ${
                        tab === item.id
                          ? "bg-zinc-100 dark:bg-zinc-800 font-medium text-foreground"
                          : "bg-transparent text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-50" />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Tab Dock (for dock variant) */}
          {variant === "dock" ? (
            <div className="grid grid-cols-4 bg-zinc-50 dark:bg-zinc-900/80 px-1.5 py-1.5">
              {MOBILE_TABS.map((item) => {
                const Icon = item.icon;
                const isActive = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`flex cursor-pointer flex-col items-center gap-0.5 rounded-lg border-0 bg-transparent py-1 text-[10px] transition-colors ${
                      isActive ? "text-[var(--lab-accent)] font-medium" : "text-muted-foreground"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="px-3.5 py-2 font-medium tabular-nums text-[9px] text-muted-foreground/70">
              320px viewport · Tap menu icon
            </div>
          )}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Switch between top sheet drawer and thumb-friendly bottom tab dock.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. Editorial Hero Section                                                 */
/* -------------------------------------------------------------------------- */
function HeroSpecimen() {
  const [layout, setLayout] = React.useState<"split" | "centered">("split");

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>03 / HERO SECTION</span>
        <div className="flex items-center gap-1 rounded-lg bg-zinc-200/90 dark:bg-zinc-800 p-1">
          {(["split", "centered"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setLayout(mode)}
              className={`cursor-pointer rounded-md border-0 px-2.5 py-1 font-medium tabular-nums text-[11px] font-medium capitalize transition-colors ${
                layout === mode
                  ? "bg-foreground text-background shadow-xs"
                  : "bg-transparent text-foreground/70 hover:text-foreground"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="my-4 flex min-h-[256px] items-center rounded-xl bg-white dark:bg-zinc-950 p-6 shadow-sm">
        {layout === "split" ? (
          <div className="grid w-full grid-cols-1 sm:grid-cols-5 items-center gap-5">
            <div className="sm:col-span-3 space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 px-2.5 py-0.5 font-medium tabular-nums text-[10px] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Available for Q1
              </div>
              <h2 className="text-xl font-semibold tracking-tight text-foreground leading-snug">
                Interfaces built with{" "}
                <span
                  className="italic font-normal text-[var(--lab-accent)]"
                  style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                >
                  quiet precision
                </span>
                .
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Frontend engineering focused on typography, layout clarity, and tactile interaction.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <span className="rounded-full bg-foreground px-3.5 py-1.5 text-[11px] font-medium text-background">
                  View Work
                </span>
                <span className="rounded-full bg-zinc-100 dark:bg-zinc-900 px-3.5 py-1.5 text-[11px] font-medium text-foreground">
                  Contact
                </span>
              </div>
            </div>

            <div className="sm:col-span-2 flex h-32 flex-col justify-between rounded-xl bg-zinc-50 dark:bg-zinc-900/80 p-3.5">
              <div className="flex justify-between font-medium tabular-nums text-[9px] text-muted-foreground">
                <span>INDEX</span>
                <span>2026</span>
              </div>
              <div className="space-y-1">
                <div className="h-2 w-3/4 rounded bg-foreground/15" />
                <div className="h-2 w-1/2 rounded bg-foreground/10" />
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-auto flex max-w-sm flex-col items-center text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 px-2.5 py-0.5 font-medium tabular-nums text-[10px] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--lab-accent)]" />
              Design Engineer
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground leading-tight">
              Less noise,{" "}
              <span
                className="italic font-normal"
                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
              >
                sharper craft
              </span>
              .
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Structured grid systems, readable type scales, and zero decorative clutter.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="rounded-full bg-foreground px-4 py-1.5 text-[11px] font-medium text-background">
                Explore Index
              </span>
            </div>
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        Editorial hero patterns contrasting split composition and centered focus.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04. Structured Footer                                                      */
/* -------------------------------------------------------------------------- */
function FooterSpecimen() {
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 2600);
  };

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>04 / FOOTER ARCHITECTURE</span>
        <span>3-COL + COLOPHON</span>
      </div>

      <div className="my-4 flex flex-col justify-between rounded-xl bg-white dark:bg-zinc-950 p-5 shadow-sm min-h-[256px]">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5">
          <div className="col-span-2 sm:col-span-1 space-y-1.5">
            <span
              className="text-base font-bold italic text-foreground"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Nadhiv.
            </span>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Sukabumi, ID
            </p>
          </div>

          <div className="space-y-1.5 text-[11px]">
            <div className="font-medium tabular-nums text-[10px] text-muted-foreground">INDEX</div>
            <div className="text-foreground/80">Projects</div>
            <div className="text-foreground/80">Design</div>
            <div className="text-foreground/80">Animation</div>
          </div>

          <div className="space-y-1.5 text-[11px]">
            <div className="font-medium tabular-nums text-[10px] text-muted-foreground">CONNECT</div>
            <div className="text-foreground/80">GitHub</div>
            <div className="text-foreground/80">LinkedIn</div>
            <div className="text-foreground/80">Email</div>
          </div>

          <form onSubmit={handleSubmit} className="col-span-2 sm:col-span-1 space-y-2">
            <div className="font-medium tabular-nums text-[10px] text-muted-foreground">NOTES</div>
            <div className="flex items-center gap-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="h-7 w-full min-w-0 rounded-md border-0 bg-zinc-100 dark:bg-zinc-900 px-2 text-[11px] text-foreground outline-none"
              />
              <button
                type="submit"
                className="h-7 shrink-0 cursor-pointer rounded-md border-0 bg-foreground px-2 text-[10px] font-medium text-background"
              >
                {subscribed ? <Check className="h-3 w-3" /> : "Join"}
              </button>
            </div>
            {subscribed && (
              <div className="font-medium tabular-nums text-[10px] text-emerald-600 dark:text-emerald-400">
                Added to list.
              </div>
            )}
          </form>
        </div>

        <div className="flex items-center justify-between pt-4 font-medium tabular-nums text-[10px] text-muted-foreground">
          <span>© 2026 Nadhiv Adam</span>
          <span className="inline-flex items-center gap-1 text-foreground/70">
            Top <ArrowUp className="h-3 w-3" />
          </span>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Balanced multi-column footer with inline newsletter capture and colophon.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 05. Command Palette (⌘K)                                                   */
/* -------------------------------------------------------------------------- */
const COMMANDS = [
  { id: "projects", label: "Open Selected Projects", shortcut: "G P" },
  { id: "animation", label: "Launch Motion & Sound Lab", shortcut: "G A" },
  { id: "copy", label: "Copy Contact Email", shortcut: "C E" },
  { id: "source", label: "Inspect Design Tokens", shortcut: "T K" },
];

function CommandPaletteSpecimen() {
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState<string | null>(null);

  const filtered = COMMANDS.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>05 / COMMAND PALETTE</span>
        <span>⌘K SURFACE</span>
      </div>

      <div className="my-4 overflow-hidden rounded-xl bg-white dark:bg-zinc-950 shadow-sm">
        <div className="flex items-center gap-2 px-3.5 py-2.5 bg-zinc-50/70 dark:bg-zinc-900/50">
          <Search className="h-3.5 w-3.5 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command..."
            className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none"
          />
          <kbd className="rounded bg-zinc-200/70 dark:bg-zinc-800 px-1.5 py-0.5 font-medium tabular-nums text-[9px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="p-1.5 space-y-0.5 min-h-[150px]">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted-foreground">
              No matching commands.
            </div>
          ) : (
            filtered.map((cmd) => (
              <button
                key={cmd.id}
                type="button"
                onClick={() => {
                  setSelected(cmd.label);
                  setTimeout(() => setSelected(null), 1800);
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg border-0 bg-transparent px-2.5 py-2 text-xs text-foreground hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors"
              >
                <span>{cmd.label}</span>
                <span className="font-medium tabular-nums text-[10px] text-muted-foreground">
                  {cmd.shortcut}
                </span>
              </button>
            ))
          )}
        </div>

        {selected && (
          <div className="bg-zinc-50 dark:bg-zinc-900 px-3.5 py-1.5 font-medium tabular-nums text-[10px] text-[var(--lab-accent)]">
            Executed: {selected}
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        Keyboard-first command surface with live filtering and shortcut hints.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 06. Notification & Status Stack                                            */
/* -------------------------------------------------------------------------- */
interface ToastItem {
  id: number;
  title: string;
  detail: string;
}

function ToastStackSpecimen() {
  const [toasts, setToasts] = React.useState<ToastItem[]>([
    { id: 1, title: "Design tokens synced", detail: "Updated 14 color variables" },
  ]);
  const nextId = React.useRef(2);

  const pushToast = (title: string, detail: string) => {
    const id = nextId.current++;
    setToasts((prev) => [{ id, title, detail }, ...prev].slice(0, 3));
  };

  const dismiss = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>06 / STATUS TOASTS</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => pushToast("Changes saved", "Portfolio build #42 ready")}
            className="cursor-pointer rounded-lg border-0 bg-[var(--lab-accent)] px-3 py-1 font-medium tabular-nums text-[11px] font-medium text-white shadow-xs transition-opacity hover:opacity-90"
          >
            + Trigger
          </button>
        </div>
      </div>

      <div className="my-4 flex min-h-[196px] flex-col justify-end gap-2 rounded-xl bg-white dark:bg-zinc-950 p-4 shadow-sm">
        <AnimatePresence initial={false}>
          {toasts.length === 0 ? (
            <div className="my-auto text-center text-xs text-muted-foreground">
              Queue empty — click + Trigger
            </div>
          ) : (
            toasts.map((t) => (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                className="flex items-center justify-between rounded-lg bg-zinc-100/80 dark:bg-zinc-900 px-3 py-2.5"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Bell className="h-3.5 w-3.5 shrink-0 text-[var(--lab-accent)]" />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-medium text-foreground">{t.title}</div>
                    <div className="truncate text-[10px] text-muted-foreground">{t.detail}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(t.id)}
                  className="ml-2 cursor-pointer border-0 bg-transparent p-1 text-muted-foreground hover:text-foreground"
                  aria-label="Dismiss notification"
                >
                  <X className="h-3 w-3" />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      <p className="text-xs text-muted-foreground">
        Stackable status notifications with layout-animated entry and dismissal.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 07. Pricing & Billing Toggle                                               */
/* -------------------------------------------------------------------------- */
function PricingSpecimen() {
  const [annual, setAnnual] = React.useState(true);
  const [selectedPlan, setSelectedPlan] = React.useState<"starter" | "pro">("pro");

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>07 / PRICING TIERS</span>
        <div className="flex items-center gap-1 rounded-lg bg-zinc-200/90 dark:bg-zinc-800 p-1">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`cursor-pointer rounded-md border-0 px-2.5 py-1 font-medium tabular-nums text-[11px] font-medium transition-colors ${
              !annual ? "bg-foreground text-background shadow-xs" : "bg-transparent text-foreground/70 hover:text-foreground"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`cursor-pointer rounded-md border-0 px-2.5 py-1 font-medium tabular-nums text-[11px] font-medium transition-colors ${
              annual ? "bg-foreground text-background shadow-xs" : "bg-transparent text-foreground/70 hover:text-foreground"
            }`}
          >
            Annual
          </button>
        </div>
      </div>

      <div className="my-4 grid grid-cols-2 gap-3">
        {[
          { id: "starter" as const, name: "Starter", monthly: 12, annual: 9, note: "Personal sites" },
          { id: "pro" as const, name: "Studio", monthly: 29, annual: 22, note: "Client & team work" },
        ].map((plan) => {
          const active = selectedPlan === plan.id;
          const price = annual ? plan.annual : plan.monthly;
          return (
            <button
              key={plan.id}
              type="button"
              onClick={() => setSelectedPlan(plan.id)}
              className={`flex cursor-pointer flex-col justify-between rounded-xl border-0 p-4 text-left transition-all ${
                active
                  ? "bg-white dark:bg-zinc-800 shadow-sm ring-2 ring-[var(--lab-accent)]"
                  : "bg-white/60 dark:bg-zinc-800/45 hover:bg-white dark:hover:bg-zinc-800/80"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-medium text-foreground">{plan.name}</span>
                {active && <span className="h-2 w-2 rounded-full bg-[var(--lab-accent)]" />}
              </div>
              <div className="py-4">
                <span className="font-medium tabular-nums text-2xl font-semibold text-foreground">
                  ${price}
                </span>
                <span className="font-medium tabular-nums text-[10px] text-muted-foreground">/mo</span>
              </div>
              <span className="text-[11px] text-muted-foreground">{plan.note}</span>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground">
        Clean two-tier plan selector with annual/monthly billing toggle.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 08. Filterable Data Table                                                  */
/* -------------------------------------------------------------------------- */
const TABLE_ROWS = [
  { id: "PRJ-01", name: "Design System v2", status: "Active", updated: "2h ago" },
  { id: "PRJ-02", name: "Portfolio Refresh", status: "Active", updated: "1d ago" },
  { id: "PRJ-03", name: "Motion Guidelines", status: "Draft", updated: "4d ago" },
] as const;

function DataTableSpecimen() {
  const [filter, setFilter] = React.useState<"All" | "Active" | "Draft">("All");
  const [selectedId, setSelectedId] = React.useState<string>("PRJ-01");

  const rows = TABLE_ROWS.filter((r) => filter === "All" || r.status === filter);

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>08 / DATA TABLE</span>
        <div className="flex items-center gap-1 rounded-lg bg-zinc-200/90 dark:bg-zinc-800 p-1">
          {(["All", "Active", "Draft"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`cursor-pointer rounded-md border-0 px-2.5 py-1 font-medium tabular-nums text-[11px] font-medium transition-colors ${
                filter === tab
                  ? "bg-foreground text-background shadow-xs"
                  : "bg-transparent text-foreground/70 hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="my-4 overflow-hidden rounded-xl bg-white dark:bg-zinc-950 p-2 shadow-sm min-h-[168px]">
        <div className="space-y-1">
          {rows.map((row) => {
            const selected = selectedId === row.id;
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => setSelectedId(row.id)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-lg border-0 px-3 py-2.5 text-left text-xs transition-colors ${
                  selected
                    ? "bg-zinc-100 dark:bg-zinc-900"
                    : "bg-transparent hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      row.status === "Active" ? "bg-[var(--lab-accent)]" : "bg-zinc-400"
                    }`}
                  />
                  <span className="truncate font-medium text-foreground">{row.name}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0 font-medium tabular-nums text-[10px] text-muted-foreground">
                  <span>{row.status}</span>
                  <span>{row.updated}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Minimal filterable list table with status dots and row selection.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 09. Compact Media Player Bar                                               */
/* -------------------------------------------------------------------------- */
function MediaPlayerSpecimen() {
  const [playing, setPlaying] = React.useState(false);
  const [progress, setProgress] = React.useState(38);

  React.useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 1));
    }, 250);
    return () => clearInterval(id);
  }, [playing]);

  const totalSec = 220;
  const currentSec = Math.round((progress / 100) * totalSec);
  const fmt = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>09 / MEDIA PLAYER</span>
        <span>{playing ? "PLAYING" : "PAUSED"}</span>
      </div>

      <div className="my-auto py-6">
        <div className="rounded-2xl bg-white dark:bg-zinc-950 p-4 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-[var(--lab-accent)] text-white shadow-xs"
                aria-label={playing ? "Pause" : "Play"}
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
              </button>
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-foreground">
                  Quiet Precision — Ep. 04
                </div>
                <div className="truncate text-[11px] text-muted-foreground">
                  Design Systems &amp; Motion Notes
                </div>
              </div>
            </div>
            <span className="font-medium tabular-nums text-[10px] text-muted-foreground shrink-0">
              {fmt(currentSec)} / {fmt(totalSec)}
            </span>
          </div>

          <div
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
              setProgress(Math.round(pct));
            }}
            className="h-2 w-full cursor-pointer overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900"
          >
            <div
              className="h-full rounded-full bg-[var(--lab-accent)] transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Compact audio bar with interactive scrub track and timecode readout.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Architectural Metric Strip                                             */
/* -------------------------------------------------------------------------- */
function MetricStripSpecimen() {
  const [selected, setSelected] = React.useState(0);
  const metrics = [
    { label: "FIRST CONTENTFUL PAINT", value: "0.4s", delta: "98 / 100" },
    { label: "INTERACTION LATENCY", value: "14ms", delta: "60 fps" },
    { label: "BUNDLE FOOTPRINT", value: "38kb", delta: "gzipped" },
  ];

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>10 / METRIC STRIP</span>
        <span>CLICK TO FOCUS</span>
      </div>

      <div className="my-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {metrics.map((m, idx) => {
          const active = selected === idx;
          return (
            <button
              key={m.label}
              type="button"
              onClick={() => setSelected(idx)}
              className={`flex cursor-pointer flex-col justify-between rounded-xl border-0 p-4 text-left transition-all ${
                active
                  ? "bg-white dark:bg-zinc-800 shadow-sm ring-2 ring-[var(--lab-accent)]"
                  : "bg-white/60 dark:bg-zinc-800/45 hover:bg-white dark:hover:bg-zinc-800/80"
              }`}
            >
              <span className="font-medium tabular-nums text-[10px] text-muted-foreground">
                {m.label}
              </span>
              <div className="pt-4 flex items-baseline justify-between">
                <span className="font-medium tabular-nums text-2xl font-semibold text-foreground">
                  {m.value}
                </span>
                <span className="font-medium tabular-nums text-[10px] text-[var(--lab-accent)]">
                  {m.delta}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground">
        Three-column telemetry strip with high-contrast typographic hierarchy.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Design Showcase                                                       */
/* -------------------------------------------------------------------------- */
export default function DesignShowcase() {
  const [accentId, setAccentId] = React.useState<AccentId>("coral");
  const activeAccent = ALL_ACCENTS.find((a) => a.id === accentId) ?? ALL_ACCENTS[0];

  return (
    <div
      style={{
        "--lab-accent": activeAccent.hex,
        fontFamily: "var(--font-poppins), sans-serif",
      } as React.CSSProperties}
      className="min-h-screen bg-background text-foreground pb-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 pt-6 sm:pt-8">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-10">
          <Link
            href="/"
            className="text-xl font-bold italic tracking-tight text-foreground hover:opacity-75 transition-opacity select-none"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            Nadhiv.
          </Link>

          <div className="flex items-center gap-3">
            <AccentColorMenu accentId={accentId} onChange={setAccentId} />

            <span className="font-medium tabular-nums text-[11px] text-muted-foreground">
              DESIGN · 10
            </span>
          </div>
        </div>

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Intro cell (borderless, matching ProjectsGallery) */}
          <div className="flex flex-col justify-between min-h-[260px] pb-2">
            <div className="font-medium tabular-nums text-[11px] text-muted-foreground">
              DESIGN · 10
            </div>

            <div className="space-y-2 max-w-xs pt-12 md:pt-0">
              <h1 className="text-base font-semibold tracking-tight text-foreground">
                Design
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Handcrafted interface patterns — sidebars, mobile navigation, editorial
                heroes, footers, command surfaces, and data components.
              </p>
              <p className="text-xs text-muted-foreground/70 pt-1">
                10 interactive designs · {activeAccent.label}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70">
            <SidebarSpecimen />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70">
            <MobileNavbarSpecimen />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70">
            <HeroSpecimen />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70">
            <FooterSpecimen />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70">
            <CommandPaletteSpecimen />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70">
            <ToastStackSpecimen />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70">
            <PricingSpecimen />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70">
            <DataTableSpecimen />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70">
            <MediaPlayerSpecimen />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70 md:col-span-2">
            <MetricStripSpecimen />
          </div>
        </div>
      </div>

      <FloatingGalleryBar activeRoute="design" />
    </div>
  );
}
