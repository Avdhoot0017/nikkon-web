# Nikkon Polymers — website

Corporate website for Nikkon Polymers India Pvt. Ltd. Built with Next.js 16 (App Router, Cache Components),
Tailwind CSS v4, shadcn/ui (Radix), lucide-react and Motion.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (all pages are prerendered)
npm run lint
```

## Structure

| Path | Purpose |
|---|---|
| `app/` | Routes: home, products (+6 product pages), industries (+5), manufacturing, quality, about, media, contact, sitemap, robots |
| `components/layout/` | Header with mega menu, mobile drawer, footer, WhatsApp button |
| `components/home/` | Homepage sections (hero slideshow, stats, product explorer, industry panels, quality bento, location, media marquee) |
| `components/products/`, `industries/`, `about/`, `media/`, `contact/` | Page-specific components |
| `components/shared/` | Reusable blocks: page hero, section heading, reveal animation, CTA band, enquiry router, FAQ list, process timeline |
| `components/ui/` | shadcn/ui primitives |
| `lib/site.ts` | Company details, contacts, navigation — **edit contact info here** |
| `lib/data/` | All page content: products, industries, FAQs, lab, process, milestones, media, selector scores, photo credits |
| `public/images/` | All site images, WebP only, grouped by category (see below) |

## Images

All images are WebP and live in category folders under `public/images/`:

| Folder | Contents |
|---|---|
| `brand/` | Logo |
| `hero/` | Homepage hero slideshow photos |
| `products/` · `products/infographics/` | One photo per product family · Nikkon's application infographics |
| `industries/` | One photo per industry |
| `manufacturing/` · `quality/` | Plant, moulding, team and inspection photos |
| `facility/` | Aerial view of the Chakan plant |
| `lab/` · `lab/instruments/` | Lab overview · one photo per test instrument |
| `certificates/` | Certification documents |
| `events/expo-2025/` | International Plastics Exhibition 2025 photos |

Stock photo licences and credits are in `lib/data/photo-credits.ts`. To add an image, convert it to WebP
(e.g. `cwebp -q 80 in.jpg -o out.webp`), place it in the matching folder and reference it by its `/images/...` path.

## Enquiry form

The contact form posts to a server action (`app/contact/actions.ts`) and sends email through [Resend](https://resend.com).
Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` and `ENQUIRY_FROM_EMAIL`.
Without them, enquiries are only logged in development and visitors see a call/email fallback in production.

## Content to confirm with the client before launch

- Headline stats in `lib/data/company.ts` ("100+ customers", "20+ years of team expertise") come from the old site/brochure.
- Product property windows and processing values are typical industry ranges, labelled "indicative"; replace with Nikkon TDS data when available.
- IATF 16949 is shown as "in progress" — update `lib/data/company.ts`, `lib/data/faqs.ts` and the certification components once granted.
- Stock photos illustrate the industry; replace with a professional shoot of the Nikkon plant, lab and team when possible.

Old site URLs (`/PBT.html`, `/About.html`, …) permanently redirect to the new pages (see `next.config.ts`).
