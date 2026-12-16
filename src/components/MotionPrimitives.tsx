"use client";

import React, { useEffect, useRef } from "react";
import { animate } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  yOffset = 14,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) {
      return;
    }

    el.style.opacity = "0";
    el.style.transform = `translateY(${yOffset}px)`;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            animate(
              el,
              { opacity: 1, y: 0 },
              { duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }
            );
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      el.style.opacity = "1";
      el.style.transform = "none";
    };
  }, [delay, yOffset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <Reveal
      className={`mb-8 flex flex-col gap-3 sm:mb-10 ${
        isCentered
          ? "mx-auto max-w-2xl items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={isCentered ? "space-y-2.5" : "max-w-2xl space-y-2"}>
        <div
          className={`flex flex-wrap items-center gap-2.5 ${
            isCentered ? "justify-center" : ""
          }`}
        >
          <h2 className="text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
            {title}
          </h2>
          {eyebrow ? (
            <span
              className="hidden h-[2px] w-7 rounded-full bg-[#2563EB] sm:inline-block"
              aria-hidden="true"
            />
          ) : null}
          {eyebrow ? (
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
              {eyebrow}
            </span>
          ) : null}
        </div>
        {description ? (
          <p className="text-sm leading-relaxed text-[#52525B] sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {action && !isCentered ? <div className="shrink-0">{action}</div> : null}
    </Reveal>
  );
}
