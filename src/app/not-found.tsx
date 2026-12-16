import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-[#080A0D] px-4 py-20">
      <div className="max-w-md text-center space-y-5 rounded-2xl border border-white/10 bg-[#11151B]/85 p-8">
        <span className="inline-block rounded-full border border-[#F5B91B]/40 bg-[#F5B91B]/10 px-3 py-1 font-mono text-xs font-bold text-[#F5B91B]">
          404 — Page Not Found
        </span>
        <h1 className="text-2xl font-bold text-[#F8FAFC]">
          This page doesn&apos;t exist.
        </h1>
        <p className="text-sm leading-relaxed text-[#A1A1AA]">
          The route you requested may have moved or is unavailable. Head back to
          the portfolio homepage or explore all projects.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#F5B91B] px-5 py-2.5 text-sm font-bold text-[#080A0D] hover:bg-[#FBBF24]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-xl border border-white/15 bg-[#080A0D] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:border-[#F5B91B]/50"
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
