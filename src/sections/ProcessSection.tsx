"use client";

import React from "react";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { PROCESS_STEPS } from "@/data/process";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#0B0E13]/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Workflow"
          title={
            <>
              Development <span className="text-[#F5B91B]">Process</span>
            </>
          }
          description="A clear, structured five-step workflow so you always know what is being planned, built, tested, and launched."
        />

        <div className="relative grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06}>
              <div className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#11151B]/85 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#F5B91B]/45">
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex h-10 items-center justify-center rounded-xl border border-[#F5B91B]/40 bg-[#F5B91B]/12 px-3 font-mono text-sm font-bold text-[#F5B91B]">
                    {step.number}
                  </span>
                  {index < PROCESS_STEPS.length - 1 ? (
                    <span
                      className="hidden h-px flex-1 ml-3 bg-gradient-to-r from-[#F5B91B]/35 to-transparent lg:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>

                <h3 className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#F5B91B] transition-colors">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#E4E4E7]">
                  {step.description}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">
                  {step.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
