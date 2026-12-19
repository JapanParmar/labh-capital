"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SplitHeadline } from "./SplitHeadline";
import { CountUpNumber, SpotlightCloudCard } from "./MotionPrimitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PILLARS = [
  {
    num: "01",
    title: "Broking & MTF",
    subtitle: "Active Markets & Leverage",
    desc: "NSE & BSE Equities, F&O, MCX Commodities, Currency, and up to 4× Margin Trading on MO Riise & MO Trader.",
    href: "/services#equity-demat",
    accent: "#415eee",
  },
  {
    num: "02",
    title: "IPOs & SIPs",
    subtitle: "Zero-Friction Accumulation",
    desc: "₹0 brokerage Mainboard & SME IPO bids via UPI/ASBA plus automated Mutual Fund SIPs across 40+ AMCs.",
    href: "/services#ipo-investments",
    accent: "#31ce01",
  },
  {
    num: "03",
    title: "PMS, AIF & Bonds",
    subtitle: "Private & Fixed Wealth",
    desc: "Motilal Oswal QGLP PMS (₹50L+), Category II/III AIFs (₹1Cr+), 54EC Bonds, Corporate FDs & Global ETFs.",
    href: "/services#pms",
    accent: "#b9a6ff",
  },
];

/**
 * GSAP ScrollTrigger Pinned Split-Screen Exhibition:
 * Left editorial anchor pins smoothly on desktop while the 3 flagship pillars
 * animate sequentially on the right with live synchronized dial tracking.
 */
