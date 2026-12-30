"use server";

import { Resend } from "resend";
import { contactSchema } from "@/lib/schemas/contact";

export type ContactActionResult = {
  ok: boolean;
  error?: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function submitContact(
  formData: FormData
): Promise<ContactActionResult> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    service: String(formData.get("service") ?? ""),
    message: String(formData.get("message") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  // 1. Honeypot check: silently succeed without calling Resend for bots.
  if (raw.website.trim() !== "") {
    return { ok: true };
  }

  // 2. Server-side Zod validation.
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return {
      ok: false,
      error: firstIssue?.message ?? "Please check your details and try again.",
    };
  }

  const { name, phone, service, message } = parsed.data;

  // 3. Verify server-only Resend configuration.
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "vishwanatha824@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    "ACS Website <onboarding@resend.dev>";

  if (!apiKey) {
    console.error("[submitContact] Missing RESEND_API_KEY environment variable.");
    return {
      ok: false,
      error: "Unable to send your request right now. Please call us directly.",
    };
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(name);
  const safePhone = escapeHtml(phone);
  const safeService = escapeHtml(service);
  const safeMessage = escapeHtml(message || "No additional notes provided.");
  const receivedAt = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `New Callback Request: ${service} — ${name}`,
      text: [
        "New Callback Request — Amareshwara Consultancy & Services",
        `Name: ${name}`,
        `Mobile: +91 ${phone}`,
        `Service: ${service}`,
        `Message: ${message || "No additional notes provided."}`,
        `Received: ${receivedAt} IST`,
      ].join("\n"),
      html: `
        <div style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; color: #1e293b; max-width: 560px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
          <div style="background-color: #0a224e; padding: 20px 24px; border-bottom: 3px solid #d4af37;">
            <h1 style="margin: 0; font-size: 18px; color: #ffffff;">New Callback Request</h1>
            <p style="margin: 4px 0 0; font-size: 13px; color: #f3c623;">Amareshwara Consultancy &amp; Services</p>
          </div>
          <div style="padding: 24px; background-color: #ffffff;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; color: #475569; width: 110px;"><strong>Name</strong></td>
                <td style="padding: 8px 0; color: #0a224e;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #475569;"><strong>Mobile</strong></td>
                <td style="padding: 8px 0; color: #0a224e;"><a href="tel:+91${safePhone}" style="color: #0a224e; text-decoration: none;">+91 ${safePhone}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #475569;"><strong>Service</strong></td>
                <td style="padding: 8px 0; color: #0a224e;">${safeService}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #475569; vertical-align: top;"><strong>Notes</strong></td>
                <td style="padding: 8px 0; color: #1e293b; white-space: pre-wrap;">${safeMessage}</td>
              </tr>
            </table>
            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0 12px;" />
            <p style="margin: 0; font-size: 12px; color: #64748b;">Received ${escapeHtml(receivedAt)} IST via ACS Website Phase 1.</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("[submitContact] Resend API returned error:", error.message);
      return {
        ok: false,
        error: "Unable to send your request right now. Please call us directly.",
      };
    }

    return { ok: true };
  } catch (err) {
    console.error(
      "[submitContact] Unexpected error:",
      err instanceof Error ? err.message : "unknown"
    );
    return {
      ok: false,
      error: "Unable to send your request right now. Please call us directly.",
    };
  }
}
