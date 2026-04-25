# AGENTS.md

This document describes the architecture and conventions for the Fast Fruitb marketing site, for developers and AI agents working on this codebase.

## Project Overview

A single-page marketing site for **Fast Fruitb**, a cold-pressed fruit drink brand. Built on TanStack Start and deployed on Netlify.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS variables/animations |
| Fonts | Unbounded (display) + Sora (body) via Google Fonts |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx         # Root layout: HTML shell, Google Fonts links, page title
    index.tsx          # Full landing page — all sections as local sub-components
    products/
      $productId.tsx   # Dynamic product detail page
    api.product-chat.ts  # AI chat API route
  data/
    products.ts        # Product catalog: id, name, flavor, price, descriptions
  styles.css           # Global CSS: Tailwind import, CSS variables, animations
  router.tsx           # TanStack Router setup
public/
  placeholder.png      # Fallback image for product cards
  favicon.ico
```

## Key Architecture Decisions

### Single-File Landing Page
`src/routes/index.tsx` contains all sections of the landing page as local sub-components (Nav, Hero, MarqueeStrip, Benefits, Products, Certifications, Testimonials, CTABanner, Footer). This keeps the full design in one place for easy iteration. Extract sections into `src/components/` if the file grows too large.

### SVG Illustrations (No External Images)
Fruit visuals (mango, orange, blueberry, lime, pineapple) are inline SVG React components — no broken URLs in dev, animatable with CSS, and zero network requests.

### Design Tokens (CSS Variables)
Declared in `:root` in `styles.css`:
- **Greens:** `--ff-green-deep`, `--ff-green-mid`, `--ff-green-bright`, `--ff-lime`
- **Accents:** `--ff-yellow`, `--ff-orange`
- **Backgrounds:** `--ff-cream`, `--ff-cream-dark`
- **Fonts:** `--font-display: 'Unbounded'`, `--font-body: 'Sora'`

### Animation Strategy
All animations use only `transform` and `opacity` (GPU-friendly). Key keyframes in `styles.css`:
- `float` — continuous y-axis oscillation for fruit SVGs (3 variants with delay)
- `marquee` — infinite horizontal scroll for the certification strip
- `fadeUp` — staggered load reveal (use `.delay-100` through `.delay-600` helpers)
- `spin-slow` — decorative ring in the hero background

### Product Flavor System
Each product has a `flavor` field (`'tropical' | 'citrus' | 'berry'`). Lookup objects in `index.tsx` map flavor → color scheme and fruit illustration used in product cards. Add new flavors by extending both lookups and the `products.ts` array.

### Responsive Layout
Hero uses CSS Grid that collapses to single-column on mobile (`@media (max-width: 768px)`). Nav switches to hamburger menu with React `useState`. Other grids use `auto-fit, minmax()` to collapse naturally without media queries.

## Coding Conventions

- **TypeScript strict mode** — no `any`, explicit return types on components
- **No comments** unless the WHY is non-obvious
- **CSS classes** for static reusable patterns (`.btn-primary`, `.product-card`, etc.)
- **Inline styles** for dynamic/data-driven values (colors from data objects)
- **No external image URLs** — SVG, local `public/`, or very reliable CDNs only
- **PascalCase** components, **camelCase** hooks/utils, **kebab-case** route files

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind |
| `tsconfig.json` | TypeScript config with `@/*` path alias for `src/*` |
| `netlify.toml` | Build command (`vite build`), publish dir (`dist/client`), dev port 8888 |
| `styles.css` | Tailwind import + all custom CSS (tokens, animations, component classes) |

## Development Commands

```bash
npm run dev       # Start dev server (port 3000)
netlify dev       # Start with Netlify emulation (port 8888) — preferred
npm run build     # Production build
```

## Non-Obvious Details

- The grain texture overlay is a fixed `::after` pseudo-element on `.grain` at `z-index: 9999` with `pointer-events: none` — it overlays everything without blocking clicks.
- `onMouseEnter`/`onMouseLeave` use direct DOM style mutation for hover effects that need dynamic colors from data (not statically known at CSS-authoring time).
- The newsletter input in the footer is uncontrolled. Wire up to a Netlify Form or server function if submission is needed.
- Nav scroll behavior uses a `useEffect` that sets `scrolled` state, which drives inline style transitions rather than class toggling — avoids Tailwind purge issues with dynamic class names.
