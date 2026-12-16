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
      className="relative scroll-mt-20 overflow-hidden bg-[#080A0D] py-16 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[#F5B91B]/[0.07] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Channels & Copy */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5B91B]">
              <span className="h-[2px] w-7 rounded-full bg-[#F5B91B]" aria-hidden="true" />
              <span>Contact</span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Have a Project in Mind?{" "}
              <span className="text-[#F5B91B]">Let&apos;s Build It Together.</span>
            </h2>

            <p className="text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Tell me about your idea. Let&apos;s discuss how I can help bring it
              to life.
            </p>

            {/* Direct Contact Cards */}
            <div className="space-y-3 pt-2">
              <a
                href={SITE_CONFIG.contact.mailto}
                className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#11151B]/80 p-4 transition-all hover:border-[#F5B91B]/45"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F5B91B]/25 bg-[#F5B91B]/10 text-[#F5B91B]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#A1A1AA]">
                      Email
                    </div>
                    <div className="truncate text-sm font-semibold text-[#F8FAFC] group-hover:text-[#F5B91B] transition-colors">
                      {SITE_CONFIG.contact.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A1A1AA] group-hover:text-[#F5B91B]" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#11151B]/80 p-4 transition-all hover:border-[#F5B91B]/45"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F5B91B]/25 bg-[#F5B91B]/10 text-[#F5B91B]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#A1A1AA]">
                      WhatsApp
                    </div>
                    <div className="truncate text-sm font-semibold text-[#F8FAFC] group-hover:text-[#F5B91B] transition-colors">
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A1A1AA] group-hover:text-[#F5B91B]" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.contact.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#11151B]/80 p-4 transition-all hover:border-[#F5B91B]/45"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F5B91B]/25 bg-[#F5B91B]/10 text-[#F5B91B]">
                    <TikTokIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#A1A1AA]">
                      TikTok
                    </div>
                    <div className="truncate text-sm font-semibold text-[#F8FAFC] group-hover:text-[#F5B91B] transition-colors">
                      {SITE_CONFIG.contact.tiktokHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A1A1AA] group-hover:text-[#F5B91B]" aria-hidden="true" />
              </a>
            </div>

            {/* Experience & Location Mini Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#A1A1AA]">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#11151B] px-3 py-1.5 text-[#F8FAFC]">
                <MapPin className="h-3.5 w-3.5 text-[#F5B91B]" aria-hidden="true" />
                <span>Based in Pakistan • Remote Worldwide</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F5B91B]/30 bg-[#F5B91B]/10 px-3 py-1.5 font-semibold text-[#F5B91B]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{SITE_CONFIG.experienceBadge}</span>
              </span>
            </div>
          </Reveal>

          {/* Right Form Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
