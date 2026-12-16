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
  const cls = "h-5 w-5 text-[#F5B91B]";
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
      id="approach"
      className="relative scroll-mt-20 border-y border-white/[0.06] bg-[#080A0D] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Standards & Values"
          title={
            <>
              My Development <span className="text-[#F5B91B]">Approach</span>
            </>
          }
          description="What you can expect when working with me — straightforward collaboration, clean engineering, and practical problem-solving."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {APPROACH_PILLARS.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.05}>
              <div className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#11151B]/80 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5B91B]/40">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5B91B]/25 bg-[#F5B91B]/10">
                  <ApproachIcon icon={pillar.icon} />
                </div>
                <h3 className="text-base font-bold text-[#F8FAFC] group-hover:text-[#F5B91B] transition-colors">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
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
