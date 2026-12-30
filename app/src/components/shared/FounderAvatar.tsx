import Image from "next/image";
import { SITE } from "@/lib/data/site";

export function FounderAvatar({
  size = "md",
}: {
  size?: "md" | "lg";
}) {
  const dimensionClass =
    size === "lg" ? "h-20 w-20 rounded-2xl text-3xl" : "h-14 w-14 rounded-xl text-xl";
  const px = size === "lg" ? 80 : 56;

  if (SITE.brand.founderPhoto) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden border-2 border-gold bg-navy shadow-inner ${dimensionClass}`}
      >
        <Image
          src={SITE.brand.founderPhoto}
          alt={`${SITE.brand.founder} — ${SITE.brand.founderRole}`}
          width={px}
          height={px}
          className="h-full w-full object-cover object-top"
          priority
        />
      </div>
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center border-2 border-gold bg-navy font-extrabold tracking-tight text-gold-bright shadow-inner ${dimensionClass}`}
      aria-hidden="true"
    >
      {SITE.brand.founderInitials}
    </div>
  );
}
