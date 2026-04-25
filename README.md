# Fast Fruitb

A vibrant marketing landing page for **Fast Fruitb**, a cold-pressed fruit drink brand. Inspired by the structure and energy of premium health-drink sites, the page showcases the brand's products, values, and social proof in a fully responsive, animated layout.

## Key Technologies

| Layer | Technology |
|---|---|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS |
| Fonts | Unbounded (display) + Sora (body) via Google Fonts |
| Language | TypeScript 5.7 (strict) |
| Deployment | Netlify |

## Pages & Sections

The single-page marketing site (`src/routes/index.tsx`) contains:

1. **Sticky Nav** — transparent → solid on scroll, mobile hamburger menu
2. **Hero** — full-viewport, animated fruit illustrations + bottle mockup, brand stats
3. **Marquee Strip** — scrolling certifications banner
4. **Benefits** — 3 dark cards: performance, recovery, daily wellness
5. **Products** — 3 flavor cards (Tropical Burst, Citrus Rush, Berry Bliss)
6. **Certifications** — vegan, gluten-free, keto-friendly, etc.
7. **Testimonials** — 6 customer reviews grid
8. **CTA Banner** — lime-green full-width call to action
9. **Footer** — nav columns, newsletter signup, social links

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or port 8888 via Netlify CLI).

```bash
# With Netlify CLI (recommended)
netlify dev
```

## Project Structure

```
src/
  routes/
    __root.tsx      # Root layout + Google Fonts links
    index.tsx       # Full Fast Fruitb landing page
  data/
    products.ts     # Product catalog (3 flavors)
  styles.css        # Tailwind + CSS variables + animations
```
