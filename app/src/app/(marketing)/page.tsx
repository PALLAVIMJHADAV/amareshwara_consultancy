import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/data/site";
import { FounderAvatar } from "@/components/shared/FounderAvatar";
import { CtaBand } from "@/components/shared/CtaBand";

export const metadata: Metadata = {
  title: `${SITE.brand.name} — Chartered Tax, GST, Legal & Finance in Davanagere`,
  description:
    "Vishwanatha A — Chartered Tax Practitioner & Authorized Income Tax and GST Practitioner in MCC B Block, Davanagere. Income Tax, GST, Accounting, Loans, Insurance & Legal services.",
};

export default function HomePage() {
  return (
    <>
      {/* Editorial Solid Navy Hero */}
      <section
        data-testid="home-hero"
        className="border-b-2 border-gold bg-navy text-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left headline */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-gold-bright uppercase">
                {SITE.hero.kicker}
              </p>

              <h1 className="mt-3 text-3xl leading-[1.16] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[50px]">
                {SITE.hero.headline}
              </h1>

              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-200 sm:text-base">
                {SITE.hero.subheadline}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-gold px-6 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-gold-bright"
                >
                  {SITE.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-gold-bright hover:text-gold-bright"
                >
                  {SITE.hero.secondaryCta}
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-sm text-slate-200">
                <a
                  href={SITE.contact.phoneHref}
                  className="inline-flex items-center gap-2 font-medium hover:text-gold-bright"
                >
                  <Phone className="h-4 w-4 text-gold-bright" aria-hidden="true" />
                  {SITE.contact.phoneDisplay}
                </a>
                <a
                  href={SITE.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium hover:text-gold-bright"
                >
                  <MessageCircle
                    className="h-4 w-4 text-emerald-400"
                    aria-hidden="true"
                  />
                  WhatsApp Office
                </a>
              </div>
            </div>

            {/* Right Firm Identity & Practitioner Panel */}
            <aside className="rounded-lg border border-gold/45 bg-navy-hover p-6 sm:p-7 lg:col-span-5">
              <div className="flex items-center gap-4 border-b border-white/12 pb-5">
                <FounderAvatar size="lg" />
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-white">
                    {SITE.brand.founder}
                  </h2>
                  <p className="mt-0.5 text-sm font-semibold text-gold-bright">
                    {SITE.brand.founderRole}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    {SITE.brand.founderSubtitle}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm font-medium text-white italic">
                &ldquo;{SITE.brand.motto}&rdquo;
              </p>

              <div className="mt-5 space-y-2 border-t border-white/12 pt-4 text-xs text-slate-200 sm:text-sm">
                <p className="flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
                    aria-hidden="true"
                  />
                  <span>
                    {SITE.contact.address.line1}, {SITE.contact.address.line2},{" "}
                    {SITE.contact.address.cityStatePin}
                  </span>
                </p>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-300">
                    Mon–Sat &middot; 9:30 AM – 7:00 PM
                  </span>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-gold-bright hover:text-white"
                  >
                    Full profile
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Flat Hairline 4-Stat Strip */}
      <section
        aria-label="Firm credentials"
        className="border-b border-border-subtle bg-surface"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-border-subtle px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
          {SITE.stats.map((stat) => (
            <div key={stat.label} className="py-6 pr-4 lg:px-6 lg:first:pl-0">
              <p className="text-2xl font-extrabold tracking-tight text-navy tabular-nums sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">{stat.label}</p>
              <p className="mt-0.5 text-xs leading-snug text-ink-muted">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Ruled Services Directory */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-border-strong pb-5 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-gold-ink uppercase">
              Complete Solutions Under One Roof
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Our Services
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4 hover:text-gold-ink"
          >
            Open full service guide
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-12">
          {SITE.services.map((service, idx) => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              data-testid={`service-card-${service.id}`}
              className="group flex flex-col justify-between border-b border-border-subtle py-6 transition-colors hover:bg-surface/60 md:px-2"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs font-bold tracking-wider text-gold-ink tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy group-hover:text-gold-ink">
                    Details
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <h3 className="mt-1.5 text-lg font-bold tracking-tight text-navy">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {service.summary}
                </p>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Who we help: {service.whoWeHelp.join(" · ")}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="border-y border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.12em] text-gold-ink uppercase">
                Sectors
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-navy">
                Industries We Serve
              </h2>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-medium text-ink lg:col-span-8">
              {SITE.about.industriesWeServe.map((industry) => (
                <li key={industry} className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                  {industry}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Plain 5-Step Professional Process */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.12em] text-gold-ink uppercase">
            How We Work
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Our Professional Process
          </h2>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-6 border-t border-border-strong pt-8 sm:grid-cols-2 lg:grid-cols-5">
          {SITE.process.map((item) => (
            <li key={item.step} className="flex flex-col">
              <span className="text-xs font-bold tracking-wider text-gold-ink tabular-nums">
                STEP {item.step}
              </span>
              <h3 className="mt-2 text-base font-bold text-navy">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand />
    </>
  );
}
