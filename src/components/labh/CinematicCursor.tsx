"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";

/**
 * High-performance contextual precision cursor (pointer: fine).
 * Moves via gsap.quickTo directly on DOM node (0 React re-renders per mousemove frame).
 */
export function CinematicCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);
  const lastLabelRef = useRef<string | null>(null);
  const lastPointerRef = useRef(false);

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled || prefersReduced || !cursorRef.current) return;
    const node = cursorRef.current;

    const xTo = gsap.quickTo(node, "x", { duration: 0.16, ease: "power3.out" });
    const yTo = gsap.quickTo(node, "y", { duration: 0.16, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        node.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const nextLabel = cursorEl ? cursorEl.getAttribute("data-cursor") : null;
      const nextPointer = Boolean(
        nextLabel || target?.closest("a, button, input, select, textarea, [role='button']")
      );

      if (nextLabel !== lastLabelRef.current) {
        lastLabelRef.current = nextLabel;
        setCursorLabel(nextLabel);
      }
      if (nextPointer !== lastPointerRef.current) {
        lastPointerRef.current = nextPointer;
        setIsPointer(nextPointer);
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      node.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, prefersReduced]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        opacity: 0,
        transform: "translate3d(-100px, -100px, 0)",
        marginLeft: 0,
        marginTop: 0,
      }}
      className="fixed top-0 left-0 z-[9999] pointer-events-none select-none hidden md:block will-change-transform"
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        {cursorLabel ? (
          <div className="px-3 py-1 rounded-full bg-charcoal text-cloud-card text-[11px] font-semibold tracking-tight whitespace-nowrap shadow-md border border-white/15 transition-transform duration-150 scale-100">
            {cursorLabel}
          </div>
        ) : (
          <div
            className={`rounded-full border transition-all duration-150 ${
              isPointer
                ? "w-6 h-6 bg-metric-blue/20 border-metric-blue/70"
                : "w-2.5 h-2.5 bg-charcoal/70 border-white/50"
            }`}
          />
        )}
      </div>
    </div>
  );
}
