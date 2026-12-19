"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  animate,
} from "framer-motion";

const EASE_BEVEL: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Top hairline scroll progress bar — subtle feedback for long reading journeys.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-metric-blue z-[60] pointer-events-none"
    />
  );
}

/**
 * ReactBits-inspired BlurText: animates words/lines from soft blur + vertical offset into crisp focus.
 */
export function BlurText({
  text,
  className = "",
  delay = 0,
  stepDelay = 0.055,
  as = "span",
}: {
  text: string;
  className?: string;
  delay?: number;
  stepDelay?: number;
  as?: "span" | "div";
}) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");
  const Tag = as === "div" ? motion.div : motion.span;

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <Tag
      className={`inline-flex flex-wrap justify-center gap-x-[0.26em] ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          className="inline-block will-change-[transform,opacity,filter]"
          variants={{
            hidden: { opacity: 0, y: 12, filter: "blur(7px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: {
                duration: 0.48,
                delay: delay + idx * stepDelay,
                ease: EASE_BEVEL,
              },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}

/**
 * Clean GPU-composited scroll reveal wrapper for sections and headings.
 */
export function RevealSection({
  children,
  className = "",
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.52, delay, ease: EASE_BEVEL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered grid container and child items for bento cards and directories.
 */
export function StaggerGrid({
  children,
  className = "",
  stagger = 0.06,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: EASE_BEVEL },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * ReactBits / 21st.dev SpotlightCloudCard:
 * Preserves the Cloud Card (#ebf0f8, 24px radius, borderless/shadowless) aesthetic
 * while illuminating a subtle soft white-sky radial sheen on pointer hover (zero re-renders).
 */
export function SpotlightCloudCard({
  children,
  className = "",
  spotlightColor = "rgba(255, 255, 255, 0.72)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const prefersReduced = useReducedMotion();

  const background = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(-300);
    mouseY.set(-300);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReduced ? undefined : { y: -3 }}
      transition={{ duration: 0.22, ease: EASE_BEVEL }}
      className={`card-cloud relative overflow-hidden ${className}`}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ background }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * ReactBits-inspired MagneticWrap: gentle spring attraction toward cursor on desktop pointers.
 */
export function MagneticWrap({
  children,
  className = "",
  strength = 0.22,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced || !ref.current) return;
    // Skip magnetic pull on touch/coarse pointers
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(Math.max(-6, Math.min(6, dx)));
    y.set(Math.max(-6, Math.min(6, dy)));
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * ReactBits / 21st.dev CountUpNumber: smooth animated numerical counter on viewport entry.
 */
export function CountUpNumber({
  to,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1.2,
  className = "",
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? to : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(to);
      return;
    }
    if (!isInView) return;
    const controls = animate(0, to, {
      duration,
      ease: EASE_BEVEL,
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [isInView, to, duration, prefersReduced]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString("en-IN");

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
