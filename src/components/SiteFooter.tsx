"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { trackPhoneClick } from "@/lib/analytics";

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-[#54a418] bg-[#113957] text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <h3 className="text-base font-bold tracking-wide text-white uppercase">
            {siteConfig.businessName}
          </h3>
          <p className="mt-3 text-xs leading-relaxed text-slate-300">
            Professional residential, agricultural, and commercial borewell
            drilling services in {siteConfig.regionPlaceholder}. Reliable rigs,
            experienced crew, and honest pricing.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wide text-white uppercase">
            Quick Links
          </h4>
          <ul className="mt-3 space-y-2 text-xs">
            {siteConfig.navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="text-slate-300 transition-colors hover:text-[#8ce043]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wide text-white uppercase">
            Services
          </h4>
          <ul className="mt-3 space-y-2 text-xs">
            {siteConfig.services.slice(0, 5).map((service) => (
              <li key={service.slug}>
                <a
                  href="#services"
                  className="text-slate-300 transition-colors hover:text-[#8ce043]"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wide text-white uppercase">
            Get In Touch
          </h4>
          <ul className="mt-3 space-y-2.5 text-xs">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8ce043]" />
              <a
                href={siteConfig.phoneHref}
                onClick={() => trackPhoneClick("footer")}
                className="hover:text-white"
              >
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8ce043]" />
              <a
                href={`mailto:${siteConfig.primaryEmail}`}
                className="hover:text-white"
              >
                {siteConfig.primaryEmail}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8ce043]" />
              <span>
                {siteConfig.addressLine1}, {siteConfig.addressLine2}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#0b273d]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 pr-20 text-xs text-slate-400 sm:flex-row sm:px-6 sm:pr-24">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.businessName}. All
            rights reserved.
          </p>
          <p>Placeholder Details Ready for Customization</p>
        </div>
      </div>
    </footer>
  );
}
