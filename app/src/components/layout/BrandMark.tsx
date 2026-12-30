import Link from "next/link";
import { SITE } from "@/lib/data/site";

export function BrandMark({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const isDarkBg = variant === "dark";

  return (
    <Link
      href="/"
      className="group inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4 sm:gap-3"
      aria-label={`${SITE.brand.name} — Home`}
    >
      <span
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-[1.03] sm:h-10 sm:w-10 ${
          isDarkBg
            ? "border-gold/70 bg-navy-hover text-gold-bright"
            : "border-gold/60 bg-navy text-gold-bright shadow-sm"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          className="h-5 w-5 sm:h-6 sm:w-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 4L6 30H11.2L14 23.5H22L24.8 30H30L18 4ZM15.8 19.2L18 13.8L20.2 19.2H15.8Z"
            fill="currentColor"
          />
          <rect
            x="6"
            y="31.5"
            width="24"
            height="2"
            rx="1"
            fill="#d4af37"
          />
        </svg>
      </span>
      <span className="shrink-0 leading-tight">
        <span
          className={`block whitespace-nowrap text-[14px] font-bold tracking-tight sm:text-[15px] lg:text-base ${
            isDarkBg ? "text-white" : "text-navy"
          }`}
        >
          Amareshwara
        </span>
        <span
          className={`block whitespace-nowrap text-[9px] font-semibold tracking-[0.06em] uppercase sm:text-[10px] sm:tracking-[0.09em] ${
            isDarkBg ? "text-gold-bright" : "text-gold-ink"
          }`}
        >
          Consultancy &amp; Services
        </span>
      </span>
    </Link>
  );
}
