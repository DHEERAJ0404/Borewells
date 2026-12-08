"use client";

import { useEffect, useState, FormEvent } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import {
  readAdTrackingParams,
  trackLeadSubmission,
  trackPhoneClick,
  trackWhatsAppClick,
  TrackingContext,
} from "@/lib/analytics";

interface ContactEnquirySectionProps {
  selectedService?: string;
}

export function ContactEnquirySection({
  selectedService = "",
}: ContactEnquirySectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [serviceType, setServiceType] = useState(
    selectedService || siteConfig.services[0].title
  );
  const [estimatedDepth, setEstimatedDepth] = useState("");
  const [message, setMessage] = useState("");
  const [tracking, setTracking] = useState<TrackingContext>({});

  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: "idle" | "success" | "error";
    text?: string;
  }>({ type: "idle" });

  useEffect(() => {
    setTracking(readAdTrackingParams());
  }, []);

  useEffect(() => {
    if (selectedService) {
      setServiceType(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitState({ type: "idle" });

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          location,
          serviceType,
          estimatedDepth,
          message,
          sourcePage: "/",
          ...tracking,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        enquiryId?: number;
        error?: string;
      };

      if (!response.ok) {
        setSubmitState({
          type: "error",
          text:
            data.error ||
            "Could not submit right now. Please call or WhatsApp us directly.",
        });
        return;
      }

      trackLeadSubmission(serviceType, location);
      setSubmitState({
        type: "success",
        text: `Thank you! Your enquiry (#${data.enquiryId ?? "received"}) has been saved. Our drilling coordinator will contact you shortly.`,
      });
      setName("");
      setPhone("");
      setEmail("");
      setLocation("");
      setEstimatedDepth("");
      setMessage("");
    } catch {
      setSubmitState({
        type: "error",
        text: "Network error while submitting your enquiry. Please call or message us on WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-[#54a418] uppercase">
            Contact &amp; Free Quote
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-[#164e78] sm:text-3xl">
            Request Borewell Drilling Estimate
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 bg-[#54a418]" />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Contact Details */}
          <div className="rounded border border-slate-200 bg-[#f8fbfd] p-6 sm:p-8 lg:col-span-5">
            <h3 className="text-lg font-bold text-[#164e78]">
              Contact Details
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Speak directly with our drilling supervisor for per-foot rates,
              casing options, and site accessibility checks.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#e8f5df] text-[#54a418]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Phone Number
                  </p>
                  <a
                    href={siteConfig.phoneHref}
                    onClick={() => trackPhoneClick("contact_box_primary")}
                    className="block text-sm font-bold text-[#164e78] hover:text-[#54a418]"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                  {siteConfig.secondaryPhoneDisplay && siteConfig.secondaryPhoneHref ? (
                    <a
                      href={siteConfig.secondaryPhoneHref}
                      onClick={() => trackPhoneClick("contact_box_secondary")}
                      className="block text-sm font-medium text-slate-700 hover:text-[#54a418]"
                    >
                      {siteConfig.secondaryPhoneDisplay}
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#e8f5df] text-[#54a418]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${siteConfig.primaryEmail}`}
                    className="block text-sm font-medium text-slate-700 hover:text-[#164e78]"
                  >
                    {siteConfig.primaryEmail}
                  </a>
                  {siteConfig.supportEmail ? (
                    <a
                      href={`mailto:${siteConfig.supportEmail}`}
                      className="block text-sm font-medium text-slate-700 hover:text-[#164e78]"
                    >
                      {siteConfig.supportEmail}
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#e8f5df] text-[#54a418]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Office Address
                  </p>
                  <p className="text-sm text-slate-700">
                    {siteConfig.addressLine1}
                    <br />
                    {siteConfig.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#e8f5df] text-[#54a418]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Working Hours
                  </p>
                  <p className="text-sm text-slate-700">
                    {siteConfig.workingHours}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2">
              <a
                href={siteConfig.phoneHref}
                onClick={() => trackPhoneClick("contact_section_button")}
                className="inline-flex items-center justify-center gap-2 rounded bg-[#164e78] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f3858]"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("contact_section_button")}
                className="inline-flex items-center justify-center gap-2 rounded bg-[#54a418] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#438811]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* Right Column: Customer Enquiry Form */}
          <div
            id="enquiry"
            className="rounded border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-lg font-bold text-[#164e78]">
              Customer Enquiry Form
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Share your plot location and requirement. We will get back with
              rig availability and per-foot estimate.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold text-slate-700 uppercase"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1 w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#54a418] focus:ring-1 focus:ring-[#54a418] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-semibold text-slate-700 uppercase"
                  >
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter 10-digit mobile number"
                    className="mt-1 w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#54a418] focus:ring-1 focus:ring-[#54a418] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-xs font-semibold text-slate-700 uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#54a418] focus:ring-1 focus:ring-[#54a418] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-location"
                    className="block text-xs font-semibold text-slate-700 uppercase"
                  >
                    Site Location / Area <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-location"
                    name="location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Locality, City or Landmark"
                    className="mt-1 w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#54a418] focus:ring-1 focus:ring-[#54a418] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-xs font-semibold text-slate-700 uppercase"
                  >
                    Service Required <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="enquiry-service"
                    name="serviceType"
                    required
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="mt-1 w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#54a418] focus:ring-1 focus:ring-[#54a418] focus:outline-none"
                  >
                    {siteConfig.services.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-depth"
                    className="block text-xs font-semibold text-slate-700 uppercase"
                  >
                    Expected Depth / Bore Size
                  </label>
                  <input
                    id="enquiry-depth"
                    name="estimatedDepth"
                    type="text"
                    value={estimatedDepth}
                    onChange={(e) => setEstimatedDepth(e.target.value)}
                    placeholder="e.g., 6.5 inch / ~600 ft"
                    className="mt-1 w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#54a418] focus:ring-1 focus:ring-[#54a418] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs font-semibold text-slate-700 uppercase"
                >
                  Additional Details
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Road width access, preferred drilling date, or existing borewell issues..."
                  className="mt-1 w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#54a418] focus:ring-1 focus:ring-[#54a418] focus:outline-none"
                />
              </div>

              {submitState.type === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded border border-[#b9e29c] bg-[#f1faea] p-3.5 text-sm text-[#2d6307]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submitState.text}</span>
                </div>
              )}

              {submitState.type === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded border border-amber-300 bg-amber-50 p-3.5 text-sm text-amber-900"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  <div>
                    <p>{submitState.text}</p>
                    <p className="mt-1 text-xs">
                      You can still reach us immediately on{" "}
                      <a
                        href={siteConfig.phoneHref}
                        onClick={() => trackPhoneClick("enquiry_fallback")}
                        className="font-bold underline"
                      >
                        {siteConfig.phoneDisplay}
                      </a>{" "}
                      or{" "}
                      <a
                        href={getWhatsAppUrl(
                          `Hello, my name is ${name || "a customer"} at ${location || "my site"}. I need ${serviceType}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackWhatsAppClick("enquiry_fallback")}
                        className="font-bold underline"
                      >
                        WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-slate-500">
                  Your details are used only to provide your borewell estimate.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded bg-[#54a418] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#438811] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
