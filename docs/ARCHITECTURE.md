# Architecture and build plan

Source of truth: Figma file **IDEO-Website** (`KHG18VTf3jxUSzVqyor9MU`). Final page frames live on the _Prototyping and Interactions_ page (copies on _Dev Hand-off_). Requirements come from the **IDEO Graphics Website Revamp: Requirements Audit**.

No visual decision in this repo departs from Figma. Where Figma is silent or contradicts itself, the gap is listed under [Pending decisions](#pending-decisions) and left unstyled until approved.

## 1. Requirements that shape the architecture

| Audit requirement                                                    | Priority | How the architecture handles it                                                                           |
| -------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------- |
| Mobile-first, fast: LCP < 2.5 s, CLS < 0.1, Lighthouse 90+           | Must     | Static rendering by default, self-hosted variable font with `display: swap`, `next/image` with AVIF/WebP  |
| Images as WebP/AVIF, lazy-loaded below the fold                      | Must     | `next/image` everywhere; `priority` only on the hero image                                                |
| WCAG 2.2 AA: 4.5:1 contrast, keyboard navigation, visible focus      | Must     | Semantic HTML, skip link, browser default focus outline, menus built as accessible disclosures/dialogs    |
| One H1, unique title and description per page, alt text              | Must     | `metadata` per route with a title template; `ImageAsset.alt` is required in the content types             |
| Name clash with ideo.com: always "IDEO Graphics", location in titles | Must     | Default title "IDEO Graphics \| UI/UX, Web and Brand Design Studio, Kochi"; LocalBusiness JSON-LD later   |
| sitemap.xml, robots.txt                                              | Should   | `app/sitemap.ts`, `app/robots.ts`; previews send `Disallow: /`                                            |
| Subtle motion, respects reduce-motion                                | Should   | Motion tokens; global `prefers-reduced-motion` override                                                   |
| Small design system so new pages stay consistent                     | Should   | Two-layer tokens + Tailwind theme reset to design-system values only                                      |
| Self-editable content (projects, testimonials)                       | Must     | Typed content layer (`src/content`) designed so a headless CMS can replace it without touching components |
| Enquiry form with spam protection, email alert                       | Must     | Server Action + email provider (to be chosen), honeypot + rate limit                                      |
| Analytics and conversion tracking, cookie consent                    | Must     | Added at launch; consent gate before any non-essential script                                             |

## 2. Stack

| Concern   | Choice                                                          | Why                                                         |
| --------- | --------------------------------------------------------------- | ----------------------------------------------------------- |
| Framework | Next.js 16, App Router, React Server Components                 | Static output by default, built-in image/font/metadata APIs |
| Language  | TypeScript (strict)                                             | Safe refactors, typed content                               |
| Styling   | Tailwind CSS v4, theme generated from CSS variables             | Tokens stay in CSS; utilities can't drift from Figma        |
| Font      | Space Grotesk variable (OFL), self-hosted via `next/font/local` | No third-party requests, no layout shift                    |
| Motion    | CSS keyframes first; Motion (`motion/react`) only for menus     | Keeps JS small                                              |
| Quality   | ESLint, Prettier (+ Tailwind class sort), `tsc`, GitHub CI      | Same checks locally and on every pull request               |
| Hosting   | Vercel                                                          | Zero-config Next.js, preview deploys per pull request       |

## 3. Folder structure

Current files are marked ✓. Everything else is planned and will be added as each section is built.

```
src/
├─ app/
│  ├─ layout.tsx                 ✓ fonts, metadata defaults, skip link
│  ├─ globals.css                ✓ Tailwind theme mapped to tokens
│  ├─ page.tsx                   ✓ temporary placeholder → Home
│  ├─ design-system/page.tsx     ✓ token review page (noindex)
│  ├─ robots.ts, sitemap.ts      ✓
│  ├─ icon.png                   ✓
│  ├─ services/
│  │  ├─ page.tsx                ✓ Services page
│  │  └─ [slug]/page.tsx           Service detail template
│  ├─ work/page.tsx              ✓ Work listing (docs/work-listing-audit.md)
│  ├─ work/[slug]/page.tsx       ✓ case study (docs/work-details.md)
│  ├─ about/page.tsx
│  ├─ contact/page.tsx  (+ actions.ts for the enquiry form)
│  ├─ privacy-policy/page.tsx, terms/page.tsx
│  └─ not-found.tsx
├─ components/
│  ├─ ui/                        ✓ primitives, no business content
│  │  ├─ button.tsx              ✓
│  │  ├─ container.tsx           ✓
│  │  ├─ section.tsx             ✓
│  │  ├─ logo.tsx                ✓
│  │  ├─ eyebrow.tsx             ✓ "WHAT WE DO" label
│  │  ├─ art-directed-image.tsx  ✓ per-breakpoint image crops
│  │  └─ link-row.tsx            ✓ 48/60/80px row with ↗ (service lists)
│  ├─ icons/                     ✓ line icons
│  ├─ layout/                    ✓
│  │  ├─ navbar/                 ✓ desktop, mega menu, tablet panel, mobile menu
│  │  ├─ footer.tsx              ✓
│  │  └─ site-shell.tsx          ✓ navbar + main + footer
│  └─ sections/                  ✓ page sections composed from ui/
│     ├─ page-hero.tsx
│     ├─ services-marquee.tsx
│     ├─ section-intro.tsx
│     ├─ service-card.tsx
│     └─ cta-banner.tsx            "Have an Idea in Mind?"
├─ content/                     ✓ typed data (swap for CMS later)
│  ├─ navigation.ts            ✓
│  ├─ services.ts              ✓
│  └─ projects.ts
├─ config/site.ts                ✓ name, URL, contact details
├─ types/content.ts              ✓ content model
├─ lib/                          ✓ cn(), fonts; later seo.ts (JSON-LD)
├─ styles/tokens.css             ✓ design tokens
└─ fonts/                        ✓ Space Grotesk + licence
public/
├─ brand/                        ✓ logo, mark
└─ images/<page>/              ✓ page imagery (1x Figma renders for now)
docs/ARCHITECTURE.md             ✓ this file
```

Rules: `ui/` never imports from `sections/` or `content/`; `sections/` receive data through props; pages compose sections and pass content. Server Components by default, `"use client"` only for interactive pieces (navbar menus, marquee pause, form).

## 4. Design tokens

Defined in `src/styles/tokens.css`, exposed to Tailwind in `src/app/globals.css`. Tailwind's default palette, type scale, radii and breakpoints are removed.

| Group       | Tokens                                                                                                                         | Figma source                                     |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------ |
| Colour      | `surface`, `fg`, `fg-body`, `fg-muted`, `border`, `border-strong` (themeable); `action`, `on-action`, `nav-glass`, `marquee-*` | Page variables + hard-coded fills                |
| Themes      | `data-theme="light"` (#F1F2FC / #171717 text), `data-theme="dark"` (#171717 / white text)                                      | Alternating page bands                           |
| Type        | `text-2xs` 12/22 … `text-8xl` 96/106; fluid `text-display`, `text-cta`, `text-h2`, `text-h3`                                   | Text styles; 375 / 768 / 1920 frames             |
| Weights     | `font-regular` 400, `font-medium` 500, `font-bold` 700                                                                         | Space Grotesk styles                             |
| Breakpoints | `sm` 480, `md` 768, `lg` 1024, `xl` 1440, `2xl` 1920                                                                           | Frames 375, 466, 768, 951, 1920                  |
| Layout      | `container-content` (1440 max, gutters 24 / 40), `py-section` (48 / 80 / 120), `grid-layout` (4 / 12 cols, gap 15 / 20)        | Page frames; Design System "Grid"                |
| Radii       | `rounded-sm` 8, `md` 12, `lg` 16, `xl` 20, `2xl` 24, `pill`                                                                    | Nav items, navbar, hero image, footer art, cards |
| Motion      | `ease-standard`, `--duration-*`, `animate-marquee` (63.15 s loop)                                                              | Marquee keyframes                                |

## 5. Component plan

| Component          | Kind           | Figma reference                       | Notes                                                          |
| ------------------ | -------------- | ------------------------------------- | -------------------------------------------------------------- |
| Button             | ui ✓           | `btn` instances                       | primary / secondary, 40 / 48 px, link or button                |
| Container, Section | ui ✓           | 1440 container, page bands            | Section sets theme + vertical rhythm                           |
| Logo               | ui ✓           | Logo-white 838:48631                  | PNG until SVG master is supplied                               |
| Icons              | ui ✓           | arrow-up-right, chevrons, menu, close | currentColor, 24px grid                                        |
| Eyebrow, Heading   | ui             | "WHAT WE DO", H1–H3 styles            | Maps semantic level to visual role                             |
| LinkRow            | ui             | "UI" 356:12149                        | Default + hover (bold label) variants exist in Figma           |
| Navbar             | layout, client | 852:58353 (7 states)                  | Mega menu, tablet panel, mobile dialog with Services sub-panel |
| Footer             | layout         | Desktop / Tablet / Mobile footer      | Footer graphic wobble animation on desktop                     |
| ServicesMarquee    | section        | 173:11515                             | CSS loop, pause on hover, static under reduced motion          |
| PageHero           | section        | Services Hero 852:56894               | Reused on other pages with different copy and image            |
| SectionIntro       | section        | Services Introduction                 | Eyebrow + H2 + side paragraph                                  |
| ServiceCard        | section        | Design / Build / Branding / Marketing | Rendered from `ServiceCategory[]`                              |
| CtaBanner          | section        | Let's talk 132:2074                   | Shared by most pages                                           |

## 6. Design decisions

Agreed rule (2026-12-01): **follow the final page designs.** Where the Design System page differs from the final pages, the pages win, and nothing Figma does not show is added.

- **Buttons:** pill `btn` from the pages. No hover, pressed or disabled styling, because the pages define none. The Design System page's older buttons (12px radius, #BC4989) are not used.
- **Focus:** no custom focus style; browsers show their default focus outline, which keeps keyboard navigation visible.
- **Grid margins:** taken from the page frames (1440px content at 1920, 24px gutters at 375, 40px at 768), not the Design System grid's 50 / 16px margins. Its 20 / 15px gaps are kept for `grid-layout`.

Still open:

1. **Contrast.** #F7F7F5 on #D15C9C is about 3.4:1, below the 4.5:1 the audit requires for 16px text. Kept as designed.
2. **Service list.** Services page cards, desktop mega menu and mobile menu list different services.
3. **Logo.** Only a 158 × 56 raster logo exists in Figma; an SVG master is needed.
4. **Laptop widths.** No frames between 951 and 1920; layouts scale fluidly from the 768 and 1920 frames.
5. **Services page inconsistencies** (normalised, see the page notes in the pull request): hero tagline colour, "EXPERIENCE.." typo, per-card title style / gaps / row heights, footer label colour, mega menu divider colour, missing social links.
6. **Image quality.** Images are 1x renders from Figma; 2x originals are needed for sharp output on high-density screens.