export function PinnedThesisShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced || !sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (!pinnedRef.current || !rightColRef.current) return;

        ScrollTrigger.create({
          trigger: rightColRef.current,
          start: "top 116px",
          end: () => {
            const diff =
              (rightColRef.current?.offsetHeight ?? 0) -
              (pinnedRef.current?.offsetHeight ?? 0);
            return `+=${Math.max(120, diff)}`;
          },
          pin: pinnedRef.current,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });

        const cards = gsap.utils.toArray<HTMLElement>(".thesis-pillar-card");
        cards.forEach((card, idx) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 58%",
            end: "bottom 42%",
            onEnter: () => setActiveIdx(idx),
            onEnterBack: () => setActiveIdx(idx),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 px-4 sm:px-6 bg-paper-white">
      <div className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Pinned Anchor inside CSS Grid column */}
        <div className="lg:col-span-5">
          <div ref={pinnedRef} className="space-y-6 text-left">
            <div className="inline-flex items-center gap-2.5 text-[12px] font-mono-num font-semibold text-metric-blue">
              <span className="size-2 rounded-full bg-metric-blue" />
              <span>PILLAR {PILLARS[activeIdx].num} / 03</span>
            </div>

            <SplitHeadline
              text="One complete Motilal Oswal desk."
              as="h2"
              className="text-display-bevel"
            />

            <p className="text-body-bevel">
              Institutional trading speed, automated compounding, and private wealth management — synchronized under one accountable Ahmedabad roof.
            </p>

            {/* Interactive Pillar Switcher Indicator */}
            <div className="space-y-2 pt-2">
              {PILLARS.map((p, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <a
                    key={p.num}
                    href={`#pillar-${p.num}`}
                    onClick={() => setActiveIdx(idx)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-[16px] transition-all ${
                      isActive
                        ? "bg-cloud-card text-ink font-semibold"
                        : "text-body-gray hover:text-ink"
                    }`}
                  >
                    <span
                      className="size-2 rounded-full transition-transform"
                      style={{
                        backgroundColor: isActive ? p.accent : "#d4dbe8",
                        transform: isActive ? "scale(1.35)" : "scale(1)",
                      }}
                    />
                    <span className="font-mono-num text-[12px]">{p.num}</span>
                    <span className="text-[14px]">{p.title}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sequenced Pillars with Live Visualizations */}
        <div ref={rightColRef} className="lg:col-span-7 space-y-8 text-left">
          {/* Pillar 01: Broking & MTF */}
          <div id="pillar-01" className="thesis-pillar-card scroll-mt-32">
            <SpotlightCloudCard className="p-6 sm:p-9">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-paper-white text-[11px] font-semibold text-metric-blue">
                    01 · {PILLARS[0].subtitle}
                  </span>
                  <Link href={PILLARS[0].href} className="text-[13px] font-medium text-ink inline-flex items-center gap-1 hover:underline">
                    Explore <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>

                <div className="space-y-2">
                  <h3 className="text-card-bevel">{PILLARS[0].title}</h3>
                  <p className="text-[17px] text-body-gray leading-relaxed">{PILLARS[0].desc}</p>
                </div>

                <div className="bg-paper-white rounded-[20px] p-5 space-y-3">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-ink">Segment Execution Depth</span>
                    <span className="font-mono-num font-semibold text-metric-blue">Up to 4× MTF</span>
                  </div>
                  <div className="grid grid-cols-4 gap-3 items-end h-20 pt-2">
                    {[68, 86, 60, 96].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.65, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        style={{ height: `${h}%`, transformOrigin: "bottom" }}
                        className="rounded-t-[10px] bg-metric-blue/85"
                      />
                    ))}
                  </div>
                  <div className="flex justify-between text-[11px] text-body-gray font-mono-num">
                    <span>EQUITY</span>
                    <span>F&amp;O</span>
                    <span>MCX</span>
                    <span>4× MTF</span>
                  </div>
                </div>
              </div>
            </SpotlightCloudCard>
          </div>

          {/* Pillar 02: IPOs & SIPs */}
          <div id="pillar-02" className="thesis-pillar-card scroll-mt-32">
            <SpotlightCloudCard className="p-6 sm:p-9">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-paper-white text-[11px] font-semibold text-[#229b00]">
                    02 · {PILLARS[1].subtitle}
                  </span>
                  <Link href={PILLARS[1].href} className="text-[13px] font-medium text-ink inline-flex items-center gap-1 hover:underline">
                    Explore <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>

                <div className="space-y-2">
                  <h3 className="text-card-bevel">{PILLARS[1].title}</h3>
                  <p className="text-[17px] text-body-gray leading-relaxed">{PILLARS[1].desc}</p>
                </div>

                <div className="bg-paper-white rounded-[20px] p-5 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[12px] text-body-gray">Platform &amp; IPO Brokerage</div>
                    <div className="text-[32px] font-semibold text-ink font-mono-num leading-tight">
                      ₹0
                    </div>
                    <div className="text-[12px] font-semibold text-[#229b00] mt-0.5">
                      40+ AMCs · Zero Overlap Audits
                    </div>
                  </div>
                  <div className="relative size-20 shrink-0 flex items-center justify-center">
                    <svg viewBox="0 0 48 48" className="size-full -rotate-90">
                      <circle cx="24" cy="24" r="19" fill="none" stroke="#ebf0f8" strokeWidth="5" />
                      <motion.circle
                        cx="24"
                        cy="24"
                        r="19"
                        fill="none"
                        stroke="#31ce01"
                        strokeWidth="5"
                        strokeDasharray="119"
                        initial={{ strokeDashoffset: 119 }}
                        whileInView={{ strokeDashoffset: 12 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute font-mono-num text-[12px] font-semibold text-ink">
                      <CountUpNumber to={100} suffix="%" />
                    </span>
                  </div>
                </div>
              </div>
            </SpotlightCloudCard>
          </div>

          {/* Pillar 03: PMS, AIF & Bonds */}
          <div id="pillar-03" className="thesis-pillar-card scroll-mt-32">
            <SpotlightCloudCard className="p-6 sm:p-9">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-paper-white text-[11px] font-semibold text-ink">
                    03 · {PILLARS[2].subtitle}
                  </span>
                  <Link href={PILLARS[2].href} className="text-[13px] font-medium text-ink inline-flex items-center gap-1 hover:underline">
                    Explore <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>

                <div className="space-y-2">
                  <h3 className="text-card-bevel">{PILLARS[2].title}</h3>
                  <p className="text-[17px] text-body-gray leading-relaxed">{PILLARS[2].desc}</p>
                </div>

                <div className="bg-paper-white rounded-[20px] p-5 space-y-3">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-ink">HNI Multi-Asset Sleeve</span>
                    <span className="font-mono-num text-body-gray">₹50L+ · ₹1Cr+</span>
                  </div>
                  <div className="h-3.5 rounded-full overflow-hidden flex gap-1 bg-cloud-card/60">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "45%" }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-sleep-lilac rounded-full"
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "30%" }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-metric-blue rounded-full"
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "25%" }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-coral-signal rounded-full"
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-body-gray">
                    <span>QGLP PMS (45%)</span>
                    <span>Cat II/III AIF (30%)</span>
                    <span>54EC &amp; Bonds (25%)</span>
                  </div>
                </div>
              </div>
            </SpotlightCloudCard>
          </div>
        </div>
      </div>
    </section>
  );
}
