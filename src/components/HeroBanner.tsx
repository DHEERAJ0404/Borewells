"use client";

import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

export function HeroBanner() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#b7e3ff]"
    >
      {/* Full-width landscape sky + grass + drilling rigs banner */}
      <div className="relative min-h-[470px] w-full sm:min-h-[540px] lg:min-h-[600px]">
        <Image
          src="/images/hero-borewell-banner.jpg"
          alt="Heavy-duty yellow borewell drilling truck and compact crawler rigs on green field under clear blue sky"
          fill
          priority
          className="object-cover object-[72%_bottom] md:object-center"
        />

        {/* Subtle left legibility wash on narrow screens only */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#cceaff]/85 via-[#cceaff]/45 to-transparent md:from-[#cceaff]/35 md:via-transparent md:to-transparent"
        />

        {/* Foreground Content */}
        <div className="relative z-10 mx-auto flex min-h-[470px] max-w-7xl flex-col justify-between px-4 py-10 sm:min-h-[540px] sm:px-6 sm:py-14 lg:min-h-[600px] lg:py-16">
          {/* Left Sky Area: Green Business Name + Main Heading + Service Description */}
          <div className="max-w-xl pt-2 sm:pt-6">
            <p className="text-xl font-semibold tracking-tight text-[#449310] sm:text-2xl">
              {siteConfig.businessName}
            </p>
            <h1 className="mt-1.5 text-3xl font-bold leading-tight text-[#1e293b] sm:text-4xl lg:text-[42px]">
              Borewell Drilling Services in{" "}
              <span className="text-[#164e78]">{siteConfig.cityPlaceholder}</span>
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-relaxed font-medium text-slate-700 sm:text-base">
              Trusted residential, agricultural, and commercial borewell drilling
              with high-capacity hydraulic rigs, MS/PVC casing, and groundwater
              survey support across {siteConfig.regionPlaceholder}.
            </p>
          </div>

          {/* Lower CTA Area: Positioned cleanly in the open space to the right of the left rigs */}
          <div className="mt-8 flex flex-wrap items-center gap-3 pb-2 sm:mt-12 sm:pb-4 md:ml-56 lg:ml-64">
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white px-7 py-3 text-base font-bold text-[#164e78] shadow-md transition-colors hover:bg-[#164e78] hover:text-white"
            >
              Best Service
            </a>

            <a
              href={siteConfig.phoneHref}
              onClick={() => trackPhoneClick("hero_call")}
              className="inline-flex items-center gap-2 rounded-md bg-[#164e78] px-5 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#0f3858]"
            >
              <Phone className="h-4 w-4" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("hero_whatsapp")}
              className="inline-flex items-center gap-2 rounded-md bg-[#54a418] px-5 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#438811]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>

      {/* Traditional Blue Trust Strip directly anchoring the hero */}
      <div className="w-full bg-[#164e78] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/15 px-4 py-4 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-6">
          <div className="px-3 py-1.5 text-center">
            <p className="text-lg font-bold text-[#8ce043] sm:text-xl">15+ Years</p>
            <p className="text-xs text-slate-200">Drilling Experience</p>
          </div>
          <div className="px-3 py-1.5 text-center">
            <p className="text-lg font-bold text-[#8ce043] sm:text-xl">4.5&quot; to 8&quot;</p>
            <p className="text-xs text-slate-200">Bore Diameters</p>
          </div>
          <div className="px-3 py-1.5 text-center">
            <p className="text-lg font-bold text-[#8ce043] sm:text-xl">1,500+ Ft</p>
            <p className="text-xs text-slate-200">Deep Rock Capability</p>
          </div>
          <div className="px-3 py-1.5 text-center">
            <p className="text-lg font-bold text-[#8ce043] sm:text-xl">Free Visit</p>
            <p className="text-xs text-slate-200">Site Survey &amp; Quote</p>
          </div>
        </div>
      </div>
    </section>
  );
}
