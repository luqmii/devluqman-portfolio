"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { ProjectVisual } from "@/components/ProjectVisual";
import { PROJECTS } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-[#E5E7EB] bg-[#F5F6F8] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          title="My Projects"
          description="A showcase of my latest work and personal projects."
          action={
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        {/* Responsive 5-Card Row on XL Desktop, Clean Grid on Tablet & Mobile */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.04} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_4px_20px_-8px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-[0_16px_36px_-16px_rgba(37,99,235,0.2)]">
                {/* Consistent 16:10 Visual Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB]">
                  <ProjectVisual
                    project={project}
                    priority={index < 2}
                    compact
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold whitespace-nowrap ${
                          project.isLiveDemo
                            ? "border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]"
                            : "border border-[#E5E7EB] bg-[#F5F6F8] text-[#52525B]"
                        }`}
                      >
                        {project.badgeLabel}
                      </span>
                      {project.secondaryBadge ? (
                        <span className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-[#F5F6F8] px-2.5 py-0.5 text-[10.5px] font-semibold whitespace-nowrap text-[#3F3F46]">
                          {project.secondaryBadge}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="text-base font-bold tracking-tight text-[#171717] transition-colors group-hover:text-[#2563EB]">
                      {project.title}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                      {project.description}
                    </p>
                    {project.cardNote ? (
                      <p className="mt-1.5 text-[11px] leading-snug text-[#71717A]">
                        {project.cardNote}
                      </p>
                    ) : null}
                  </div>

                  {/* Consistent Bottom Action Links */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] pt-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                    >
                      <span>View Project</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-semibold text-[#2563EB] transition-colors hover:bg-[#2563EB] hover:text-white"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
