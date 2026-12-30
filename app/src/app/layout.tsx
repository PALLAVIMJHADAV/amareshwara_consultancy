import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/data/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { MotionProvider } from "@/components/ui/MotionProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.brand.name} (${SITE.brand.shortName}) | Davanagere`,
    template: `%s | ${SITE.brand.name}`,
  },
  description:
    "Amareshwara Consultancy & Services (ACS) in Davanagere, Karnataka — trusted Income Tax, GST, Accounting, Loans, Insurance, and Legal Registration advisory led by Vishwanatha A.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.brand.name,
    title: `${SITE.brand.name} (${SITE.brand.shortName}) | Davanagere`,
    description:
      "Trusted Income Tax, GST, Accounting, Loans, Insurance, and Legal Registration advisory led by Vishwanatha A in Davanagere, Karnataka.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.brand.name} (${SITE.brand.shortName})`,
    description:
      "Income Tax, GST, Accounting, Loans, Insurance & Legal Registration advisory in Davanagere, Karnataka.",
  },
  keywords: [
    "Amareshwara Consultancy & Services",
    "ACS Davanagere",
    "Vishwanatha A",
    "Income Tax filing Davanagere",
    "GST consultant Davanagere",
    "accounting and bookkeeping",
    "loan advisory",
    "insurance planning",
    "legal registration Karnataka",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a224e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="flex min-h-dvh flex-col bg-canvas font-sans text-ink antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-navy"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
