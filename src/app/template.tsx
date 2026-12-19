"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/lib/motionSystem";

/**
 * Architectural clip-path + vertical reveal across App Router route transitions.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, clipPath: "inset(0% 0% 4% 0%)" }}
      animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
      transition={{ duration: 0.42, ease: MOTION_EASE.bevel }}
    >
      {children}
    </motion.div>
  );
}
