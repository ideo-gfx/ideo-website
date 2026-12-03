# IDEO Graphics website

Marketing site for IDEO Graphics, built from the Figma file **IDEO-Website** with Next.js 16 (App Router), TypeScript and Tailwind CSS v4. Deploys to Vercel with no extra configuration.

## Getting started

Requires Node.js 20.9 or newer (`.nvmrc` pins 22).

```bash
npm install
cp .env.example .env.local   # optional locally
npm run dev                  # http://localhost:3000
```

| Script              | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Local dev server                                     |
| `npm run build`     | Production build                                     |
| `npm run start`     | Serve the production build                           |
| `npm run lint`      | ESLint (Next.js core-web-vitals + TypeScript rules)  |
| `npm run typecheck` | Generates route types, then runs `tsc`               |
| `npm run format`    | Prettier, with Tailwind class sorting                |
| `npm run check`     | Lint, type check, format check and build, as CI does |

`/design-system` renders every token and primitive for review against Figma. It is excluded from search engines.

## Project structure

```
src/
  app/                 routes, layout, global CSS, robots.txt, sitemap.xml, icon
  components/
    ui/                primitives: Button, Container, Section, Logo
    icons/             line icons (arrow-up-right, chevrons, menu, close)
  config/site.ts       name, URL, contact details
  fonts/               Space Grotesk variable font (OFL)
  lib/                 cn() class helper, font loader
  styles/tokens.css    design tokens (source of truth)
public/brand/          logo files exported from Figma
```

## Design tokens

All values come from the Figma file. `src/styles/tokens.css` holds them as CSS variables in two layers:

- **Primitives** (`--ideo-*`): raw colours from Figma.
- **Semantic** (`--ui-*`): what components use. Wrapping a block in `data-theme="light"` or `data-theme="dark"` swaps surface and text colours, so the same component works on #F1F2FC and #171717 sections.

`src/app/globals.css` maps them to Tailwind and removes Tailwind's default palette, type scale and breakpoints, so only design-system values are available:

- **Colours:** `bg-surface`, `text-fg`, `text-fg-muted`, `border-border`, `bg-action`, `text-on-action`, `bg-marquee-bg`, …
- **Type:** `text-2xs` (12/22) to `text-8xl` (96/106), plus fluid headings `text-display`, `text-cta`, `text-h2`, `text-h3` that match the 375, 768 and 1920 frames and scale smoothly in between.
- **Breakpoints:** `sm` 480, `md` 768, `lg` 1024, `xl` 1440, `2xl` 1920.
- **Layout:** `container-content` (1440px max with 24 / 40px gutters), `py-section` (48 / 80 / 120px), `grid-layout` (4 / 12 columns, 15 / 20px gaps).
- **Radii:** `rounded-sm` 8 to `rounded-2xl` 24, `rounded-pill`.
- **Motion:** `ease-standard`, `animate-marquee`; all motion is disabled under `prefers-reduced-motion`.

## Deployment

Import the repository in Vercel; the framework preset is detected automatically. Set `NEXT_PUBLIC_SITE_URL` per environment. Preview deployments send `Disallow: /` in robots.txt so they are not indexed.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the audit-to-architecture mapping, planned folder structure, component plan and pending design decisions.

## Conventions

- Work on feature branches and open a pull request into `main`; CI runs `lint`, `typecheck`, `format:check` and `build`.
- Use tokens, not raw hex or pixel values, in components.
- Images go through `next/image` (AVIF/WebP).
