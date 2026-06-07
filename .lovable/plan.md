# Sarah Johnson Real Estate — Personal Agent Website + Lead CRM

A premium **personal real estate agent** website (positioned for a single agent, not an agency) with a built-in **Lead Management Dashboard**, email notifications, and a white-labelable admin so you can re-skin it per client for Instagram outreach.

Default demo identity: **Sarah Johnson Real Estate — Sydney Property Specialist**. Logo, name, colors, and contact details are all editable from the admin (no code changes needed to re-sell to the next agent).

## Design System

- Palette: ivory `#FAF8F5`, deep black `#0A0A0A`, gold `#C9A961` (overridable per tenant via admin)
- Playfair Display (headings) + Inter (body), loaded via `<link>` in `__root.tsx`
- Glassmorphism cards, gold hairlines, motion-on-scroll, dark mode toggle
- All colors via semantic tokens in `src/styles.css`; tenant overrides applied at runtime from `site_settings`

## Pages (TanStack Start)

Public:

- `/` Home — agent hero (Sarah's photo + tagline), search bar, stats, **Featured Neighborhoods**, **Recent Property Sales**, featured listings, **Mortgage Calculator**, **Google Reviews** section, testimonials, contact CTA
- `/buy` — SEO landing for buyers (intro copy + filtered listings: status = for-sale)
- `/sell` — SEO landing for sellers (valuation CTA → lead form, "how I sell" section, recent sales)
- `/rent` — SEO landing for rentals (filtered listings: status = for-rent)
- `/properties` — full listings grid + filters (location, price, type, beds), pagination
- `/properties/$slug` — gallery, details, amenities, Google Map, **inquiry form (creates a lead)**, similar properties, agent card
- `/neighborhoods/$slug` — area page (hero, stats, listings in that area) — also great for SEO
- `/about` — Sarah's story, credentials, achievements
- `/contact` — form (creates a lead), Google Map, WhatsApp click-to-chat (floating button site-wide)
- `/auth` — sign in (admin only in this build)

Admin (`_authenticated/admin/`, role-gated):

- **Lead Management Dashboard** (primary screen)
  - KPI cards: Total Leads · New Leads Today · Contacted Leads · Conversion %
  - Leads table with status pipeline: **New → Contacted → Interested → Closed (won/lost)**
  - Filters: status, source (property page / contact / sell page), date range
  - Lead detail drawer: contact info, message, property of interest, status changer, notes, activity log
- Properties CRUD (multi-image upload to Storage)
- Neighborhoods CRUD
- Recent Sales CRUD
- Testimonials CRUD
- **Site Settings (white-label)**: company/agent name, tagline, logo upload, primary/accent colors (color pickers), phone, email, WhatsApp number, address, social links, Google Maps embed location, Google Reviews place ID

## Lead Flow

1. Visitor submits inquiry (property page, contact page, or sell-page valuation form)
2. Server fn validates (Zod) → inserts `leads` row with `status='new'`, `source`, optional `property_id`
3. Sends email to agent via **Lovable Emails** (requires enabling Lovable Cloud + email domain) using a React Email template
4. Appears instantly in admin dashboard; status defaults to `New`
5. Agent moves it through New → Contacted → Interested → Closed; notes saved per lead

## Backend (Lovable Cloud)

Tables (RLS + GRANTs):

- `site_settings` (single row; tenant branding/contact) — public SELECT, admin UPDATE
- `properties` (id, slug, title, description, location, city, country, price, bedrooms, bathrooms, area, property_type, listing_type [sale|rent], status, images jsonb, featured, sold_at, created_at)
- `neighborhoods` (id, slug, name, city, description, hero_image, stats jsonb)
- `recent_sales` (id, property_id nullable, address, price, sold_at, image)
- `testimonials` (id, customer_name, image, review, rating)
- `leads` (id, name, email, phone, message, source [property|contact|sell|valuation], property_id nullable, status [new|contacted|interested|closed_won|closed_lost], notes, created_at, updated_at)
- `lead_activity` (id, lead_id, type, note, created_at) — for the activity log
- `profiles` + `user_roles` (`app_role` enum: admin|user) + `public.has_role()` SECURITY DEFINER

Policies:

- Public SELECT: properties, neighborhoods, recent_sales, testimonials, site_settings
- Public INSERT: leads (with basic length validation)
- Admin-only: all writes to properties/neighborhoods/recent_sales/testimonials/site_settings; SELECT/UPDATE on leads + lead_activity

Storage buckets (public): `property-images`, `branding` (logo), `neighborhoods`.

Server functions:

- `submitLead({ source, ...fields })` — public, Zod-validated, inserts lead + sends agent email
- `listLeads`, `updateLeadStatus`, `addLeadNote` — admin-gated
- `getSiteSettings` — public, cached
- `updateSiteSettings` — admin-gated
- Property/neighborhood/sales CRUD — admin-gated

## Integrations

- **Lovable Cloud** (Supabase) — DB, auth, storage
- **Lovable Emails** — agent notifications when a lead arrives (template: `new-lead`)
- **Google Maps connector** — Maps JS for property + contact + neighborhood pages
- **Google Reviews** — Places API (New) via gateway: server fn fetches reviews by `place_id` from `site_settings`, cached
- **WhatsApp** — floating button using number from `site_settings`

## Homepage Premium Modules

- **Mortgage Calculator** — client-side: price, deposit, rate, term → monthly payment + amortization summary
- **Featured Neighborhoods** — 3–6 cards from `neighborhoods`, link to `/neighborhoods/$slug`
- **Recent Property Sales** — last 6 sold (price, address, date, "Sold by Sarah" badge) — strong social proof
- **Google Reviews** — star summary + 3 latest reviews, "See all on Google" link

## SEO

- Per-route `head()` with title, description, OG, Twitter; JSON-LD `RealEstateAgent` on `/` + `RealEstateListing` on property pages + `Place` on neighborhood pages
- `/buy`, `/sell`, `/rent`, `/neighborhoods/$slug` are real routes (not hash anchors) → indexable
- Dynamic `sitemap.xml` (server route) including all properties + neighborhoods
- `robots.txt`

## Seed Data

- Agent: Sarah Johnson (Sydney specialist) — bio, photo, credentials
- 20 luxury Sydney-area properties (mix of sale/rent) with Unsplash imagery
- 6 neighborhoods (Bondi, Mosman, Surry Hills, Paddington, Manly, Double Bay)
- 6 recent sales
- 8 testimonials
- Site settings prefilled with Sarah's brand

## Sequence

1. Enable Lovable Cloud + Google Maps connector + Lovable Emails (email domain setup prompt)
2. Migrations: enums, tables, GRANTs, RLS, role function, storage buckets, seed data
3. Site-settings provider (loads branding at app boot, applies CSS vars + meta)
4. Design tokens, fonts, layout shell (nav, footer, WhatsApp FAB, theme toggle)
5. Public pages: Home (with all premium modules) → /buy /sell /rent → Listings → Single property → Neighborhoods → About → Contact
6. Lead submission + email template + admin dashboard with pipeline
7. Admin CRUD (properties, neighborhoods, sales, testimonials) + white-label site settings
8. SEO (per-route meta, JSON-LD, sitemap, robots)
9. Polish (animations, skeletons, empty states)

## Open Items (defaults assumed unless you change them)

- Agent identity for demo: **Sarah Johnson, Sydney Property Specialist** (placeholder phone/email/WhatsApp — editable in admin)
- Email sender: configured during Lovable Emails setup
- Google Reviews `place_id`: placeholder until you provide one (section shows gracefully empty state otherwise)
- Admin promotion: after you sign up, I'll grant your user the `admin` role via SQL
