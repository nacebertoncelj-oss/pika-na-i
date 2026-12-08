# Pika na i

Website for **Pika na i**, a boutique beauty studio in Kranj, Slovenia.

**Live:** [pikanaistudio.com](https://pikanaistudio.com)

![Pika na i home page](docs/screenshot.jpg)

## What it is

A five-page site in Slovenian, built to get visitors to book an appointment:

- **Domov** (home): hero, why Pika na i, services overview, team, studio gallery, gift voucher
- **Storitve** (services): service groups, each with its own price list page
- **O nas** (about), **Kako do nas** (directions, parking; by appointment only), **Pogosta vprašanja** (FAQ)

Every booking button leads to the studio's existing booking system, [Lime](https://form.lime-booking.com/sl/pikanaistudio/service).

## Stack

- [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript
- Tailwind CSS 4
- [Motion](https://motion.dev) for animation, with reduced-motion support
- Fully static: every page is prerendered at build time
- Node 22 or newer (see `.nvmrc`)

## Price list sync from Lime

Prices and service descriptions are not typed by hand. They come from the studio's Lime booking page, so the site and the booking system always show the same prices.

- `npm run cenik` (part of `npm run build`) fetches the Lime page and reads the service list from its embedded page data (`scripts/osvezi-cenik.mjs`).
- Lime has no official API, so the scraper is defensive. A new price list is saved to `data/lime-storitve.json` only if it has at least 40 services and every service has a price. Otherwise the build keeps the last good price list and logs a warning. A wrong price is worse than an old one.
- The parsing lives in `scripts/lime-cenik.mjs` and is covered by tests in `scripts/lime-cenik.test.mjs`. If Lime changes its page format, the tests and the sync fail loudly instead of publishing broken prices.

## Run it

```bash
npm ci
npm run dev        # local development
npm run build      # refresh prices from Lime, then build
npm run lint       # ESLint (Next.js core web vitals + TypeScript rules)
npm test           # price-list parser tests
npx tsc --noEmit   # type check
```

`STATIC_EXPORT=1 npm run build` builds a plain static folder for manual upload.

Every push to `main` runs the type check, lint, tests and a production build in GitHub Actions. Dependabot opens weekly pull requests for dependency updates.

## How it was built

Designed by [BernaDigital](https://www.instagram.com/berna.digital). The code was written with [Claude Code](https://claude.com/claude-code), with BernaDigital directing and reviewing:

- Decisions on structure and content were recorded in `NAČRT.md` (the site plan), and Claude Code built from that plan.
- Project rules for the AI live in `CLAUDE.md` / `AGENTS.md`.
- Quality comes from automated checks, not trust: type check, lint, tests and a build on every push.
