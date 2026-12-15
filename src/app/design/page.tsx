import type { Metadata } from "next";
import ProjectsGallery from "@/components/ProjectsGallery";

export const metadata: Metadata = {
  title: "Design - Nadhiv Adam",
  description: "Design showcase by Nadhiv Adam — Coming Soon.",
};

export default function DesignPage() {
  return <ProjectsGallery projects={[]} activeRoute="design" />;
}
