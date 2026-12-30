import "dotenv/config";
import express from "express";
import cors from "cors";
import { Resend } from "resend";
import { z } from "zod";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:3000")
  .split(",")
  .map((o) => o.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.disable("x-powered-by");
app.use(express.json({ limit: "64kb" }));
app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin/non-browser checks (e.g. curl / Render health probe)
      if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ""))) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

// Basic security headers on API responses
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  service: z.string().trim().min(2, "Please select a service"),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be under 1000 characters")
    .optional()
    .default(""),
  website: z.string().optional().default(""),
});

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "amareshwara-api" });
});

app.post("/api/contact", async (req, res) => {
  const raw = {
    name: String(req.body?.name ?? ""),
    phone: String(req.body?.phone ?? ""),
    service: String(req.body?.service ?? ""),
    message: String(req.body?.message ?? ""),
    website: String(req.body?.website ?? ""),
  };

  // 1. Silent honeypot drop
  if (raw.website.trim() !== "") {
    return res.json({ ok: true });
  }

  // 2. Server-side Zod validation
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      error:
        parsed.error.issues[0]?.message ??
        "Please check your details and try again.",
    });
  }

  const { name, phone, service, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "vishwanatha824@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "ACS Website <onboarding@resend.dev>";

  if (!apiKey) {
    console.error("[POST /api/contact] Missing RESEND_API_KEY.");
    return res.status(500).json({
      ok: false,
      error: "Unable to send your request right now. Please call us directly.",
    });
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
        <div style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; color: #1e293b; max-width: 560px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;">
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
            <p style="margin: 0; font-size: 12px; color: #64748b;">Received ${escapeHtml(receivedAt)} IST via ACS Website.</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("[POST /api/contact] Resend error:", error.message);
      return res.status(502).json({
        ok: false,
        error: "Unable to send your request right now. Please call us directly.",
      });
    }

    return res.json({ ok: true });
  } catch (err) {
    console.error(
      "[POST /api/contact] Unexpected error:",
      err instanceof Error ? err.message : "unknown"
    );
    return res.status(500).json({
      ok: false,
      error: "Unable to send your request right now. Please call us directly.",
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`ACS API listening on port ${PORT}`);
});
