"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface TypewriterLinesProps {
  phrases: [string, string][];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  cursorClassName?: string;
}

export function TypewriterLines({
  phrases,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseDuration = 2200,
  cursorClassName = "",
}: TypewriterLinesProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = React.useState(0);
  // Track total characters typed across both lines (line1 + line2)
  const [charCount, setCharCount] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const currentPhrase = phrases[phraseIndex] ?? ["WEB", "DEVELOPER"];
  const line1Full = currentPhrase[0];
  const line2Full = currentPhrase[1];
  const totalLength = line1Full.length + line2Full.length;

  React.useEffect(() => {
    if (prefersReducedMotion || phrases.length === 0) return;

    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charCount === totalLength) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else if (isDeleting && charCount === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, 250);
    } else if (isDeleting) {
      timeout = setTimeout(() => {
        setCharCount((prev) => Math.max(0, prev - 1));
      }, deletingSpeed);
    } else {
      timeout = setTimeout(() => {
        setCharCount((prev) => Math.min(totalLength, prev + 1));
      }, typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [
    charCount,
    isDeleting,
    totalLength,
    phrases.length,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    prefersReducedMotion,
  ]);

  const effectiveLine1 = prefersReducedMotion
    ? line1Full
    : line1Full.slice(0, Math.min(charCount, line1Full.length));
  const effectiveLine2 = prefersReducedMotion
    ? line2Full
    : line2Full.slice(0, Math.max(0, charCount - line1Full.length));

  const cursorOnLine1 = !prefersReducedMotion && charCount <= line1Full.length;
  const cursorOnLine2 = !prefersReducedMotion && charCount > line1Full.length;

  const cursor = (
    <motion.span
      aria-hidden="true"
      animate={{ opacity: [1, 1, 0, 0] }}
      transition={{
        duration: 0.9,
        repeat: Infinity,
        times: [0, 0.49, 0.5, 1],
        ease: "linear",
      }}
      className={`inline-block w-[0.07em] h-[0.76em] ml-[0.05em] bg-[#f15153] align-baseline translate-y-[0.02em] ${cursorClassName}`}
    />
  );

  return (
    <>
      <span className="block overflow-hidden pb-[0.04em] min-h-[0.88em]">
        <span className="inline-flex items-baseline whitespace-nowrap">
          <span>{effectiveLine1 || "\u200B"}</span>
          {cursorOnLine1 && cursor}
        </span>
      </span>
      <span className="block overflow-hidden pb-[0.04em] min-h-[0.88em]">
        <span className="inline-flex items-baseline whitespace-nowrap">
          <span>{effectiveLine2 || "\u200B"}</span>
          {cursorOnLine2 && cursor}
        </span>
      </span>
    </>
  );
}

interface TypewriterWordProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
}

export function TypewriterWord({
  words,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseDuration = 2200,
  className = "",
}: TypewriterWordProps) {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = React.useState(0);
  const [charCount, setCharCount] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const currentWord = words[wordIndex] ?? "";

  React.useEffect(() => {
    if (prefersReducedMotion || words.length === 0) return;

    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charCount === currentWord.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && charCount === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, 250);
    } else if (isDeleting) {
      timeout = setTimeout(() => setCharCount((prev) => Math.max(0, prev - 1)), deletingSpeed);
    } else {
      timeout = setTimeout(() => setCharCount((prev) => Math.min(currentWord.length, prev + 1)), typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, currentWord.length, words.length, typingSpeed, deletingSpeed, pauseDuration, prefersReducedMotion]);

  const textToRender = prefersReducedMotion ? currentWord : currentWord.slice(0, charCount);

  return (
    <span className={`inline-flex items-baseline whitespace-nowrap min-h-[1.2em] ${className}`}>
      <span>{textToRender || "\u200B"}</span>
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, times: [0, 0.49, 0.5, 1], ease: "linear" }}
          className="inline-block w-[2px] h-[0.85em] ml-[2px] bg-[#f15153] align-baseline translate-y-[0.06em]"
        />
      )}
    </span>
  );
}
