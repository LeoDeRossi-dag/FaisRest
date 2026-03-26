'use client';

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-progress-bar fixed left-0 top-0 z-30 h-0.5 w-full origin-left"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

