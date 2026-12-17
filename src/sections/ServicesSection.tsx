"use client";

import React from "react";
import Link from "next/link";
import {
  AppWindow,
  ArrowRight,
  CalendarCheck2,
  Globe,
  Languages,
  Layers,
  LayoutDashboard,
  RefreshCw,
  Server,
  UtensilsCrossed,
} from "lucide-react";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { SERVICES } from "@/data/services";
import type { ServiceItem } from "@/types";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const cls = "h-5 w-5 text-[#2563EB]";
  switch (icon) {
    case "globe":
      return <Globe className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "server":
      return <Server className={cls} aria-hidden="true" />;
    case "app-window":
      return <AppWindow className={cls} aria-hidden="true" />;
    case "calendar":
      return <CalendarCheck2 className={cls} aria-hidden="true" />;
    case "layout-dashboard":
      return <LayoutDashboard className={cls} aria-hidden="true" />;
    case "utensils":
      return <UtensilsCrossed className={cls} aria-hidden="true" />;
    case "refresh":
      return <RefreshCw className={cls} aria-hidden="true" />;
    case "languages":
      return <Languages className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-[#E5E7EB] bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What I Do"
          title="My Services"
          description="Professional web solutions for your business."
          action={
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
            >
              <span>Discuss a Service</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        {/* Balanced 3x3 grid on desktop, 2-col on tablet, 1-col on mobile */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.03} className="h-full">
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_4px_16px_-8px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/45 hover:shadow-[0_14px_28px_-14px_rgba(37,99,235,0.2)]">
                <div>
                  <div className="mb-3.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] transition-transform duration-200 group-hover:scale-105">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <h3 className="text-base font-bold leading-snug text-[#171717] transition-colors group-hover:text-[#2563EB]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E5E7EB] pt-3.5">
                  {service.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#E5E7EB] bg-[#F5F6F8] px-2.5 py-1 text-[11px] font-medium text-[#171717]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
