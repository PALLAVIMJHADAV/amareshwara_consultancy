"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Phone,
  Send,
} from "lucide-react";
import { submitContact } from "@/actions/contact";
import { SITE } from "@/lib/data/site";
import { contactSchema } from "@/lib/schemas/contact";
import { PRECISION_EASE } from "@/components/ui/MotionPrimitives";

type FormStatus = "idle" | "loading" | "success" | "error";

const SERVICE_OPTIONS = [
  ...SITE.services.map((service) => service.shortTitle),
  "General Consultation",
];

function ServicePreselector({
  onSelect,
}: {
  onSelect: (service: string) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const requested = searchParams.get("service");
    if (!requested) return;
    const match = SERVICE_OPTIONS.find(
      (opt) => opt.toLowerCase() === requested.toLowerCase()
    );
    if (match) {
      onSelect(match);
    }
  }, [searchParams, onSelect]);

  return null;
}

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    setErrorMsg("");

    // Client-side Zod validation mirroring server schema (skips honeypot check so bots hit server silently)
    if (website.trim() === "") {
      const clientCheck = contactSchema.safeParse({
        name,
        phone,
        service,
        message,
        website,
      });
      if (!clientCheck.success) {
        setStatus("error");
        setErrorMsg(
          clientCheck.error.issues[0]?.message ??
            "Please check your details and try again."
        );
        return;
      }
    }

    setStatus("loading");

    const formData = new FormData(event.currentTarget);
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

    try {
      let result: { ok: boolean; error?: string };

      if (apiBaseUrl) {
        const res = await fetch(`${apiBaseUrl}/api/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: String(formData.get("name") ?? ""),
            phone: String(formData.get("phone") ?? ""),
            service: String(formData.get("service") ?? ""),
            message: String(formData.get("message") ?? ""),
            website: String(formData.get("website") ?? ""),
          }),
        });
        result = await res.json();
      } else {
        result = await submitContact(formData);
      }

      if (result.ok) {
        setStatus("success");
        setName("");
        setPhone("");
        setMessage("");
        setWebsite("");
      } else {
        setStatus("error");
        setErrorMsg(
          result.error ??
            "Unable to send your request right now. Please call us directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg(
        "Unable to send your request right now. Please call us directly."
      );
    }
  }

  return (
    <div className="rounded-lg border border-border-subtle bg-surface p-6 sm:p-8">
      <Suspense fallback={null}>
        <ServicePreselector onSelect={setService} />
      </Suspense>

      <div className="mb-6 border-b border-border-subtle pb-4">
        <h2 className="text-xl font-bold tracking-tight text-navy sm:text-2xl">
          Request a Callback
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Enter your details and we will call you back during office hours.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="contact-success"
            data-testid="contact-success"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: PRECISION_EASE }}
            className="rounded-xl border border-emerald/40 bg-emerald-soft p-6 text-left"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-6 w-6 shrink-0 text-emerald"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-base font-bold text-emerald-dark">
                  Callback Request Received
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  Thank you for reaching out to Amareshwara Consultancy &amp;
                  Services. Vishwanatha A&apos;s team will contact you shortly.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setErrorMsg("");
                    }}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-hover"
                  >
                    Send Another Request
                  </button>
                  <a
                    href={SITE.contact.phoneHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-emerald-dark underline underline-offset-4 hover:text-navy"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Urgent? Call {SITE.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="contact-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
            data-testid="contact-form"
          >
            {/* Honeypot field hidden from human visitors & assistive tech */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-semibold text-navy"
                >
                  Full Name <span className="text-red-700">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="e.g., Ramesh Kulkarni"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={status === "loading"}
                  className="w-full rounded-lg border border-border-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-navy focus:ring-2 focus:ring-gold/40 focus:outline-none disabled:cursor-not-allowed disabled:bg-canvas"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-semibold text-navy"
                >
                  Mobile Number <span className="text-red-700">*</span>
                </label>
                <div className="relative flex">
                  <span className="inline-flex items-center rounded-l-lg border border-r-0 border-border-strong bg-canvas px-3 text-sm font-medium text-ink-muted">
                    +91
                  </span>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    autoComplete="tel-national"
                    placeholder="10-digit mobile"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={status === "loading"}
                    className="w-full rounded-r-lg border border-border-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-navy focus:ring-2 focus:ring-gold/40 focus:outline-none disabled:cursor-not-allowed disabled:bg-canvas"
                  />
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="service"
                className="mb-1.5 block text-sm font-semibold text-navy"
              >
                Service Needed <span className="text-red-700">*</span>
              </label>
              <div className="relative">
                <select
                  id="service"
                  name="service"
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  disabled={status === "loading"}
                  className="w-full appearance-none rounded-lg border border-border-strong bg-surface py-2.5 pr-10 pl-3.5 text-sm text-ink transition-colors focus:border-navy focus:ring-2 focus:ring-gold/40 focus:outline-none disabled:cursor-not-allowed disabled:bg-canvas"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-navy"
                >
                  How Can We Help?{" "}
                  <span className="text-xs font-normal text-ink-muted">
                    (Optional)
                  </span>
                </label>
                <span className="text-xs text-ink-muted">
                  {message.length}/1000
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                rows={4}
                maxLength={1000}
                placeholder="Briefly describe your filing, GST, loan, insurance, or registration query..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={status === "loading"}
                className="w-full resize-y rounded-lg border border-border-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-navy focus:ring-2 focus:ring-gold/40 focus:outline-none disabled:cursor-not-allowed disabled:bg-canvas"
              />
            </div>

            <AnimatePresence>
              {status === "error" && errorMsg && (
                <motion.div
                  data-testid="contact-error"
                  role="alert"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-start gap-2.5 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                    aria-hidden="true"
                  />
                  <span>{errorMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "loading"}
                data-testid="contact-submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-150 hover:bg-navy-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending Request...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 text-gold-bright" aria-hidden="true" />
                    Request a Callback
                  </>
                )}
              </button>
              <p className="text-xs text-ink-muted">
                Confidential handling &middot; No spam calls
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
