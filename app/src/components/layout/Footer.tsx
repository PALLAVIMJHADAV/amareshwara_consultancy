import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/data/site";
import { BrandMark } from "./BrandMark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-gold/70 bg-navy text-slate-200">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-24 sm:px-6 sm:pb-20 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <BrandMark variant="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {SITE.brand.tagline}. Led by {SITE.brand.founder}, helping
              individuals, families, SMEs, and NRIs in {SITE.brand.locationBadge}{" "}
              stay compliant and financially prepared.
            </p>
            <a
              href={SITE.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-dark px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold tracking-[0.14em] text-gold-bright uppercase">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-gold-bright"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-[0.14em] text-gold-bright uppercase">
              Core Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE.services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-slate-300 transition-colors hover:text-gold-bright"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-[0.14em] text-gold-bright uppercase">
              Direct Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <a
                  href={SITE.contact.phoneHref}
                  className="flex items-start gap-2.5 transition-colors hover:text-gold-bright"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>{SITE.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.contact.emailHref}
                  className="flex items-start gap-2.5 break-all transition-colors hover:text-gold-bright"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>{SITE.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>
                  {SITE.contact.address.line1}, {SITE.contact.address.line2},{" "}
                  {SITE.contact.address.cityStatePin}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {SITE.brand.copyright}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-gold-bright"
            >
              Privacy Policy
            </Link>
            <Link
              href="/disclaimer"
              className="transition-colors hover:text-gold-bright"
            >
              Disclaimer
            </Link>
            <span className="hidden text-white/25 sm:inline" aria-hidden="true">
              &middot;
            </span>
            <span>{SITE.brand.locationBadge}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
