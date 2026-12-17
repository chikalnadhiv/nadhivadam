"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, RotateCcw, Check, Play, Pause, Plus, Minus } from "lucide-react";
import FloatingGalleryBar from "./FloatingGalleryBar";
import AccentColorMenu, { ALL_ACCENTS, type AccentId } from "./AccentColorMenu";
import { soundEngine } from "@/lib/sound-engine";

/* -------------------------------------------------------------------------- */
/* 01. Tactile Detent Scrubber                                                */
/* -------------------------------------------------------------------------- */
function DetentScrubber() {
  const [step, setStep] = React.useState(4);
  const total = 12;

  const selectStep = (next: number) => {
    if (next === step) return;
    setStep(next);
    soundEngine.playScrub(next / (total - 1));
  };

  const angle = -135 + (step / (total - 1)) * 270;
  const freq = Math.round(770 + (step / (total - 1)) * 990);

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>01 / DETENT SCRUBBER</span>
        <span>
          {step + 1}/{total} · {freq} Hz
        </span>
      </div>

      <div className="my-auto flex flex-col items-center gap-6 py-4">
        <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-white dark:bg-zinc-950 shadow-sm">
          {Array.from({ length: total }).map((_, i) => {
            const deg = -135 + (i / (total - 1)) * 270;
            const active = i <= step;
            return (
              <button
                key={i}
                type="button"
                aria-label={`Detent ${i + 1}`}
                onClick={() => selectStep(i)}
                style={{
                  transform: `rotate(${deg}deg) translateY(-54px)`,
                }}
                className="absolute h-3 w-1.5 cursor-pointer rounded-full border-0 bg-transparent p-0"
              >
                <span
                  className={`block h-2 w-1 rounded-full transition-colors ${
                    active ? "bg-[var(--lab-accent)]" : "bg-zinc-300 dark:bg-zinc-700"
                  }`}
                />
              </button>
            );
          })}

          <motion.div
            animate={{ rotate: angle }}
            transition={{ type: "spring", stiffness: 520, damping: 28 }}
            className="relative flex h-20 w-20 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900 shadow-xs"
          >
            <span className="absolute top-2 h-2.5 w-1 rounded-full bg-[var(--lab-accent)]" />
            <span className="font-medium tabular-nums text-xs font-medium text-foreground">
              {Math.round((step / (total - 1)) * 100)}%
            </span>
          </motion.div>
        </div>

        <div className="flex w-full max-w-xs items-center gap-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => selectStep(i)}
              onMouseEnter={(e) => {
                if (e.buttons === 1) selectStep(i);
              }}
              aria-label={`Select step ${i + 1}`}
              className="group flex-1 cursor-pointer border-0 bg-transparent py-2"
            >
              <motion.div
                animate={{
                  height: i === step ? 20 : i < step ? 12 : 6,
                }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={`w-full rounded-full transition-colors duration-150 ${
                  i === step
                    ? "bg-[var(--lab-accent)]"
                    : i < step
                      ? "bg-foreground/75"
                      : "bg-zinc-300 dark:bg-zinc-700"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Click or drag across ticks to hear pitch-mapped mechanical detents.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 02. Spring Physics Puck                                                    */
/* -------------------------------------------------------------------------- */
const SPRING_PRESETS = {
  Snappy: { stiffness: 450, damping: 24, mass: 0.8 },
  Bouncy: { stiffness: 260, damping: 10, mass: 1 },
  Heavy: { stiffness: 180, damping: 28, mass: 1.8 },
} as const;

type SpringPreset = keyof typeof SPRING_PRESETS;

function SpringPuck() {
  const [preset, setPreset] = React.useState<SpringPreset>("Snappy");
  const [dragging, setDragging] = React.useState(false);
  const [coords, setCoords] = React.useState({ x: 0, y: 0 });
  const containerRef = React.useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const cfg = SPRING_PRESETS[preset];
  const x = useSpring(rawX, cfg);
  const y = useSpring(rawY, cfg);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = Math.max(-96, Math.min(96, e.clientX - cx));
    const dy = Math.max(-52, Math.min(52, e.clientY - cy));
    rawX.set(dx);
    rawY.set(dy);
    setCoords({ x: Math.round(dx), y: Math.round(dy) });
  };

  const release = () => {
    if (!dragging) return;
    setDragging(false);
    const dist = Math.hypot(coords.x, coords.y);
    rawX.set(0);
    rawY.set(0);
    setCoords({ x: 0, y: 0 });
    if (dist > 8) {
      soundEngine.playThud(Math.min(1, dist / 90));
    }
  };

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="font-medium tabular-nums text-[11px] text-muted-foreground">
          02 / SPRING PHYSICS
        </span>
        <div className="flex items-center gap-1 rounded-lg bg-zinc-200/90 dark:bg-zinc-800 p-1">
          {(Object.keys(SPRING_PRESETS) as SpringPreset[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setPreset(key);
                soundEngine.playPop(true);
              }}
              className={`cursor-pointer rounded-md border-0 px-2.5 py-1 font-medium tabular-nums text-[11px] font-medium transition-colors ${
                preset === key
                  ? "bg-foreground text-background shadow-xs"
                  : "bg-transparent text-foreground/70 hover:text-foreground"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerUp={release}
        onPointerLeave={release}
        className="relative my-4 flex h-44 w-full touch-none items-center justify-center overflow-hidden rounded-xl bg-white/80 dark:bg-zinc-950/70"
      >
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-zinc-200/70 dark:bg-zinc-800/70" />
        <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-zinc-200/70 dark:bg-zinc-800/70" />

        <motion.button
          type="button"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            soundEngine.playTick(1.2, 0.06);
          }}
          style={{ x, y }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="relative z-10 flex h-14 w-14 cursor-grab items-center justify-center rounded-full border-0 bg-foreground text-background shadow-md active:cursor-grabbing"
          aria-label="Drag spring puck"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--lab-accent)]" />
        </motion.button>

        <span className="pointer-events-none absolute bottom-2 right-2.5 font-medium tabular-nums text-[10px] text-muted-foreground">
          dx:{coords.x} dy:{coords.y}
        </span>
      </div>

      <p className="text-xs text-muted-foreground">
        Grab and release the puck. Impact thud scales with release distance.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. Hold-to-Confirm Latch                                                  */
/* -------------------------------------------------------------------------- */
function HoldLatch() {
  const [progress, setProgress] = React.useState(0);
  const [confirmed, setConfirmed] = React.useState(false);
  const rafRef = React.useRef<number | null>(null);
  const startRef = React.useRef<number>(0);
  const lastMilestoneRef = React.useRef<number>(0);

  const DURATION = 850;

  const stopHold = (completed = false) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (!completed && !confirmed) {
      if (progress > 0.08) soundEngine.playPop(false);
      setProgress(0);
      lastMilestoneRef.current = 0;
    }
  };

  const startHold = () => {
    if (confirmed) return;
    startRef.current = performance.now();
    lastMilestoneRef.current = 0;
    soundEngine.playTick(0.9, 0.06);

    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const next = Math.min(1, elapsed / DURATION);
      setProgress(next);

      const milestone = Math.floor(next * 4);
      if (milestone > lastMilestoneRef.current && milestone < 4) {
        lastMilestoneRef.current = milestone;
        soundEngine.playTick(0.9 + milestone * 0.2, 0.065);
      }

      if (next >= 1) {
        setConfirmed(true);
        soundEngine.playChime(4);
        stopHold(true);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const reset = () => {
    setConfirmed(false);
    setProgress(0);
    lastMilestoneRef.current = 0;
    soundEngine.playPop(false);
  };

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>03 / HOLD LATCH</span>
        <span>{confirmed ? "LOCKED" : `${Math.round(progress * 100)}%`}</span>
      </div>

      <div className="my-auto flex flex-col items-center justify-center gap-4 py-8">
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            onPointerDown={startHold}
            onPointerUp={() => stopHold(false)}
            onPointerLeave={() => stopHold(false)}
            onPointerCancel={() => stopHold(false)}
            whileTap={confirmed ? undefined : { scale: 0.97 }}
            className={`relative h-12 min-w-[190px] cursor-pointer overflow-hidden rounded-full border-0 px-6 text-xs font-medium tracking-wide transition-colors select-none shadow-sm ${
              confirmed
                ? "bg-[var(--lab-accent)]/15 text-[var(--lab-accent)]"
                : "bg-white dark:bg-zinc-800 text-foreground hover:bg-zinc-50 dark:hover:bg-zinc-700/90"
            }`}
          >
            {!confirmed && (
              <span
                className="pointer-events-none absolute inset-y-0 left-0 bg-[var(--lab-accent)]/20 transition-none"
                style={{ width: `${progress * 100}%` }}
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-2">
              {confirmed ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Action Confirmed
                </>
              ) : (
                "Hold to Confirm"
              )}
            </span>
          </motion.button>

          {confirmed && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              type="button"
              onClick={reset}
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-0 bg-white dark:bg-zinc-800 text-muted-foreground hover:text-foreground dark:hover:bg-zinc-700/90 shadow-sm"
              aria-label="Reset hold latch"
            >
              <RotateCcw className="h-4 w-4" />
            </motion.button>
          )}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Press and hold for 850ms. Quarter-step ticks build up to a harmonic chime.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04. Shared-Layout Pill & Curve Telemetry                                   */
/* -------------------------------------------------------------------------- */
const TABS = [
  { id: "ease", label: "Ease Out", curve: "M 8 56 C 20 8, 44 8, 112 8", meta: "cubic-bezier(0.16, 1, 0.3, 1)" },
  { id: "spring", label: "Spring", curve: "M 8 56 C 26 4, 42 18, 60 6 C 78 10, 94 8, 112 8", meta: "stiffness: 420, damping: 26" },
  { id: "snap", label: "Snap", curve: "M 8 56 L 26 56 C 36 56, 38 8, 52 8 L 112 8", meta: "stiffness: 680, damping: 36" },
  { id: "linear", label: "Linear", curve: "M 8 56 L 112 8", meta: "cubic-bezier(0, 0, 1, 1)" },
] as const;

function SharedLayoutStudy() {
  const [active, setActive] = React.useState<(typeof TABS)[number]["id"]>("spring");
  const current = TABS.find((t) => t.id === active) ?? TABS[1];

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>04 / LAYOUT INDICATOR</span>
        <span>{current.label.toUpperCase()}</span>
      </div>

      <div className="my-auto flex flex-col items-center gap-5 py-4">
        <div className="inline-flex rounded-full bg-white dark:bg-zinc-800 p-1 shadow-sm">
          {TABS.map((tab) => {
            const isActive = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActive(tab.id);
                  soundEngine.playPop(true);
                }}
                className={`relative cursor-pointer rounded-full border-0 bg-transparent px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? "text-background" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="anim-lab-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-foreground"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex w-full max-w-xs items-center justify-between rounded-xl bg-white dark:bg-zinc-800/80 px-4 py-3 shadow-xs">
          <svg viewBox="0 0 120 64" className="h-12 w-24 overflow-visible">
            <line x1="8" y1="56" x2="112" y2="56" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
            <line x1="8" y1="8" x2="8" y2="56" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
            <motion.path
              key={current.id}
              d={current.curve}
              fill="none"
              stroke="var(--lab-accent)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            />
          </svg>
          <span className="font-medium tabular-nums text-[10px] text-muted-foreground text-right">
            {current.meta}
          </span>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Shared-element pill glide paired with live motion curve drawing.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 05. 6-Key Harmonic Pad                                                     */
/* -------------------------------------------------------------------------- */
const NOTES = ["C5", "D5", "E5", "G5", "A5", "C6"];

function HarmonicPad() {
  const [activeKey, setActiveKey] = React.useState<number | null>(null);
  const [history, setHistory] = React.useState<number[]>([2, 4, 3, 5, 1, 2]);

  const trigger = React.useCallback((index: number) => {
    setActiveKey(index);
    soundEngine.playChime(index);
    setHistory((prev) => [...prev.slice(1), index + 1]);
    setTimeout(() => {
      setActiveKey((curr) => (curr === index ? null : curr));
    }, 180);
  }, []);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const num = Number(e.key);
      if (num >= 1 && num <= 6) {
        trigger(num - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [trigger]);

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>05 / HARMONIC PAD</span>
        <span>KEYS 1–6</span>
      </div>

      <div className="my-auto flex flex-col items-center gap-4 py-4">
        <div className="grid w-full max-w-sm grid-cols-6 gap-2">
          {NOTES.map((note, i) => {
            const pressed = activeKey === i;
            return (
              <motion.button
                key={note}
                type="button"
                onPointerDown={() => trigger(i)}
                animate={{ y: pressed ? 3 : 0, scale: pressed ? 0.96 : 1 }}
                transition={{ type: "spring", stiffness: 600, damping: 28 }}
                className={`flex h-20 cursor-pointer flex-col items-center justify-between rounded-xl border-0 p-2.5 font-medium tabular-nums text-xs transition-colors shadow-sm ${
                  pressed
                    ? "bg-[var(--lab-accent)]/20 text-[var(--lab-accent)]"
                    : "bg-white dark:bg-zinc-800 text-foreground hover:bg-zinc-50 dark:hover:bg-zinc-700/90"
                }`}
              >
                <span className="text-[10px] text-muted-foreground">{i + 1}</span>
                <span className="font-semibold">{note}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="flex h-6 items-end gap-1.5">
          {history.map((val, idx) => (
            <motion.span
              key={idx}
              animate={{ height: val * 4 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              className="w-2 rounded-full bg-[var(--lab-accent)]/55"
            />
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Pentatonic Web Audio synthesis. Click pads or press keys 1–6.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 06. Stacked Card Deck                                                      */
/* -------------------------------------------------------------------------- */
const DECK_ITEMS = [
  { id: "01", title: "Micro-timing", note: "16ms visual-to-audio sync" },
  { id: "02", title: "Interruptible", note: "Mid-flight spring retargeting" },
  { id: "03", title: "Restraint", note: "Motion that clarifies state" },
];

function CardDeck() {
  const [order, setOrder] = React.useState([0, 1, 2]);

  const cycle = () => {
    setOrder((prev) => [...prev.slice(1), prev[0]]);
    soundEngine.playSnap();
  };

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>06 / STACKED DECK</span>
        <span>CLICK TO CYCLE</span>
      </div>

      <div className="relative my-auto flex h-44 items-center justify-center">
        <AnimatePresence initial={false}>
          {order.map((itemIdx, stackPos) => {
            const item = DECK_ITEMS[itemIdx];
            const isFront = stackPos === 0;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={cycle}
                style={{ zIndex: DECK_ITEMS.length - stackPos }}
                initial={{ scale: 0.9, y: 24, opacity: 0 }}
                animate={{
                  scale: 1 - stackPos * 0.055,
                  y: stackPos * 12,
                  opacity: 1 - stackPos * 0.22,
                }}
                exit={{ y: -28, opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                whileTap={isFront ? { scale: 0.98 } : undefined}
                className="absolute flex h-28 w-64 cursor-pointer flex-col justify-between rounded-xl border-0 bg-white dark:bg-zinc-800 p-4 text-left shadow-lg hover:dark:bg-zinc-700/90 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium tabular-nums text-[11px] text-[var(--lab-accent)]">
                    {item.id}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-foreground/30" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">{item.title}</div>
                  <div className="text-xs text-muted-foreground">{item.note}</div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      <p className="text-xs text-muted-foreground">
        Depth-sorted card stack with magnetic latch sound on cycle.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 07. Magnetic Proximity Field                                               */
/* -------------------------------------------------------------------------- */
function MagneticField() {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = React.useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const lastSoundRef = React.useRef(0);

  const cols = 7;
  const rows = 3;

  const handleMove = (e: React.PointerEvent) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      w: rect.width || 300,
      h: rect.height || 176,
    });
    const now = performance.now();
    if (now - lastSoundRef.current > 120) {
      lastSoundRef.current = now;
      const ratio = (e.clientX - rect.left) / rect.width;
      soundEngine.playScrub(ratio);
    }
  };

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>07 / MAGNETIC FIELD</span>
        <span>{pointer ? "TRACKING" : "HOVER STAGE"}</span>
      </div>

      <div
        ref={stageRef}
        onPointerMove={handleMove}
        onPointerLeave={() => setPointer(null)}
        className="my-4 grid h-44 w-full grid-cols-7 grid-rows-3 place-items-center rounded-xl bg-white/80 dark:bg-zinc-950/70 p-4"
      >
        {Array.from({ length: cols * rows }).map((_, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          let angle = 0;
          let active = false;

          if (pointer) {
            const cx = ((col + 0.5) / cols) * pointer.w;
            const cy = ((row + 0.5) / rows) * pointer.h;
            const dx = pointer.x - cx;
            const dy = pointer.y - cy;
            angle = (Math.atan2(dy, dx) * 180) / Math.PI;
            active = Math.hypot(dx, dy) < 85;
          }

          return (
            <motion.div
              key={idx}
              animate={{
                rotate: angle,
                scale: active ? 1.25 : 1,
              }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="flex h-5 w-5 items-center justify-center"
            >
              <span
                className={`block h-0.5 w-3.5 rounded-full transition-colors duration-150 ${
                  active ? "bg-[var(--lab-accent)]" : "bg-foreground/30"
                }`}
              />
            </motion.div>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground">
        21 vector needles orient toward pointer position with proximity highlight.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 08. 8-Step Rhythm Sequencer                                                */
/* -------------------------------------------------------------------------- */
function StepSequencer() {
  const [steps, setSteps] = React.useState<boolean[]>([
    true, false, true, false, true, true, false, true,
  ]);
  const [playing, setPlaying] = React.useState(false);
  const [bpm, setBpm] = React.useState<108 | 132>(108);
  const [playhead, setPlayhead] = React.useState(0);

  React.useEffect(() => {
    if (!playing) return;
    const intervalMs = (60 / bpm / 2) * 1000;
    const id = setInterval(() => {
      setPlayhead((prev) => (prev + 1) % 8);
    }, intervalMs);
    return () => clearInterval(id);
  }, [playing, bpm]);

  React.useEffect(() => {
    if (!playing) return;
    if (steps[playhead]) {
      if (playhead % 4 === 0) {
        soundEngine.playThud(0.65);
      } else {
        soundEngine.playChime(playhead % 6);
      }
    } else {
      soundEngine.playTick(0.6, 0.025);
    }
  }, [playhead, playing, steps]);

  const toggleStep = (idx: number) => {
    setSteps((prev) => prev.map((v, i) => (i === idx ? !v : v)));
    soundEngine.playPop(!steps[idx]);
  };

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>08 / STEP SEQUENCER</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setBpm((b) => (b === 108 ? 132 : 108));
              soundEngine.playTick(1.2, 0.06);
            }}
            className="cursor-pointer rounded-lg border-0 bg-zinc-200/90 dark:bg-zinc-800 px-2.5 py-1 font-medium tabular-nums text-[11px] font-medium text-foreground shadow-xs transition-colors hover:bg-zinc-300 dark:hover:bg-zinc-700"
          >
            {bpm} BPM
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying((p) => !p);
              soundEngine.playPop(!playing);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-0 bg-[var(--lab-accent)] px-3 py-1 font-medium tabular-nums text-[11px] font-medium text-white shadow-xs transition-opacity hover:opacity-90"
          >
            {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {playing ? "Stop" : "Play"}
          </button>
        </div>
      </div>

      <div className="my-auto flex flex-col items-center gap-3 py-6">
        <div className="grid w-full max-w-sm grid-cols-8 gap-2">
          {steps.map((active, i) => {
            const isCurrent = playing && playhead === i;
            return (
              <motion.button
                key={i}
                type="button"
                onClick={() => toggleStep(i)}
                animate={{
                  scale: isCurrent ? 1.08 : 1,
                  y: isCurrent && active ? -3 : 0,
                }}
                transition={{ type: "spring", stiffness: 520, damping: 24 }}
                className={`flex h-16 cursor-pointer flex-col items-center justify-between rounded-xl border-0 p-2 font-medium tabular-nums text-[10px] shadow-sm transition-colors ${
                  active
                    ? "bg-[var(--lab-accent)] text-white"
                    : "bg-white dark:bg-zinc-800 text-foreground/70 hover:dark:bg-zinc-700/90"
                }`}
              >
                <span>{i + 1}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isCurrent
                      ? active
                        ? "bg-white"
                        : "bg-[var(--lab-accent)]"
                      : "bg-transparent"
                  }`}
                />
              </motion.button>
            );
          })}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Toggle 8 rhythm steps and press Play for live Web Audio playback.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 09. Kinetic Rolling Counter                                                */
/* -------------------------------------------------------------------------- */
function KineticCounter() {
  const [count, setCount] = React.useState(24);
  const [dir, setDir] = React.useState<1 | -1>(1);

  const step = (delta: number) => {
    setDir(delta > 0 ? 1 : -1);
    setCount((c) => Math.max(0, Math.min(99, c + delta)));
    soundEngine.playTick(delta > 0 ? 1.25 : 0.85, 0.08);
  };

  const digits = String(count).padStart(2, "0").split("");

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>09 / KINETIC COUNTER</span>
        <span>00–99</span>
      </div>

      <div className="my-auto flex items-center justify-center gap-5 py-6">
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => step(-1)}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-white dark:bg-zinc-800 text-foreground shadow-sm hover:dark:bg-zinc-700/90"
          aria-label="Decrement"
        >
          <Minus className="h-4 w-4" />
        </motion.button>

        <div className="flex h-16 items-center gap-1 overflow-hidden rounded-2xl bg-white dark:bg-zinc-800 px-5 shadow-sm">
          {digits.map((digit, i) => (
            <div key={i} className="relative h-10 w-7 overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={`${i}-${digit}`}
                  initial={{ y: dir * 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -dir * 24, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 460, damping: 28 }}
                  className="absolute inset-0 flex items-center justify-center font-medium tabular-nums text-2xl font-semibold text-foreground"
                >
                  {digit}
                </motion.span>
              </AnimatePresence>
            </div>
          ))}
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => step(1)}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-[var(--lab-accent)] text-white shadow-xs"
          aria-label="Increment"
        >
          <Plus className="h-4 w-4" />
        </motion.button>
      </div>

      <p className="text-xs text-muted-foreground">
        Directional slot-roll digits with pitch-shifted mechanical ticks.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Impulse Pendulum Chain                                                 */
