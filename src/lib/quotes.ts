export interface QuoteItem {
  id: string;
  text: string;
  author: string;
  role: string;
  avatar: string;
}

export const DEFAULT_QUOTES: QuoteItem[] = [
  {
    id: "1",
    text: "Building high-performance, responsive web applications with clean code, intuitive UI, and modern engineering standards.",
    author: "Nadhiv Adam",
    role: "Full-Stack Software Engineer",
    avatar: "NA",
  },
  {
    id: "2",
    text: "Transforming complex ideas into seamless digital experiences with Next.js 16, React, and scalable cloud architecture.",
    author: "Nadhiv Adam",
    role: "Software Architect & Creator",
    avatar: "NA",
  },
  {
    id: "3",
    text: "Prioritizing visual excellence, page performance, and bulletproof security across every portfolio project.",
    author: "Nadhiv Adam",
    role: "UI/UX & Systems Engineer",
    avatar: "NA",
  },
];

export function getStoredQuotes(): QuoteItem[] {
  if (typeof window === "undefined") return DEFAULT_QUOTES;
  try {
    const raw = localStorage.getItem("nadhiv_admin_quotes");
    if (!raw) return DEFAULT_QUOTES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_QUOTES;
  } catch {
    return DEFAULT_QUOTES;
  }
}

export function saveStoredQuotes(quotes: QuoteItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("nadhiv_admin_quotes", JSON.stringify(quotes));
  window.dispatchEvent(new Event("nadhiv-quotes-change"));
}
