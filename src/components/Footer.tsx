"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { SITE_CONFIG } from "@/data/site";

function TikTokIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.26 8.26 0 0 0 4.76 1.5V6.86c-.34 0-.67-.06-1-.17Z" />
    </svg>
  );
}

const emptySubscribe = () => () => {};

export function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#06080B]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B91B]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Description */}
          <div className="lg:col-span-5 space-y-4">
            <Logo subtitle="Full-Stack Web Developer" />
            <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
              Building responsive, high-performing websites, booking workflows,
              and practical web applications for modern businesses worldwide.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F5B91B]/30 bg-[#F5B91B]/10 px-3 py-1 text-xs font-semibold text-[#F5B91B]">
              <span>{SITE_CONFIG.experienceBadge}</span>
              <span className="text-[#F5B91B]/50">•</span>
              <span>{SITE_CONFIG.availabilityStatus}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F8FAFC]">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#A1A1AA] transition-colors hover:text-[#F5B91B]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/projects"
                  className="text-[#A1A1AA] transition-colors hover:text-[#F5B91B]"
                >
                  All Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Social */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F8FAFC]">
              Connect Directly
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.contact.mailto}
                  className="group inline-flex items-center gap-2.5 text-[#A1A1AA] transition-colors hover:text-[#F8FAFC]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#11151B] text-[#F5B91B] group-hover:border-[#F5B91B]/40">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-[#A1A1AA] transition-colors hover:text-[#F8FAFC]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#11151B] text-[#F5B91B] group-hover:border-[#F5B91B]/40">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-[#A1A1AA] transition-colors hover:text-[#F8FAFC]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#11151B] text-[#F5B91B] group-hover:border-[#F5B91B]/40">
                    <TikTokIcon className="h-4 w-4" />
                  </span>
                  <span>TikTok: {SITE_CONFIG.contact.tiktokHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-[#A1A1AA] sm:flex-row">
          <p>
            &copy; {currentYear} DevLuqman ({SITE_CONFIG.developerName}). All rights
            reserved.
          </p>
          <p className="text-[#A1A1AA]/80">
            Crafted with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
