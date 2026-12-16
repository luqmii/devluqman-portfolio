"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, FileCode2 } from "lucide-react";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { ProjectVisual } from "@/components/ProjectVisual";
import { PROJECTS } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-20 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Portfolio Showcase"
          title={
            <>
              Featured <span className="text-[#F5B91B]">Projects</span>
            </>
          }
          description="A collection of personal builds and interactive industry demos focused on service operations, booking workflows, and responsive UI."
          action={
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#11151B] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-all hover:border-[#F5B91B]/50 hover:text-[#F5B91B]"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        {/* Balanced 2 + 3 Bento Grid on Desktop */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {PROJECTS.map((project, index) => {
            const isTopFeatured = index < 2;

            return (
              <Reveal
                key={project.slug}
                delay={index * 0.06}
                className={
                  isTopFeatured
                    ? "lg:col-span-3"
                    : index === 4
                      ? "md:col-span-2 lg:col-span-2"
                      : "lg:col-span-2"
                }
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11151B]/85 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#F5B91B]/40 hover:shadow-[0_20px_50px_-20px_rgba(245,185,27,0.22)]">
                  {/* Visual Preview */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07]">
                    <ProjectVisual
                      project={project}
                      priority={index < 2}
                      compact={!isTopFeatured}
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            project.isLiveDemo
                              ? "border border-[#F5B91B]/45 bg-[#F5B91B]/12 text-[#F5B91B]"
                              : "border border-white/15 bg-[#080A0D] text-[#E4E4E7]"
                          }`}
                        >
                          {project.badgeLabel}
                        </span>
                        <span className="text-[11px] font-medium text-[#A1A1AA]">
                          {project.category}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-xl font-bold tracking-tight text-[#F8FAFC] group-hover:text-[#F5B91B] transition-colors">
                            {project.title}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-[#F5B91B]/90">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                        {project.summary}
                      </p>

                      {/* Key Features */}
                      <div className="mt-4">
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                          Key Features
                        </p>
                        <ul className="flex flex-wrap gap-1.5">
                          {project.features.map((feature) => (
                            <li
                              key={feature}
                              className="rounded-md border border-white/[0.08] bg-[#080A0D]/80 px-2.5 py-1 text-xs text-[#E4E4E7]"
                            >
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-[#F5B91B]/10 px-2 py-0.5 font-mono text-[11px] text-[#F5B91B]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons — Live Demo shown ONLY when actual destination exists */}
                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/[0.07] pt-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#080A0D] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#F5B91B]/60 hover:text-[#F5B91B]"
                      >
                        <FileCode2 className="h-3.5 w-3.5 text-[#F5B91B]" aria-hidden="true" />
                        <span>Case Study</span>
                      </Link>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#F5B91B] px-4 py-2.5 text-xs font-bold text-[#080A0D] transition-colors hover:bg-[#FBBF24]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
