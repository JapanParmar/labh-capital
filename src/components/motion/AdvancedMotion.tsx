"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * 1. Interactive HTML5 Canvas particle field for the Hero Sky atmosphere.
 */
export function HeroAmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const mouse = { x: -9999, y: -9999 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const count = 34;
    const palette = ["rgba(65, 94, 238, 0.28)", "rgba(185, 166, 255, 0.36)", "rgba(255, 255, 255, 0.65)"];
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * (canvas.clientWidth || 1000),
      y: Math.random() * (canvas.clientHeight || 600),
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.5 + Math.random() * 2.2,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const parent = canvas.parentElement;
    parent?.addEventListener("mousemove", onMove, { passive: true });
    parent?.addEventListener("mouseleave", onLeave);

    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        // Subtle pointer attraction
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 150 && dist > 1) {
          p.x += (dx / dist) * 0.35;
          p.y += (dy / dist) * 0.35;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(65, 94, 238, ${0.14 * (1 - dist / 150)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Particle-to-particle threads
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d2 = Math.hypot(p.x - q.x, p.y - q.y);
          if (d2 < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(65, 94, 238, ${0.09 * (1 - d2 / 110)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("mousemove", onMove);
      parent?.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-85"
    />
  );
}

/**
 * 2. 3D Perspective Tilt Stage with dynamic specular glare sweep.
 */
export function PerspectiveTiltStage({
  children,
  className = "",
  maxTilt = 7,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const prefersReduced = useReducedMotion();
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springX = useSpring(rotX, { stiffness: 220, damping: 24 });
  const springY = useSpring(rotY, { stiffness: 220, damping: 24 });
  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.42), transparent 65%)`;

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotX.set((0.5 - py) * maxTilt * 2);
    rotY.set((px - 0.5) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
  }

  function handleLeave() {
    rotX.set(0);
    rotY.set(0);
    glareX.set(50);
    glareY.set(50);
  }

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={
          prefersReduced
            ? undefined
            : { rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }
        }
        className="relative"
      >
        {children}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBg }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay opacity-70"
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * 3. 21st.dev BorderBeam: animated conic gradient beam masked strictly to the card border.
 */
export function BorderBeam({
  className = "",
  roundedClass = "rounded-[32px]",
}: {
  className?: string;
  roundedClass?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${roundedClass} p-[1.5px] border-beam-ring ${className}`}
      style={{
        background:
          "conic-gradient(from var(--beam-angle), transparent 0deg 260deg, #415eee 300deg, #31ce01 330deg, #b9a6ff 355deg, transparent 360deg)",
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
      }}
    />
  );
}

/**
 * 4. ReactBits / 21st.dev FlipWords: smooth 3D vertical word rotation.
 */
export function FlipWords({
  words,
  interval = 2600,
  className = "",
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [idx, setIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const id = setInterval(() => {
      setIdx((i) => (i + 1) % words.length);
    }, interval);
    return () => clearInterval(id);
  }, [words.length, interval, prefersReduced]);

  if (prefersReduced) {
    return <span className={className}>{words[0]}</span>;
  }

  return (
    <span className={`inline-flex relative overflow-hidden align-bottom ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[idx]}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block text-metric-blue"
        >
          {words[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * 5. ReactBits ScrollVelocityRibbon: infinite marquee whose speed & direction react to scroll velocity.
 */
export function ScrollVelocityRibbon({ items }: { items: string[] }) {
  const prefersReduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 350 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], { clamp: false });
  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    if (prefersReduced) return;
    let moveBy = directionFactor.current * -0.025 * (delta / 16.6);
    const vf = velocityFactor.get();
    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * Math.abs(vf) * -0.04;
    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  if (prefersReduced) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-charcoal font-semibold text-[16px] sm:text-[18px]">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden marquee-mask py-2 select-none">
      <motion.div style={{ x }} className="flex w-max items-center gap-8 sm:gap-12">
        {[...items, ...items, ...items, ...items].map((org, idx) => (
          <span
            key={`${org}-${idx}`}
            className="inline-flex items-center gap-8 sm:gap-12 text-charcoal font-semibold text-[17px] sm:text-[20px] tracking-[-0.02em] shrink-0"
          >
            <span className="hover:text-metric-blue transition-colors">{org}</span>
            <span className="text-body-gray/35 text-sm">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * 6. Smooth Spring RollingNumber: interpolates continuously whenever target changes.
 */
export function RollingNumber({
  value,
  format = (n) => Math.round(n).toLocaleString("en-IN"),
  className = "",
}: {
  value: number;
  format?: (n: number) => string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const spring = useSpring(value, { stiffness: 140, damping: 22, mass: 0.8 });
  const [rendered, setRendered] = useState(format(value));

  useEffect(() => {
    if (prefersReduced) {
      setRendered(format(value));
      return;
    }
    spring.set(value);
  }, [value, spring, prefersReduced, format]);

  useEffect(() => {
    if (prefersReduced) return;
    const unsub = spring.on("change", (latest) => {
      setRendered(format(latest));
    });
    return () => unsub();
  }, [spring, format, prefersReduced]);

  return <span className={className}>{rendered}</span>;
}

/**
 * 7. GSAP ScrollTrigger Scrubbed 4-Step Motilal Oswal Onboarding Rail.
 */
const ONBOARDING_STEPS = [
  {
    num: "01",
    title: "10-Min DigiLocker e-KYC",
    desc: "Verify PAN, fetch Aadhaar, and link your bank account digitally at ₹0 opening cost.",
    tag: "Instant UCC",
  },
  {
    num: "02",
    title: "Activate MO Riise & Research 360",
    desc: "Unlock institutional QGLP research across 250+ Indian stocks, Option Store, and 4× MTF.",
    tag: "Full Suite",
  },
  {
    num: "03",
    title: "Invest, Trade & Apply for IPOs",
    desc: "Execute Equities, F&O, MCX Commodities, ₹0 UPI IPO bids, and automated Mutual Fund SIPs.",
    tag: "Zero-Tip Discipline",
  },
  {
    num: "04",
    title: "Dedicated CG Road Desk",
    desc: "Quarterly portfolio overlap audits, HUF/NRI paperwork, and direct WhatsApp RM support.",
    tag: "Ahmedabad RM",
  },
];

export function GsapOnboardingTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced || !containerRef.current || !progressRef.current) return;

      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        ".onboarding-step-card",
        { y: 24, opacity: 0.35 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 78%",
            end: "bottom 60%",
            scrub: 0.5,
          },
        }
      );
    },
    { scope: containerRef, dependencies: [prefersReduced] }
  );

  return (
    <div ref={containerRef} className="space-y-8">
      {/* Desktop Scrubbed Progress Rail */}
      <div className="hidden lg:block relative h-1.5 rounded-full bg-cloud-card overflow-hidden">
        <div
          ref={progressRef}
          style={{
            transformOrigin: "left center",
            background: "linear-gradient(90deg, #415eee 0%, #31ce01 100%)",
          }}
          className="h-full w-full rounded-full"
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {ONBOARDING_STEPS.map((step) => (
          <div
            key={step.num}
            data-cursor="Step"
            className="onboarding-step-card card-cloud p-6 flex flex-col justify-between gap-4 text-left"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="size-9 rounded-full bg-charcoal text-cloud-card font-mono-num text-xs font-semibold flex items-center justify-center">
                  {step.num}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-paper-white text-[11px] font-semibold text-metric-blue">
                  {step.tag}
                </span>
              </div>
              <h3 className="text-[19px] font-semibold text-ink leading-snug">{step.title}</h3>
              <p className="text-[14px] text-body-gray leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 8. AnimatedCounterStrip: lightweight staggered KPI proof bar for secondary pages & service desks.
 */
export function AnimatedCounterStrip({
  stats,
  className = "",
}: {
  stats: { label: string; value: string; hint?: string; accent?: string }[];
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 ${className}`}>
      {stats.map((stat, idx) => (
        <motion.div
          key={stat.label}
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[20px] bg-paper-white/85 border border-black/[0.06] p-4 sm:p-5 text-left"
        >
          <div className="text-[11px] font-semibold uppercase tracking-wider text-body-gray">
            {stat.label}
          </div>
          <div
            className={`font-mono-num text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] mt-1 ${
              stat.accent ?? "text-ink"
            }`}
          >
            {stat.value}
          </div>
          {stat.hint && (
            <div className="text-[12px] text-body-gray mt-1 leading-snug">{stat.hint}</div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

/**
 * 9. InteractiveTimelineList: GSAP ScrollTrigger scrubbed vertical spine + staggered step cards.
 */
export function InteractiveTimelineList({
  steps,
}: {
  steps: { step: string; title: string; detail: string; tag?: string }[];
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced || !wrapRef.current || !lineRef.current) return;

      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 80%",
            end: "bottom 55%",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        ".tl-row-card",
        { x: 18, opacity: 0.35 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 82%",
            end: "bottom 60%",
            scrub: 0.45,
          },
        }
      );
    },
    { scope: wrapRef, dependencies: [prefersReduced, steps.length] }
  );

  return (
    <div ref={wrapRef} className="relative pl-7 sm:pl-9 space-y-4 text-left">
      {/* Track line */}
      <div className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[2px] bg-cloud-card rounded-full overflow-hidden">
        <div
          ref={lineRef}
          style={{
            transformOrigin: "top center",
            background: "linear-gradient(180deg, #415eee 0%, #31ce01 100%)",
          }}
          className="w-full h-full"
        />
      </div>

      {steps.map((item) => (
        <div
          key={item.step}
          className="tl-row-card relative rounded-[20px] bg-paper-white border border-black/[0.06] p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span
            aria-hidden="true"
            className="absolute -left-[25px] sm:-left-[29px] top-6 size-3.5 rounded-full bg-paper-white border-[3px] border-metric-blue"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-metric-blue">
              {item.step}
            </span>
            {item.tag && (
              <span className="px-2.5 py-0.5 rounded-full bg-cloud-card text-[11px] font-semibold text-ink">
                {item.tag}
              </span>
            )}
          </div>
          <h4 className="text-[18px] sm:text-[19px] font-semibold text-ink">{item.title}</h4>
          <p className="text-[14px] sm:text-[15px] text-body-gray leading-relaxed mt-1">
            {item.detail}
          </p>
        </div>
      ))}
    </div>
  );
}
