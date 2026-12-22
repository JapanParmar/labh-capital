"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Clock, Copy, Mail, MessageCircle, PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";
import { SpotlightCloudCard } from "@/components/motion/MotionPrimitives";
import { BorderBeam } from "@/components/motion/AdvancedMotion";

export function ContactQuickChannels() {
  const [copied, setCopied] = useState<"phone" | "email" | "address" | null>(null);

  const handleCopy = (key: "phone" | "email" | "address", val: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(val);
      setCopied(key);
      setTimeout(() => setCopied((cur) => (cur === key ? null : cur)), 2000);
    }
  };

  return (
    <div className="space-y-5">
      <SpotlightCloudCard>
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <a href={SITE_CONFIG.brand.phoneHref} className="size-11 rounded-[16px] bg-paper-white text-ink flex items-center justify-center hover:scale-105 transition-transform">
              <PhoneCall className="size-5" />
            </a>
            <button
              type="button"
              onClick={() => handleCopy("phone", SITE_CONFIG.brand.phoneDisplay)}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-metric-blue bg-paper-white px-3 py-1 rounded-full cursor-pointer hover:bg-charcoal hover:text-cloud-card transition-colors"
            >
              {copied === "phone" ? (
                <>
                  <Check className="size-3 text-[#229b00]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3" />
                  <span>Copy Phone</span>
                </>
              )}
            </button>
          </div>
          <div>
            <div className="text-[12px] text-body-gray">Advisory &amp; Dealing Desk</div>
            <a href={SITE_CONFIG.brand.phoneHref} className="font-mono-num text-xl font-semibold text-ink mt-1 block hover:text-metric-blue transition-colors">
              {SITE_CONFIG.brand.phoneDisplay}
            </a>
            <div className="text-xs text-body-gray mt-1">
              Office Landline: {SITE_CONFIG.brand.landlineDisplay}
            </div>
          </div>
        </div>
      </SpotlightCloudCard>

      <a
        href={SITE_CONFIG.brand.whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block card-charcoal-elevated hover:-translate-y-0.5 transition overflow-hidden"
      >
        <BorderBeam roundedClass="rounded-[16px]" />
        <div className="flex items-start justify-between relative z-10">
          <div className="size-11 rounded-[16px] bg-white/10 text-recovery-green flex items-center justify-center">
            <MessageCircle className="size-5" />
          </div>
          <span className="text-[11px] font-semibold text-signal-gold inline-flex items-center gap-1">
            Instant Chat <ArrowUpRight className="size-3" />
          </span>
        </div>
        <div className="mt-4 relative z-10">
          <div className="text-[12px] text-cloud-card/65">Direct WhatsApp Integration</div>
          <div className="text-xl font-semibold text-paper-white mt-1">
            Chat with a Wealth Strategist
          </div>
          <div className="text-[13px] text-cloud-card/75 mt-1">
            Share KYC queries, IPO bidding requests, or portfolio audit notes directly.
          </div>
        </div>
      </a>

      <div className="card-cloud space-y-4">
        <div className="flex items-center gap-2 text-[12px] font-semibold text-metric-blue">
          <Clock className="size-4" />
          <span>Business Hours (IST)</span>
        </div>
        <div className="space-y-3 text-xs">
          {SITE_CONFIG.office.hours.map((h) => (
            <div key={h.day} className="pb-2.5 border-b border-black/[0.06] last:border-0 last:pb-0">
              <div className="flex justify-between font-semibold text-ink">
                <span>{h.day}</span>
                <span className="font-mono-num text-[#229b00]">{h.time}</span>
              </div>
              <div className="text-body-gray mt-0.5">{h.note}</div>
            </div>
          ))}
        </div>
        <div className="pt-2 border-t border-black/[0.06] flex items-center justify-between gap-2 text-xs text-ink">
          <a href={`mailto:${SITE_CONFIG.brand.email}`} className="inline-flex items-center gap-2 font-semibold hover:underline truncate">
            <Mail className="size-4 text-metric-blue shrink-0" />
            <span className="truncate">{SITE_CONFIG.brand.email}</span>
          </a>
          <button
            type="button"
            onClick={() => handleCopy("email", SITE_CONFIG.brand.email)}
            className="text-[11px] font-medium text-body-gray hover:text-ink cursor-pointer shrink-0"
          >
            {copied === "email" ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
}
