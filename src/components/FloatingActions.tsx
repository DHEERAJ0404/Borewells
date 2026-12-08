"use client";

import { Phone, MessageCircle } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-2.5">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("floating_button")}
        aria-label="WhatsApp Enquiry"
        title="WhatsApp Enquiry"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#54a418] text-white shadow-lg transition-colors hover:bg-[#438811]"
      >
        <MessageCircle className="h-5 w-5" />
      </a>

      <a
        href={siteConfig.phoneHref}
        onClick={() => trackPhoneClick("floating_button")}
        aria-label="Call Now"
        title={`Call ${siteConfig.phoneDisplay}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#164e78] text-white shadow-lg transition-colors hover:bg-[#0f3858]"
      >
        <Phone className="h-5 w-5" />
      </a>
    </div>
  );
}
