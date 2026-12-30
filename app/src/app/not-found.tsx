import Link from "next/link";
import { ArrowLeft, Compass, Phone } from "lucide-react";
import { SITE } from "@/lib/data/site";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-4xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
      <div className="partner-card-surface relative w-full overflow-hidden rounded-2xl border border-gold/45 px-6 py-12 text-white shadow-[var(--shadow-navy-lg)] sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="gold-rule absolute inset-x-0 top-0 h-[3px]"
        />
        <span
          className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/60 bg-navy text-gold-bright"
          aria-hidden="true"
        >
          <Compass className="h-7 w-7" />
        </span>

        <p className="mt-5 text-xs font-bold tracking-[0.16em] text-gold-bright uppercase">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-200 sm:text-base">
          The page you are looking for may have moved or is no longer available.
          Return to the homepage or explore our advisory services below.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-gold-bright"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-gold-bright hover:bg-white/10"
          >
            Explore Services
          </Link>
          <a
            href={SITE.contact.phoneHref}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-gold-bright hover:text-gold-bright"
          >
            <Phone className="h-4 w-4 text-gold-bright" aria-hidden="true" />
            {SITE.contact.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
