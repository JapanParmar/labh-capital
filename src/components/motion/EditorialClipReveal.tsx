"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Editorial Clip-Path + Counter-Scale Photo Reveal driven by GSAP ScrollTrigger.
 */
export function EditorialClipReveal({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced || !wrapRef.current || !imgRef.current) return;

      gsap.fromTo(
        wrapRef.current,
        { clipPath: "inset(14% 10% 14% 10% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 16px)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 86%",
            end: "top 35%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        imgRef.current,
        { scale: 1.2 },
        {
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 86%",
            end: "top 35%",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: wrapRef, dependencies: [prefersReduced] }
  );

  return (
    <div
      ref={wrapRef}
      data-cursor="CG Road"
      className={`rounded-[16px] overflow-hidden shadow-media-lift ${className}`}
    >
      <img ref={imgRef} src={src} alt={alt} className="size-full object-cover will-change-transform" />
    </div>
  );
}
