"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BROKERAGE_PLANS, SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight, Calculator, CheckCircle2, Info } from "lucide-react";
import { BlurText, RevealSection } from "@/components/motion/MotionPrimitives";
import { RollingNumber } from "@/components/motion/AdvancedMotion";

export default function PricingPage() {
  const [segment, setSegment] = useState<"delivery" | "intraday" | "options">("delivery");
  const [turnover, setTurnover] = useState(200000);
  const [lots, setLots] = useState(4);

  const estimate = useMemo(() => {
    if (segment === "delivery") {
      const brok = turnover * 0.002;
      const stt = turnover * 0.001;
      const exch = turnover * 0.0000325;
      const gst = (brok + exch) * 0.18;
      return { brok, statutory: stt + exch + gst, total: brok + stt + exch + gst };
    }
    if (segment === "intraday") {
      const brok = turnover * 0.0002;
      const stt = turnover * 0.00025;
      const exch = turnover * 0.0000325;
      const gst = (brok + exch) * 0.18;
      return { brok, statutory: stt + exch + gst, total: brok + stt + exch + gst };
    }
    const brok = lots * 20;
    const stt = lots * 15;
    const gst = brok * 0.18;
    return { brok, statutory: stt + gst, total: brok + stt + gst };
  }, [segment, turnover, lots]);

  return (
    <div className="w-full bg-paper-white text-ink">
      <section className="px-3 sm:px-6 pt-4 sm:pt-6">
        <div className="max-w-[1280px] mx-auto bg-hero-sky-gradient rounded-[24px] sm:rounded-[32px] px-5 sm:px-12 py-14 lg:py-20 space-y-4 text-left">
          <div className="text-[13px] font-semibold text-metric-blue">
            Transparent Motilal Oswal Tariffs
          </div>
          <h1 className="text-display-bevel">
            <BlurText text="Clear tariffs. Zero hidden markups." className="!justify-start" />
          </h1>
          <p className="text-body-bevel max-w-2xl leading-relaxed">
            Review standard full-service brokerage schedules across Equities, F&amp;O, MCX Commodities, Currency, and MTF—with custom high-volume trader and HNI corpus slabs available on request.
          </p>
        </div>
      </section>

      {/* Brokerage Table (Desktop) + Cards (Mobile) */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
        <RevealSection className="max-w-[1120px] mx-auto space-y-6 text-left">
          {/* Mobile Stacked Cards */}
          <div className="md:hidden space-y-3">
            {BROKERAGE_PLANS.map((row) => (
              <div key={row.segment} className="card-cloud p-5 space-y-3">
                <div className="text-[16px] font-semibold text-ink">{row.segment}</div>
                <div className="grid grid-cols-1 gap-2 text-[13px]">
                  <div className="bg-paper-white rounded-[12px] p-3">
                    <div className="text-[10px] uppercase tracking-wider text-body-gray">Standard Plan</div>
                    <div className="font-mono-num font-semibold text-[#229b00] mt-0.5">{row.standardPlan}</div>
                  </div>
                  <div className="bg-paper-white rounded-[12px] p-3">
                    <div className="text-[10px] uppercase tracking-wider text-body-gray">Active / HNI Slabs</div>
                    <div className="font-mono-num font-medium text-ink mt-0.5">{row.hniPlan}</div>
                  </div>
                </div>
                <div className="text-[12px] text-body-gray">{row.notes}</div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block card-cloud p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-charcoal text-cloud-card text-[12px] font-medium">
                    <th className="py-4 px-6">Segment / Charge Head</th>
                    <th className="py-4 px-6">Standard Franchise Plan</th>
                    <th className="py-4 px-6">Active / HNI Slabs</th>
                    <th className="py-4 px-6">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.06] text-[13px] sm:text-[14px]">
                  {BROKERAGE_PLANS.map((row) => (
                    <tr key={row.segment} className="hover:bg-paper-white/60 transition-colors">
                      <td className="py-4 px-6 font-semibold text-ink">{row.segment}</td>
                      <td className="py-4 px-6 font-mono-num font-semibold text-[#229b00]">{row.standardPlan}</td>
                      <td className="py-4 px-6 font-mono-num font-medium text-ink">{row.hniPlan}</td>
                      <td className="py-4 px-6 text-body-gray text-xs">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex items-start gap-3 p-5 rounded-[20px] bg-cloud-card text-xs text-body-gray">
            <Info className="size-4 text-metric-blue shrink-0 mt-0.5" />
            <span>
              *Statutory levies such as STT (Securities Transaction Tax), Exchange Transaction Charges, SEBI Turnover Fees, Stamp Duty, IPFT, and 18% GST apply at actuals as mandated by exchanges &amp; Government of India. Promotional ₹0 AMC or custom brokerage plans depend on active Motilal Oswal scheme &amp; margin commitments.
            </span>
          </div>
        </RevealSection>
      </section>

      {/* Quick Brokerage Estimator */}
      <section className="py-14 sm:py-16 px-4 sm:px-6">
        <RevealSection className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-10 items-center text-left">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-metric-blue">
              <Calculator className="size-4" />
              <span>Indicative Cost Estimator</span>
            </div>
            <h2 className="text-card-bevel">
              Estimate your trade cost before placing an order.
            </h2>
            <p className="text-[17px] text-body-gray leading-relaxed">
              Select a market segment and adjust trade size to preview indicative brokerage and statutory taxes. Need custom high-frequency or HNI delivery slabs? Speak with our desk.
            </p>
            <ul className="space-y-2 text-[14px] text-ink">
              {[
                "₹0 Brokerage on Mutual Fund SIPs & IPO applications",
                "Margin Pledge available on 900+ approved stocks & ETFs",
                "Up to 4× MTF buying power on delivery equities",
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 text-[#229b00]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/open-account" className="btn-charcoal text-[14px]">
                <span>Open Demat Account</span>
                <ArrowUpRight className="size-4" />
              </Link>
              <a
                href={SITE_CONFIG.brand.whatsappUrl("Hello Labh Capital, I would like a custom Motilal Oswal brokerage slab quote.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cloud text-[14px]"
              >
                Request Custom Slab
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 card-cloud space-y-6">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "delivery", label: "Equity Delivery (0.20%)" },
                  { id: "intraday", label: "Equity Intraday (0.02%)" },
                  { id: "options", label: "Equity Options (₹20/lot)" },
                ] as const
              ).map((s) => {
                const active = segment === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSegment(s.id)}
                    className={`relative px-3.5 py-2 rounded-full text-[12px] font-medium cursor-pointer transition-colors z-10 ${
                      active ? "text-cloud-card" : "bg-paper-white text-body-gray hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pricing-segment-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-charcoal rounded-full -z-10"
                      />
                    )}
                    {s.label}
                  </button>
                );
              })}
            </div>

            {segment !== "options" ? (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-ink">
                  <span>Trade Value</span>
                  <span className="font-mono-num text-metric-blue">₹{turnover.toLocaleString("en-IN")}</span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={2500000}
                  step={10000}
                  value={turnover}
                  onChange={(e) => setTurnover(+e.target.value)}
                />
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-ink">
                  <span>Executed Lots</span>
                  <span className="font-mono-num text-metric-blue">{lots} Lots</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={50}
                  step={1}
                  value={lots}
                  onChange={(e) => setLots(+e.target.value)}
                />
              </div>
            )}

            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-[16px] bg-paper-white">
                <div className="text-[10px] uppercase tracking-wider text-body-gray font-semibold">Est. Brokerage</div>
                <div className="font-mono-num text-lg font-semibold text-ink mt-1">
                  <RollingNumber value={estimate.brok} format={(n) => `₹${Math.round(n)}`} />
                </div>
              </div>
              <div className="p-4 rounded-[16px] bg-paper-white">
                <div className="text-[10px] uppercase tracking-wider text-body-gray font-semibold">Statutory + GST</div>
                <div className="font-mono-num text-lg font-semibold text-ink mt-1">
                  <RollingNumber value={estimate.statutory} format={(n) => `₹${Math.round(n)}`} />
                </div>
              </div>
              <div className="p-4 rounded-[16px] bg-charcoal text-paper-white">
                <div className="text-[10px] uppercase tracking-wider text-cloud-card/70 font-semibold">Total Indicative</div>
                <div className="font-mono-num text-lg font-semibold mt-1 text-recovery-green">
                  <RollingNumber value={estimate.total} format={(n) => `₹${Math.round(n)}`} />
                </div>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  );
}
