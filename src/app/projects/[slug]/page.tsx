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
    <div className="bg-[#080A0D] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8 animate-pulse">
        <div className="h-5 w-32 rounded bg-white/10" />
        <div className="h-12 w-2/3 rounded bg-white/10" />
        <div className="aspect-[16/9] w-full rounded-2xl bg-[#11151B]" />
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
    <div className="bg-[#080A0D] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#A1A1AA] transition-colors hover:text-[#F5B91B]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Projects</span>
          </Link>

          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
              project.isLiveDemo
                ? "border border-[#F5B91B]/50 bg-[#F5B91B]/12 text-[#F5B91B]"
                : "border border-white/15 bg-[#11151B] text-[#E4E4E7]"
            }`}
          >
            {project.badgeLabel}
          </span>
        </div>

        {/* Header */}
        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5B91B]">
            {project.category}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
            {project.title}
          </h1>
          <p className="text-lg font-medium text-[#E4E4E7] sm:text-xl">
            {project.subtitle}
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-[#A1A1AA]">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5B91B] px-5 py-3 text-sm font-bold text-[#080A0D] transition-colors hover:bg-[#FBBF24]"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#11151B] px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#F5B91B]/55 hover:text-[#F5B91B]"
            >
              <span>Build Something Similar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* Hero Visual */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#11151B] shadow-2xl">
          <div className="relative aspect-[16/9] w-full">
            <ProjectVisual project={project} priority />
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/[0.08] bg-[#11151B]/85 p-5"
            >
              <div className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                {item.label}
              </div>
              <div className="mt-1 text-base font-bold text-[#F5B91B]">
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Bilingual RTL Interactive Preview for SIDR CHALETS */}
        {project.supportsRtl ? <SidrRtlPreview /> : null}

        {/* Problem & Architecture */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#11151B]/80 p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#F8FAFC]">
              Challenge &amp; Goal
            </h2>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              {project.problemStatement}
            </p>

            <div className="pt-3 border-t border-white/[0.07]">
              <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5B91B]">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#F5B91B]/25 bg-[#F5B91B]/10 px-2.5 py-1 font-mono text-xs text-[#F5B91B]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#11151B]/80 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-[#F5B91B]" aria-hidden="true" />
              <h2 className="text-lg font-bold text-[#F8FAFC]">
                Solution &amp; Key Capabilities
              </h2>
            </div>

            <ul className="space-y-3">
              {project.solutionArchitecture.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E4E4E7]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B91B]"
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
          <h2 className="text-xl font-bold text-[#F8FAFC]">
            Application Workflow
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {project.userFlow.map((flow) => (
              <div
                key={flow.step}
                className="rounded-2xl border border-white/[0.08] bg-[#11151B]/85 p-5"
              >
                <span className="inline-block rounded-lg border border-[#F5B91B]/35 bg-[#F5B91B]/10 px-2.5 py-1 font-mono text-xs font-bold text-[#F5B91B]">
                  {flow.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#F8FAFC]">
                  {flow.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {flow.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Next Project Footer Nav */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#11151B]/90 p-6 sm:flex-row sm:items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
              Next Case Study
            </div>
            <div className="mt-1 text-lg font-bold text-[#F8FAFC]">
              {nextProject.title} —{" "}
              <span className="text-[#F5B91B]">{nextProject.subtitle}</span>
            </div>
          </div>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#F5B91B] px-5 py-2.5 text-sm font-bold text-[#080A0D] transition-colors hover:bg-[#FBBF24]"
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
