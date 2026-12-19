"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Coins,
  Compass,
  Landmark,
  Layers,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { SERVICES_DATA } from "@/data/siteConfig";
import { SplitHeadline } from "./SplitHeadline";
import { MagneticPill } from "./MagneticPill";
import { SpotlightCloudCard } from "./MotionPrimitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "equity-demat": TrendingUp,
  "derivatives-fo": BarChart3,
  "margin-trading-mtf": Layers,
  "mutual-funds-sips": Coins,
  "ipo-investments": Sparkles,
  pms: Briefcase,
  aifs: Award,
  "fixed-income-bonds": Landmark,
  "global-insurance-wealth": Compass,
};

/**
 * GSAP ScrollTrigger Pinned Horizontal Exhibition on desktop (lg:),
 * transitioning seamlessly to a tactile swipe carousel on tablet/mobile.
 */
export function HorizontalDesksGallery() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced || !wrapperRef.current || !trackRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current!;
        const getDistance = () => {
          const padRight = Math.max(48, (window.innerWidth - 1120) / 2);
          return Math.max(
            400,
            track.offsetLeft + track.scrollWidth - (window.innerWidth - padRight)
          );
        };

        const proxy = { skew: 0 };
        const skewSetter = gsap.quickSetter(".desk-gallery-card", "skewX", "deg");
        const clampSkew = gsap.utils.clamp(-3.5, 3.5);

        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 92px",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(9, Math.max(1, Math.round(self.progress * 8) + 1));
              setProgress(idx);

              const vSkew = clampSkew(self.getVelocity() / -480);
              if (Math.abs(vSkew) > Math.abs(proxy.skew)) {
                proxy.skew = vSkew;
                gsap.to(proxy, {
                  skew: 0,
                  duration: 0.55,
                  ease: "power3.out",
                  overwrite: true,
                  onUpdate: () => skewSetter(proxy.skew),
                });
              }
            },
          },
        });
      });

      return () => mm.revert();
    },
    { scope: wrapperRef, dependencies: [prefersReduced] }
  );

  return (
    <section
      ref={wrapperRef}
      className="py-14 lg:py-16 bg-paper-white overflow-hidden"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 mb-8 flex flex-wrap items-end justify-between gap-6 text-left">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2.5 text-[12px] font-mono-num font-semibold text-metric-blue">
            <span>DESK EXHIBITION</span>
            <span className="hidden lg:inline">· {String(progress).padStart(2, "0")} / 09</span>
          </div>
          <SplitHeadline text="Nine Motilal Oswal desks." as="h2" className="text-display-bevel" />
          <p className="text-body-bevel">
            Scroll through every product offered by Motilal Oswal Financial Services Ltd., backed by our CG Road advisory team.
          </p>
        </div>

        <MagneticPill href="/services" variant="charcoal" cursorLabel="All 9 Desks" showSwapArrow>
          <span>Explore All Services</span>
        </MagneticPill>
      </div>

      {/* Horizontal Track (Pinned scrub on lg:, touch swipe on mobile/tablet) */}
      <div className="w-full overflow-x-auto lg:overflow-visible px-4 sm:px-6 lg:pl-[max(24px,calc((100vw-1120px)/2+24px))] pb-4 snap-x snap-mandatory lg:snap-none">
        <div ref={trackRef} className="flex gap-5 lg:gap-6 w-max items-stretch">
          {SERVICES_DATA.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.slug] || TrendingUp;
            return (
              <div
                key={service.slug}
                className="desk-gallery-card w-[82vw] sm:w-[360px] lg:w-[380px] shrink-0 snap-start"
              >
                <SpotlightCloudCard className="h-full">
                  <Link
                    href={`/services#${service.slug}`}
                    data-cursor="Inspect"
                    className="group flex flex-col justify-between gap-6 text-left h-full"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="size-11 rounded-[16px] bg-paper-white text-ink flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                          <Icon className="size-5" />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono-num text-[11px] font-semibold text-body-gray">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[11px] font-semibold text-body-gray bg-paper-white px-3 py-1 rounded-full">
                            {service.category}
                          </span>
                        </div>
                      </div>
                      <h3 className="text-[21px] sm:text-[23px] leading-[1.15] tracking-[-0.02em] font-semibold text-ink">
                        {service.title}
                      </h3>
                      <p className="text-[15px] text-body-gray leading-relaxed">
                        {service.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between text-[12px] font-medium text-ink">
                      <span className="text-body-gray truncate pr-2">{service.partnerRail}</span>
                      <span className="inline-flex items-center gap-1 shrink-0 font-semibold group-hover:text-metric-blue transition-colors">
                        Details{" "}
                        <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </SpotlightCloudCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
