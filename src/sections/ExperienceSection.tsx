"use client";

import React from "react";
import {
  Award,
  Braces,
  CalendarClock,
  Code2,
  Database,
  Layout,
  LayoutDashboard,
  Plug,
  Smartphone,
} from "lucide-react";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { EXPERIENCE_CAPABILITIES } from "@/data/skills";
import { SITE_CONFIG } from "@/data/site";
import type { ExperienceCapability } from "@/types";

function CapabilityIcon({ icon }: { icon: ExperienceCapability["icon"] }) {
  const iconClass = "h-5 w-5 text-[#2563EB]";
  switch (icon) {
    case "layout":
      return <Layout className={iconClass} aria-hidden="true" />;
    case "code":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={iconClass} aria-hidden="true" />;
    case "braces":
      return <Braces className={iconClass} aria-hidden="true" />;
    case "plug":
      return <Plug className={iconClass} aria-hidden="true" />;
    case "dashboard":
      return <LayoutDashboard className={iconClass} aria-hidden="true" />;
    case "calendar":
      return <CalendarClock className={iconClass} aria-hidden="true" />;
    case "database":
      return <Database className={iconClass} aria-hidden="true" />;
  }
}

export function ExperienceSection() {
  return (
    <section
      id="experience-overview"
      className="scroll-mt-20 border-b border-[#E5E7EB] bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Practical Background"
          title="1+ Year of Hands-on Experience"
          description="Hands-on web development focused on responsive websites, booking flows, API integrations, and dashboards."
          action={
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-2 text-sm font-bold text-[#2563EB]">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>{SITE_CONFIG.experienceBadge}</span>
            </div>
          }
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE_CAPABILITIES.map((cap, index) => (
            <Reveal key={cap.title} delay={index * 0.04}>
              <div className="flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-[#F5F6F8]/60 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]">
                  <CapabilityIcon icon={cap.icon} />
                </div>
                <h3 className="text-sm font-bold text-[#171717]">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                  {cap.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
