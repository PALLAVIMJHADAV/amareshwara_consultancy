import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/data/site";

export function CtaBand({
  headline = SITE.ctaBand.headline,
  description = SITE.ctaBand.description,
}: {
  headline?: string;
  description?: string;
}) {
  return (
    <section className="border-t border-border-subtle bg-navy text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-14">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[26px]">
            {headline}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
            {description}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:shrink-0">
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-gold-bright"
          >
            {SITE.ctaBand.primaryCta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={SITE.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-emerald-dark px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={SITE.contact.phoneHref}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-gold-bright hover:text-gold-bright"
          >
            <Phone className="h-4 w-4 text-gold-bright" aria-hidden="true" />
            {SITE.contact.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
