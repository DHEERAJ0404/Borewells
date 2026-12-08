export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  highlights: string[];
}

export interface TestimonialItem {
  name: string;
  location: string;
  project: string;
  quote: string;
}

/**
 * Central placeholder business configuration.
 * Replace these values with your actual company name, phone numbers,
 * emails, address, and social links before going live.
 */
export const siteConfig = {
  businessName: "Bhagya Laxmi Borewells",
  businessTagline: "Borewell Drilling Services",
  cityPlaceholder: "Your City",
  regionPlaceholder: "Your City & Surrounding Districts",
  phoneDisplay: "+91 98482 85836",
  phoneHref: "tel:+919848285836",
  secondaryPhoneDisplay: "",
  secondaryPhoneHref: "",
  whatsappNumber: "919848285836",
  whatsappPrefill:
    "Hello, I would like an enquiry/quote for borewell drilling services.",
  primaryEmail: "gundeboinadheeraj04@gmail.com",
  supportEmail: "",
  addressLine1: "Plot No. 12, Industrial Area Road",
  addressLine2: "Your City - 000000, Your State",
  workingHours: "Mon - Sun: 6:00 AM - 9:00 PM (24/7 Emergency Support)",
  social: {
    facebook: "#contact",
    instagram: "#contact",
    youtube: "#contact",
    twitter: "#contact",
    linkedin: "#contact",
  },
  navItems: [
    { id: "home", label: "HOME", href: "#home" },
    { id: "profile", label: "PROFILE", href: "#profile" },
    { id: "services", label: "SERVICES", href: "#services" },
    { id: "gallery", label: "GALLERY", href: "#gallery" },
    { id: "testimonial", label: "TESTIMONIALS", href: "#testimonials" },
    { id: "contact", label: "CONTACT", href: "#contact" },
  ] satisfies NavItem[],
  services: [
    {
      slug: "residential-borewell",
      title: "Residential Borewell Drilling",
      shortDesc:
        "Precision 4.5-inch and 6.5-inch borewell drilling for independent homes, villas, and apartment complexes with clean site execution.",
      highlights: [
        "High-pressure DTH hydraulic rigs",
        "MS & PVC casing pipe installation",
        "Minimal disruption in compact plots",
      ],
    },
    {
      slug: "agricultural-borewell",
      title: "Agricultural & Farm Borewells",
      shortDesc:
        "Deep-bore water solutions for farmlands, orchards, and irrigation projects designed for dependable long-term water yield.",
      highlights: [
        "Drilling depth up to 1,500+ feet",
        "Hard-rock & alluvial soil capability",
        "High-yield flushing and cleaning",
      ],
    },
    {
      slug: "commercial-industrial",
      title: "Commercial & Industrial Drilling",
      shortDesc:
        "Heavy-duty 6.5-inch to 8-inch borewells and tube wells for factories, schools, hospitals, and commercial layouts.",
      highlights: [
        "High-capacity compressor rigs",
        "Earthing & piling bore support",
        "Scheduled project timelines",
      ],
    },
    {
      slug: "flushing-rehabilitation",
      title: "Borewell Cleaning & Flushing",
      shortDesc:
        "High-pressure air compressor flushing to clear silt, sand, and blockages and restore water flow in existing borewells.",
      highlights: [
        "High-PSI air compressor flushing",
        "Yield recovery assessment",
        "Submersible pump re-installation",
      ],
    },
    {
      slug: "geological-survey",
      title: "Groundwater Survey & Point Marking",
      shortDesc:
        "Scientific hydro-geological groundwater surveying before drilling to identify reliable aquifers and reduce dry-bore risk.",
      highlights: [
        "Resistivity survey support",
        "Aquifer depth estimation",
        "Transparent site consultation",
      ],
    },
    {
      slug: "rainwater-harvesting",
      title: "Rainwater Recharge & Maintenance",
      shortDesc:
        "Borewell recharge pits and rainwater harvesting structures to replenish groundwater tables and sustain year-round supply.",
      highlights: [
        "Filter-bed recharge systems",
        "Soil & silt protection mesh",
        "Annual inspection & servicing",
      ],
    },
  ] satisfies ServiceItem[],
  testimonials: [
    {
      name: "Client Name 1",
      location: "Residential Area, Your City",
      project: "6.5\" Home Borewell (650 ft)",
      quote:
        "The drilling truck arrived on schedule, completed the bore cleanly within the day, and guided us clearly on casing depth and pump selection.",
    },
    {
      name: "Client Name 2",
      location: "Agricultural Belt, Your District",
      project: "Farm Irrigation Borewell (900 ft)",
      quote:
        "Experienced crew and powerful rig. Even in tough hard-rock strata, the work was smooth and pricing matched the initial estimate.",
    },
    {
      name: "Client Name 3",
      location: "Industrial Zone, Your City",
      project: "Commercial Borewell & Flushing",
      quote:
        "Prompt response on WhatsApp and transparent per-foot rates. Our existing borewell water yield improved noticeably after flushing.",
    },
  ] satisfies TestimonialItem[],
};

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || siteConfig.whatsappPrefill);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
