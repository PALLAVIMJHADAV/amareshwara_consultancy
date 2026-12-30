# ACS Phase 1 — Architecture & Visual Direction

## Runtime Topology & Data Flow
```mermaid
flowchart LR
  Browser["Browser (Mobile / Tablet / Desktop)"]
  Static["Next.js 15 SSG Pages\n/, /about, /services, /contact"]
  Action["Server Action\nsubmitContact(FormData)"]
  Zod["Zod contactSchema"]
  Resend["Resend Email API"]
  Inbox["vishwanatha824@gmail.com"]

  Browser -->|"GET routes"| Static
  Browser -->|"POST callback form"| Action
  Action -->|"1. website honeypot != ''"| Browser
  Action -->|"2. safeParse"| Zod
  Zod -->|"3. valid payload + RESEND_API_KEY"| Resend
  Resend --> Inbox
```

- **Database isolation:** Not applicable — Phase 1 explicitly excludes database persistence, authentication, and storage (`SRS Part 1 §1`). Zero DB credentials or migrations exist.
- **State ownership:**
  - Server/Static: All marketing copy sourced from `src/lib/data/site.ts` and pre-rendered at build time (`SSG`).
  - Client: Mobile menu drawer (`Navbar.tsx`), active anchor pill highlighting (`ServiceNavPills.tsx`), and callback form lifecycle (`idle | loading | success | error` in `ContactForm.tsx`, reading optional `?service=` query param inside `<Suspense>` so `/contact` stays statically generated).
- **Security boundary:**
  - `next.config.ts` applies `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, and `poweredByHeader: false`.
  - `src/actions/contact.ts` runs strictly on the server (`"use server"`), checks the honeypot silently returning `{ ok: true }`, validates via `contactSchema.safeParse()`, checks `process.env.RESEND_API_KEY`, escapes HTML before rendering the email body, logs sanitized errors server-side only, and returns `{ ok: false, error: "Unable to send your request right now. Please call us directly." }` on dispatch/config failure.
- **Environment variables:**
  - `RESEND_API_KEY` (server-only secret)
  - `CONTACT_TO_EMAIL` (defaults to `vishwanatha824@gmail.com`)
  - `CONTACT_FROM_EMAIL` (optional verified Resend sender; falls back to `ACS Website <onboarding@resend.dev>`)
- **Departures / additions beyond LLD sketch:**
  - Added `src/components/layout/BrandMark.tsx`, `src/components/services/ServiceNavPills.tsx`, and `src/components/ui/MotionPrimitives.tsx` for clean modularity and accessible motion.
  - Added `framer-motion` (wrapped in `<MotionConfig reducedMotion="user">`) and `lucide-react` icons.
  - Added `htmlEscape` sanitization for email HTML body and `Suspense`-wrapped `useSearchParams` reader in `ContactForm.tsx` to preserve SSG for `/contact`.

## App-Specific Visual Direction & Motion Vocabulary
- **Audience & Primary Task:** Local Davanagere families, salaried professionals, SMEs, startups, and NRIs seeking credible tax, GST, accounting, loan, insurance, and legal consultancy — primary conversion actions are Call (`tel:+918971180337`), WhatsApp (`wa.me`), and Callback Form (`/contact`).
- **Palette & Accessibility Adjustments:**
  - Exact user-supplied tokens defined in `src/app/globals.css`:
    - `--color-navy: #0a224e` (Primary headers, hero, buttons, headings)
    - `--color-navy-hover: #0f2c59` (Hover states, dark card surfaces)
    - `--color-gold: #d4af37` (Borders, icons on dark surfaces, primary CTA button fill with `#0a224e` text — ~6.7:1 contrast)
    - `--color-gold-bright: #f3c623` (Highlight text/icons on dark navy — ~9.3:1 contrast)
    - `--color-canvas: #f8fafc` (Page background)
    - `--color-surface: #ffffff` (Cards, form containers)
    - `--color-emerald: #059669` (Brand WhatsApp/success emerald icons, borders, checkmarks)
  - **Accessible ink derivations (documented adjustments for WCAG AA small text):**
    - `--color-gold-ink: #846210` (~5.1:1 on white/slate) for kicker labels and gold-toned text links on light backgrounds (raw `#D4AF37` on white is only ~2.1:1).
    - `--color-emerald-dark: #047857` (~5.5:1 with white text) for small text inside emerald buttons/badges while retaining `#059669` for icons, rings, checkmarks, and accent borders.
- **Typography & Shape:** `Plus Jakarta Sans` (400/500/600/700/800) via `next/font/google`; tabular figures on stats; fine Royal Gold hairline accents; subtle CSS ledger-grid pattern inside navy hero headers (no heavy background photos); crisp `rounded-xl`/`rounded-2xl` cards with navy-tinted shadows.
- **Motion Vocabulary ("Ledger Precision"):**
  - Easing: `[0.22, 1, 0.36, 1]` (crisp settle, no bounce)
  - Durations: 150–200ms hover/press feedback, 240–320ms panel/drawer/reveal transitions, 40–50ms stagger step
  - Components: immediate hero settle (SSR-visible content), `viewport={{ once: true, amount: "some" }}` section reveals, animated mobile nav drawer with Escape + focus restoration, `AnimatePresence` form state transitions (`idle -> loading -> success/error`), subtle WhatsApp pulse ring disabled under `prefers-reduced-motion`.
