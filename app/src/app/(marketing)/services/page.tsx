import type { Metadata } from "next";
import { ServicesExplorer } from "@/components/services/ServicesExplorer";
import { CtaBand } from "@/components/shared/CtaBand";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore all 6 core ACS service categories in Davanagere: Income Tax, GST, Accounting & Bookkeeping, Loans & Finance, Insurance Planning, and Legal Registrations.",
};

export default function ServicesPage() {
  return (
    <>
      <section
        data-testid="page-hero"
        className="border-b-2 border-gold bg-navy text-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.12em] text-gold-bright uppercase">
            Practice Areas
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Tax, GST &amp; Advisory Services
          </h1>
          <p className="mt-2.5 max-w-2xl text-base text-slate-200">
            Select a category tab below to see what is included, who we help,
            and common documents required.
          </p>
        </div>
      </section>

      <ServicesExplorer />

      <CtaBand />
    </>
  );
}
