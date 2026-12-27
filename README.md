# ZIOR

A premium, mobile-first Indian food discovery and delivery experience. Phase 1 is a frontend prototype powered by realistic local mock data; checkout and order tracking are simulated and no real payments or delivery APIs are connected.

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Stack

- Next.js App Router and React with TypeScript
- Tailwind CSS 4 tooling with a custom CSS design system
- Framer Motion for focused interaction and tracking animations
- Lucide React icons
- Local mock data and browser localStorage for demo state

## Routes

- `/` — curated home and discovery
- `/discover` — searchable, filterable restaurant listings
- `/restaurants/[slug]` — restaurant details, menu and item customization
- `/cart` — editable cart, coupon and price summary
- `/checkout` — address, instructions, payment choice and mock order placement
- `/orders/[id]` — simulated order tracking
- `/profile` — profile, addresses, favorites, order history and settings

## Structure

```text
src/
  app/                  App Router pages, layout, loading and not-found
  components/
    cart/               Cart and checkout experiences
    home/               Home page composition
    layout/             Header, footer and app providers
    profile/            Profile screens
    restaurant/         Discovery, cards, menus and customization
    tracking/           Order tracking preview
    ui/                 Shared brand and image primitives
  context/              Demo cart, profile and toast state
  data/                 Restaurant, menu and order fixtures
  lib/                  Pricing helpers
  types/                Shared domain types
public/brand/           ZIOR mark and app icon artwork
```

## Demo state

Cart lines, favorites, selected location, coupon, delivery note, saved addresses, profile settings and placed demo orders are saved in browser localStorage. Clear `zior-demo-state-v1` from localStorage to reset the demo.

Restaurant and dish photography is served from Unsplash image URLs, with a local component fallback if an image fails to load.
