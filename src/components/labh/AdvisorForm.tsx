"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, PhoneCall, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

interface AdvisorFormProps {
  defaultTopic?: string;
  compact?: boolean;
}

export function AdvisorForm({ defaultTopic = "Open Demat Account", compact = false }: AdvisorFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    topic: defaultTopic,
    preferredPartner: "Motilal Oswal or JM Financial (Recommend Best)",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappPrefill = SITE_CONFIG.brand.whatsappUrl(
    `Hello Labh Capital, my name is ${form.name || "Investor"}. I would like guidance on ${form.topic} (${form.preferredPartner}). Phone: ${form.phone || "N/A"}.`
  );

  if (submitted) {
    return (
      <div className="bg-white rounded-3xl border border-emerald/25 p-8 text-center space-y-5 shadow-sm">
        <div className="size-14 rounded-full bg-emerald/10 text-emerald flex items-center justify-center mx-auto">
          <CheckCircle2 className="size-7" />
        </div>
        <h3 className="font-heading text-xl font-bold text-forest">
          Advisor Callback Scheduled
        </h3>
        <p className="text-sm text-sage max-w-md mx-auto leading-relaxed">
          Thank you, <strong className="text-forest">{form.name}</strong>. Our Ahmedabad relationship desk will reach out on{" "}
          <strong className="text-forest">{form.phone}</strong> regarding <strong className="text-forest">{form.topic}</strong> within 2 business hours.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href={whatsappPrefill}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary py-2.5 px-5 text-xs"
          >
            <MessageCircle className="size-4" />
            Fast-Track on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="btn-secondary py-2.5 px-5 text-xs"
          >
            Submit Another Query
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-forest/12 p-6 sm:p-8 shadow-sm space-y-4 text-left"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-forest/10">
        <div>
          <div className="text-[10px] font-heading font-bold uppercase tracking-widest text-gold">
            Direct Advisory Desk
          </div>
          <h3 className="font-heading text-lg font-bold text-forest">
            Request a Callback or Account Assistance
          </h3>
        </div>
        <a
          href={SITE_CONFIG.brand.phoneHref}
          className="inline-flex items-center gap-1.5 text-xs font-mono-num font-bold text-emerald hover:underline"
        >
          <PhoneCall className="size-3.5" />
          {SITE_CONFIG.brand.phoneDisplay}
        </a>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className="text-[11px] font-heading font-semibold uppercase tracking-wider text-sage">
            Full Name *
          </span>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Rajesh Patel"
            className="w-full rounded-xl border border-forest/15 bg-canvas/35 px-4 py-2.5 text-sm text-forest outline-none focus:border-emerald"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-[11px] font-heading font-semibold uppercase tracking-wider text-sage">
            Mobile / WhatsApp Number *
          </span>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98250 XXXXX"
            className="w-full rounded-xl border border-forest/15 bg-canvas/35 px-4 py-2.5 text-sm text-forest outline-none focus:border-emerald"
          />
        </label>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className="text-[11px] font-heading font-semibold uppercase tracking-wider text-sage">
            Email Address
          </span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className="w-full rounded-xl border border-forest/15 bg-canvas/35 px-4 py-2.5 text-sm text-forest outline-none focus:border-emerald"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-[11px] font-heading font-semibold uppercase tracking-wider text-sage">
            Service Interest *
          </span>
          <select
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
            className="w-full rounded-xl border border-forest/15 bg-canvas/35 px-4 py-2.5 text-sm text-forest outline-none focus:border-emerald"
          >
            <option>Open Demat Account</option>
            <option>Equity &amp; Stock Trading</option>
            <option>Derivatives / F&amp;O / Options</option>
            <option>Mutual Funds &amp; SIPs</option>
            <option>IPO Investments / HNI Bid</option>
            <option>Portfolio Management Services (PMS)</option>
            <option>Alternative Investment Funds (AIFs)</option>
            <option>Fixed Income / Bonds / Corporate FDs</option>
            <option>Unlisted Shares / Pre-IPO</option>
            <option>Wealth Management &amp; Financial Planning</option>
          </select>
        </label>
      </div>

      {!compact && (
        <>
          <label className="block space-y-1.5">
            <span className="text-[11px] font-heading font-semibold uppercase tracking-wider text-sage">
              Preferred Execution Partner
            </span>
            <select
              value={form.preferredPartner}
              onChange={(e) => setForm({ ...form, preferredPartner: e.target.value })}
              className="w-full rounded-xl border border-forest/15 bg-canvas/35 px-4 py-2.5 text-sm text-forest outline-none focus:border-emerald"
            >
              <option>Motilal Oswal or JM Financial (Recommend Best)</option>
              <option>Motilal Oswal Financial Services</option>
              <option>JM Financial Services</option>
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-[11px] font-heading font-semibold uppercase tracking-wider text-sage">
              Notes / Portfolio Size / Questions
            </span>
            <textarea
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Share your investment goal, existing Demat status, or preferred call timing..."
              className="w-full rounded-xl border border-forest/15 bg-canvas/35 px-4 py-2.5 text-sm text-forest outline-none focus:border-emerald resize-none"
            />
          </label>
        </>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button type="submit" className="btn-primary flex-1 min-w-[200px] justify-center">
          <Send className="size-3.5" />
          <span>Talk to an Advisor</span>
        </button>
        <a
          href={whatsappPrefill}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary justify-center"
        >
          <MessageCircle className="size-4 text-emerald" />
          <span>WhatsApp Now</span>
        </a>
      </div>
      <p className="text-[11px] text-sage text-center">
        Zero spam guarantee. We only reach out regarding your requested consultation.
      </p>
    </form>
  );
}
