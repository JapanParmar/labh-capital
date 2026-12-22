"use client";

import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BROKERAGE_PLANS, SITE_CONFIG } from "@/data/siteConfig";
import { Calculator, CheckCircle2, Info, ShieldCheck } from "lucide-react";
import { RevealSection, SpotlightCloudCard, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";
import { AnimatedCounterStrip, RollingNumber } from "@/components/motion/AdvancedMotion";
import { SecondaryHero } from "@/components/motion/SecondaryHero";
import { MagneticPill } from "@/components/motion/MagneticPill";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

const STATUTORY_NOTES = [
  {
    id: "stt",
    title: "Securities Transaction Tax (STT)",
    delivery: "0.1% on Buy & Sell",
    intraday: "0.025% on Sell side only",
    fo: "0.1% Options Sell / 0.02% Futures Sell",
    note: "Collected directly by exchanges on behalf of the Government of India.",
  },
  {
    id: "exch",
    title: "Exchange, SEBI & Stamp Duty",
    delivery: "0.015% Stamp (Buy) · ~0.00297% NSE Txn",
    intraday: "0.003% Stamp (Buy) · ~0.00297% NSE Txn",
    fo: "0.003% Options Stamp / 0.002% Futures Stamp",
    note: "SEBI turnover fee applies at ₹10 per Crore across all segments.",
  },
  {
    id: "dp",
    title: "DP & Collateral Pledge Tariffs",
    delivery: "₹20 + GST per ISIN debit on Equity Sell",
    intraday: "₹0 DP charge (no overnight settlement)",
    fo: "₹20 + GST per Margin Pledge / Unpledge request",
    note: "CDSL / NSDL depository tariff passes through at standard Motilal Oswal schedules.",
  },
];

export default function PricingPage() {
  const [segment, setSegment] = useState<"delivery" | "intraday" | "options">("delivery");
  const [turnover, setTurnover] = useState(200000);
  const [lots, setLots] = useState(4);
  const [statTab, setStatTab] = useState<(typeof STATUTORY_NOTES)[number]["id"]>("stt");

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

  const activeStatutory = STATUTORY_NOTES.find((s) => s.id === statTab) ?? STATUTORY_NOTES[0];

  return (
    <div className="w-full bg-paper-white text-ink">
      <SecondaryHero
        eyebrow="Transparent Motilal Oswal Tariffs"
        title="Clear tariffs. Zero hidden markups."
        description="Review standard full-service brokerage schedules across Equities, F&O, MCX Commodities, Currency, and MTF—with custom high-volume trader and HNI corpus slabs available on request."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Pricing & Tariffs" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <MagneticPill href="/open-account" variant="charcoal" cursorLabel="₹0 Demat" showSwapArrow>
            Open ₹0 Demat Account
          </MagneticPill>
          <MagneticPill
            href={SITE_CONFIG.brand.whatsappUrl("Hello Labh Capital, please share a custom HNI / Active Trader brokerage slab.")}
            external
            variant="cloud"
            cursorLabel="Custom Slab"
            className="bg-paper-white/85"
          >
            Request Custom HNI Slab
          </MagneticPill>
        </div>
      </SecondaryHero>

      {/* Key Pricing Metrics */}
      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto">
          <AnimatedCounterStrip
            stats={[
              { label: "Online e-KYC", value: "₹0 Fee", hint: "Free 3-in-1 Demat activation", accent: "text-[#229b00]" },
              { label: "F&O Options", value: "₹20 / lot", hint: "Standard executed lot rate", accent: "text-metric-blue" },
              { label: "IPOs & MF SIPs", value: "₹0 Fee", hint: "Zero transaction fee", accent: "text-[#229b00]" },
              { label: "Intraday & Futures", value: "0.02%", hint: "Active trader slabs available" },
            ]}
          />
        </div>
      </section>

      {/* 3-Tier Plan Comparison */}
      <section className="py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto space-y-8 text-left">
          <RevealSection className="space-y-2 max-w-2xl">
            <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
              Structured Account Plans
            </div>
            <SplitHeadline
              as="h2"
              text="Plans built around how you invest."
              className="text-card-bevel"
            />
          </RevealSection>

          <StaggerGrid className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Investor Core",
                badge: "SIPs · IPOs · Long-Term",
                price: "₹0 Opening",
                pts: ["₹0 Brokerage on Mutual Fund SIPs & IPOs", "Full Motilal Oswal Research 360 notes", "Quarterly portfolio overlap audit at CG Road"],
                cta: "Start Investor Core",
                dark: false,
              },
              {
                name: "Active Trader + MTF",
                badge: "Options · Futures · MCX",
                price: "₹20/lot · 0.02%",
                pts: ["Option Store multi-leg builder & Greeks", "Up to 4× MTF buying power on 900+ stocks", "Direct CDSL collateral pledge & dealer support"],
                cta: "Activate Trader Slab",
                dark: true,
              },
              {
                name: "Private Wealth HNI",
                badge: "₹50L+ PMS · AIF · Custom Slabs",
                price: "Custom AUM Slabs",
                pts: ["Volume-discounted delivery & MTF interest", "Priority NII ASBA IPO & 54EC Bond execution", "Annual audited CA tax pack & family office reviews"],
                cta: "Request HNI Quote",
                dark: false,
              },
            ].map((plan) => (
              <StaggerItem key={plan.name}>
                <div
                  className={`h-full rounded-[24px] p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                    plan.dark ? "bg-charcoal text-cloud-card" : "card-cloud"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[11px] font-semibold uppercase tracking-wider ${plan.dark ? "text-signal-gold" : "text-metric-blue"}`}>
                        {plan.badge}
                      </span>
                    </div>
                    <h3 className={`text-[22px] font-semibold ${plan.dark ? "text-paper-white" : "text-ink"}`}>
                      {plan.name}
                    </h3>
                    <div className={`font-mono-num text-[28px] font-semibold ${plan.dark ? "text-recovery-green" : "text-ink"}`}>
                      {plan.price}
                    </div>
                    <ul className="space-y-2.5 pt-2">
                      {plan.pts.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-[14px]">
                          <CheckCircle2 className={`size-4 shrink-0 mt-0.5 ${plan.dark ? "text-recovery-green" : "text-[#229b00]"}`} />
                          <span className={plan.dark ? "text-cloud-card/85" : "text-body-gray"}>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <MagneticPill
                    href={plan.name === "Private Wealth HNI" ? "/contact?topic=HNI+Custom+Slab" : "/open-account"}
                    variant={plan.dark ? "cloud" : "charcoal"}
                    cursorLabel={plan.name}
                    showSwapArrow
                    className="w-full"
                  >
                    {plan.cta}
                  </MagneticPill>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Brokerage Schedule Table (Desktop) + Cards (Mobile) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <RevealSection className="max-w-[1120px] mx-auto space-y-6 text-left">
          <div className="space-y-2">
            <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
              Segment Schedule
            </div>
            <h2 className="text-card-bevel">Complete Motilal Oswal Fee Table.</h2>
          </div>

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
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <RevealSection className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-10 items-center text-left">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-metric-blue">
              <Calculator className="size-4" />
              <span>Indicative Cost Estimator</span>
            </div>
            <SplitHeadline
              as="h2"
              text="Estimate your trade cost before placing an order."
              className="text-card-bevel"
            />
            <p className="text-[17px] text-body-gray leading-relaxed">
              Select a market segment and adjust trade size to preview indicative brokerage and statutory taxes. Need custom high-frequency or HNI delivery slabs? Speak with our desk.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <MagneticPill href="/open-account" variant="charcoal" cursorLabel="Open Demat" showSwapArrow>
                Open Demat Account
              </MagneticPill>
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

      {/* Interactive Statutory Levies Breakdown */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto">
          <SpotlightCloudCard className="p-6 sm:p-10 text-left">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/[0.06]">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
                  <ShieldCheck className="size-4" />
                  <span>Pass-Through Exchange &amp; Tax Schedule</span>
                </div>
                <h2 className="text-[22px] sm:text-[26px] font-semibold text-ink">
                  Statutory Levies Explained Clearly
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {STATUTORY_NOTES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStatTab(s.id)}
                    className={`px-3.5 py-2 rounded-full text-[12px] font-medium cursor-pointer transition-colors ${
                      statTab === s.id ? "bg-charcoal text-cloud-card" : "bg-paper-white text-body-gray"
                    }`}
                  >
                    {s.id === "stt" ? "STT Tax" : s.id === "exch" ? "Stamp & Exchange" : "DP & Pledge"}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStatutory.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="pt-6 space-y-5"
              >
                <div className="text-[18px] font-semibold text-ink">{activeStatutory.title}</div>
                <div className="grid sm:grid-cols-3 gap-4 text-[13px]">
                  <div className="bg-paper-white rounded-[16px] p-4">
                    <div className="text-body-gray text-[11px] uppercase tracking-wider">Equity Delivery</div>
                    <div className="font-mono-num font-semibold text-ink mt-1">{activeStatutory.delivery}</div>
                  </div>
                  <div className="bg-paper-white rounded-[16px] p-4">
                    <div className="text-body-gray text-[11px] uppercase tracking-wider">Intraday</div>
                    <div className="font-mono-num font-semibold text-ink mt-1">{activeStatutory.intraday}</div>
                  </div>
                  <div className="bg-paper-white rounded-[16px] p-4">
                    <div className="text-body-gray text-[11px] uppercase tracking-wider">Derivatives (F&amp;O)</div>
                    <div className="font-mono-num font-semibold text-ink mt-1">{activeStatutory.fo}</div>
                  </div>
                </div>
                <p className="text-[13px] text-body-gray">{activeStatutory.note}</p>
              </motion.div>
            </AnimatePresence>
          </SpotlightCloudCard>
        </div>
      </section>
    </div>
  );
}
