import { NextRequest, NextResponse } from "next/server";
import { isEmailDeliveryConfigured, sendContactEmail } from "@/lib/mailer";
import { validateContactInput } from "@/lib/validation";
import type { ContactApiResponse } from "@/types";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const record = rateLimitStore.get(ip);
  if (!record || record.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  record.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    const body: ContactApiResponse = {
      ok: false,
      code: "RATE_LIMITED",
      message: "Too many messages sent in a short window. Please wait a few minutes or contact via WhatsApp.",
    };
    return NextResponse.json(body, { status: 429 });
  }

  let parsedBody: unknown;
  try {
    parsedBody = await req.json();
  } catch {
    const body: ContactApiResponse = {
      ok: false,
      code: "VALIDATION_ERROR",
      message: "Invalid JSON body received.",
    };
    return NextResponse.json(body, { status: 400 });
  }

  const validation = validateContactInput(parsedBody);
  if (!validation.valid || !validation.data) {
    const body: ContactApiResponse = {
      ok: false,
      code: "VALIDATION_ERROR",
      message: "Please check the highlighted fields and try again.",
      fieldErrors: validation.fieldErrors,
    };
    return NextResponse.json(body, { status: 400 });
  }

  // Honeypot spam trap: silently drop automated bots without pretending delivery for real users
  if (validation.data.website && validation.data.website.length > 0) {
    const body: ContactApiResponse = {
      ok: false,
      code: "VALIDATION_ERROR",
      message: "Submission rejected.",
    };
    return NextResponse.json(body, { status: 400 });
  }

  if (!isEmailDeliveryConfigured()) {
    const body: ContactApiResponse = {
      ok: false,
      code: "EMAIL_NOT_CONFIGURED",
      message:
        "Direct server email delivery is not configured yet (RESEND_API_KEY or SMTP credentials are not set). Use the pre-filled Email or WhatsApp buttons below to send your inquiry directly.",
    };
    return NextResponse.json(body, { status: 503 });
  }

  const result = await sendContactEmail(validation.data);

  if (!result.sent) {
    if (result.reason === "NOT_CONFIGURED") {
      const body: ContactApiResponse = {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Email delivery credentials are missing on the server. Please send via the Email or WhatsApp options below.",
      };
      return NextResponse.json(body, { status: 503 });
    }

    console.error("[contact/api] Mail provider delivery error:", result.detail);
    const body: ContactApiResponse = {
      ok: false,
      code: "DELIVERY_FAILED",
      message:
        "Unable to deliver through the email server right now. Please use the pre-filled Email or WhatsApp buttons below.",
    };
    return NextResponse.json(body, { status: 502 });
  }

  const body: ContactApiResponse = {
    ok: true,
    code: "SENT",
    provider: result.provider,
    message: "Message sent successfully! Muhammad Luqman will get back to you soon.",
  };
  return NextResponse.json(body, { status: 200 });
}

export async function GET() {
  return NextResponse.json({
    configured: isEmailDeliveryConfigured(),
    supportedProviders: ["resend", "smtp"],
  });
}
