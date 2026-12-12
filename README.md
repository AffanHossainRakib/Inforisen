# Inforisen — SMM Panel Landing Page

![Inforisen — World's Best and Cheapest SMM Panel Services Provider](app/opengraph-image.png)

A pixel-matched, responsive and animated recreation of the Inforisen landing page from the Figma design, built for the Inforisen frontend intern task.

**Live:** https://inforisen-tan.vercel.app/

## Stack

- [Next.js 16](https://nextjs.org) (App Router, statically prerendered) and React 19
- Tailwind CSS v4 with design tokens in `app/globals.css`
- TypeScript (strict), [Biome](https://biomejs.dev) for formatting, linting and import sorting
- Vitest for unit tests (theme, accordion and number-format logic)

## Getting started

Requires Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

| Script           | What it does                                  |
| ---------------- | --------------------------------------------- |
| `pnpm build`     | Production build                              |
| `pnpm start`     | Serve the production build                    |
| `pnpm format`    | Format, sort imports and apply safe lint fixes |
| `pnpm check`     | Same checks without writing (use in CI)       |
| `pnpm typecheck` | TypeScript check                              |
| `pnpm test`      | Unit tests                                    |

## Project structure

```
app/
  (public)/            landing page route
    _components/       sections used only by the landing page
    _config/           section copy and data (text lives here, not in JSX)
  icon.svg, favicon.ico, apple-icon.png, opengraph-image.png
  manifest.ts, robots.ts, sitemap.ts
components/            shared UI (layout, buttons, icons)
lib/                   site constants, theme script, helpers
public/figma/          assets exported from the Figma file
test/                  unit tests
```

## Notes

- **Assets** were exported from the Figma file through the Figma REST API. Vector artwork (maps, rays, logos) is kept as SVG; photos and raster fills are PNG/JPG and served through `next/image`.
- **Responsive:** designed at 1920px and scales down through tablet to 360px mobile; the platform tabs become a horizontal scroll strip on small screens.
- **Animations:** scroll-reveal on sections, animated stat counters, testimonial carousel and FAQ accordion. All motion respects `prefers-reduced-motion`.
- **Theme:** dark by default to match the design, with an optional light theme from the header toggle.
- **SEO:** title, description, canonical URL, Open Graph and Twitter cards, web manifest, `robots.txt` and `sitemap.xml`. The site URL comes from `NEXT_PUBLIC_SITE_URL`, falling back to Vercel's production URL.
