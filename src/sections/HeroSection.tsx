"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Award, Mail } from "lucide-react";
import { HeroWorkspaceVisual } from "@/components/HeroWorkspaceVisual";
import { SITE_CONFIG } from "@/data/site";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#E5E7EB] bg-gradient-to-b from-white via-[#F9FAFB] to-[#F5F6F8] py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle Light-Blue Geometric Studio Backdrop */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#2563EB]/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            {/* Available for Freelance Work Indicator */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#171717] shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{SITE_CONFIG.availabilityStatus}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-5xl lg:text-[3.25rem]">
              I Build Websites That Help{" "}
              <span className="text-[#2563EB]">Businesses</span> Grow.
            </h1>

            {/* Description */}
            <p className="max-w-xl text-base leading-relaxed text-[#52525B] sm:text-lg">
              I&apos;m a Full-Stack Web Developer specializing in modern,
              responsive websites and custom web applications that help
              businesses turn ideas into digital solutions.
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-6 py-3.5 text-sm font-semibold text-[#171717] shadow-xs transition-all duration-200 hover:border-[#2563EB]/45 hover:bg-[#F5F6F8] hover:text-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* 1+ Year Experience Highlight */}
            <div className="pt-1">
              <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 shadow-[0_2px_12px_-6px_rgba(15,23,42,0.08)]">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-[#171717] sm:text-sm">
                  {SITE_CONFIG.experienceHighlight}
                </span>
              </div>
            </div>
          </div>

          {/* Right Workspace Visual Column */}
          <div className="lg:col-span-6">
            <HeroWorkspaceVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
