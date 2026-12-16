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
  const iconClass = "h-5 w-5 text-[#F5B91B]";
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
      id="experience"
      className="relative scroll-mt-20 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Practical Background"
          title={
            <>
              <span className="text-[#F5B91B]">1+ Year</span> of Hands-on
              Experience
            </>
          }
          description="Over a year of consistent hands-on web development focused on building responsive websites, booking flows, API integrations, and interactive dashboards."
          action={
            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#F5B91B]/45 bg-gradient-to-r from-[#F5B91B]/18 to-[#11151B] px-4 py-2.5 shadow-[0_0_28px_-10px_rgba(245,185,27,0.45)]">
              <Award className="h-5 w-5 text-[#F5B91B]" aria-hidden="true" />
              <span className="text-sm font-bold text-[#F5B91B]">
                {SITE_CONFIG.experienceBadge}
              </span>
            </div>
          }
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE_CAPABILITIES.map((cap, index) => (
            <Reveal key={cap.title} delay={index * 0.04}>
              <div className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#11151B]/80 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5B91B]/40">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5B91B]/25 bg-[#F5B91B]/10 transition-colors group-hover:bg-[#F5B91B]/20">
                  <CapabilityIcon icon={cap.icon} />
                </div>
                <h3 className="text-base font-bold text-[#F8FAFC] group-hover:text-[#F5B91B] transition-colors">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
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
