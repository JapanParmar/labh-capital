"use client";

import { motion } from "framer-motion";
import { MessageCircle, PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

export function FloatingActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 right-4 z-40 flex items-center sm:flex-col sm:items-end gap-2"
    >
      <motion.a
        href={SITE_CONFIG.brand.phoneHref}
        aria-label="Call Labh Capital Desk"
        whileHover={{ scale: 1.04, y: -1 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
        className="btn-cloud py-2.5 px-3.5 sm:px-4 text-[13px] shadow-md"
      >
        <PhoneCall className="size-4 text-ink" />
        <span className="hidden sm:inline">Call Desk</span>
      </motion.a>
      <motion.a
        href={SITE_CONFIG.brand.whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        whileHover={{ scale: 1.04, y: -1 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
        className="btn-charcoal-sm py-2.5 px-4 text-[13px]"
        style={{ boxShadow: "rgba(0, 0, 0, 0.18) 0px 4px 18px 0px" }}
      >
        <span className="relative flex size-4 items-center justify-center">
          <span className="animate-ping absolute inline-flex size-3 rounded-full bg-recovery-green opacity-40" />
          <MessageCircle className="relative size-4 text-recovery-green" />
        </span>
        <span>WhatsApp</span>
      </motion.a>
    </motion.div>
  );
}
