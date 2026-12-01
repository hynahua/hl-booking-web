# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**hl-booking-web** is a booking website for restaurants, hotels and event venues.

- **Users:** guests who want to make a reservation. (Staff/admin tools may come later.)
- **Core flow (v1):**
  1. Pick a category: Restaurant, Hotel or Venue.
  2. Browse venues in that category (cards with photo, name, short description).
  3. Open a venue and submit a booking request (name, contact, date/time, party size or rooms, notes).
  4. See a confirmation screen.
- **Practice project:** bookings are not stored and no emails are sent. The confirmed booking is encoded into the confirmation URL (`/bookings/confirmed?b=…`), so the app needs no database and deploys to Vercel's free plan as is.
- **Venues:** well-known Melbourne restaurants, hotels and venues, used as demo examples only. Descriptions are our own short summaries; never use their logos or photos, and keep the "demo site, not affiliated" notice visible.
- **Images:** hand-drawn SVG illustrations (`src/components/VenueArt.tsx`) for now. Each venue has an `imagePrompt` so AI images can be generated later; set `image` to a file under `public/` and it replaces the illustration.
- **Visual style:** dark navy background with cyan glow, a dark left sidebar, light rounded cards and blue/cyan gradient icon tiles.
- More detail (availability, accounts, payments, admin) may be added later.

## Stack

- Next.js 16 (App Router, Cache Components enabled) + React 19 + TypeScript
- Tailwind CSS 4, icons from `lucide-react`
- Vitest for unit tests
- npm

Next.js 16 differs from older versions; see `AGENTS.md` (that block is written by `next dev`, so leave it as is) and the docs in `node_modules/next/dist/docs/` before using unfamiliar APIs. With Cache Components on, anything that reads request data (`searchParams`, `connection()`, `usePathname()` on dynamic routes) must sit inside `<Suspense>`, and `export const dynamic` is not allowed.

## Commands

```bash
npm install          # install
npm run dev          # dev server on http://localhost:3000
npm test             # unit tests (vitest)
npx vitest run src/lib/dates.test.ts     # one test file
npx vitest run -t "rejects past dates"   # tests whose name matches
npm run lint         # eslint
npm run typecheck    # tsc --noEmit
npm run build        # production build
```

## Repository layout

```
src/app/                     routes
  page.tsx                   home: pick a category, featured places
  category/[type]/page.tsx   list of places in a category (restaurant | hotel | venue)
  venues/[slug]/page.tsx     place details + booking form
  bookings/confirmed/        confirmation page (reads booking from ?b=)
  actions.ts                 server action: validate, then redirect to confirmation
src/components/              UI (Sidebar, VenueCard, VenueArt SVGs, BookingForm, DemoNotice)
src/lib/venues.ts            venue data and categories
src/lib/booking.ts           booking validation + URL encoding (with tests)
src/lib/dates.ts             Melbourne "today", Australian date/time formatting (with tests)
```

## How it fits together

- **Booking flow:** `BookingForm` (client, `useActionState`) posts to `submitBooking` in `actions.ts`. The action looks up the venue, runs `validateBooking(venue, values, todayInMelbourne())` and either returns `{ errors, values, message }` for the form to show inline, or encodes the booking (`encodeBooking`, base64url JSON) and redirects to `/bookings/confirmed?b=…`, which decodes it with `decodeBooking`.
- **One form, three shapes:** fields and rules depend on `venue.type`. Restaurants and venues use `date` + `time` (venues also `eventType`, from `EVENT_TYPES`); hotels use `checkIn`/`checkOut` + `rooms`. Guest limits per type live in `GUEST_LIMITS`. Change the form and `validateBooking` together.
- **Dates:** values are ISO `YYYY-MM-DD` strings compared as strings; "today" always comes from `todayInMelbourne()` and is passed into validation so tests stay deterministic. Date pickers are `<select>`s built from `dateOptions()`; show dates and times only through `formatDateAU` / `formatTimeAU`.
- **Venues:** all data is static in `src/lib/venues.ts` (`CATEGORIES`, venue list, `getVenue`). Category pages are prerendered with `generateStaticParams`. To add a venue, add an entry with a unique `slug`, an `art` kind and an `imagePrompt`; `VenueImage` shows `image` if set, else the `VenueArt` SVG.
- **Theme:** colour tokens (`navy-*`, `cyan-glow`, `panel`) and fonts (`font-sans` Inter, `font-display` Fraunces for headings) are defined in `src/app/globals.css` under `@theme`; Tailwind is wired through Turbopack in `next.config.ts`.

## Conventions

- **English only on the website.** The site is for Australian users: every word a visitor can see must be in English, using Australian spelling (e.g. "enquire", "colour", "centre") and formats: dates like "Sun 20 Dec 2026", times like "7:30 pm", Melbourne time zone, prices in AUD, phone numbers like "0412 345 678". Don't use native `<input type="date">` or browser validation pop-ups, because they follow the visitor's browser language; use our own English controls and messages (`src/lib/dates.ts`). Chat with the project owner can be in Chinese, but nothing Chinese goes on the site.
- Keep changes small and focused; one concern per pull request.
- Work on a feature branch and open a pull request into `main`; don't push to `main` directly.
- Add or update tests alongside behaviour changes, and run tests and lint before opening a PR.
- Never commit secrets (e.g. image-generation API keys). Keep config in environment variables and document required ones in `.env.example`.
- Update this file when the stack, commands or conventions change.

## Open decisions

- [x] What is being booked: restaurants, hotels, venues (Melbourne examples)
- [x] Style: navy/cyan dashboard look from the owner's reference image
- [x] Stack: Next.js + TypeScript + Tailwind
- [x] Bookings: practice only, no database, no emails
- [ ] Image generation provider/API (optional, later)
- [x] Deployment: Vercel free plan; `vercel.json` pins the framework to Next.js
