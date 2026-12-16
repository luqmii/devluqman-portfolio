"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  UserCheck,
} from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/data/site";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-y border-white/[0.06] bg-[#0B0E13]/70 py-16 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute left-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#F5B91B]/[0.05] blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Identity & Facts Card (Authentic, No Stock Portraits) */}
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#131820] to-[#0B0E13] p-6 sm:p-8 shadow-[0_25px_70px_-25px_rgba(0,0,0,0.85)]">
              {/* Diagonal Gold Glow Accent */}
              <div
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rotate-12 rounded-3xl bg-gradient-to-br from-[#F5B91B]/30 to-amber-600/5 blur-xl"
                aria-hidden="true"
              />

              <div className="relative space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F5B91B]/45 bg-[#080A0D] shadow-[0_0_30px_-8px_rgba(245,185,27,0.45)]">
                    <span className="text-2xl font-black tracking-tighter text-[#F5B91B]">
                      DL
                    </span>
                  </div>

                  {/* Gold 1+ Year Experience Badge */}
                  <div className="inline-flex items-center gap-2 rounded-xl border border-[#F5B91B]/50 bg-[#F5B91B]/15 px-3.5 py-2 text-xs font-bold text-[#F5B91B] shadow-[0_0_24px_-8px_rgba(245,185,27,0.5)]">
                    <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.experienceBadge}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[#F8FAFC]">
                    {SITE_CONFIG.developerName}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#F5B91B]">
                    {SITE_CONFIG.role} • {SITE_CONFIG.brand}
                  </p>
                </div>

                <dl className="space-y-3 border-t border-white/[0.08] pt-5 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="flex items-center gap-2 text-[#A1A1AA]">
                      <MapPin className="h-4 w-4 text-[#F5B91B]" aria-hidden="true" />
                      <span>Location</span>
                    </dt>
                    <dd className="font-medium text-[#F8FAFC]">
                      {SITE_CONFIG.location}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <dt className="flex items-center gap-2 text-[#A1A1AA]">
                      <Mail className="h-4 w-4 text-[#F5B91B]" aria-hidden="true" />
                      <span>Email</span>
                    </dt>
                    <dd className="font-medium text-[#F8FAFC] truncate">
                      <a
                        href={SITE_CONFIG.contact.mailto}
                        className="hover:text-[#F5B91B] transition-colors"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <dt className="flex items-center gap-2 text-[#A1A1AA]">
                      <Globe className="h-4 w-4 text-[#F5B91B]" aria-hidden="true" />
                      <span>Focus</span>
                    </dt>
                    <dd className="font-medium text-[#F8FAFC]">
                      International Freelance
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <dt className="flex items-center gap-2 text-[#A1A1AA]">
                      <UserCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span>Status</span>
                    </dt>
                    <dd className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span>{SITE_CONFIG.availabilityStatus}</span>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>

          {/* Right About Text Content */}
          <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5B91B]">
              <span className="h-[2px] w-7 rounded-full bg-[#F5B91B]" aria-hidden="true" />
              <span>About Me</span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              {SITE_CONFIG.about.heading}
            </h2>

            <div className="space-y-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {SITE_CONFIG.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
              {SITE_CONFIG.about.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-[#11151B]/80 p-3.5 text-sm font-medium text-[#F8FAFC]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B91B]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5B91B] px-5 py-3 text-sm font-bold text-[#080A0D] transition-all hover:bg-[#FBBF24]"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
