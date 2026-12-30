import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/data/site";

export function WhatsAppButton() {
  return (
    <a
      href={SITE.contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Amareshwara Consultancy & Services on WhatsApp"
      data-testid="floating-whatsapp"
      className="fixed right-4 bottom-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-dark text-white shadow-md transition-colors duration-150 hover:bg-emerald sm:right-5 sm:bottom-5 sm:h-auto sm:w-auto sm:gap-2 sm:rounded-md sm:px-4 sm:py-2.5"
    >
      <span aria-hidden="true" className="whatsapp-pulse-ring" />
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden text-xs font-semibold tracking-wide sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
