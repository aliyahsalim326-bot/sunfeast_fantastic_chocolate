# Sunfeast Fantastik — Home Page

A premium, animation-rich home page for a chocolate e-commerce brand, built with **React + TypeScript + Vite + Framer Motion**.

This covers the **Home page only** (hero, featured collection, promo carousel, why-choose, testimonials, Instagram gallery, footer) from the original full-site spec — built as a strong, working first slice rather than a 30-page mock.

## Setup

This project's `node_modules` were **not** installed in the build environment (no network access there). Install locally:

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## What's included

- **Hero** — animated headline, floating chocolate pieces, a signature hand-drawn "chocolate pour" underline that draws in on load
- **Featured Collection** — 8 product cards with 3D tilt-on-hover, wishlist toggle, badges, ratings
- **Promo Carousel** — auto-rotating offers with a live countdown timer and dot navigation
- **Why Choose Fantastik** — interactive icon cards
- **Testimonials** — auto-rotating customer review carousel
- **Instagram Gallery** — masonry layout with hover reveal
- **Footer** — newsletter signup (client-side only), sitemap, social links
- **Splash screen** — brief animated loader on first paint

All product/review/promo data is mocked in `src/data/products.ts` and inline in the relevant components — swap in real data or an API call whenever you're ready.

## Stack

- React 18 + TypeScript
- Vite 5
- Framer Motion (animation)
- lucide-react (icons)
- Plain CSS with design tokens in `src/index.css` (no Tailwind — kept dependency-light)

## Design notes

- **Palette**: Dark Cocoa, Chocolate Brown, Caramel, Gold, Cream/Ivory, Berry Red accent
- **Type**: Fraunces (display, warm/soft serif) + Inter (body) — loaded via Google Fonts in `index.html`
- Respects `prefers-reduced-motion`
- Responsive down to mobile (hamburger nav, masonry/grid reflow)

## Next steps (not built yet)

- Products listing page with filters/sort
- Product detail page (gallery, nutrition, reviews, Q&A)
- Cart + checkout flow
- Brand story / quiz / recipe pages
- Real backend (auth, orders, payments) if/when you want it
