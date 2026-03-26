"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorGlow() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 22, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 22, mass: 0.6 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setEnabled(canHover);
    if (!canHover) return;

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-20 h-64 w-64 rounded-full"
      style={{
        left: smoothX,
        top: smoothY,
        x: "-50%",
        y: "-50%",
        background:
          "radial-gradient(circle, color-mix(in srgb, var(--color-gold) 34%, transparent) 0%, transparent 68%)",
        filter: "blur(22px)",
      }}
    />
  );
}

