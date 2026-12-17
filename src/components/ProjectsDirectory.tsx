"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ProjectVisual } from "@/components/ProjectVisual";
import type { Project } from "@/types";

type FilterKey = "all" | "live" | "demo" | "rtl";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "live", label: "Live Demo" },
  { key: "demo", label: "Demo Projects" },
  { key: "rtl", label: "Arabic RTL & English" },
];

export function ProjectsDirectory({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<FilterKey>("all");

  const filtered = useMemo(() => {
    switch (filter) {
      case "live":
        return projects.filter((p) => p.isLiveDemo);
      case "demo":
        return projects.filter((p) => !p.isLiveDemo);
      case "rtl":
        return projects.filter((p) => Boolean(p.supportsRtl));
      default:
        return projects;
    }
  }, [projects, filter]);

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div
        className="flex flex-wrap items-center gap-2.5"
        role="group"
        aria-label="Filter projects by type"
      >
        {FILTERS.map((item) => {
          const active = filter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              aria-pressed={active}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] sm:text-sm ${
                active
                  ? "bg-[#2563EB] text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.55)]"
                  : "border border-[#E5E7EB] bg-white text-[#52525B] hover:border-[#2563EB]/45 hover:text-[#171717]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, idx) => (
          <article
            key={project.slug}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/45 hover:shadow-[0_18px_36px_-18px_rgba(37,99,235,0.22)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB]">
              <ProjectVisual project={project} priority={idx < 3} compact />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
                        project.isLiveDemo
                          ? "border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]"
                          : "border border-[#E5E7EB] bg-[#F5F6F8] text-[#52525B]"
                      }`}
                    >
                      {project.badgeLabel}
                    </span>
                    {project.secondaryBadge ? (
                      <span className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-[#F5F6F8] px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap text-[#3F3F46]">
                        {project.secondaryBadge}
                      </span>
                    ) : null}
                  </div>
                  <span className="text-[11px] font-medium text-[#52525B]">
                    {project.category}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-[#171717] transition-colors group-hover:text-[#2563EB]">
                  {project.title}
                </h2>
                <p className="mt-0.5 text-xs font-semibold text-[#2563EB]">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                  {project.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="rounded-md border border-[#E5E7EB] bg-[#F5F6F8] px-2.5 py-1 text-xs font-medium text-[#171717]"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#EFF6FF] px-2 py-0.5 font-mono text-[11px] font-medium text-[#2563EB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E5E7EB] pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] px-4 py-2.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#2563EB]/45 hover:bg-white hover:text-[#2563EB]"
                >
                  <span>View Project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
