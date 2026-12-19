"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Contextual precision cursor for desktop pointers (pointer: fine).
 * Morphs into a pill label when hovering elements with data-cursor="...".
 */
export function CinematicCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const x = useSpring(rawX, { stiffness: 500, damping: 36, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 500, damping: 36, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorEl) {
        setCursorLabel(cursorEl.getAttribute("data-cursor"));
        setIsPointer(true);
        return;
      }

      setCursorLabel(null);
      const interactive = target?.closest("a, button, input, select, textarea, [role='button']");
      setIsPointer(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [prefersReduced, rawX, rawY, visible]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className="fixed top-0 left-0 z-[9999] pointer-events-none select-none hidden md:block"
    >
      <AnimatePresence mode="wait">
        {cursorLabel ? (
          <motion.div
            key="label"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="px-3 py-1.5 rounded-full bg-charcoal text-cloud-card text-[11px] font-semibold tracking-tight whitespace-nowrap shadow-lg border border-white/15"
          >
            {cursorLabel}
          </motion.div>
        ) : (
          <motion.div
            key="dot"
            animate={{
              width: isPointer ? 26 : 10,
              height: isPointer ? 26 : 10,
              backgroundColor: isPointer ? "rgba(65, 94, 238, 0.18)" : "rgba(31, 32, 37, 0.65)",
              borderColor: isPointer ? "rgba(65, 94, 238, 0.75)" : "rgba(255, 255, 255, 0.5)",
            }}
            transition={{ type: "spring", stiffness: 450, damping: 28 }}
            className="rounded-full border backdrop-blur-[1px]"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
