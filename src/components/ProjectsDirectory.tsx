"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, FileCode2 } from "lucide-react";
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
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B91B] sm:text-sm ${
                active
                  ? "bg-[#F5B91B] text-[#080A0D] shadow-[0_8px_24px_-8px_rgba(245,185,27,0.6)]"
                  : "border border-white/10 bg-[#11151B] text-[#A1A1AA] hover:border-[#F5B91B]/45 hover:text-[#F8FAFC]"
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
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11151B]/85 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#F5B91B]/40"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07]">
              <ProjectVisual project={project} priority={idx < 3} compact />
            </div>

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

                <h2 className="text-xl font-bold text-[#F8FAFC] group-hover:text-[#F5B91B] transition-colors">
                  {project.title}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-[#F5B91B]/90">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {project.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="rounded-md border border-white/[0.08] bg-[#080A0D]/80 px-2.5 py-1 text-xs text-[#E4E4E7]"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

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
        ))}
      </div>
    </div>
  );
}
