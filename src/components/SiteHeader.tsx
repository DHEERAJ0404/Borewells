"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Linkedin,
  Menu,
  X,
  MessageCircle,
} from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { BrandLogo } from "./BrandLogo";

export function SiteHeader() {
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      {/* Top Utility Bar: Green left bar with angled cut + White right social bar */}
      <div className="w-full border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col md:flex-row md:items-stretch">
          {/* Green Contact Strip */}
          <div className="topbar-green-slash flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 bg-[#54a418] px-4 py-2 text-xs font-medium text-white md:w-[70%] md:justify-start md:pr-12">
            <a
              href={siteConfig.phoneHref}
              onClick={() => trackPhoneClick("top_header")}
              className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-90"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>

            <a
              href={`mailto:${siteConfig.primaryEmail}`}
              className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-90"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              <span>{siteConfig.primaryEmail}</span>
            </a>

            {siteConfig.supportEmail ? (
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="hidden items-center gap-1.5 transition-opacity hover:opacity-90 sm:inline-flex"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span>{siteConfig.supportEmail}</span>
              </a>
            ) : null}
          </div>

          {/* Right White Social Media Icons Strip */}
          <div className="hidden items-center justify-end gap-4 bg-white px-4 py-2 text-[#54a418] md:flex md:w-[30%]">
            <a
              href={siteConfig.social.facebook}
              aria-label="Facebook"
              className="transition-colors hover:text-[#164e78]"
            >
              <Facebook className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.social.instagram}
              aria-label="Instagram"
              className="transition-colors hover:text-[#164e78]"
            >
              <Instagram className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.social.youtube}
              aria-label="YouTube"
              className="transition-colors hover:text-[#164e78]"
            >
              <Youtube className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.social.twitter}
              aria-label="Twitter"
              className="transition-colors hover:text-[#164e78]"
            >
              <Twitter className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.social.linkedin}
              aria-label="LinkedIn"
              className="transition-colors hover:text-[#164e78]"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a
          href="#home"
          onClick={() => handleNavClick("home")}
          className="focus:outline-none"
        >
          <BrandLogo />
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {siteConfig.navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 text-[13px] font-semibold tracking-wider uppercase transition-colors ${
                  isActive
                    ? "text-[#164e78]"
                    : "text-slate-800 hover:text-[#54a418]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-1/2 flex -translate-x-1/2 items-center gap-1"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#54a418]" />
                    <span className="h-1 w-1 rounded-full bg-[#54a418]" />
                    <span className="h-1 w-1 rounded-full bg-[#54a418]" />
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Quick Call CTA on Desktop + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <a
            href={siteConfig.phoneHref}
            onClick={() => trackPhoneClick("navbar_cta")}
            className="hidden items-center gap-1.5 rounded bg-[#164e78] px-4 py-2 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-[#0f3858] sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {siteConfig.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`rounded px-3 py-2.5 text-sm font-semibold tracking-wide uppercase ${
                    isActive
                      ? "bg-[#f3faed] text-[#54a418]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={siteConfig.phoneHref}
              onClick={() => trackPhoneClick("mobile_drawer")}
              className="inline-flex items-center justify-center gap-2 rounded bg-[#164e78] px-3 py-2.5 text-xs font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("mobile_drawer")}
              className="inline-flex items-center justify-center gap-2 rounded bg-[#54a418] px-3 py-2.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
