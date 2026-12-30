import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Scale } from "lucide-react";
import { SITE } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `General advisory disclaimer for ${SITE.brand.name} (${SITE.brand.shortName}).`,
};

export default function DisclaimerPage() {
  return (
    <>
      <section className="bg-ledger-grid border-b-[3px] border-gold text-white">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-gold-bright uppercase">
            <Scale className="h-4 w-4" aria-hidden="true" />
            Legal &amp; Governance
          </p>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Disclaimer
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
              1. Informational Purpose Only
            </h2>
            <p className="mt-2 text-ink-muted">
              The information published on this website by {SITE.brand.name} (
              {SITE.brand.shortName}) is provided for general informational
              purposes only. It does not constitute formal tax, accounting,
              financial, insurance, or legal advice, nor does viewing this site
              or submitting a callback request create a formal client-advisor
              engagement.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-navy">
              2. Regulatory &amp; Filing Changes
            </h2>
            <p className="mt-2 text-ink-muted">
              Income Tax laws, GST rules, banking eligibility norms, insurance
              regulations, and registration procedures in India change
              periodically. Final applicability, document checklists, fees, and
              timelines are confirmed during a direct consultation based on your
              specific facts and current statutory notifications.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-navy">
              3. Third-Party Approvals &amp; Outcomes
            </h2>
            <p className="mt-2 text-ink-muted">
              Loan approvals, interest rates, insurance underwriting decisions,
              tax refunds, and government registration timelines are determined
              solely by the respective banks, NBFCs, insurers, and statutory
              authorities. {SITE.brand.shortName} assists with accurate
              documentation, submission, and follow-through.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-navy">
              4. External Links
            </h2>
            <p className="mt-2 text-ink-muted">
              Links to external platforms such as WhatsApp and Google Maps are
              provided purely for visitor convenience. {SITE.brand.shortName}{" "}
              is not responsible for the availability or content of third-party
              websites.
            </p>
          </section>

          <div className="border-t border-border-subtle pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-gold-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
