import React from "react";
import { SITE_CONFIG } from "@/data/site";
import { AboutSection } from "@/sections/AboutSection";
import { ApproachSection } from "@/sections/ApproachSection";
import { ContactSection } from "@/sections/ContactSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { HeroSection } from "@/sections/HeroSection";
import { ProcessSection } from "@/sections/ProcessSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { SkillsSection } from "@/sections/SkillsSection";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.developerName,
    alternateName: SITE_CONFIG.brand,
    jobTitle: SITE_CONFIG.role,
    url: SITE_CONFIG.siteUrl,
    email: SITE_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      addressCountry: "PK",
    },
    sameAs: [SITE_CONFIG.contact.tiktokUrl],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ServicesSection />
      <ProcessSection />
      <ApproachSection />
      <ContactSection />
    </>
  );
}
