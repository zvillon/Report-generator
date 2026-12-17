---
name: tailwind-nextjs-seo
description: Project rules for styling with Tailwind CSS v4 and building SEO-friendly pages in the Next.js app (report-generator-web). Use whenever creating or editing pages, layouts, components, styles, metadata, or routes in report-generator-web.
---

# Tailwind CSS + Next.js SEO rules

These rules apply to every change in `report-generator-web/`. The app runs
Next.js 16 (App Router) with Tailwind CSS 4.3 and React 19.

Before writing Next.js code, also read the relevant guide in
`report-generator-web/node_modules/next/dist/docs/` (see `AGENTS.md`). This
version has breaking changes from older Next.js releases.

## Tailwind CSS

- Tailwind v4 is CSS-first. Entry point is `src/app/globals.css` with
  `@import "tailwindcss";`. Do not create a `tailwind.config.js`. Customize the
  theme with `@theme` / `@theme inline` in `globals.css`.
- Use utility classes directly in JSX. Do not write custom CSS for things a
  utility can express.
- Use the existing design tokens (`bg-background`, `text-foreground`,
  `font-sans`, `font-mono`) before adding new colors or fonts.
- Dark mode: pair light and dark utilities (for example `bg-white dark:bg-black`).
  The current theme follows `prefers-color-scheme`.
- Responsive design is mobile-first: write the base class first, then `sm:`,
  `md:`, `lg:` overrides.
- Keep class lists readable. If a list repeats across components, extract a
  React component, not a CSS class with `@apply`.
- Do not use inline `style={{}}` for values Tailwind covers.
- Do not add other CSS frameworks or CSS-in-JS libraries.

## Next.js SEO

### Metadata

- Every route must define its own `title` and `description`, either with a
  static `export const metadata` or `generateMetadata`. Do not ship the default
  "Create Next App" metadata. Replace it in `src/app/layout.tsx` with the real
  product name and description.
- Set `metadataBase` once in the root `layout.tsx` (use the production origin,
  read from an env var such as `NEXT_PUBLIC_SITE_URL`). Use relative
  `alternates.canonical` paths after that.
- Titles: unique per page, about 50–60 characters, most specific part first,
  with the site name in a template (`title: { template: "%s | Site", default: "..." }`).
- Descriptions: unique per page, about 120–160 characters.
- Add `alternates.canonical` on every indexable page.
- Add Open Graph and Twitter fields (`openGraph`, `twitter`) for public pages.
  Give each one a real `title`, `description`, and `images` entry.
- Set `lang` on `<html>` (already `en` in the root layout; update it if the
  content language changes).

### Semantic HTML

- One `<h1>` per page. Heading levels must not skip (h1 → h2 → h3).
- Use `<main>`, `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>` where they fit.
- Links are `<Link>` from `next/link` for internal navigation. Use real `<a>`
  tags for external links, with `rel="noopener noreferrer"` when they open in a new tab.
- Images must have meaningful `alt` text. Decorative images use `alt=""`.
- Use `next/image` with explicit `width`/`height` (or `fill` with a sized parent).
  Mark the largest above-the-fold image `priority`.
- Do not hide important content behind client-only rendering. Page content
  should be in the server-rendered HTML. Use Server Components by default and add
  `"use client"` only where interactivity needs it.

### Fonts and performance

- Load fonts with `next/font` (already set up with Geist). Do not add
  `<link>` tags for Google Fonts.
- Avoid layout shift: give images and embeds dimensions.
- Keep client JavaScript small. Prefer Server Components and avoid importing
  large libraries into client components.

### Crawling and indexing

- Add `src/app/sitemap.ts` and `src/app/robots.ts` when public routes exist.
  Keep them in sync with the real route list.
- Do not put `noindex` on pages meant to rank. Use `robots: { index: false }`
  only for private pages such as dashboards or auth screens.
- Return a real 404 for missing routes (`not-found.tsx`), not a soft 200.
- Use a single canonical URL per page (no duplicate paths with and without
  trailing slashes or query variants).

### Structured data

- Add JSON-LD (`<script type="application/ld+json">`) only for content that
  matches the schema, such as `WebSite`, `Article`, or `BreadcrumbList`.
  Do not invent reviews, ratings, or authors.

## Checklist before finishing a change

1. New or changed page has a unique title, description, canonical, and one `<h1>`.
2. Styling uses Tailwind utilities and the existing theme tokens.
3. Images have `alt` text and sizes; `next/image` is used.
4. Server Components are used unless interactivity requires `"use client"`.
5. `npm run lint` and `npm run build` in `report-generator-web/` pass.
