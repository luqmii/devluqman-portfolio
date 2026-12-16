"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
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
    <footer className="border-t border-[#E5E7EB] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Brand + Short Description */}
          <div className="space-y-2.5 max-w-sm">
            <Logo size="sm" />
            <p className="text-xs leading-relaxed text-[#52525B] sm:text-sm">
              Full-Stack Web Developer building modern websites, booking systems,
              and practical web applications for businesses worldwide.
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium">
            {SITE_CONFIG.navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[#52525B] transition-colors hover:text-[#2563EB]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/projects"
              className="text-[#52525B] transition-colors hover:text-[#2563EB]"
            >
              All Projects
            </Link>
          </nav>

          {/* Social & Direct Links */}
          <div className="flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.contact.mailto}
              aria-label={`Email ${SITE_CONFIG.contact.email}`}
              title={SITE_CONFIG.contact.email}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] text-[#171717] transition-all hover:border-[#2563EB]/40 hover:bg-[#EFF6FF] hover:text-[#2563EB]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title={`WhatsApp ${SITE_CONFIG.contact.whatsappDisplay}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] text-[#171717] transition-all hover:border-[#2563EB]/40 hover:bg-[#EFF6FF] hover:text-[#2563EB]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.contact.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`TikTok ${SITE_CONFIG.contact.tiktokHandle}`}
              title={`TikTok ${SITE_CONFIG.contact.tiktokHandle}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] text-[#171717] transition-all hover:border-[#2563EB]/40 hover:bg-[#EFF6FF] hover:text-[#2563EB]"
            >
              <TikTokIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#E5E7EB] pt-6 text-xs text-[#52525B] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} DevLuqman ({SITE_CONFIG.developerName}). All rights
            reserved.
          </p>
          <p>
            Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
