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
    <div className="bg-[#080A0D] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3 max-w-2xl">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A1A1AA] transition-colors hover:text-[#F5B91B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
              Portfolio <span className="text-[#F5B91B]">Projects</span>
            </h1>
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              Personal full-stack builds and practical industry demos covering
              service management, restaurant ordering, Arabic RTL chalet
              booking, cleaning services, and gym management.
            </p>
          </div>

          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#F5B91B] px-5 py-3 text-sm font-bold text-[#080A0D] transition-colors hover:bg-[#FBBF24]"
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
