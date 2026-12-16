import type { Metadata } from "next";
import Link from "next/link";
import { IpoShowcase } from "@/components/labh/IpoShowcase";
import { SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight, BellRing, CheckCircle2, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "IPO Centre — Open, Upcoming & Closed IPOs",
  description:
    "Track Current/Open, Upcoming, and Recently Closed Mainboard & SME IPOs with key issue details, lot sizes, price bands, and instant UPI/ASBA apply options.",
};

export default function IpoCentrePage() {
  return (
    <div className="w-full">
      {/* Banner */}
      <section className="bg-white border-b border-forest/10 py-14 lg:py-18">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-8 items-center text-left">
          <div className="lg:col-span-8 space-y-4">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              Primary Markets · Mainboard &amp; SME
            </div>
            <h1 className="text-display text-forest">
              Labh Capital <span className="italic text-emerald">IPO Centre.</span>
            </h1>
            <p className="text-base text-sage max-w-2xl leading-relaxed">
              Monitor live open issues, upcoming DRHP pipelines, and recent listing performance. Apply with ₹0 brokerage via UPI/ASBA or get HNI NII application support from our Ahmedabad desk.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#0b1c15] text-white rounded-3xl p-6 space-y-4 border border-white/10">
            <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#e5c178]">
              <BellRing className="size-4" />
              <span>Instant IPO Alerts &amp; HNI Desk</span>
            </div>
            <p className="text-xs text-white/75 leading-relaxed">
              Receive Day-3 QIB subscription updates and fundamental RHP verdicts directly on WhatsApp before the 4:30 PM cutoff.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.brand.whatsappUrl(
                  "Hello Labh Capital, please add me to your WhatsApp IPO Alerts & Research Notes list."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold py-2.5 px-4 text-[11px] flex-1 justify-center"
              >
                <MessageCircle className="size-3.5" />
                Get IPO Alerts
              </a>
              <Link
                href="/open-account"
                className="inline-flex items-center justify-center gap-1 rounded-full bg-white/10 hover:bg-white/20 text-white px-4 py-2.5 text-[11px] font-heading font-bold uppercase tracking-wider"
              >
                Open Demat <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive IPO Board */}
      <section className="py-12 lg:py-16 border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <IpoShowcase />
        </div>
      </section>

      {/* How to Apply via UPI / ASBA */}
      <section className="py-14 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid md:grid-cols-3 gap-6 text-left">
          {[
            {
              step: "01",
              title: "Select Open IPO & Category",
              desc: "Choose Retail (up to ₹2L), sHNI (₹2L–₹10L), or bHNI (₹10L+) via your Motilal Oswal or JM Financial login.",
            },
            {
              step: "02",
              title: "Enter UPI ID or NetBanking ASBA",
              desc: "Submit your cut-off price bid and approve the UPI mandate block in GPay, PhonePe, or BHIM before 4:30 PM on closing day.",
            },
            {
              step: "03",
              title: "Allotment & Listing Credit",
              desc: "Shares are credited straight to your CDSL/NSDL Demat on allotment day, or blocked funds auto-release if unallotted.",
            },
          ].map((s) => (
            <div key={s.step} className="p-6 rounded-3xl bg-canvas/50 border border-forest/10 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono-num text-sm font-bold text-gold">{s.step}</span>
                <CheckCircle2 className="size-4 text-emerald" />
              </div>
              <h3 className="font-heading text-lg font-bold text-forest">{s.title}</h3>
              <p className="text-xs text-sage leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
