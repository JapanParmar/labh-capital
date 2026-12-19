"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";

/**
 * First-visit cinematic brand shutter loader.
 * Runs once per browser session (~1.1s), then reveals the Hero via an upward clip-path wipe.
 */
export function CinematicLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [pct, setPct] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return;
    if (sessionStorage.getItem("lc_intro_done")) return;
    setVisible(true);
  }, [prefersReduced]);

  useEffect(() => {
    if (!visible || prefersReduced) return;
    if (!overlayRef.current || !contentRef.current || !barRef.current) return;

    const counter = { val: 0 };
    const safetyTimer = window.setTimeout(() => {
      sessionStorage.setItem("lc_intro_done", "1");
      setVisible(false);
    }, 2200);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safetyTimer);
          sessionStorage.setItem("lc_intro_done", "1");
          setVisible(false);
        },
      });

      tl.to(counter, {
        val: 100,
        duration: 0.7,
        ease: "power2.out",
        onUpdate: () => setPct(Math.round(counter.val)),
      })
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: "power2.out" },
          0
        )
        .to(contentRef.current, {
          opacity: 0,
          y: -14,
          duration: 0.24,
          ease: "power2.in",
        })
        .to(
          overlayRef.current,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.58,
            ease: "expo.inOut",
          },
          "-=0.04"
        );
    });

    return () => {
      window.clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, [visible, prefersReduced]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[120] bg-paper-white flex flex-col items-center justify-center px-6 select-none"
    >
      <div ref={contentRef} className="w-full max-w-xs space-y-6 text-center">
        <div className="flex items-center justify-center gap-3">
          <img
            src="/logo.png"
            alt=""
            className="size-11 rounded-full object-contain"
          />
          <div className="text-left">
            <div className="text-[18px] font-semibold tracking-[-0.02em] text-ink">
              Labh Capital
            </div>
            <div className="text-[11px] font-medium text-body-gray">
              Motilal Oswal Franchise Desk
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="h-[2px] w-full bg-cloud-card rounded-full overflow-hidden">
            <div
              ref={barRef}
              style={{ transformOrigin: "left center" }}
              className="h-full w-full bg-charcoal"
            />
          </div>
          <div className="flex justify-between text-[11px] font-mono-num text-body-gray">
            <span>INITIALIZING WEALTH DESK</span>
            <span className="font-semibold text-ink">{String(pct).padStart(2, "0")}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
