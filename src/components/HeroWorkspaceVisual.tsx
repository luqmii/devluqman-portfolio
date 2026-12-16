"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export function HeroWorkspaceVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[580px] select-none">
      {/* Studio Scene Container */}
      <div className="relative overflow-hidden rounded-3xl border border-[#E5E7EB] bg-gradient-to-br from-[#FFFFFF] via-[#F8FAFC] to-[#EFF6FF] shadow-[0_24px_54px_-24px_rgba(37,99,235,0.18)]">
        {/* Subtle Diagonal Light Blue Architectural Reflection */}
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-72 w-56 rotate-[20deg] bg-gradient-to-b from-[#DBEAFE]/70 via-[#EFF6FF]/40 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-20 top-0 h-64 w-24 rotate-[20deg] bg-gradient-to-b from-[#BFDBFE]/35 to-transparent"
          aria-hidden="true"
        />

        {/* Build • Innovate • Grow Accent */}
        <div className="relative z-10 flex justify-end px-6 pt-5 sm:px-8 sm:pt-6">
          <div className="text-right font-semibold leading-tight tracking-tight text-[#1E3A8A]">
            <div className="text-sm sm:text-base">Build</div>
            <div className="text-sm text-[#2563EB] sm:text-base">Innovate</div>
            <div className="text-sm sm:text-base">Grow</div>
            <svg
              viewBox="0 0 84 10"
              className="mt-1 ml-auto h-2 w-16 text-[#2563EB]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 7C24 2.5 58 2.5 82 6.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Desk Scene Stage */}
        <div className="relative z-10 px-4 pt-2 pb-0 sm:px-8">
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative mx-auto flex items-end justify-center gap-2 sm:gap-4"
          >
            {/* Left Minimalist White Ceramic Potted Plant */}
            <div className="mb-3 hidden shrink-0 flex-col items-center sm:flex" aria-hidden="true">
              <svg viewBox="0 0 80 110" className="h-24 w-16 sm:h-28 sm:w-20" fill="none">
                {/* Foliage */}
                <path
                  d="M40 66C40 42 26 24 14 20C22 34 26 48 36 66H40Z"
                  fill="#15803D"
                />
                <path
                  d="M40 66C40 36 38 14 42 6C48 22 46 44 43 66H40Z"
                  fill="#16A34A"
                />
                <path
                  d="M42 66C46 44 58 26 68 22C62 38 52 50 45 66H42Z"
                  fill="#22C55E"
                />
                <path
                  d="M36 66C28 52 16 44 8 42C16 52 24 58 34 66H36Z"
                  fill="#166534"
                />
                {/* White Ceramic Pot */}
                <path
                  d="M20 66H60L55 100C54.6 102.8 52.2 105 49.4 105H30.6C27.8 105 25.4 102.8 25 100L20 66Z"
                  fill="#FFFFFF"
                  stroke="#E2E8F0"
                  strokeWidth="2"
                />
                <rect x="18" y="62" width="44" height="6" rx="3" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
              </svg>
            </div>

            {/* Center Sleek Studio Laptop */}
            <div className="relative z-20 mb-2 w-full max-w-[350px] sm:max-w-[380px]">
              {/* Screen Lid */}
              <div className="rounded-t-2xl border-[5px] border-[#1E293B] bg-[#0F172A] p-2.5 shadow-[0_18px_36px_-14px_rgba(15,23,42,0.45)] sm:p-3">
                {/* Top Camera Notch / Chrome Bar */}
                <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                  <span className="font-mono text-[9px] text-slate-400">
                    portfolio.tsx — Next.js
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                </div>

                {/* Clean Code IDE Editor Lines */}
                <div className="space-y-1.5 font-mono text-[9px] leading-relaxed sm:text-[10px]">
                  <div className="flex gap-2">
                    <span className="w-3 text-slate-600">1</span>
                    <span className="text-sky-400">export const</span>
                    <span className="text-amber-300">Developer</span>
                    <span className="text-slate-300">= &#123;</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="w-3 text-slate-600">2</span>
                    <span className="pl-3 text-slate-300">brand:</span>
                    <span className="text-emerald-300">&quot;DevLuqman&quot;</span>
                    <span className="text-slate-400">,</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="w-3 text-slate-600">3</span>
                    <span className="pl-3 text-slate-300">stack:</span>
                    <span className="text-sky-300">[&quot;Next.js&quot;, &quot;TS&quot;]</span>
                    <span className="text-slate-400">,</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="w-3 text-slate-600">4</span>
                    <span className="pl-3 text-slate-300">experience:</span>
                    <span className="text-blue-300">&quot;1+ Year&quot;</span>
                    <span className="text-slate-400">,</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="w-3 text-slate-600">5</span>
                    <span className="pl-3 text-slate-300">focus:</span>
                    <span className="text-emerald-300">&quot;Business Growth&quot;</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="w-3 text-slate-600">6</span>
                    <span className="text-slate-300">&#125;;</span>
                  </div>
                </div>
              </div>

              {/* Silver Aluminum Laptop Base */}
              <div className="relative mx-auto h-3.5 w-[108%] -ml-[4%] rounded-b-xl border border-[#CBD5E1] bg-gradient-to-b from-[#E2E8F0] to-[#CBD5E1] shadow-md">
                <div className="mx-auto h-1 w-14 rounded-b-md bg-[#94A3B8]/60" />
              </div>
            </div>

            {/* Right Matte Black Mug with </> */}
            <div className="mb-2.5 hidden shrink-0 sm:block" aria-hidden="true">
              <div className="relative flex items-center">
                <div className="flex h-14 w-12 items-center justify-center rounded-b-xl rounded-t-md bg-[#171717] shadow-lg">
                  <span className="font-mono text-xs font-bold tracking-tight text-white">
                    &lt;/&gt;
                  </span>
                </div>
                <div className="-ml-1 h-7 w-3.5 rounded-r-full border-[3px] border-[#171717]" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean White Studio Desk Surface */}
        <div className="relative flex h-9 items-center justify-between gap-3 border-t border-[#E2E8F0] bg-gradient-to-b from-[#FFFFFF] to-[#F1F5F9] px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 text-[11px] font-medium text-[#52525B]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#2563EB]" />
            <span className="truncate">Next.js 16 • TypeScript • Tailwind CSS</span>
          </div>
          <span className="shrink-0 font-mono text-[10px] font-semibold text-[#2563EB]">
            devluqman.tsx
          </span>
        </div>
      </div>
    </div>
  );
}
