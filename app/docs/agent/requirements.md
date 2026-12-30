# ACS Phase 1 — Requirement Ledger

## Document Sources & Intake Record
- **Governing source:** `../.agents/docs/ACS Phase 1 SRS_LLD.pdf` (6 pages, combined SRS + LLD; no revision/date header)
  - Part 1 (SRS): pages 1–2
  - Part 2 (LLD): pages 2–6
- **Selected release:** `Phase 1` (only documented release; explicitly confirmed by user on 2026-12-30)
- **Confirmed stack:** Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, `lucide-react`, `framer-motion`, `zod`, `resend`, Node 22 / npm, ESLint (`same` confirmed by user)
- **Destination:** `./app` (`amareshwara-web` package name)
- **Confirmed theme colours (user-supplied):**
  - Primary: Deep Navy `#0A224E`
  - Primary Hover / Secondary: Dark Navy `#0F2C59`
  - Accent: Royal Gold `#D4AF37`
  - Accent Highlight: Bright Gold `#F3C623`
  - Background: Soft Slate `#F8FAFC`
  - Surface: Pure White `#FFFFFF`
  - WhatsApp / Success: Emerald Green `#059669` (with accessible `#047857` for small white-text badges/CTA and `#846210` for gold-ink labels on light backgrounds)
- **Out of scope (Phase 1, SRS Part 1 §1):** Database persistence, user authentication/admin panel, online payment gateways, document upload portals, Redis-based rate limiting.
- **Content note:** Realistic Davanagere/ACS placeholder copy is centralized in `src/lib/data/site.ts` (`NFR-04`); owner should review exact street address line (`Near PJ Extension`) and founder biography before public launch.

## Personas (2 unique, no persona codes in source)
| Persona | Scope & Flows | Coverage Status |
| --- | --- | --- |
| Prospective Clients (salaried, business owners, SMEs, startups, NRIs, families) | Browse `/`, `/about`, `/services`, `/contact`; navigate `/services#<id>`; click-to-call, email, WhatsApp CTA; submit callback form | **Verified** (UI/validation/honeypot); live Gmail dispatch awaits `RESEND_API_KEY` |
| ACS Team (`Vishwanatha A`) | Receives structured callback inquiry emails via Resend at `CONTACT_TO_EMAIL` (`vishwanatha824@gmail.com`) | **Blocked (external config)** — live dispatch requires `RESEND_API_KEY` + verified sender |

## Functional Requirements
| ID | Source | Acceptance Criteria | Implementation | Status |
| --- | --- | --- | --- | --- |
| FR-01 | SRS p.1 | Sticky header with brand logo/name, links to `/`, `/about`, `/services`, `/contact`, responsive mobile hamburger menu | `src/components/layout/Navbar.tsx`, `BrandMark.tsx` | **Verified** (sticky, unclipped on 360/768/1280, mobile drawer open/Esc/focus restore) |
| FR-02 | SRS p.1 | Home `/` shows hero, founder highlight (`Vishwanatha A`), 4-stat trust bar (`1000+`, `10+`, `100%`, `End-to-End`), 6 service snapshot cards linking to `/services#<id>`, 5-step process, CTA | `src/app/(marketing)/page.tsx`, `src/lib/data/site.ts` | **Verified** (desktop/tablet/mobile screenshots + TC-02 card navigation) |
| FR-03 | SRS p.1 | About `/about` shows founder bio, 8-point "Why Choose Us" grid, "Specialist In" list, "Client Benefits" | `src/app/(marketing)/about/page.tsx` | **Verified** (rendered screenshots across 3 devices) |
| FR-04 | SRS p.2 | Services `/services` shows 6 categories with anchors (`#income-tax`, `#gst`, `#accounting`, `#loans`, `#insurance`, `#legal`), itemized lists, "Who We Help" tags, Industries Served, Documents Handled | `src/app/(marketing)/services/page.tsx`, `ServiceNavPills.tsx` | **Verified** (rendered screenshots + sticky anchor pills + `/contact?service=` links) |
| FR-05 | SRS p.2 | Contact `/contact` shows click-to-call (`tel:+918971180337`), `mailto:`, WhatsApp link, Davanagere office address, callback request form | `src/app/(marketing)/contact/page.tsx` | **Verified** (rendered screenshots across 3 devices) |
| FR-06 | SRS p.2; LLD pp.4–5 | Callback form validates `name`, `phone` (`/^[6-9]\d{9}$/`), `service`, `message`; silently drops honeypot `website !== ""`; sends email via Resend to `CONTACT_TO_EMAIL` | `src/lib/schemas/contact.ts`, `src/actions/contact.ts`, `src/components/contact/ContactForm.tsx` | **Partial / Blocked (live email)** — Zod validation (TC-03) and silent honeypot drop (TC-04) verified; live Resend Gmail delivery blocked on missing `RESEND_API_KEY` |
| FR-07 | SRS p.2 | Persistent floating WhatsApp button on all pages opening `https://wa.me/918971180337` | `src/components/layout/WhatsAppButton.tsx` | **Verified** (`href` + emerald styling + reduced-motion pulse check across all routes) |

## Non-Functional Requirements
| ID | Source | Acceptance Criteria | Implementation | Status |
| --- | --- | --- | --- | --- |
| NFR-01 | SRS p.2 | Static pre-rendering (SSG) for all 4 marketing pages; target Lighthouse mobile >= 90 | All 4 routes build as `○ (Static)` in Next.js 15 | **Verified (SSG)**; Lighthouse CLI score not run in this environment |
| NFR-02 | SRS p.2; LLD p.5 | Strict HTTP security headers + `poweredByHeader: false`; server-side Zod validation; server-only secrets | `next.config.ts`, `src/actions/contact.ts` | **Verified** (live response headers asserted in `verify-ui.mjs`) |
| NFR-03 | SRS p.2 | Responsive across mobile (360px/320px), tablet (768px), desktop (1280px) with no horizontal overflow | Tailwind v4 responsive layouts + Playwright UI gate | **Verified** (360/768/1280 + 320px narrow check; emulated viewports, not physical devices) |
| NFR-04 | SRS p.2 | Centralized content configuration in `src/lib/data/site.ts` | `src/lib/data/site.ts` | **Verified** |
| NFR-05 | SRS p.2 | Semantic HTML, unique `<title>` and `<meta>` description per route | Next.js `Metadata` exports per route | **Verified** |

## Manual QA Cases (LLD p.6)
| ID | Scenario | Status |
| --- | --- | --- |
| TC-01 | Navigate `/`, `/about`, `/services`, `/contact` -> HTTP 200, zero console errors | **Verified** (`verify-ui.mjs`) |
| TC-02 | Click a service snapshot card on `/` -> navigates & scrolls to `/services#<id>` | **Verified** (`service-card-gst` -> `/services#gst`) |
| TC-03 | Submit form with phone `12345` -> rejected with Zod validation error | **Verified** across mobile, tablet, desktop |
| TC-04 | Submit valid form with hidden `website` honeypot populated -> UI shows success card, no email dispatched | **Verified** across mobile, tablet, desktop |
| TC-05 | Resize browser to 375px/360px -> mobile menu opens/closes cleanly, no horizontal scrollbar | **Verified** (360px drawer open/Escape/focus-restore + 320px overflow check) |
