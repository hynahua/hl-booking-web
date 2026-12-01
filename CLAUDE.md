# CLAUDE.md

Guidance for Claude (and humans) working in this repository.

## Project

**hl-booking-web** is a booking website for restaurants, hotels and event venues.

- **Users:** guests who want to make a reservation. (Staff/admin tools may come later.)
- **Core flow (v1):**
  1. Pick a category: Restaurant, Hotel or Venue.
  2. Browse venues in that category (cards with photo, name, short description).
  3. Open a venue and submit a booking request (name, contact, date/time, party size or rooms, notes).
  4. See a confirmation screen.
- **Images:** venue imagery is AI-generated. Generated images are committed as static assets; the source prompt for each image is kept next to the venue data so images can be regenerated.
- **Visual style:** based on a reference image from the project owner (to be added under `docs/design/`).
- More detail (availability, accounts, payments, admin) will be added later.

## Stack (proposed, confirm before scaffolding)

- Next.js (App Router) + TypeScript
- Tailwind CSS for styling
- Venue data as local typed seed data at first; bookings stored via a simple API route, moving to a real database (e.g. Postgres) when needed
- npm as package manager

## Commands

_Fill in once the project is scaffolded._

```bash
# install:
# dev server:
# tests:
# lint / typecheck:
# build:
```

## Repository layout

_Fill in once the project is scaffolded._

## Conventions

- Keep changes small and focused; one concern per pull request.
- Work on a feature branch and open a pull request into `main`; don't push to `main` directly.
- Add or update tests alongside behaviour changes, and run tests and lint before opening a PR.
- Never commit secrets (e.g. image-generation API keys). Keep config in environment variables and document required ones in `.env.example`.
- Update this file when the stack, commands or conventions change.

## Open decisions

- [x] What is being booked: restaurants, hotels, venues
- [ ] Style reference image
- [ ] Confirm stack
- [ ] Image generation provider/API
- [ ] Where bookings go (stored only, emailed to venue, etc.)
- [ ] Auth and payments (later)
