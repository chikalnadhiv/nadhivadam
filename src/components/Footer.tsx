"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { TypewriterWord } from "@/components/ui/TypewriterText";
import type { Profile } from "@/lib/types";

const FOOTER_ROLES = ["Web Developer", "Web Designer"];

interface FooterProps {
  profile: Profile;
}

export default function Footer({ profile }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const name = profile.full_name || "Nadhiv Adam";
  const email = profile.email || "nadhiv@example.com";
  const github = profile.github_url || "https://github.com/nadhiv";
  const linkedin = profile.linkedin_url || "https://linkedin.com/in/nadhiv";
  const instagram = profile.instagram_url;
  const twitter = profile.twitter_url;
  const youtube = profile.youtube_url;

  return (
    <footer className="relative z-10 py-14 md:py-18 bg-background overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-6xl px-6 md:px-8"
      >
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          {/* Brand */}
          <div className="flex flex-col items-center sm:items-start">
            <span
              className="text-2xl font-bold italic tracking-tight text-foreground"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Nadhiv.
            </span>
            <span className="text-xs text-muted-foreground mt-1.5 font-medium">
              <TypewriterWord words={FOOTER_ROLES} />
            </span>
          </div>

          {/* Center Text */}
          <div className="flex flex-col items-center justify-center gap-1.5 text-center">
            <span className="text-sm font-medium text-muted-foreground/80">Terima kasih sudah berkunjung!</span>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-muted-foreground hover:text-primary hover:scale-110 active:scale-95 transform transition-all duration-200"
              aria-label="GitHub"
            >
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-muted-foreground hover:text-primary hover:scale-110 active:scale-95 transform transition-all duration-200"
              aria-label="LinkedIn"
            >
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            {instagram && (
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-muted-foreground hover:text-primary hover:scale-110 active:scale-95 transform transition-all duration-200"
                aria-label="Instagram"
              >
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            )}
            {twitter && (
              <a
                href={twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-muted-foreground hover:text-primary hover:scale-110 active:scale-95 transform transition-all duration-200"
                aria-label="Twitter / X"
              >
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
            )}
            {youtube && (
              <a
                href={youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-muted-foreground hover:text-primary hover:scale-110 active:scale-95 transform transition-all duration-200"
                aria-label="YouTube"
              >
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
                  <polygon points="10 15 15 12 10 9" fill="currentColor" />
                </svg>
              </a>
            )}
            <a
              href={`mailto:${email}`}
              className="rounded-full p-2 text-muted-foreground hover:text-primary hover:scale-110 active:scale-95 transform transition-all duration-200"
              aria-label="Email"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-4 text-center text-xs text-muted-foreground/60">
          <p>© {currentYear} {name}. All rights reserved.</p>
        </div>
      </motion.div>
    </footer>
  );
}
