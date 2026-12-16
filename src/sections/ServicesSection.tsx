"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck2,
  Globe,
  Languages,
  Layers,
  LayoutDashboard,
  RefreshCw,
  UtensilsCrossed,
} from "lucide-react";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { SERVICES } from "@/data/services";
import type { ServiceItem } from "@/types";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const cls = "h-5 w-5 text-[#F5B91B]";
  switch (icon) {
    case "globe":
      return <Globe className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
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
      className="relative scroll-mt-20 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How I Can Help"
          title={
            <>
              My <span className="text-[#F5B91B]">Services</span>
            </>
          }
          description="Practical web solutions tailored to help businesses establish credibility, streamline bookings, and manage day-to-day operations online."
          action={
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#F5B91B]/45 bg-[#F5B91B]/10 px-4 py-2.5 text-sm font-semibold text-[#F5B91B] transition-all hover:bg-[#F5B91B] hover:text-[#080A0D]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.id}
              delay={index * 0.05}
              className={
                index === SERVICES.length - 1 ? "md:col-span-2 lg:col-span-3" : ""
              }
            >
              <div
                className={`group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#11151B]/80 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5B91B]/45 hover:shadow-[0_20px_50px_-24px_rgba(245,185,27,0.2)] ${
                  index === SERVICES.length - 1
                    ? "lg:flex-row lg:items-center lg:gap-8"
                    : ""
                }`}
              >
                <div
                  className={
                    index === SERVICES.length - 1 ? "lg:max-w-2xl" : undefined
                  }
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#F5B91B]/30 bg-gradient-to-br from-[#F5B91B]/18 to-transparent transition-transform duration-300 group-hover:scale-105">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <h3 className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#F5B91B] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {service.description}
                  </p>
                </div>

                <div
                  className={`mt-5 flex flex-wrap gap-2 ${
                    index === SERVICES.length - 1 ? "lg:mt-0 lg:shrink-0" : ""
                  }`}
                >
                  {service.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/[0.08] bg-[#080A0D] px-2.5 py-1 text-xs font-medium text-[#E4E4E7]"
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
