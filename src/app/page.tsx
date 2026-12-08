"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroBanner } from "@/components/HeroBanner";
import { ProfileSection } from "@/components/ProfileSection";
import { ServicesSection } from "@/components/ServicesSection";
import { GallerySection } from "@/components/GallerySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactEnquirySection } from "@/components/ContactEnquirySection";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingActions } from "@/components/FloatingActions";

export default function HomePage() {
  const [selectedService, setSelectedService] = useState<string>("");

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="flex-1">
        <HeroBanner />
        <ProfileSection />
        <ServicesSection onSelectService={setSelectedService} />
        <GallerySection />
        <TestimonialsSection />
        <ContactEnquirySection selectedService={selectedService} />
      </main>
      <SiteFooter />
      <FloatingActions />
    </div>
  );
}
