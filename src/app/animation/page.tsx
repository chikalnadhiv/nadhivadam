import type { Metadata } from "next";
import ProjectsGallery from "@/components/ProjectsGallery";

export const metadata: Metadata = {
  title: "Animation - Nadhiv Adam",
  description: "Animation & motion showcase by Nadhiv Adam — Coming Soon.",
};

export default function AnimationPage() {
  return <ProjectsGallery projects={[]} activeRoute="animation" />;
}
