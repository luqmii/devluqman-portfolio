import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-[#F5F6F8] px-4 py-20">
      <div className="max-w-md space-y-5 rounded-2xl border border-[#E5E7EB] bg-white p-8 text-center shadow-sm">
        <span className="inline-block rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 font-mono text-xs font-bold text-[#2563EB]">
          404 — Page Not Found
        </span>
        <h1 className="text-2xl font-bold text-[#171717]">
          This page doesn&apos;t exist.
        </h1>
        <p className="text-sm leading-relaxed text-[#52525B]">
          The route you requested may have moved or is unavailable. Head back to
          the portfolio homepage or explore all projects.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] px-5 py-2.5 text-sm font-semibold text-[#171717] hover:border-[#2563EB]/45 hover:text-[#2563EB]"
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
