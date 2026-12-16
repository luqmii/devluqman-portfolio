"use client";

import React from "react";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { SkillIcon } from "@/components/SkillIcon";
import { SKILLS } from "@/data/skills";

export function SkillsSection() {
  const frontendSkills = SKILLS.filter((skill) => skill.category === "Frontend");
  const backendTools = SKILLS.filter(
    (skill) => skill.category === "Backend and Tools"
  );

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 border-y border-white/[0.06] bg-[#0B0E13]/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title={
            <>
              Technical <span className="text-[#F5B91B]">Skills</span>
            </>
          }
          description="Core frontend, backend, and deployment technologies I actively use to build responsive, reliable web projects."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Frontend Group */}
          <Reveal>
            <div className="h-full rounded-2xl border border-white/[0.08] bg-[#11151B]/80 p-6 backdrop-blur-md">
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.07] pb-4">
                <div>
                  <h3 className="text-lg font-bold text-[#F8FAFC]">Frontend</h3>
                  <p className="text-xs text-[#A1A1AA]">
                    UI structure, styling, and interactive applications
                  </p>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full border border-[#F5B91B]/30 bg-[#F5B91B]/10 px-2.5 py-1 text-xs font-semibold text-[#F5B91B]">
                  {frontendSkills.length} Technologies
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {frontendSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-3.5 rounded-xl border border-white/[0.07] bg-[#080A0D]/80 p-3.5 transition-all duration-200 hover:border-[#F5B91B]/40 hover:bg-[#0D1117]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#11151B] transition-transform duration-200 group-hover:scale-105">
                      <SkillIcon iconKey={skill.icon} className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#F8FAFC]">
                        {skill.name}
                      </div>
                      <div className="truncate text-xs text-[#A1A1AA]">
                        {skill.note}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Backend and Tools Group */}
          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-white/[0.08] bg-[#11151B]/80 p-6 backdrop-blur-md">
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.07] pb-4">
                <div>
                  <h3 className="text-lg font-bold text-[#F8FAFC]">
                    Backend and Tools
                  </h3>
                  <p className="text-xs text-[#A1A1AA]">
                    APIs, data persistence, dashboards, and deployment
                  </p>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full border border-[#F5B91B]/30 bg-[#F5B91B]/10 px-2.5 py-1 text-xs font-semibold text-[#F5B91B]">
                  {backendTools.length} Capabilities
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {backendTools.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-3.5 rounded-xl border border-white/[0.07] bg-[#080A0D]/80 p-3.5 transition-all duration-200 hover:border-[#F5B91B]/40 hover:bg-[#0D1117]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#11151B] transition-transform duration-200 group-hover:scale-105">
                      <SkillIcon iconKey={skill.icon} className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#F8FAFC]">
                        {skill.name}
                      </div>
                      <div className="truncate text-xs text-[#A1A1AA]">
                        {skill.note}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
