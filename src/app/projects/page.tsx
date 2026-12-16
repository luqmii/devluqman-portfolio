import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectsDirectory } from "@/components/ProjectsDirectory";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects & Demos",
  description:
    "Explore DevLuqman's portfolio of full-stack web applications, service platforms, restaurant ordering workflows, Arabic RTL booking demos, and admin dashboards.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="bg-[#F5F6F8] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 border-b border-[#E5E7EB] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52525B] transition-colors hover:text-[#2563EB]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl lg:text-5xl">
              Portfolio <span className="text-[#2563EB]">Projects</span>
            </h1>
            <p className="text-base leading-relaxed text-[#52525B]">
              Personal full-stack builds and practical industry demos covering
              service management, restaurant ordering, Arabic RTL chalet
              booking, cleaning services, and gym management.
            </p>
          </div>

          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.55)] transition-colors hover:bg-[#1D4ED8]"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ProjectsDirectory projects={PROJECTS} />
      </div>
    </div>
  );
}
