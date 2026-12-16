"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Globe, MapPin } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { EXPERIENCE_CAPABILITIES } from "@/data/skills";
import { SITE_CONFIG } from "@/data/site";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[#E5E7EB] bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: About Me */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)] sm:p-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  <span>About Me</span>
                  <span className="h-[2px] w-6 rounded-full bg-[#2563EB]" aria-hidden="true" />
                </div>

                <h2 className="text-2xl font-bold leading-snug tracking-tight text-[#171717] sm:text-3xl">
                  {SITE_CONFIG.about.heading}
                </h2>

                <p className="text-sm leading-relaxed text-[#52525B] sm:text-base">
                  {SITE_CONFIG.about.paragraphs[0]}
                </p>

                <div className="flex flex-wrap gap-2 pt-1 text-xs text-[#52525B]">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#F5F6F8] px-3 py-1.5 font-medium text-[#171717]">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                    <span>{SITE_CONFIG.location}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#F5F6F8] px-3 py-1.5 font-medium text-[#171717]">
                    <Globe className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                    <span>Open to International Freelance</span>
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-4">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.55)] transition-all hover:bg-[#1D4ED8]"
                >
                  <span>Learn More About Me</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Dedicated 1+ Year Experience Card */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div
              id="experience"
              className="flex h-full flex-col justify-between rounded-2xl border border-[#BFDBFE] bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#FFFFFF] p-6 shadow-[0_8px_28px_-14px_rgba(37,99,235,0.16)] sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center gap-4 border-b border-[#DBEAFE] pb-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#BFDBFE] bg-white shadow-xs">
                    <Award className="h-7 w-7 text-[#2563EB]" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                      Hands-On Background
                    </div>
                    <h3 className="text-2xl font-extrabold tracking-tight text-[#171717] sm:text-3xl">
                      {SITE_CONFIG.experienceBadge}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
                  Over a year of continuous hands-on web development building
                  responsive interfaces, interactive business workflows, API
                  routes, and practical admin tools:
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {EXPERIENCE_CAPABILITIES.map((cap) => (
                    <li
                      key={cap.title}
                      className="flex items-center gap-2.5 rounded-xl border border-[#DBEAFE]/80 bg-white/90 px-3.5 py-2.5 text-sm font-medium text-[#171717]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{cap.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
