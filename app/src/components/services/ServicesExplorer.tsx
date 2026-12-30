"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { SITE, type ServiceId } from "@/lib/data/site";

export function ServicesExplorer() {
  const [activeId, setActiveId] = useState<ServiceId>(SITE.services[0].id);
  const panelTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "") as ServiceId;
      if (hash && SITE.services.some((s) => s.id === hash)) {
        setActiveId(hash);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const selectService = (id: ServiceId, scrollToPanel = false) => {
    setActiveId(id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
    if (scrollToPanel && panelTopRef.current) {
      panelTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeIndex = SITE.services.findIndex((s) => s.id === activeId);
  const service = SITE.services[activeIndex] ?? SITE.services[0];
  const prevService = activeIndex > 0 ? SITE.services[activeIndex - 1] : null;
  const nextService =
    activeIndex < SITE.services.length - 1
      ? SITE.services[activeIndex + 1]
      : null;

  return (
    <>
      {/* Clean Underline Tab Bar */}
      <div className="sticky top-[72px] z-30 border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Service categories"
            className="no-scrollbar flex gap-1 overflow-x-auto sm:gap-2"
          >
            {SITE.services.map((item) => {
              const active = item.id === service.id;
              return (
                <button
                  key={item.id}
                  id={`tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={item.id}
                  data-testid={`service-tab-${item.id}`}
                  onClick={() => selectService(item.id, false)}
                  className={`shrink-0 cursor-pointer border-b-2 px-3 py-3.5 text-xs font-semibold whitespace-nowrap transition-colors sm:px-4 sm:text-sm ${
                    active
                      ? "border-navy text-navy"
                      : "border-transparent text-ink-muted hover:border-border-strong hover:text-navy"
                  }`}
                >
                  {item.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Single Active Service Detail */}
      <div
        ref={panelTopRef}
        className="mx-auto max-w-7xl scroll-mt-36 px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
      >
        <AnimatePresence mode="wait">
          <motion.article
            key={service.id}
            id={service.id}
            role="tabpanel"
            aria-labelledby={`tab-${service.id}`}
            data-testid={`service-section-${service.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="rounded-lg border border-border-subtle bg-surface"
          >
            {/* Header row */}
            <div className="flex flex-col justify-between gap-4 border-b border-border-subtle px-6 py-6 sm:flex-row sm:items-center sm:px-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] text-gold-ink uppercase">
                  {activeIndex + 1} of {SITE.services.length} &middot;{" "}
                  {service.shortTitle}
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-navy">
                  {service.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                  {service.summary}
                </p>
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-hover"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4 text-gold-bright" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
              {/* Offerings list */}
              <div className="lg:col-span-7">
                <h3 className="text-xs font-bold tracking-[0.12em] text-navy uppercase">
                  What&apos;s Included
                </h3>
                <ul className="mt-4 divide-y divide-border-subtle border-t border-border-subtle">
                  {service.offerings.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 py-3 text-sm leading-relaxed text-ink"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metadata column */}
              <div className="space-y-6 lg:col-span-5 lg:border-l lg:border-border-subtle lg:pl-8">
                <div>
                  <h3 className="text-xs font-bold tracking-[0.12em] text-navy uppercase">
                    Who We Help
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {service.whoWeHelp.join(" · ")}
                  </p>
                </div>

                <div className="border-t border-border-subtle pt-5">
                  <h3 className="text-xs font-bold tracking-[0.12em] text-navy uppercase">
                    Industries Served
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {service.industries.join(" · ")}
                  </p>
                </div>

                <div className="border-t border-border-subtle pt-5">
                  <h3 className="text-xs font-bold tracking-[0.12em] text-navy uppercase">
                    Common Documents Needed
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-ink-muted">
                    {service.documents.map((doc) => (
                      <li key={doc} className="flex items-start gap-2">
                        <span className="text-gold-ink">&bull;</span>
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Prev / Next Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle bg-canvas px-6 py-4 sm:px-8">
              {prevService ? (
                <button
                  type="button"
                  onClick={() => selectService(prevService.id, true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy sm:text-sm"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  {prevService.shortTitle}
                </button>
              ) : (
                <span />
              )}

              {nextService && (
                <button
                  type="button"
                  onClick={() => selectService(nextService.id, true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-hover sm:text-sm"
                >
                  Next: {nextService.shortTitle}
                  <ArrowRight className="h-4 w-4 text-gold-bright" aria-hidden="true" />
                </button>
              )}
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </>
  );
}
