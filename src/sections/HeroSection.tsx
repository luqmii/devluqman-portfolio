"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, Code2, Layers, Mail, ArrowRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function HeroSection() {

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#080A0D] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle Ambient Gold & Diagonal Light Beams */}
      <div
        className="pointer-events-none absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-[#F5B91B]/[0.08] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-bl from-[#F5B91B]/[0.06] via-transparent to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-[46%] top-[-15%] hidden h-[130%] w-24 rotate-[18deg] bg-gradient-to-b from-[#F5B91B]/12 via-[#F5B91B]/[0.03] to-transparent blur-sm lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Status + Experience Pill Row */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#11151B]/90 px-3.5 py-1.5 text-xs font-medium text-[#E4E4E7] backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>{SITE_CONFIG.availabilityStatus}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B91B]/40 bg-[#F5B91B]/12 px-3.5 py-1.5 text-xs font-semibold text-[#F5B91B]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{SITE_CONFIG.experienceHighlight}</span>
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.35rem]">
              I Build Websites That Help{" "}
              <span className="italic text-[#F5B91B] drop-shadow-[0_0_25px_rgba(245,185,27,0.22)]">
                Businesses
              </span>{" "}
              Grow.
            </h1>

            {/* Description */}
            <p className="max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              I&apos;m a Full-Stack Web Developer specializing in modern,
              responsive websites and custom web applications that help
              businesses turn ideas into digital solutions.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#F5B91B] px-6 py-3.5 text-sm font-bold text-[#080A0D] shadow-[0_12px_32px_-10px_rgba(245,185,27,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FBBF24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B91B]"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#11151B]/80 px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all duration-200 hover:border-[#F5B91B]/55 hover:bg-[#11151B] hover:text-[#F5B91B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B91B]"
              >
                <Mail className="h-4 w-4 text-[#F5B91B]" aria-hidden="true" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Subtle Code-Inspired Highlight Strip */}
            <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[#F5B91B]/30 bg-gradient-to-br from-[#F5B91B]/12 to-[#11151B]/90 p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#F5B91B]">
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.experienceBadge}</span>
                </div>
                <p className="mt-1 text-xs text-[#E4E4E7]">
                  Hands-on Web Development
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#11151B]/75 p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#F8FAFC]">
                  <Code2 className="h-4 w-4 shrink-0 text-[#F5B91B]" aria-hidden="true" />
                  <span>Full-Stack Builds</span>
                </div>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  Next.js, React &amp; TypeScript
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#11151B]/75 p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#F8FAFC]">
                  <Layers className="h-4 w-4 shrink-0 text-[#F5B91B]" aria-hidden="true" />
                  <span>Business Focus</span>
                </div>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  Dashboards &amp; Booking UX
                </p>
              </div>
            </div>
          </div>

          {/* Right Workspace Visual Column */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E13] shadow-[0_30px_80px_-25px_rgba(0,0,0,0.9)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/hero-workspace.jpg"
                  alt="Modern dark developer desk workspace with a glowing code icon on laptop"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                {/* Soft Vignette Integration */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#080A0D]/75 via-transparent to-[#F5B91B]/[0.06]"
                  aria-hidden="true"
                />
              </div>

              {/* Code-Inspired Floating Overlay Card */}
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/12 bg-[#080A0D]/80 px-3.5 py-2.5 backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-4">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#E4E4E7] sm:text-xs">
                  <span className="text-[#F5B91B]">const</span>
                  <span>focus</span>
                  <span className="text-[#A1A1AA]">=</span>
                  <span className="text-sky-300">&quot;Clean, Responsive Web Apps&quot;</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md bg-[#F5B91B]/15 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#F5B91B]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>Build • Innovate • Grow</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
