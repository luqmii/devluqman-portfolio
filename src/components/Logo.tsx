import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  subtitle?: string;
}

export function Logo({ className = "", size = "md", subtitle }: LogoProps) {
  const iconDimensions =
    size === "lg" ? "h-10 w-10" : size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const textClass =
    size === "lg" ? "text-xl" : size === "sm" ? "text-base" : "text-lg";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B91B] rounded-lg ${className}`}
      aria-label="DevLuqman Home"
    >
      <span
        className={`relative flex ${iconDimensions} items-center justify-center rounded-xl bg-gradient-to-br from-[#171C24] to-[#0B0E13] border border-[#F5B91B]/35 shadow-[0_0_20px_-6px_rgba(245,185,27,0.45)] transition-transform duration-300 group-hover:scale-105`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {/* Geometric DL Monogram */}
          <path
            d="M7 9H15.5C21.299 9 25 12.701 25 18.5C25 24.299 21.299 28 15.5 28H7V9Z"
            stroke="#F5B91B"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 14.5H15.2C18.1 14.5 19.8 16.1 19.8 18.5C19.8 20.9 18.1 22.5 15.2 22.5H12.5V14.5Z"
            fill="#F5B91B"
            fillOpacity="0.18"
          />
          <path
            d="M22.5 12V28.5H33"
            stroke="#FBBF24"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-bold tracking-tight text-[#F8FAFC] ${textClass}`}>
          Dev<span className="text-[#F5B91B]">Luqman</span>
        </span>
        {subtitle ? (
          <span className="mt-1 text-[11px] font-medium text-[#A1A1AA]">
            {subtitle}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
