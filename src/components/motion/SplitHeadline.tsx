"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";
import { useReducedMotion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SplitHeadlineProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "span" | "div";
  className?: string;
  trigger?: "load" | "scroll";
  delay?: number;
  stagger?: number;
}

/**
 * SplitType + GSAP masked line/word kinetic reveal.
 * Splits text cleanly, masks overflow, and animates words upward with subtle perspective.
 */
export function SplitHeadline({
  text,
  as = "h2",
  className = "",
  trigger = "scroll",
  delay = 0,
  stagger = 0.055,
}: SplitHeadlineProps) {
  const elRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced || !elRef.current) return;

      const split = new SplitType(elRef.current, {
        types: "lines,words",
        lineClass: "overflow-hidden block",
      });

      if (!split.words || split.words.length === 0) return;

      gsap.set(split.words, {
        yPercent: 115,
        opacity: 0,
        rotateX: 14,
        transformOrigin: "50% 100%",
      });

      const animConfig: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.78,
        delay,
        stagger,
        ease: "expo.out",
        clearProps: "transform",
      };

      if (trigger === "scroll") {
        animConfig.scrollTrigger = {
          trigger: elRef.current,
          start: "top 86%",
          once: true,
        };
      }

      gsap.to(split.words, animConfig);

      return () => {
        split.revert();
      };
    },
    { scope: elRef, dependencies: [text, trigger, delay, stagger, prefersReduced] }
  );

  const Tag = as;
  const resolvedClass = as === "span" ? `block ${className}` : className;
  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        elRef.current = node;
      }}
      className={resolvedClass}
      style={{ perspective: 900 }}
    >
      {text}
    </Tag>
  );
}
