import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/data/site";
import { FounderAvatar } from "@/components/shared/FounderAvatar";
import { CtaBand } from "@/components/shared/CtaBand";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Vishwanatha A — Chartered Tax Practitioner & Authorized Income Tax and GST Practitioner at Amareshwara Consultancy & Services, MCC B Block, Davanagere.",
};

export default function AboutPage() {
  return (
    <>
      <section
        data-testid="page-hero"
        className="border-b-2 border-gold bg-navy text-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.12em] text-gold-bright uppercase">
            About the Firm
          </p>
          <h1 className="mt-2.5 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {SITE.about.headline}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200">
            {SITE.about.lead}
          </p>
        </div>
      </section>

      {/* Founder Profile & Story */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <aside className="rounded-lg border border-border-subtle bg-surface p-6 lg:col-span-4">
            <div className="flex items-center gap-4">
              <FounderAvatar size="lg" />
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-navy">
                  {SITE.brand.founder}
                </h2>
                <p className="text-xs font-semibold text-gold-ink">
                  {SITE.brand.founderRole}
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {SITE.brand.founderSubtitle}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-border-subtle pt-5 text-sm text-ink-muted">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
                <span>
                  {SITE.contact.address.line1}, {SITE.contact.address.line2},{" "}
                  {SITE.contact.address.cityStatePin}
                </span>
              </p>
              <a
                href={SITE.contact.phoneHref}
                className="flex items-center gap-2 hover:text-navy"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
                {SITE.contact.phoneDisplay}
              </a>
              <a
                href={SITE.contact.emailHref}
                className="flex items-center gap-2 break-all hover:text-navy"
              >
                <Mail className="h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
                {SITE.contact.email}
              </a>
            </div>

            <Link
              href="/contact"
              className="mt-6 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-hover"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </aside>

          <div className="lg:col-span-8">
            <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {SITE.brand.tagline}
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-ink">
              {SITE.about.biography.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 border-y border-border-subtle py-6 sm:grid-cols-4">
              {SITE.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-xl font-extrabold text-navy tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8-Point "Why Choose Us?" */}
      <section className="border-y border-border-subtle bg-surface py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-gold-ink uppercase">
              Why Choose Us?
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Eight Reasons Clients Stay With ACS
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {SITE.about.whyChooseUs.map((item) => (
              <div key={item.title} className="border-l-2 border-gold pl-4">
                <h3 className="text-base font-bold text-navy">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialist In, Documents We Handle & Client Benefits */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-gold-ink uppercase">
              Core Domains
            </p>
            <h2 className="mt-1.5 border-b border-border-strong pb-3 text-xl font-bold text-navy">
              Specialist In
            </h2>
            <ul className="mt-2 divide-y divide-border-subtle">
              {SITE.about.specialistIn.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 py-3 text-sm leading-relaxed text-ink"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-emerald"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-gold-ink uppercase">
              Paperwork &amp; Filings
            </p>
            <h2 className="mt-1.5 border-b border-border-strong pb-3 text-xl font-bold text-navy">
              Documents We Handle
            </h2>
            <ul className="mt-2 divide-y divide-border-subtle">
              {SITE.about.documentsWeHandle.map((doc) => (
                <li
                  key={doc}
                  className="flex items-start gap-2.5 py-3 text-sm leading-relaxed text-ink"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-emerald"
                    aria-hidden="true"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-gold-ink uppercase">
              Outcomes
            </p>
            <h2 className="mt-1.5 border-b border-border-strong pb-3 text-xl font-bold text-navy">
              Client Benefits
            </h2>
            <div className="mt-2 divide-y divide-border-subtle">
              {SITE.about.clientBenefits.map((benefit) => (
                <div key={benefit.title} className="py-3">
                  <h3 className="text-sm font-bold text-navy">
                    {benefit.title}
                  </h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
