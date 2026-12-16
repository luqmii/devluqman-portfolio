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
  yOffset = 18,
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

    // Only animate elements that start below the initial fold so SSR & first paint stay instant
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
              { duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }
            );
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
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
      className={`mb-10 flex flex-col gap-4 ${
        isCentered
          ? "items-center text-center mx-auto max-w-2xl"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={isCentered ? "space-y-3" : "space-y-2.5 max-w-2xl"}>
        {eyebrow ? (
          <div
            className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5B91B] ${
              isCentered ? "justify-center" : ""
            }`}
          >
            <span className="h-[2px] w-7 rounded-full bg-[#F5B91B]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
        ) : null}
        <h2 className="text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
      {action && !isCentered ? <div className="shrink-0">{action}</div> : null}
    </Reveal>
  );
}
