import type { Metadata } from "next";
import DesignShowcase from "@/components/DesignShowcase";

export const metadata: Metadata = {
  title: "Design - Nadhiv Adam",
  description: "Interactive UI specimens, sidebars, mobile navbars, heroes, and footers by Nadhiv Adam.",
};

export default function DesignPage() {
  return <DesignShowcase />;
}
