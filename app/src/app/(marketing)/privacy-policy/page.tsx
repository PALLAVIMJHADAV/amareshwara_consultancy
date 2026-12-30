import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.brand.name} collects, uses, and protects callback inquiry details submitted through this website.`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-ledger-grid border-b-[3px] border-gold text-white">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-gold-bright uppercase">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Legal &amp; Governance
          </p>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-200">
            Last updated: December 2026 &middot; {SITE.brand.name}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-8 rounded-2xl border border-border-subtle bg-surface p-6 text-sm leading-relaxed text-ink shadow-[var(--shadow-card)] sm:p-10 sm:text-[15px]">
          <section>
            <h2 className="text-lg font-bold text-navy">
              1. Information We Collect
            </h2>
            <p className="mt-2 text-ink-muted">
              When you submit the callback request form on our website, we
              collect only the information you choose to provide: your{" "}
              <strong className="text-ink">full name</strong>,{" "}
              <strong className="text-ink">10-digit mobile number</strong>,{" "}
              <strong className="text-ink">selected service category</strong>,
              and any optional <strong className="text-ink">notes</strong>. We
              do not create user accounts, collect online payments, or request
              PAN, Aadhaar, or financial document uploads through this website.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-navy">
              2. How We Use Your Information
            </h2>
            <p className="mt-2 text-ink-muted">
              Your callback details are transmitted securely via email to{" "}
              {SITE.brand.founder}&apos;s advisory team strictly to respond to
              your inquiry, explain service requirements, and schedule a
              consultation. We do not sell, rent, or share your contact
              information with unrelated third-party marketers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-navy">
              3. Data Storage &amp; Third-Party Services
            </h2>
            <p className="mt-2 text-ink-muted">
              This website does not store form submissions in a website
              database. Inquiry emails are delivered using our transactional
              email processor (Resend) directly to our official inbox. If you
              click external links such as WhatsApp or Google Maps, their
              respective privacy policies apply.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-navy">
              4. Security &amp; Spam Protection
            </h2>
            <p className="mt-2 text-ink-muted">
              Form inputs are validated server-side and protected against
              automated spam submissions using an invisible honeypot field and
              strict HTTP security headers (including HTTPS transport enforcement
              in production).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-navy">
              5. Your Rights &amp; Data Requests (India DPDP Act)
            </h2>
            <p className="mt-2 text-ink-muted">
              You may request correction or deletion of your inquiry details
              from our inbox at any time by contacting us directly at{" "}
              <a
                href={SITE.contact.emailHref}
                className="font-semibold text-navy underline underline-offset-4 hover:text-gold-ink"
              >
                {SITE.contact.email}
              </a>{" "}
              or calling{" "}
              <a
                href={SITE.contact.phoneHref}
                className="font-semibold text-navy underline underline-offset-4 hover:text-gold-ink"
              >
                {SITE.contact.phoneDisplay}
              </a>
              .
            </p>
          </section>

          <section className="rounded-xl border border-gold/40 bg-gold-soft/60 p-4 text-xs text-ink-muted sm:text-sm">
            <strong className="text-navy">Launch note:</strong> Review this
            policy with your business advisor/legal counsel before adding
            analytics cookies, payment gateways, or document-upload portals in
            future phases.
          </section>

          <div className="border-t border-border-subtle pt-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-gold-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Contact
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
