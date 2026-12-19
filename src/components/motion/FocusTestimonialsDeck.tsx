"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { LayoutGrid, Play } from "lucide-react";
import { TESTIMONIALS } from "@/data/siteConfig";
import { MOTION_EASE } from "@/lib/motionSystem";

type ViewMode = "stream" | "focus";

function TestimonialCard({
  item,
  index,
  hovered,
  setHovered,
  isFocusGrid,
}: {
  item: (typeof TESTIMONIALS)[number];
  index: number;
  hovered: number | null;
  setHovered: (idx: number | null) => void;
  isFocusGrid: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const isDimmed = isFocusGrid && hovered !== null && hovered !== index;
  const isActive = isFocusGrid && hovered === index;

  return (
    <motion.div
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      data-cursor="Client Story"
      animate={
        prefersReduced
          ? undefined
          : {
              scale: isActive ? 1.02 : isDimmed ? 0.985 : 1,
              opacity: isDimmed ? 0.58 : 1,
              filter: isDimmed ? "blur(1.5px)" : "blur(0px)",
            }
      }
      transition={{ duration: 0.28, ease: MOTION_EASE.bevel }}
      className={`rounded-[20px] bg-paper-white border p-6 flex flex-col justify-between gap-6 text-left shadow-media-lift transition-colors ${
        isActive ? "border-metric-blue/40" : "border-black/[0.06]"
      } ${isFocusGrid ? "h-full" : "w-[300px] sm:w-[340px] shrink-0"}`}
    >
      <div className="space-y-3">
        <div className="inline-flex items-center justify-between w-full">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-metric-blue">
            <span className="size-1.5 rounded-full bg-metric-blue" />
            <span>{item.service}</span>
          </div>
          {isFocusGrid && (
            <span className="text-[10px] font-mono-num text-body-gray/70">
              0{index + 1}
            </span>
          )}
        </div>
        <p className="text-[15px] text-ink leading-relaxed">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>
      <div className="pt-4 border-t border-black/[0.06] space-y-1">
        <div className="text-[15px] font-semibold text-ink">{item.name}</div>
        <div className="text-[12px] text-body-gray">{item.role}</div>
        <div className="text-[11px] font-mono-num font-semibold text-[#229b00] pt-0.5">
          {item.metric}
        </div>
      </div>
    </motion.div>
  );
}

export function FocusTestimonialsDeck() {
  const [mode, setMode] = useState<ViewMode>("stream");
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="max-w-[1280px] mx-auto space-y-6">
      {/* Segmented View Toggle */}
      <div className="flex items-center justify-between gap-4 max-w-[1120px] mx-auto px-1">
        <div className="text-[12px] font-medium text-body-gray">
          Verified Ahmedabad &amp; NRI Client Experiences
        </div>
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-cloud-card border border-black/[0.06]">
          {[
            { id: "stream" as const, label: "Stream", Icon: Play },
            { id: "focus" as const, label: "Focus Grid", Icon: LayoutGrid },
          ].map(({ id, label, Icon }) => {
            const active = mode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setMode(id);
                  setHovered(null);
                }}
                className={`relative px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  active ? "text-paper-white" : "text-body-gray hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="testimonialModePill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-charcoal"
                  />
                )}
                <Icon className="size-3.5 relative z-10" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === "stream" ? (
          <motion.div
            key="stream"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: MOTION_EASE.bevel }}
            className="marquee-mask overflow-hidden py-3"
          >
            <div className="marquee-track gap-5 pr-5">
              {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
                <TestimonialCard
                  key={`${t.name}-${idx}`}
                  item={t}
                  index={idx}
                  hovered={hovered}
                  setHovered={setHovered}
                  isFocusGrid={false}
                />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="focus"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: MOTION_EASE.bevel }}
            className="max-w-[1120px] mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-5 py-2"
          >
            {TESTIMONIALS.map((t, idx) => (
              <TestimonialCard
                key={t.name}
                item={t}
                index={idx}
                hovered={hovered}
                setHovered={setHovered}
                isFocusGrid={true}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
