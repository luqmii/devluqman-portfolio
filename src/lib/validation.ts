import { SITE_CONFIG } from "@/data/site";
import type { ContactPayload } from "@/types";

export interface ValidationResult {
  valid: boolean;
  data?: ContactPayload;
  fieldErrors?: Partial<Record<"name" | "email" | "projectType" | "message", string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactInput(input: unknown): ValidationResult {
  if (!input || typeof input !== "object") {
    return {
      valid: false,
      fieldErrors: { message: "Invalid request payload." },
    };
  }

  const raw = input as Record<string, unknown>;
  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const projectType = typeof raw.projectType === "string" ? raw.projectType.trim() : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";
  const website = typeof raw.website === "string" ? raw.website.trim() : "";

  const fieldErrors: Partial<Record<"name" | "email" | "projectType" | "message", string>> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your name (at least 2 characters).";
  } else if (name.length > 100) {
    fieldErrors.name = "Name must be 100 characters or fewer.";
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 160) {
    fieldErrors.email = "Please provide a valid email address.";
  }

  if (!projectType || projectType.length > 120) {
    fieldErrors.projectType = "Please select a project type.";
  }

  if (message.length < 10) {
    fieldErrors.message = "Please share a few details about your project (at least 10 characters).";
  } else if (message.length > 4000) {
    fieldErrors.message = "Message must be 4000 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { valid: false, fieldErrors };
  }

  return {
    valid: true,
    data: { name, email, projectType, message, website },
  };
}

export function buildInquiryFallbacks(payload: {
  name: string;
  email: string;
  projectType: string;
  message: string;
}) {
  const subject = encodeURIComponent(
    `[DevLuqman Inquiry] ${payload.projectType || "Project Inquiry"} — ${payload.name || "Client"}`
  );
  const bodyLines = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Project Type: ${payload.projectType}`,
    "",
    "Project Details:",
    payload.message,
  ];
  const bodyText = bodyLines.join("\n");

  return {
    mailtoUrl: `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${encodeURIComponent(bodyText)}`,
    whatsappUrl: `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
      `Hi Muhammad Luqman, I'm reaching out from your DevLuqman portfolio.\n\n${bodyText}`
    )}`,
  };
}
