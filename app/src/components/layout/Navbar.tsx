"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { SITE } from "@/lib/data/site";
import { BrandMark } from "./BrandMark";
import { PRECISION_EASE } from "@/components/ui/MotionPrimitives";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  // Subtle shadow elevation when scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close on Escape key and restore focus
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsOpen(false);
        toggleBtnRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      data-testid="site-header"
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-shadow duration-200 ${
        scrolled
          ? "border-border-subtle/90 bg-surface/98 shadow-[0_6px_24px_-14px_rgba(10,34,78,0.22)]"
          : "border-border-subtle bg-surface/95"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandMark variant="light" />

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 md:flex lg:gap-1"
        >
          {SITE.navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors duration-150 lg:px-3.5 ${
                  active
                    ? "text-navy"
                    : "text-ink-muted hover:bg-canvas hover:text-navy"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.24, ease: PRECISION_EASE }}
                    className="absolute right-2.5 bottom-1 left-2.5 h-0.5 rounded-full bg-gold lg:right-3.5 lg:left-3.5"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <a
            href={SITE.contact.phoneHref}
            className="hidden items-center gap-2 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold text-navy transition-colors duration-150 hover:text-gold-ink lg:inline-flex"
          >
            <Phone className="h-4 w-4 text-gold-ink" aria-hidden="true" />
            <span>{SITE.contact.phoneDisplay}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-navy-hover active:scale-[0.98]"
          >
            Request Callback
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={SITE.contact.phoneHref}
            aria-label={`Call ${SITE.contact.phoneDisplay}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-canvas text-navy transition-colors hover:border-gold"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            data-testid="mobile-menu-toggle"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-white transition-colors hover:bg-navy-hover"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-x-0 top-[72px] bottom-0 z-30 bg-navy-deep/40 backdrop-blur-[2px] md:hidden"
            />
            <motion.div
              id="mobile-nav-drawer"
              data-testid="mobile-nav-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: PRECISION_EASE }}
              className="absolute inset-x-0 top-[72px] z-40 border-b border-gold/40 bg-surface shadow-xl md:hidden"
            >
              <nav
                aria-label="Mobile navigation"
                className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4"
              >
                {SITE.navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between rounded-lg px-4 py-3 text-[15px] font-semibold transition-colors ${
                        active
                          ? "border-l-4 border-gold bg-canvas text-navy"
                          : "text-ink-muted hover:bg-canvas hover:text-navy"
                      }`}
                    >
                      {link.label}
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
                      )}
                    </Link>
                  );
                })}
                <div className="mt-3 grid grid-cols-1 gap-2 border-t border-border-subtle pt-4">
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-hover"
                  >
                    Request a Callback
                  </Link>
                  <a
                    href={SITE.contact.phoneHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border-strong bg-canvas px-4 py-2.5 text-sm font-semibold text-navy"
                  >
                    <Phone className="h-4 w-4 text-gold-ink" aria-hidden="true" />
                    Call {SITE.contact.phoneDisplay}
                  </a>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
