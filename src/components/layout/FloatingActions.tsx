"use client";

import { MessageCircle, PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

export function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center sm:flex-col sm:items-end gap-2">
      <a
        href={SITE_CONFIG.brand.phoneHref}
        aria-label="Call Labh Capital Desk"
        className="btn-cloud py-2.5 px-3.5 sm:px-4 text-[13px] shadow-md"
      >
        <PhoneCall className="size-4 text-ink" />
        <span className="hidden sm:inline">Call Desk</span>
      </a>
      <a
        href={SITE_CONFIG.brand.whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="btn-charcoal-sm py-2.5 px-4 text-[13px]"
        style={{ boxShadow: "rgba(0, 0, 0, 0.15) 0px 2px 16px 0px" }}
      >
        <MessageCircle className="size-4 text-recovery-green" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
