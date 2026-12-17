import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
} from "lucide-react";
import { ProjectVisual } from "@/components/ProjectVisual";
import { SidrRtlPreview } from "@/components/SidrRtlPreview";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

function CaseStudyFallback() {
  return (
    <div className="bg-[#F5F6F8] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8 animate-pulse">
        <div className="h-5 w-32 rounded bg-[#E5E7EB]" />
        <div className="h-12 w-2/3 rounded bg-[#E5E7EB]" />
        <div className="aspect-[16/9] w-full rounded-2xl bg-white" />
      </div>
    </div>
  );
}

async function ProjectCaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="bg-[#F5F6F8] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#52525B] transition-colors hover:text-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                project.isLiveDemo
                  ? "border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]"
                  : "border border-[#E5E7EB] bg-white text-[#52525B]"
              }`}
            >
              {project.badgeLabel}
            </span>
            {project.secondaryBadge ? (
              <span className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-semibold text-[#3F3F46]">
                {project.secondaryBadge}
              </span>
            ) : null}
          </div>
        </div>

        {/* Header */}
        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
            {project.category}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#171717] sm:text-5xl">
            {project.title}
          </h1>
          <p className="text-lg font-semibold text-[#3F3F46] sm:text-xl">
            {project.subtitle}
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-[#52525B]">
            {project.summary}
          </p>

          {project.demoNotice ? (
            <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-sm leading-relaxed text-[#1E3A8A]">
              <strong className="font-semibold text-[#2563EB]">
                Demo &amp; Sample Data Notice:{" "}
              </strong>
              {project.demoNotice}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.55)] transition-colors hover:bg-[#1D4ED8]"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#2563EB]/45 hover:text-[#2563EB]"
            >
              <span>Build Something Similar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* Hero Visual */}
        <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_12px_36px_-16px_rgba(15,23,42,0.12)]">
          <div className="relative aspect-[16/9] w-full">
            <ProjectVisual project={project} priority />
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs"
            >
              <div className="text-xs font-medium uppercase tracking-wider text-[#52525B]">
                {item.label}
              </div>
              <div className="mt-1 text-base font-bold text-[#2563EB]">
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Bilingual RTL Interactive Preview for SIDR CHALETS */}
        {project.supportsRtl ? <SidrRtlPreview /> : null}

        {/* Problem & Architecture */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-2xs lg:col-span-5">
            <h2 className="text-lg font-bold text-[#171717]">
              Challenge &amp; Goal
            </h2>
            <p className="text-sm leading-relaxed text-[#52525B]">
              {project.problemStatement}
            </p>

            <div className="border-t border-[#E5E7EB] pt-4">
              <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1 font-mono text-xs font-medium text-[#2563EB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-2xs lg:col-span-7">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
              <h2 className="text-lg font-bold text-[#171717]">
                Solution &amp; Key Capabilities
              </h2>
            </div>

            <ul className="space-y-3">
              {project.solutionArchitecture.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3F3F46]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Core Workflow Breakdown */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#171717]">
            Application Workflow
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {project.userFlow.map((flow) => (
              <div
                key={flow.step}
                className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs"
              >
                <span className="inline-block rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1 font-mono text-xs font-bold text-[#2563EB]">
                  {flow.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#171717]">
                  {flow.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                  {flow.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Next Project Footer Nav */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#BFDBFE] bg-white p-6 shadow-xs sm:flex-row sm:items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
              Next Case Study
            </div>
            <div className="mt-1 text-lg font-bold text-[#171717]">
              {nextProject.title} —{" "}
              <span className="text-[#2563EB]">{nextProject.subtitle}</span>
            </div>
          </div>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            <span>View {nextProject.title}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<CaseStudyFallback />}>
      <ProjectCaseStudyContent params={params} />
    </Suspense>
  );
}
