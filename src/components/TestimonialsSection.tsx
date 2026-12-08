import { Quote, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-y border-slate-200 bg-[#f3f8fc] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-[#54a418] uppercase">
            Client Testimonials
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-[#164e78] sm:text-3xl">
            Trusted by Homeowners, Farmers &amp; Builders
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 bg-[#54a418]" />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {siteConfig.testimonials.map((item) => (
            <blockquote
              key={item.name}
              className="flex flex-col justify-between rounded border border-slate-200 bg-white p-6"
            >
              <div>
                <Quote className="h-6 w-6 text-[#54a418]" />
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-5 border-t border-slate-100 pt-3">
                <p className="text-sm font-bold text-[#164e78]">{item.name}</p>
                <p className="text-xs font-medium text-[#54a418]">
                  {item.project}
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span>{item.location}</span>
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
