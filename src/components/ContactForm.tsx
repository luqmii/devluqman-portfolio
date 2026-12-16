"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { buildInquiryFallbacks } from "@/lib/validation";
import type { ContactApiResponse } from "@/types";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<string>(
    SITE_CONFIG.projectTypes[0]
  );
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<ContactApiResponse | null>(null);

  const fallbacks = useMemo(
    () =>
      buildInquiryFallbacks({
        name: name.trim(),
        email: email.trim(),
        projectType,
        message: message.trim(),
      }),
    [name, email, projectType, message]
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          projectType,
          message,
          website,
        }),
      });

      const data = (await response.json()) as ContactApiResponse;
      setStatus(data);

      if (response.ok && data.ok) {
        setName("");
        setEmail("");
        setMessage("");
        setProjectType(SITE_CONFIG.projectTypes[0]);
      }
    } catch {
      setStatus({
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          "Network error while submitting the form. Please send your inquiry directly using WhatsApp or Email below.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const fieldErrors = status?.fieldErrors;

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.12)] sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-xl font-bold text-[#171717]">
            Send a Project Inquiry
          </h3>
          <p className="mt-1 text-sm text-[#52525B]">
            Share your goals and timeline — I respond clearly and promptly.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Open to Projects
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot hidden field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#3F3F46]"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="e.g. Alex Carter"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(fieldErrors?.name)}
              aria-describedby={fieldErrors?.name ? "contact-name-error" : undefined}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] px-4 py-3 text-sm text-[#171717] placeholder:text-[#71717A] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            />
            {fieldErrors?.name ? (
              <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-rose-600">
                {fieldErrors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#3F3F46]"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(fieldErrors?.email)}
              aria-describedby={fieldErrors?.email ? "contact-email-error" : undefined}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] px-4 py-3 text-sm text-[#171717] placeholder:text-[#71717A] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            />
            {fieldErrors?.email ? (
              <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-rose-600">
                {fieldErrors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-project-type"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#3F3F46]"
          >
            Project Type
          </label>
          <select
            id="contact-project-type"
            name="projectType"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            aria-invalid={Boolean(fieldErrors?.projectType)}
            className="w-full rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] px-4 py-3 text-sm text-[#171717] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          >
            {SITE_CONFIG.projectTypes.map((typeOption) => (
              <option key={typeOption} value={typeOption} className="bg-white text-[#171717]">
                {typeOption}
              </option>
            ))}
          </select>
          {fieldErrors?.projectType ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {fieldErrors.projectType}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#3F3F46]"
          >
            Project Details
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            placeholder="Tell me about your website or web app idea, main features, and timeline..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(fieldErrors?.message)}
            aria-describedby={fieldErrors?.message ? "contact-message-error" : undefined}
            className="w-full resize-y rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] px-4 py-3 text-sm text-[#171717] placeholder:text-[#71717A] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          />
          {fieldErrors?.message ? (
            <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-rose-600">
              {fieldErrors.message}
            </p>
          ) : null}
        </div>

        {/* Status Feedback (Honest API response — never faked) */}
        {status ? (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-xl border p-4 text-sm ${
              status.ok
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : status.code === "EMAIL_NOT_CONFIGURED"
                  ? "border-amber-200 bg-amber-50 text-amber-900"
                  : "border-rose-200 bg-rose-50 text-rose-900"
            }`}
          >
            <div className="flex items-start gap-2.5">
              {status.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    status.code === "EMAIL_NOT_CONFIGURED"
                      ? "text-amber-600"
                      : "text-rose-600"
                  }`}
                />
              )}
              <div className="space-y-2.5">
                <p className="leading-relaxed">{status.message}</p>
                {!status.ok &&
                (status.code === "EMAIL_NOT_CONFIGURED" ||
                  status.code === "DELIVERY_FAILED") ? (
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <a
                      href={fallbacks.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send Pre-filled via WhatsApp</span>
                    </a>
                    <a
                      href={fallbacks.mailtoUrl}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                      <span>Open Pre-filled Email</span>
                    </a>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.55)] transition-all duration-200 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Message</span>
              </>
            )}
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] px-4 py-3 text-xs font-semibold text-[#171717] transition-colors hover:border-[#2563EB]/50 hover:bg-[#EFF6FF] hover:text-[#2563EB] sm:flex-initial"
            >
              <MessageCircle className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={SITE_CONFIG.contact.mailto}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] px-4 py-3 text-xs font-semibold text-[#171717] transition-colors hover:border-[#2563EB]/50 hover:bg-[#EFF6FF] hover:text-[#2563EB] sm:flex-initial"
            >
              <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </form>
    </div>
  );
}
