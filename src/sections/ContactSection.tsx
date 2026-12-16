"use client";

import React from "react";
import { ArrowUpRight, Award, Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/data/site";

function TikTokIcon({ className = "h-5 w-5" }: { className?: string }) {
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

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Reference-Style Call-to-Action Banner */}
        <Reveal>
          <div className="rounded-2xl border border-[#BFDBFE] bg-gradient-to-r from-[#EFF6FF] via-[#F8FAFC] to-[#EFF6FF] p-6 shadow-[0_10px_32px_-18px_rgba(37,99,235,0.2)] sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-2">
                <h2 className="text-2xl font-extrabold tracking-tight text-[#171717] sm:text-3xl">
                  Have a Project in Mind?{" "}
                  <span className="text-[#2563EB]">Let&apos;s Build It Together.</span>
                </h2>
                <p className="text-sm leading-relaxed text-[#52525B] sm:text-base">
                  Tell me about your idea. Let&apos;s discuss how I can help
                  bring it to life.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.55)] transition-all hover:bg-[#1D4ED8] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href="#contact-form-panel"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#2563EB]/45 hover:text-[#2563EB] sm:w-auto"
                >
                  <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Direct Contact Channels + Functional Contact Form */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="space-y-3">
              <a
                href={SITE_CONFIG.contact.mailto}
                className="group flex items-center justify-between rounded-2xl border border-[#E5E7EB] bg-[#F5F6F8]/70 p-4 transition-all hover:border-[#2563EB]/45 hover:bg-white hover:shadow-sm"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#52525B]">Email</div>
                    <div className="truncate text-sm font-semibold text-[#171717] transition-colors group-hover:text-[#2563EB]">
                      {SITE_CONFIG.contact.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52525B] group-hover:text-[#2563EB]" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#E5E7EB] bg-[#F5F6F8]/70 p-4 transition-all hover:border-[#2563EB]/45 hover:bg-white hover:shadow-sm"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#52525B]">WhatsApp</div>
                    <div className="truncate text-sm font-semibold text-[#171717] transition-colors group-hover:text-[#2563EB]">
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52525B] group-hover:text-[#2563EB]" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.contact.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#E5E7EB] bg-[#F5F6F8]/70 p-4 transition-all hover:border-[#2563EB]/45 hover:bg-white hover:shadow-sm"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]">
                    <TikTokIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#52525B]">TikTok</div>
                    <div className="truncate text-sm font-semibold text-[#171717] transition-colors group-hover:text-[#2563EB]">
                      {SITE_CONFIG.contact.tiktokHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52525B] group-hover:text-[#2563EB]" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] px-3 py-2 font-medium text-[#171717]">
                <MapPin className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                <span>Pakistan • Remote Worldwide</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-2 font-semibold text-[#2563EB]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{SITE_CONFIG.experienceBadge}</span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <div id="contact-form-panel">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
