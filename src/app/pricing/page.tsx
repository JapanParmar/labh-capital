"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { BROKERAGE_PLANS, SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight, Calculator, CheckCircle2, Info } from "lucide-react";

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
    <div className="w-full">
      <section className="bg-white border-b border-forest/10 py-14 lg:py-18">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-4 text-left">
          <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
            Transparent Pricing &amp; Brokerage
          </div>
          <h1 className="text-display text-forest">
            Clear tariffs. <span className="italic text-emerald">Zero hidden markups.</span>
          </h1>
          <p className="text-base text-sage max-w-2xl leading-relaxed">
            Compare standard full-service brokerage schedules across our Motilal Oswal and JM Financial partner rails, with custom high-volume trader and HNI corpus slabs available on request.
          </p>
        </div>
      </section>

      {/* Brokerage Table */}
      <section className="py-14 lg:py-18 border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-8 text-left">
          <div className="bg-white rounded-3xl border border-forest/12 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0b1c15] text-white text-[11px] font-heading uppercase tracking-wider">
                    <th className="py-4 px-6">Segment / Charge Head</th>
                    <th className="py-4 px-6">Motilal Oswal Rail</th>
                    <th className="py-4 px-6">JM Financial Rail</th>
                    <th className="py-4 px-6">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest/10 text-xs sm:text-sm">
                  {BROKERAGE_PLANS.map((row) => (
                    <tr key={row.segment} className="hover:bg-canvas/40 transition">
                      <td className="py-4 px-6 font-heading font-bold text-forest">{row.segment}</td>
                      <td className="py-4 px-6 font-mono-num font-semibold text-emerald">{row.motilalPlan}</td>
                      <td className="py-4 px-6 font-mono-num font-semibold text-forest">{row.jmPlan}</td>
                      <td className="py-4 px-6 text-sage text-xs">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-forest/10 text-xs text-sage">
            <Info className="size-4 text-gold shrink-0 mt-0.5" />
            <span>
              *Statutory levies such as STT (Securities Transaction Tax), Exchange Transaction Charges, SEBI Turnover Fees, Stamp Duty, IPFT, and 18% GST apply at actuals as mandated by exchanges &amp; Government of India. Promotional ₹0 AMC or custom brokerage plans depend on active partner scheme &amp; margin commitments.
            </span>
          </div>
        </div>
      </section>

      {/* Quick Brokerage Estimator */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center text-left">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              <Calculator className="size-4" />
              <span>Indicative Cost Estimator</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-forest">
              Estimate your trade <span className="italic text-emerald">cost before placing an order.</span>
            </h2>
            <p className="text-sm text-sage leading-relaxed">
              Select a market segment and adjust trade size to preview indicative brokerage and statutory taxes. Need custom high-frequency or HNI delivery slabs? Speak with our desk.
            </p>
            <ul className="space-y-2 text-xs text-forest">
              {[
                "₹0 Brokerage on Mutual Fund SIPs & IPO applications",
                "Margin Pledge available on 900+ approved stocks & ETFs",
                "Zero hidden account maintenance surprises",
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-emerald" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/open-account" className="btn-primary text-xs">
                Open Demat Account <ArrowUpRight className="size-3.5" />
              </Link>
              <a
                href={SITE_CONFIG.brand.whatsappUrl("Hello Labh Capital, I would like a custom brokerage slab quote.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs"
              >
                Request Custom Slab
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-canvas/50 rounded-3xl border border-forest/12 p-7 space-y-6">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "delivery", label: "Equity Delivery (0.20%)" },
                  { id: "intraday", label: "Equity Intraday (0.02%)" },
                  { id: "options", label: "Equity Options (₹20/lot)" },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSegment(s.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-heading font-bold cursor-pointer transition border ${
                    segment === s.id
                      ? "bg-emerald text-white border-emerald"
                      : "bg-white text-forest border-forest/15"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {segment !== "options" ? (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-forest">
                  <span>Trade Value</span>
                  <span className="font-mono-num text-emerald">₹{turnover.toLocaleString("en-IN")}</span>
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
                <div className="flex justify-between text-xs font-bold text-forest">
                  <span>Executed Lots</span>
                  <span className="font-mono-num text-emerald">{lots} Lots</span>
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
              <div className="p-4 rounded-2xl bg-white border border-forest/10">
                <div className="text-[10px] uppercase tracking-wider text-sage font-semibold">Est. Brokerage</div>
                <div className="font-mono-num text-lg font-bold text-forest mt-1">
                  ₹{estimate.brok.toFixed(0)}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-forest/10">
                <div className="text-[10px] uppercase tracking-wider text-sage font-semibold">Statutory + GST</div>
                <div className="font-mono-num text-lg font-bold text-forest mt-1">
                  ₹{estimate.statutory.toFixed(0)}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-emerald text-white">
                <div className="text-[10px] uppercase tracking-wider text-white/75 font-semibold">Total Indicative</div>
                <div className="font-mono-num text-lg font-bold mt-1">
                  ₹{estimate.total.toFixed(0)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
