import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { getProfileServer as getProfile, getProjectsServer as getProjects, getSkillsServer as getSkills } from "@/lib/data";

const TechStack = dynamic(() => import("@/components/TechStack"));
const Services = dynamic(() => import("@/components/Services"));
const Projects = dynamic(() => import("@/components/Projects"));
const Contact = dynamic(() => import("@/components/Contact"));


export default async function Home() {
  // Fetch all data in parallel on the server — eliminates client-side waterfall
  const [profile, projects, skills] = await Promise.all([
    getProfile(),
    getProjects(),
    getSkills(),
  ]);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://nadhivadam.my.id";

  // JSON-LD Schema untuk WebSite (menentukan Site Name di hasil pencarian Google) & Person
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Nadhiv Adam",
        alternateName: "nadhivadam.my.id",
        url: baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`,
      },
      {
        "@type": "Person",
        name: profile.full_name,
        jobTitle: profile.title,
        url: baseUrl,
        image: "/profile-image.jpg",
        sameAs: [
          profile.linkedin_url,
          profile.github_url,
          "https://twitter.com/nadhivadam",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.location || "Sukabumi",
          addressCountry: "Indonesia",
        },
        knowsAbout: [
          "Frontend Development",
          "React",
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "UI/UX Design",
        ],
      },
    ],
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Navigation header */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative z-10 flex-grow">
        <Hero profile={profile} />

        <About profile={profile} />

        <TechStack skills={skills} />

        <Services />

        <Projects projects={projects} />

        <Contact profile={profile} />
      </main>

      {/* Global sleek Footer */}
      <Footer profile={profile} />
    </div>
  );
}
