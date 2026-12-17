import type { Metadata } from "next";
import AnimationShowcase from "@/components/AnimationShowcase";

export const metadata: Metadata = {
  title: "Animation - Nadhiv Adam",
  description: "Interactive motion studies and Web Audio micro-sounds by Nadhiv Adam.",
};

export default function AnimationPage() {
  return <AnimationShowcase />;
}
