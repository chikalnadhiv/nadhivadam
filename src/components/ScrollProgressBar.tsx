"use client";

import { motion, useScroll } from "framer-motion";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#f15153] z-[60] origin-left pointer-events-none"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
