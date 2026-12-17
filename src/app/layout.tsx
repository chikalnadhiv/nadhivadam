import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Nadhiv Adam - Web Developer Sukabumi",
  description: "Portfolio Nadhiv Adam, Web Developer dari Sukabumi yang fokus pada UI/UX development dengan teknologi modern Next.js, React, dan Tailwind CSS.",
  keywords: ["Nadhiv Adam", "Web Developer Sukabumi", "Frontend Developer Indonesia", "Next.js", "React", "UI/UX Developer"],
  authors: [{ name: "Nadhiv Adam" }],
  creator: "Nadhiv Adam",
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://nadhivadam.my.id"),
  
  openGraph: {
    title: "Nadhiv Adam - Web Developer Sukabumi",
    description: "Portfolio Nadhiv Adam, Web Developer dari Sukabumi yang fokus pada UI/UX development dengan teknologi modern.",
    type: "website",
    locale: "id_ID",
    url: process.env.NEXT_PUBLIC_BASE_URL || "https://nadhivadam.my.id",
    siteName: "Nadhiv Adam",
    images: [
      {
        url: "/ndhvlogo.png",
        width: 1024,
        height: 1024,
        alt: "Nadhiv Adam - Web Developer Sukabumi Logo",
        type: "image/png",
      },
    ],
  },
  
  twitter: {
    card: "summary_large_image",
    title: "Nadhiv Adam - Web Developer Sukabumi",
    description: "Portfolio Nadhiv Adam, Web Developer dari Sukabumi yang fokus pada UI/UX development.",
    images: ["/og-image.jpg"],
    creator: "@nadhivadam",
  },
  
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  
  alternates: {
    canonical: process.env.NEXT_PUBLIC_BASE_URL || "https://nadhivadam.my.id",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} h-full antialiased scroll-smooth`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/20 selection:text-primary">
        <script
          dangerouslySetInnerHTML={{
            __html: "window.__name=window.__name||function(t){return t};",
          }}
        />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
