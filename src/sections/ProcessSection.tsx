"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { APPROACH_PILLARS, PROCESS_STEPS } from "@/data/process";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="scroll-mt-20 border-b border-[#E5E7EB] bg-[#F5F6F8] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: 5-Step Development Process */}
          <Reveal className="lg:col-span-7 xl:col-span-8">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)] sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
                    Development Process
                  </h2>
                  <span
                    className="hidden h-[2px] w-7 rounded-full bg-[#2563EB] sm:inline-block"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-sm text-[#52525B] sm:text-base">
                  From idea to launch, a clear and structured five-step process.
                </p>
              </div>

              {/* Horizontal Timeline on Desktop/Tablet, Clean Vertical Timeline on Mobile */}
              <div className="relative mt-8">
                {/* Horizontal connector line on md+ */}
                <div
                  className="pointer-events-none absolute left-[10%] right-[10%] top-5 hidden h-[2px] bg-[#DBEAFE] md:block"
                  aria-hidden="true"
                />

                {/* Vertical connector line on mobile */}
                <div
                  className="pointer-events-none absolute bottom-5 left-5 top-5 w-[2px] bg-[#DBEAFE] md:hidden"
                  aria-hidden="true"
                />

                <ol className="grid grid-cols-1 gap-5 md:grid-cols-5 md:gap-3">
                  {PROCESS_STEPS.map((step) => (
                    <li
                      key={step.number}
                      className="group relative flex items-start gap-4 md:flex-col md:items-center md:text-center md:gap-3"
                    >
                      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#BFDBFE] bg-[#EFF6FF] font-mono text-xs font-bold text-[#2563EB] transition-colors group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
                        {step.number}
                      </div>

                      <div className="min-w-0 pt-0.5 md:pt-0">
                        <h3 className="text-sm font-bold text-[#171717]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>

          {/* Right: Compact My Development Approach Card */}
          <Reveal delay={0.06} className="lg:col-span-5 xl:col-span-4">
            <div
              id="approach"
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#BFDBFE] bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-white p-6 shadow-[0_8px_24px_-14px_rgba(37,99,235,0.16)] sm:p-8"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  <span>Work Ethic</span>
                  <span className="h-[2px] w-6 rounded-full bg-[#2563EB]" aria-hidden="true" />
                </div>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-[#171717] sm:text-2xl">
                  My Development Approach
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] sm:text-sm">
                  Focused on reliable engineering and straightforward collaboration:
                </p>

                <ul className="mt-5 space-y-2.5">
                  {APPROACH_PILLARS.map((pillar) => (
                    <li
                      key={pillar.title}
                      className="flex items-center gap-2.5 rounded-xl border border-[#DBEAFE] bg-white/90 px-3.5 py-2.5 text-sm font-medium text-[#171717]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{pillar.title}</span>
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
