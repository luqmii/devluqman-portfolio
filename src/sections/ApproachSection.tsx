"use client";

import React from "react";
import {
  Code2,
  MessageSquareText,
  MonitorSmartphone,
  Sparkles,
  Wrench,
} from "lucide-react";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { APPROACH_PILLARS } from "@/data/process";
import type { ApproachPillar } from "@/types";

function ApproachIcon({ icon }: { icon: ApproachPillar["icon"] }) {
  const cls = "h-5 w-5 text-[#2563EB]";
  switch (icon) {
    case "message":
      return <MessageSquareText className={cls} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={cls} aria-hidden="true" />;
    case "monitor":
      return <MonitorSmartphone className={cls} aria-hidden="true" />;
    case "code":
      return <Code2 className={cls} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export function ApproachSection() {
  return (
    <section
      id="approach-details"
      className="scroll-mt-20 border-b border-[#E5E7EB] bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Standards & Values"
          title="My Development Approach"
          description="What you can expect when working with me — clear communication, clean code, and practical solutions."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {APPROACH_PILLARS.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.04}>
              <div className="flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-[#F5F6F8]/60 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]">
                  <ApproachIcon icon={pillar.icon} />
                </div>
                <h3 className="text-sm font-bold text-[#171717]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
