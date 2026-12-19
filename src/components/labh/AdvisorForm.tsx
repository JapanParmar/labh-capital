"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { Loader2, MessageCircle, PhoneCall, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

interface AdvisorFormProps {
  defaultTopic?: string;
  compact?: boolean;
}

export function AdvisorForm({
  defaultTopic = "Open Motilal Oswal Demat Account",
  compact = false,
}: AdvisorFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted">("idle");
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    topic: defaultTopic,
    preferredSegment: "Equity, IPO & Mutual Funds (Complete 3-in-1)",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("submitted");
      if (!prefersReduced) {
        confetti({
          particleCount: 50,
          spread: 65,
          origin: { y: 0.72 },
          colors: ["#415eee", "#31ce01", "#b9a6ff", "#ffca00"],
        });
      }
    }, 550);
  };

  const whatsappPrefill = SITE_CONFIG.brand.whatsappUrl(
    `Hello Labh Capital, my name is ${form.name || "Investor"}. I would like guidance on ${form.topic} (${form.preferredSegment}). Phone: ${form.phone || "N/A"}.`
  );

  return (
    <AnimatePresence mode="wait">
      {status === "submitted" ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.97, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="card-cloud p-8 text-center space-y-5"
        >
          <div className="size-14 rounded-full bg-paper-white text-[#229b00] flex items-center justify-center mx-auto">
            <svg viewBox="0 0 32 32" fill="none" className="size-7">
              <motion.path
                d="M7 16.5L13 22.5L25 10"
                stroke="#229b00"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>
          <h3 className="text-card-bevel text-[28px]">
            Advisor Callback Scheduled
          </h3>
          <p className="text-[16px] text-body-gray max-w-md mx-auto leading-relaxed">
            Thank you, <strong className="text-ink">{form.name}</strong>. Our Ahmedabad Motilal Oswal franchise desk will reach out on{" "}
            <strong className="text-ink">{form.phone}</strong> regarding{" "}
            <strong className="text-ink">{form.topic}</strong> within 2 business hours.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={whatsappPrefill}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-charcoal py-2.5 px-5 text-[14px]"
            >
              <MessageCircle className="size-4 text-recovery-green" />
              <span>Fast-Track on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="btn-cloud bg-paper-white py-2.5 px-5 text-[14px]"
            >
              Submit Another Query
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit}
          className="card-cloud space-y-4 text-left"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/[0.06]">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-metric-blue">
                Motilal Oswal Franchise Desk
              </div>
              <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-ink mt-0.5">
                Request a Callback or Account Assistance
              </h3>
            </div>
            <a
              href={SITE_CONFIG.brand.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono-num text-[13px] font-semibold text-ink hover:underline"
            >
              <PhoneCall className="size-3.5 text-metric-blue" />
              {SITE_CONFIG.brand.phoneDisplay}
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-[12px] font-medium text-body-gray">Full Name *</span>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Rajesh Patel"
                className="w-full rounded-[16px] bg-paper-white px-4 py-3 text-[14px] text-ink outline-none focus:ring-2 focus:ring-metric-blue/30 transition"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-[12px] font-medium text-body-gray">Mobile / WhatsApp Number *</span>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98250 XXXXX"
                className="w-full rounded-[16px] bg-paper-white px-4 py-3 text-[14px] text-ink outline-none focus:ring-2 focus:ring-metric-blue/30 transition"
              />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-[12px] font-medium text-body-gray">Email Address</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@company.com"
                className="w-full rounded-[16px] bg-paper-white px-4 py-3 text-[14px] text-ink outline-none focus:ring-2 focus:ring-metric-blue/30 transition"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-[12px] font-medium text-body-gray">Motilal Oswal Service *</span>
              <select
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="w-full rounded-[16px] bg-paper-white px-4 py-3 text-[14px] text-ink outline-none focus:ring-2 focus:ring-metric-blue/30 transition"
              >
                <option>Open Motilal Oswal Demat Account</option>
                <option>Equity &amp; Stock Trading (MO Riise / Trader)</option>
                <option>Derivatives / F&amp;O / Commodities (MCX)</option>
                <option>Margin Trading Facility (MTF — Up to 4×)</option>
                <option>Mutual Funds &amp; SIPs</option>
                <option>IPO Investments / HNI ASBA Bid</option>
                <option>Motilal Oswal PMS (₹50L+)</option>
                <option>Alternative Investment Funds (AIFs — ₹1Cr+)</option>
                <option>Fixed Income / Bonds / Corporate FDs</option>
                <option>Global ETFs, Insurance &amp; Wealth Planning</option>
              </select>
            </label>
          </div>

          {!compact && (
            <>
              <label className="block space-y-1.5">
                <span className="text-[12px] font-medium text-body-gray">Onboarding Type</span>
                <select
                  value={form.preferredSegment}
                  onChange={(e) => setForm({ ...form, preferredSegment: e.target.value })}
                  className="w-full rounded-[16px] bg-paper-white px-4 py-3 text-[14px] text-ink outline-none focus:ring-2 focus:ring-metric-blue/30 transition"
                >
                  <option>Equity, IPO &amp; Mutual Funds (Complete 3-in-1)</option>
                  <option>Active Trader (Equities, F&amp;O, Commodities &amp; MTF)</option>
                  <option>HNI / Family Office (PMS, AIFs &amp; Bonds)</option>
                  <option>HUF / NRI / Corporate Demat Onboarding</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-[12px] font-medium text-body-gray">Notes / Portfolio Size / Questions</span>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share your investment goal, existing Demat status, or preferred call timing..."
                  className="w-full rounded-[16px] bg-paper-white px-4 py-3 text-[14px] text-ink outline-none focus:ring-2 focus:ring-metric-blue/30 transition resize-none"
                />
              </label>
            </>
          )}

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <motion.button
              type="submit"
              disabled={status === "submitting"}
              whileTap={{ scale: 0.98 }}
              className="btn-charcoal w-full sm:w-auto sm:flex-1 justify-center text-[14px] disabled:opacity-75"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Scheduling Callback...</span>
                </>
              ) : (
                <>
                  <Send className="size-3.5" />
                  <span>Talk to an Advisor</span>
                </>
              )}
            </motion.button>
            <a
              href={whatsappPrefill}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cloud bg-paper-white w-full sm:w-auto justify-center text-[14px]"
            >
              <MessageCircle className="size-4 text-[#229b00]" />
              <span>WhatsApp Now</span>
            </a>
          </div>
          <p className="text-[11px] text-body-gray text-center">
            Zero spam guarantee. We only reach out regarding your requested consultation.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
