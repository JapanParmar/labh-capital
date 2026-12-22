"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { SplitHeadline } from "./SplitHeadline";

interface SecondaryHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
  aside?: React.ReactNode;
}

/**
 * Reusable high-craft architectural Hero for secondary routes & dedicated service pages.
 * Uses GPU-only drifting cloudlight orbs (0 WebGL overhead) + SplitHeadline + staggered fade.
 */
export function SecondaryHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
  aside,
}: SecondaryHeroProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="px-3 sm:px-6 pt-4 sm:pt-6">
      <div className="max-w-[1280px] mx-auto bg-hero-sky-gradient rounded-[24px] sm:rounded-[32px] px-5 sm:px-12 py-12 sm:py-16 lg:py-20 relative overflow-hidden">
        {/* Lightweight GPU atmospheric accents */}
        {!prefersReduced && (
          <>
            <div
              aria-hidden="true"
              className="hero-orb-drift pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-sleep-lilac/25"
            />
            <div
              aria-hidden="true"
              style={{ animationDelay: "-5s" }}
              className="hero-orb-drift pointer-events-none absolute -bottom-24 left-12 size-64 rounded-full bg-metric-blue/10"
            />
          </>
        )}

        <div
          className={`relative z-10 grid gap-8 lg:gap-10 items-center text-left ${
            aside ? "lg:grid-cols-12" : ""
          }`}
        >
          <div className={aside ? "lg:col-span-7 space-y-5" : "max-w-4xl space-y-5"}>
            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-body-gray"
              >
                {breadcrumbs.map((b, i) => (
                  <span key={b.label} className="inline-flex items-center gap-1.5">
                    {i > 0 && <ChevronRight className="size-3 text-body-gray/60" />}
                    {b.href ? (
                      <Link href={b.href} className="hover:text-ink transition-colors">
                        {b.label}
                      </Link>
                    ) : (
                      <span className="text-ink font-semibold">{b.label}</span>
                    )}
                  </span>
                ))}
              </nav>
            )}

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-metric-blue"
            >
              <span className="size-1.5 rounded-full bg-metric-blue" />
              <span>{eyebrow}</span>
            </motion.div>

            <h1 className="text-display-bevel">
              <SplitHeadline as="span" text={title} trigger="load" delay={0.08} stagger={0.045} />
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-body-bevel max-w-2xl leading-relaxed"
            >
              {description}
            </motion.p>

            {children && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="pt-1"
              >
                {children}
              </motion.div>
            )}
          </div>

          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
