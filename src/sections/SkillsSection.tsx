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
      className="scroll-mt-20 border-b border-[#E5E7EB] bg-[#F5F6F8] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Tech Stack"
          title="My Skills"
          description="Modern technologies I work with across frontend interfaces, APIs, databases, and deployment."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Frontend Card Group */}
          <Reveal>
            <div className="h-full rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_4px_20px_-8px_rgba(15,23,42,0.06)] sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#E5E7EB] pb-3.5">
                <div>
                  <h3 className="text-base font-bold text-[#171717] sm:text-lg">
                    Frontend
                  </h3>
                  <p className="text-xs text-[#52525B]">
                    Responsive interfaces and interactive web applications
                  </p>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                  {frontendSkills.length} Skills
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
                {frontendSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex flex-col items-center justify-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F5F6F8]/75 p-3.5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white shadow-2xs transition-transform duration-200 group-hover:scale-105">
                      <SkillIcon iconKey={skill.icon} className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-semibold text-[#171717]">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Backend and Tools Card Group */}
          <Reveal delay={0.06}>
            <div className="h-full rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_4px_20px_-8px_rgba(15,23,42,0.06)] sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#E5E7EB] pb-3.5">
                <div>
                  <h3 className="text-base font-bold text-[#171717] sm:text-lg">
                    Backend and Tools
                  </h3>
                  <p className="text-xs text-[#52525B]">
                    APIs, relational storage, dashboards, and deployment
                  </p>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                  {backendTools.length} Skills
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
                {backendTools.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex flex-col items-center justify-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F5F6F8]/75 p-3.5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white shadow-2xs transition-transform duration-200 group-hover:scale-105">
                      <SkillIcon iconKey={skill.icon} className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-semibold leading-tight text-[#171717]">
                      {skill.name}
                    </span>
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
