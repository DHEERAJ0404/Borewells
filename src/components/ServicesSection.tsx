"use client";

import {
  Home,
  Tractor,
  Building2,
  Droplets,
  Compass,
  CloudRain,
  ArrowRight,
  Check,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const serviceIcons = {
  "residential-borewell": Home,
  "agricultural-borewell": Tractor,
  "commercial-industrial": Building2,
  "flushing-rehabilitation": Droplets,
  "geological-survey": Compass,
  "rainwater-harvesting": CloudRain,
} as const;

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-y border-slate-200 bg-[#f6faf4] py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-[#54a418] uppercase">
            Our Core Services
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-[#164e78] sm:text-3xl">
            Complete Borewell Drilling &amp; Water Solutions
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 bg-[#54a418]" />
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Traditional reliability backed by modern DTH hydraulic machinery for
            every soil and rock strata.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service) => {
            const Icon =
              serviceIcons[service.slug as keyof typeof serviceIcons] || Droplets;
            return (
              <article
                key={service.slug}
                className="flex flex-col justify-between rounded border border-slate-200 border-t-[3px] border-t-[#54a418] bg-white p-6"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#eef7e8] text-[#54a418]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#164e78]">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.shortDesc}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#54a418]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-2">
                  <a
                    href="#enquiry"
                    onClick={() => onSelectService?.(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#164e78] uppercase transition-colors hover:text-[#54a418]"
                  >
                    <span>Get Rate Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
