import type { Metadata } from "next";
import ProjectsGallery from "@/components/ProjectsGallery";
import { getProjectsServer } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects - Nadhiv Adam",
  description: "A curated collection of web applications, interfaces, and full-stack builds by Nadhiv Adam.",
};

export default async function AllProjectsPage() {
  const projects = await getProjectsServer();

  return <ProjectsGallery projects={projects} />;
}
