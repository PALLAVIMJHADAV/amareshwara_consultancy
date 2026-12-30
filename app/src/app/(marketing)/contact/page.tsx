import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/data/site";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Amareshwara Consultancy & Services in Davanagere. Call +91 89711 80337, chat on WhatsApp, email vishwanatha824@gmail.com, or request a callback.",
};

export default function ContactPage() {
  return (
    <>
      <section
        data-testid="page-hero"
        className="border-b-2 border-gold bg-navy text-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.12em] text-gold-bright uppercase">
            Office &amp; Inquiries
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Contact Our Davanagere Office
          </h1>
          <p className="mt-2.5 max-w-2xl text-base text-slate-200">
            Call directly, message on WhatsApp, or submit the callback form to
            speak with {SITE.brand.founder}&apos;s team.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Callback Form first on mobile */}
          <div className="order-1 space-y-6 lg:order-2 lg:col-span-7">
            <ContactForm />

            <div className="border-t border-border-subtle pt-5">
              <h2 className="text-xs font-bold tracking-[0.12em] text-navy uppercase">
                After You Submit
              </h2>
              <ol className="mt-3 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
                <li>
                  <span className="font-bold text-gold-ink">1. Received</span>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Sent directly to {SITE.brand.founder}&apos;s inbox.
                  </p>
                </li>
                <li>
                  <span className="font-bold text-gold-ink">2. Reviewed</span>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    We note the documents needed for your query.
                  </p>
                </li>
                <li>
                  <span className="font-bold text-gold-ink">3. Callback</span>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Returned during office hours (Mon–Sat).
                  </p>
                </li>
              </ol>
            </div>
          </div>

          {/* Single clean contact directory panel */}
          <aside className="order-2 rounded-lg border border-border-subtle bg-surface lg:order-1 lg:col-span-5">
            <div className="divide-y divide-border-subtle">
              <a
                href={SITE.contact.phoneHref}
                className="flex items-start gap-3.5 px-6 py-5 transition-colors hover:bg-canvas"
              >
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
                    Phone
                  </p>
                  <p className="mt-0.5 text-base font-bold text-navy">
                    {SITE.contact.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={SITE.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 px-6 py-5 transition-colors hover:bg-canvas"
              >
                <MessageCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-dark"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
                    WhatsApp
                  </p>
                  <p className="mt-0.5 text-base font-bold text-emerald-dark">
                    Message on WhatsApp
                  </p>
                </div>
              </a>

              <a
                href={SITE.contact.emailHref}
                className="flex items-start gap-3.5 px-6 py-5 transition-colors hover:bg-canvas"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm font-bold break-all text-navy">
                    {SITE.contact.email}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 px-6 py-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
                    Office Address
                  </p>
                  <p className="mt-1 text-sm font-semibold text-navy">
                    {SITE.contact.address.line1}
                  </p>
                  <p className="text-sm text-ink-muted">
                    {SITE.contact.address.line2}
                  </p>
                  <p className="text-sm text-ink-muted">
                    {SITE.contact.address.cityStatePin}, {SITE.contact.address.country}
                  </p>
                  <a
                    href={SITE.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy underline underline-offset-4 hover:text-gold-ink"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 px-6 py-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" aria-hidden="true" />
                <div className="w-full">
                  <p className="text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
                    Office Hours
                  </p>
                  <dl className="mt-1.5 space-y-1 text-sm">
                    {SITE.contact.hours.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-4"
                      >
                        <dt className="text-ink-muted">{row.label}</dt>
                        <dd className="font-semibold text-navy">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
