"use client";

import Image from "next/image";
import { CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

const profilePoints = [
  "Modern high-pressure hydraulic truck & compact crawler rigs",
  "Experienced geologists, drillers, and casing technicians",
  "Transparent per-foot pricing with zero hidden charges",
  "Complete end-to-end service: survey, drilling, casing & flushing",
];

export function ProfileSection() {
  return (
    <section id="profile" className="bg-white py-14 sm:py-18">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left Image */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded border border-slate-200 bg-slate-50 shadow-sm">
            <Image
              src="/images/about-drilling-site.jpg"
              alt="Hydraulic borewell drilling truck deployed at a customer site"
              width={800}
              height={600}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        {/* Right Profile Copy */}
        <div className="lg:col-span-7">
          <p className="text-xs font-bold tracking-widest text-[#54a418] uppercase">
            Company Profile
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-[#164e78] sm:text-3xl">
            Reliable Borewell Drilling Partner in {siteConfig.cityPlaceholder}
          </h2>
          <div className="mt-3 h-1 w-16 bg-[#54a418]" />

          <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
            <strong className="font-semibold text-slate-800">
              {siteConfig.businessName}
            </strong>{" "}
            provides dependable groundwater drilling and borewell solutions for
            homes, apartments, farms, and industrial sites across{" "}
            {siteConfig.regionPlaceholder}. Our fleet includes both heavy-duty
            truck-mounted rigs for deep hard-rock formations and compact rigs
            for narrow residential plots.
          </p>

          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {profilePoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#54a418]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.phoneHref}
              onClick={() => trackPhoneClick("profile_section")}
              className="inline-flex items-center gap-2 rounded bg-[#164e78] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f3858]"
            >
              <Phone className="h-4 w-4" />
              <span>Book Free Site Visit</span>
            </a>
            <a
              href={getWhatsAppUrl("Hello, I would like to schedule a site inspection for borewell drilling.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("profile_section")}
              className="inline-flex items-center gap-2 rounded border border-[#54a418] bg-white px-5 py-2.5 text-sm font-semibold text-[#54a418] transition-colors hover:bg-[#54a418] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
