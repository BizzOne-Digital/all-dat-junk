# All Dat Junk — Website

Lead-generation website for All Dat Junk (junk removal, dump trailer rentals, demolition, and cleanouts in Southeast Louisiana).

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · MongoDB Atlas + Mongoose · Zod + React Hook Form · Nodemailer · Framer Motion (LazyMotion) · Lucide icons

## Pages

| Route | Purpose |
|---|---|
| `/` | Home (hero, benefits strip, 7 service cards, "We Remove" flyer section, about preview, why choose us, how it works, gator gallery, service area, CTA). A sticky Call / Book Online bar shows on mobile |
| `/about` | About, mission, why choose us, service area |
| `/services` | All 7 services with anchors (`#dump-trailer-rentals`, `#junk-removal`, `#demolition-services`, `#property-cleanouts`, `#construction-debris-removal`, `#yard-outdoor-cleanup`, `#shed-structure-removal`) |
| `/book-online` | Online booking form (booking request, confirmed by phone/email). `?service=<slug>` preselects the service. `/get-a-quote`, `/book`, `/quote` redirect here |
| `/contact` | Contact details and contact form |

APIs (POST only, no GET listing of customer data): `/api/quotes`, `/api/contact`.

No admin panel, accounts, authentication, or payments, as agreed for the Standard package.

## Local setup

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

### Environment variables

| Variable | Notes |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string. Add the hosting IPs (or `0.0.0.0/0` for Vercel) to Atlas Network Access |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` | For Gmail: `smtp.gmail.com`, `465`, `true` |
| `SMTP_USER` / `SMTP_PASS` | Sending account and its **App Password** (Google Account > Security > 2-Step Verification > App passwords). Never commit these |
| `BUSINESS_EMAIL` | Receives notifications (`alldatjunkllc@gmail.com`) |
| `NEXT_PUBLIC_SITE_URL` | `https://alldatjunk.org` (canonical URLs, sitemap, Open Graph, JSON-LD) |

## How the forms work

1. Client validation (Zod + React Hook Form), errors shown inline. Data is kept if a submission fails.
2. Server: rate limit (5 per IP / 10 min), 16 KB body limit, JSON-only, honeypot field + minimum fill time, Zod validation and text sanitization.
3. The submission is saved to MongoDB first (`quoterequests` / `contactmessages` collections).
4. Emails are sent after the response (`after()`): owner notification for both forms, plus a customer acknowledgment for quotes. If email fails, the record is still saved and a safe log line is written (no customer data in logs).
5. Quote requests are **requests only**. Nothing confirms availability, pricing, or dates.

Rate limiting is in-memory per server instance. If spam becomes a problem at scale, move it to a shared store (e.g. Upstash Redis).

## Scripts

```bash
npm run dev      # development
npm run lint     # ESLint
npx tsc --noEmit # type check
npm run build    # production build
npm start        # serve production build
```

## Deploy to Vercel

1. Push the repo to GitHub and import it in Vercel (framework auto-detected).
2. Add all environment variables above in Project Settings > Environment Variables.
3. Deploy, then point `alldatjunk.org` at the project under Settings > Domains.
4. After launch: submit `https://alldatjunk.org/sitemap.xml` in Google Search Console and send a test quote and contact message.

## Assets to replace before launch

- **Logo:** `public/logo/all-dat-junk-logo.png` is the client original (unaltered copy also in `_source-assets/`).
- **Favicon:** `app/icon.png` and `app/apple-icon.png` are generated from the original logo (scaled to fit on black, not cropped).
- **Photos:** `public/images/*.webp` are the client-supplied images (source archive kept in `_source-assets/`, git-ignored). To swap one, keep the same filename and size.

## Content rules

Business facts live in `data/business.ts` and services in `data/services.ts`. Do not add testimonials, ratings, prices, licenses, years in business, or a street address unless the client confirms them.