/* -------------------------------------------------------------------------- */
function ImpulseChain() {
  const [pulseId, setPulseId] = React.useState(0);
  const balls = 5;

  const triggerImpulse = () => {
    setPulseId((id) => id + 1);
    for (let i = 0; i < balls; i++) {
      setTimeout(() => {
        soundEngine.playChime(i);
      }, i * 90);
    }
  };

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between font-medium tabular-nums text-[11px] text-muted-foreground">
        <span>10 / IMPULSE CHAIN</span>
        <span>CLICK TO STRIKE</span>
      </div>

      <div className="my-auto flex flex-col items-center justify-center py-6">
        <button
          type="button"
          onClick={triggerImpulse}
          className="flex cursor-pointer items-center gap-4 rounded-2xl border-0 bg-white dark:bg-zinc-800 px-8 py-7 shadow-sm hover:dark:bg-zinc-700/90 transition-colors"
          aria-label="Trigger impulse chain"
        >
          {Array.from({ length: balls }).map((_, i) => (
            <motion.span
              key={`${pulseId}-${i}`}
              initial={{ y: 0, scale: 1 }}
              animate={
                pulseId > 0
                  ? {
                      y: [0, -24, 0],
                      scale: [1, 1.15, 1],
                    }
                  : { y: 0, scale: 1 }
              }
              transition={{
                duration: 0.48,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`h-5 w-5 rounded-full ${
                i === 0 || i === balls - 1
                  ? "bg-[var(--lab-accent)]"
                  : "bg-foreground/80"
              }`}
            />
          ))}
        </button>
      </div>

      <p className="text-xs text-muted-foreground">
        Staggered kinetic wave paired with ascending pentatonic notes.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Animation Showcase                                                    */
/* -------------------------------------------------------------------------- */
export default function AnimationShowcase() {
  const [muted, setMuted] = React.useState(false);
  const [accentId, setAccentId] = React.useState<AccentId>("coral");

  const activeAccent = ALL_ACCENTS.find((a) => a.id === accentId) ?? ALL_ACCENTS[0];

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (!next) {
      soundEngine.playPop(true);
    }
  };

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
            <AccentColorMenu
              accentId={accentId}
              onChange={setAccentId}
              onSound={() => soundEngine.playPop(true)}
            />

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={toggleSound}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-zinc-100 dark:bg-zinc-900 px-3.5 py-1.5 font-medium tabular-nums text-[11px] text-foreground transition-colors hover:bg-zinc-200/70 dark:hover:bg-zinc-800"
            >
              {muted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>SOUND OFF</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[var(--lab-accent)]" />
                  <span>SOUND ON</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Intro cell (borderless, matching ProjectsGallery) */}
          <div className="flex flex-col justify-between min-h-[260px] pb-2">
            <div className="font-medium tabular-nums text-[11px] text-muted-foreground">
              MOTION &amp; SOUND LAB · 10
            </div>

            <div className="space-y-2 max-w-xs pt-12 md:pt-0">
              <h1 className="text-base font-semibold tracking-tight text-foreground">
                Animation
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Interactive motion studies paired with real-time Web Audio micro-sounds.
                Click, drag, sequence, or press keys 1–6.
              </p>
              <p className="text-xs text-muted-foreground/70 pt-1">
                10 interactive studies · {activeAccent.label}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70 min-h-[320px]">
            <DetentScrubber />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70 min-h-[320px]">
            <SpringPuck />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70 min-h-[320px]">
            <HoldLatch />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70 min-h-[320px]">
            <SharedLayoutStudy />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70 min-h-[320px]">
            <HarmonicPad />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70 min-h-[320px]">
            <CardDeck />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70 min-h-[320px]">
            <MagneticField />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70 min-h-[320px]">
            <StepSequencer />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70 min-h-[320px]">
            <KineticCounter />
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70 min-h-[320px] md:col-span-2">
            <ImpulseChain />
          </div>
        </div>
      </div>

      <FloatingGalleryBar
        activeRoute="animation"
        onSound={() => soundEngine.playPop(true)}
      />
    </div>
  );
}
