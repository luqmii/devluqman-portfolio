import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/data/site";
import type { ContactPayload } from "@/types";

export type MailSendResult =
  | { sent: true; provider: "resend" | "smtp" }
  | { sent: false; reason: "NOT_CONFIGURED" | "PROVIDER_ERROR"; detail?: string };

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailContent(payload: ContactPayload) {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeType = escapeHtml(payload.projectType);
  const safeMessage = escapeHtml(payload.message).replaceAll("\n", "<br />");

  const subject = `New Portfolio Inquiry: ${payload.projectType} (${payload.name})`;
  const text = [
    `New contact inquiry via DevLuqman Portfolio`,
    ``,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Project Type: ${payload.projectType}`,
    ``,
    `Message:`,
    payload.message,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#080A0D; color:#F8FAFC; padding:24px; border-radius:12px;">
      <div style="max-width:560px; margin:0 auto; background:#11151B; border:1px solid rgba(245,185,27,0.28); border-radius:12px; padding:24px;">
        <p style="margin:0 0 8px; font-size:12px; text-transform:uppercase; letter-spacing:0.12em; color:#F5B91B;">DevLuqman Portfolio Inquiry</p>
        <h2 style="margin:0 0 20px; font-size:20px; color:#F8FAFC;">${safeType}</h2>
        <table style="width:100%; border-collapse:collapse; margin-bottom:20px;">
          <tr>
            <td style="padding:8px 0; color:#A1A1AA; font-size:14px; width:120px;">From:</td>
            <td style="padding:8px 0; color:#F8FAFC; font-size:14px; font-weight:600;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#A1A1AA; font-size:14px;">Reply Email:</td>
            <td style="padding:8px 0; color:#F5B91B; font-size:14px;">${safeEmail}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#A1A1AA; font-size:14px;">Project Type:</td>
            <td style="padding:8px 0; color:#F8FAFC; font-size:14px;">${safeType}</td>
          </tr>
        </table>
        <div style="padding:16px; background:#080A0D; border:1px solid rgba(255,255,255,0.08); border-radius:8px; color:#E4E4E7; font-size:14px; line-height:1.6;">
          ${safeMessage}
        </div>
      </div>
    </div>
  `;

  return { subject, text, html };
}

export function isEmailDeliveryConfigured(): boolean {
  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());
  const hasSmtp = Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );
  return hasResend || hasSmtp;
}

export async function sendContactEmail(payload: ContactPayload): Promise<MailSendResult> {
  const recipient = process.env.CONTACT_TO_EMAIL?.trim() || SITE_CONFIG.contact.email;
  const { subject, text, html } = buildEmailContent(payload);

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    try {
      const fromEmail =
        process.env.RESEND_FROM_EMAIL?.trim() || "DevLuqman Portfolio <onboarding@resend.dev>";

      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipient],
          reply_to: payload.email,
          subject,
          text,
          html,
        }),
      });

      if (!response.ok) {
        const errBody = await response.text();
        return {
          sent: false,
          reason: "PROVIDER_ERROR",
          detail: `Resend responded with status ${response.status}: ${errBody}`,
        };
      }

      return { sent: true, provider: "resend" };
    } catch (error) {
      return {
        sent: false,
        reason: "PROVIDER_ERROR",
        detail: error instanceof Error ? error.message : "Unknown Resend error",
      };
    }
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const smtpPort = Number(process.env.SMTP_PORT || "465");
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const fromAddress = process.env.SMTP_FROM?.trim() || smtpUser;

      await transporter.sendMail({
        from: `"DevLuqman Portfolio" <${fromAddress}>`,
        to: recipient,
        replyTo: `"${payload.name.replaceAll('"', "")}" <${payload.email}>`,
        subject,
        text,
        html,
      });

      return { sent: true, provider: "smtp" };
    } catch (error) {
      return {
        sent: false,
        reason: "PROVIDER_ERROR",
        detail: error instanceof Error ? error.message : "Unknown SMTP error",
      };
    }
  }

  return { sent: false, reason: "NOT_CONFIGURED" };
}
