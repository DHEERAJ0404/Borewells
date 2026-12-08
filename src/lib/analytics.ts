"use client";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export interface TrackingContext {
  gclid?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";
const GOOGLE_ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || "";
const GOOGLE_ADS_CALL_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL || "";
const GOOGLE_ADS_WHATSAPP_LABEL =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL || "";

function pushDataLayer(payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

function fireGtagConversion(label: string, eventName: string, params: Record<string, unknown>) {
  if (typeof window === "undefined") return;

  pushDataLayer({
    event: eventName,
    ...params,
  });

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
    if (GOOGLE_ADS_ID && label) {
      window.gtag("event", "conversion", {
        send_to: `${GOOGLE_ADS_ID}/${label}`,
      });
    }
  }
}

export function trackPhoneClick(source: string) {
  fireGtagConversion(GOOGLE_ADS_CALL_LABEL, "phone_call_click", {
    event_category: "engagement",
    event_label: source,
  });
}

export function trackWhatsAppClick(source: string) {
  fireGtagConversion(GOOGLE_ADS_WHATSAPP_LABEL, "whatsapp_enquiry_click", {
    event_category: "engagement",
    event_label: source,
  });
}

export function trackLeadSubmission(serviceType: string, location: string) {
  fireGtagConversion(GOOGLE_ADS_LEAD_LABEL, "generate_lead", {
    event_category: "lead",
    service_type: serviceType,
    location,
  });
}

export function readAdTrackingParams(): TrackingContext {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return {
    gclid: params.get("gclid") || undefined,
    utmSource: params.get("utm_source") || undefined,
    utmMedium: params.get("utm_medium") || undefined,
    utmCampaign: params.get("utm_campaign") || undefined,
  };
}
