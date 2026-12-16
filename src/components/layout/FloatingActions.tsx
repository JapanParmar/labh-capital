"use client";

import { MessageCircle, PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5">
      <a
        href={SITE_CONFIG.brand.phoneHref}
        aria-label="Call Labh Capital Desk"
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-forest border border-forest/15 shadow-lg hover:border-emerald hover:text-emerald transition text-xs font-heading font-bold uppercase tracking-wider"
      >
        <PhoneCall className="size-4 text-emerald" />
        <span className="hidden sm:inline">Call Desk</span>
      </a>
      <a
        href={SITE_CONFIG.brand.whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#104f37] text-white shadow-xl hover:bg-[#0a3524] transition text-xs font-heading font-bold uppercase tracking-wider border border-white/15"
      >
        <MessageCircle className="size-4 text-[#e5c178]" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
