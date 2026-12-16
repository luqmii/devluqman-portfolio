import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  subtitle?: string;
}

export function Logo({ className = "", subtitle }: LogoProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2 sm:gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${className}`}
      aria-label="DevLuqman Home"
    >
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.45)] transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 sm:h-5 sm:w-5"
          aria-hidden="true"
        >
          <path
            d="M7 9H15.5C21.299 9 25 12.701 25 18.5C25 24.299 21.299 28 15.5 28H7V9Z"
            stroke="#FFFFFF"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path
            d="M22.5 12V28.5H33"
            stroke="#DBEAFE"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-tight text-[#171717] sm:text-lg">
          Dev<span className="text-[#2563EB]">Luqman</span>
        </span>
        {subtitle ? (
          <span className="mt-1 text-[11px] font-medium text-[#52525B]">
            {subtitle}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
