"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface MagneticPillProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "charcoal" | "cloud";
  className?: string;
  cursorLabel?: string;
  external?: boolean;
  showSwapArrow?: boolean;
}

/**
 * Multi-layer Magnetic Pill Button:
 * - Outer pill attracts to pointer via spring physics
 * - Inner label/icon shifts at 1.4x velocity for layered parallax
 * - Smooth background ink wave on hover + double-arrow diagonal swap
 */
export function MagneticPill({
  href,
  onClick,
  children,
  variant = "charcoal",
  className = "",
  cursorLabel,
  external = false,
  showSwapArrow = false,
}: MagneticPillProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ix = useMotionValue(0);
  const iy = useMotionValue(0);

  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.6 });
  const six = useSpring(ix, { stiffness: 260, damping: 18, mass: 0.6 });
  const siy = useSpring(iy, { stiffness: 260, damping: 18, mass: 0.6 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced || !ref.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-8, Math.min(8, dx * 0.24)));
    y.set(Math.max(-8, Math.min(8, dy * 0.24)));
    ix.set(Math.max(-11, Math.min(11, dx * 0.34)));
    iy.set(Math.max(-11, Math.min(11, dy * 0.34)));
  }

  function handleLeave() {
    setHovered(false);
    x.set(0);
    y.set(0);
    ix.set(0);
    iy.set(0);
  }

  const baseStyles =
    variant === "charcoal"
      ? "bg-charcoal text-cloud-card"
      : "bg-cloud-card text-ink";
  const waveStyles =
    variant === "charcoal" ? "bg-metric-blue" : "bg-charcoal";
  const hoverText =
    variant === "charcoal" ? "text-paper-white" : "group-hover:text-cloud-card";

  const inner = (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={prefersReduced ? undefined : { x: sx, y: sy }}
      whileTap={prefersReduced ? undefined : { scale: 0.96 }}
      data-cursor={cursorLabel}
      className={`group relative inline-flex items-center justify-center rounded-[128px] px-5 py-2.5 text-[15px] font-medium overflow-hidden cursor-pointer select-none ${baseStyles} ${className}`}
    >
      {/* Expanding Hover Wave */}
      {!prefersReduced && (
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            scale: hovered ? 1.85 : 0,
            opacity: hovered ? 1 : 0,
          }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-none absolute inset-0 rounded-full origin-bottom ${waveStyles}`}
        />
      )}

      {/* Differential Parallax Inner Content */}
      <motion.span
        style={prefersReduced ? undefined : { x: six, y: siy }}
        className={`relative z-10 inline-flex items-center gap-2 transition-colors duration-200 ${hoverText}`}
      >
        {children}
        {showSwapArrow && (
          <span className="relative size-4 overflow-hidden inline-flex items-center justify-center">
            <motion.span
              animate={hovered && !prefersReduced ? { x: 14, y: -14, opacity: 0 } : { x: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <ArrowUpRight className="size-4" />
            </motion.span>
            <motion.span
              animate={hovered && !prefersReduced ? { x: 0, y: 0, opacity: 1 } : { x: -14, y: 14, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <ArrowUpRight className="size-4" />
            </motion.span>
          </span>
        )}
      </motion.span>
    </motion.div>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block">
          {inner}
        </a>
      );
    }
    if (href.startsWith("#")) {
      return (
        <a href={href} className="inline-block">
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className="inline-block">
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-block bg-transparent border-0 p-0">
      {inner}
    </button>
  );
}
