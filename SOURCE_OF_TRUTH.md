# IDEO Website — Source of Truth

Single reference for this project. Any Claude session (local or cloud) should read this first.
Last updated: 2026-12-08.

---

## 1. Where everything lives

| What                | Where                                                                                        |
| ------------------- | -------------------------------------------------------------------------------------------- |
| GitHub repo         | https://github.com/ideo-gfx/ideo-website                                                     |
| Production branch   | `main` — change only after the owner approves                                                |
| Review branch       | `preview` — every fix is pushed here first for review                                        |
| Old home-page build | `review/home-page` (React + Vite) — superseded, merged as PR #1, do not build on it          |
| Figma file          | https://www.figma.com/design/KHG18VTf3jxUSzVqyor9MU/IDEO-Website                             |
| Figma file key      | `KHG18VTf3jxUSzVqyor9MU`                                                                     |
| Home page frame     | node `993:28000` ("home page", 1920 × 12,656), on the page "&lt;/&gt; Dev Hand-off" (`9:11`) |
| Logo component      | node `838:48631` ("Logo-white")                                                              |
| Hosting             | Vercel (project `ideov2`), Next.js preset pinned in `vercel.json`                            |

**Release flow:** work → push to `preview` → owner reviews the Vercel preview → owner approves → `main`.
Never push to `main` without that approval.

Other pages in the Figma file: Information Architecture (`9:2`), User Flow (`9:3`), Wireframes (`9:4`),
Design System (`9:5`), Components (`9:6`), Design (`9:7`), Prototyping and Interactions (`529:17721`),
Dev Hand-off (`9:11`), Archive & Old Versions (`9:12`).

---

## 2. Status

- **Done:** full site in Next.js (home, services, service details, work listing, case study, about, contact,
  privacy, terms). The home page was ported from the earlier React + Vite build and is the base for all home fixes.
- **Home fixes on `preview` (2026-12-08), awaiting approval for `main`:** see the decisions log (section 11).
- **Verified in:** headless Chrome at 1920, 1024 and 375 px. `npm run build` passes.
- **Not yet verified:** Safari, Firefox, real phones, Lighthouse/accessibility audit.
- **Not done:** final motion, real content for placeholders (section 8).

---

## 3. Stack and commands

- Next.js 16.4, React 19.3, TypeScript, Tailwind CSS 4 (shared pages). The home page uses scoped plain CSS in
  `src/styles/home.css`.
- Fonts are self-hosted in `src/fonts/`: Space Grotesk (variable), Barlow Condensed 500 (prices only).
- Node.js 22 (`.nvmrc`).

```
npm install
npm run dev       # http://localhost:3000
npm run build
npm run check     # lint + typecheck + format check + build
```

---

## 4. Code structure (home page)

```
src/app/page.tsx                         home page: section order, shared navbar/footer/CTA banner
src/content/home.ts                      ALL home copy, links, image paths, service/project/pricing/team data
src/styles/home.css                      home tokens (--home-*) and per-section styles, scoped to .home-page
src/styles/tokens.css                    site-wide design tokens
src/components/sections/home/*.tsx       one component per Figma section
src/components/sections/home/use-motion.ts   PLACEHOLDER motion hooks (reveal, scroll progress, reduced motion)
src/components/ui/logo.tsx               logo (uses public/brand/ideo-logo-white.svg)
public/images/home/                      home images/icons exported from Figma
public/brand/                            logo files
```

Rules:

- Text and data go in `src/content/home.ts`, not in components.
- Colours, radii and type sizes come from tokens (`--home-*` in `home.css`, or `tokens.css`). Don't hard-code new hex values.
- Motion stays in `use-motion.ts` and the motion blocks of `home.css` so it can be swapped in one place.
- Images go in `public/`. **Never** use `figma.com/api/mcp/asset/...` URLs in code: they expire after 7 days.
- Every animation must switch off under `prefers-reduced-motion`.
- Figma is the source of truth: no visual changes without the owner's approval.

---

## 5. Section map (code ↔ Figma)

| #   | Section                                            | Component                       | Figma instance node |
| --- | -------------------------------------------------- | ------------------------------- | ------------------- |
| —   | Navbar (shared)                                    | `layout/navbar/navbar.tsx`      | `993:28014`         |
| 1   | Hero                                               | `home/hero.tsx`                 | `993:28001`         |
| 2   | Services marquee (shared)                          | `sections/services-marquee.tsx` | `993:28002`         |
| 3   | What We Do (services panel)                        | `home/services-tabs.tsx`        | `993:28003`         |
| 4   | Feature ("One creative partner")                   | `home/feature.tsx`              | `993:28004`         |
| 5   | Show reel                                          | `home/showreel.tsx`             | `993:28005`         |
| 6   | Selected Work                                      | `home/works.tsx`                | `993:28006`         |
| 7   | Testimonials                                       | `home/testimonials.tsx`         | `993:28007`         |
| 8   | How We Work (process)                              | `home/process.tsx`              | `993:28008`         |
| 9   | Pricing                                            | `home/pricing.tsx`              | `993:28009`         |
| 10  | Team                                               | `home/team.tsx`                 | `993:28010`         |
| 11  | Let's talk → shared "Have an Idea in Mind?" banner | `sections/cta-banner.tsx`       | `993:28011`         |
| 12  | Footer (shared)                                    | `layout/footer.tsx`             | `993:28012`         |

The home frame is too large for one `get_design_context` call; request each section node separately.

---

## 6. Design tokens

**Colours:** brand pink `#D15C9C`, hover `#BB4886`, icon pink `#E37EB2`, pink-50 `#FFF1F7`, pink-100 `#FEE2EF`,
pink-200 `#FEC4DF`. Light surface `#F1F2FC`, dark page `#171717`, dark card `#1F1F1F`, white, subtle `#EFEFEC`,
marquee `#0D0D0D`. Text on light `#171717` / `#5C5C5C`; on dark `#F7F7F5` / `#CFCFCB`.
**Type** (Space Grotesk): 8XL 96 · 7XL 80 · 6XL 64 · H4 32 · 3XL 30 · 2XL 24 · XL 20 · LG 18 · MD 16 · SM 15 · XS 14 · 2XS 12.
**Radius:** sm 2 · lg 8 · xl 12 · 2xl 16 · 3xl 24 · full 999.
**Layout:** 1440 px content width at 1920, 16/32 px gutters on small screens.

---

## 7. Interactions implemented (home)

- **Navbar:** hides on scroll down, shows on scroll up; Service dropdown; full-screen menu on small screens.
- **What We Do:** four tabs (arrow/Home/End keys). Autoplay runs continuously through every service,
  Design → Build → Branding → Marketing, 10 s each, then loops. It does **not** pause on hover, focus or off screen.
- **Show reel:** framed reel (60vw, max 1152 px, doubled 2026-12-16, centred on the "WATCH SHOW REEL" text). When its centre reaches the
  viewport centre, page scrolling is held and the reel zooms steadily with each scroll step (about 1000 px of
  scrolling = full screen, eased ~0.1 s so it glides, `useScrollLockedExpand`). Scrolling is released once it is
  full screen. Scrolling up at the open reel zooms it back out step by step, then releases. Wheel, touch and
  keys all work. Off under reduced motion. The framed reel plays the uploaded video silently on a loop while on screen (poster only for reduced motion); click opens a `<dialog>` player with controls and sound.
- **Project cards:** image zoom on hover. Over a card image the mouse cursor becomes a "View ↗"
  button that follows the pointer (`work-cursor.tsx`, `useFollowCursor`); only on mouse/trackpad, only over the
  image. Keyboard focus shows a static "View ↗" label instead.
- **Testimonials:** carousel with arrows, dots, swipe, keys, 7 s autoplay.
- **How We Work:** all five cards rest dark (`#1F1F1F`); the hovered/focused/tapped card straightens, lifts and
  fades to brand pink, then fades back.
- **Pricing:** cards lift on hover; Studio capacity bar fills on screen.
- **Team:** one profile card (photo fills the card, bottom black gradient under name + role, zoom on hover)
  beside a wide "Explore careers" card at the same height.
- **Accessibility:** skip link, focus rings, ARIA on tabs/carousel/dialog, reduced-motion support.

---

## 8. Placeholders and open items

| Item                                      | Location                             | Needed                                                                                                         |
| ----------------------------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| All motion                                | `use-motion.ts`, `home.css`          | Final animation (Figma spec in section 9)                                                                      |
| Show-reel video                           | `REEL_SRC` in `home/showreel.tsx`    | Set to `/video/ideo-watch-reel.mp4` (uploaded 2026-12-16); poster is a frame grab, replace with a designed one |
| BUILD / BRANDING / MARKETING service copy | `homeServiceCategories` in `home.ts` | Real copy                                                                                                      |
| Service images                            | `services-tabs.tsx`                  | Only one image; reused for every tab                                                                           |
| Testimonials                              | `testimonials` in `home.ts`          | Real reviews (one review repeated 5×)                                                                          |
| Team member                               | `team` in `home.ts`                  | Confirm name, role and photo                                                                                   |
| Trusted-by logos                          | hero                                 | Real client logos (Figma shows payment brands)                                                                 |
| Social links                              | footer                               | LinkedIn, Instagram, Facebook URLs                                                                             |
| Logo, fully vector                        | `public/brand/`                      | Current SVG keeps Figma's gradient images inside vector shapes; a 100 % vector redraw only if needed for print |

---

## 9. Figma motion spec (target for final animation)

- Client logos: translateX 0 → −1,929.6 px, 20 s linear, infinite.
- Services marquee: translateX 0 → −3,536.3 px, 20 s linear, infinite.
- "WATCH SHOW REEL" text: translateX +167 → −1,686.4 px, 20 s linear, infinite.
- Process cards 1–5: opacity 0 → 1, translateY 64 → 0, `cubic-bezier(0.22, 1, 0.36, 1)`, ~0.65 s, ~0.11–0.14 s apart.
- Footer image: rotate 0 → −3° → −2.3°, scale 1 → 0.96 → 0.969, ease-in-out, 3 s.

---

## 10. Known issues in the Figma file

Off-system fonts in Pricing (Inter label, Barlow prices) and a 109 px CTA headline; token misuse; hard-coded
non-token colours; placeholder copy; typos ("SCROLL TO ENLAGE", "WHAT CLIENTS SAYS" — fixed in code);
broken `Paragraph/P1/Medium` size; duplicate footer legal row; duplicate/conflicting button tokens;
the logo's mark is built from raster gradient layers.

---

## 11. Decisions log

| Date       | Decision                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-11-26 | Build the website rather than fix the Figma file first. Home page first built in React + Vite.                                                                                                                                                                                                                                                                                                                              |
| 2026-11-26 | Motion is placeholder-only, kept in one place. Typos fixed in code. Pricing CTA + back-to-top added.                                                                                                                                                                                                                                                                                                                        |
| 2026-12-03 | Full Next.js site replaces the Vite app on `main`; home page ported into it.                                                                                                                                                                                                                                                                                                                                                |
| 2026-12-08 | `main` = production, `preview` = review. Fixes go to `preview`; `main` only after approval. Home fixes are based on main's Next.js home page, not `review/home-page`.                                                                                                                                                                                                                                                       |
| 2026-12-08 | Team: second (duplicate) profile card removed; careers card widened to fill the row at the same height.                                                                                                                                                                                                                                                                                                                     |
| 2026-12-08 | Careers card copy scaled up (title 6XL, body 2XL) to fill the wider card.                                                                                                                                                                                                                                                                                                                                                   |
| 2026-12-08 | Profile photo fills the whole card with a bottom black gradient behind name + role (old SVG glow dropped).                                                                                                                                                                                                                                                                                                                  |
| 2026-12-08 | Logo: blurry 158 × 56 PNG replaced with an SVG exported from Figma `838:48631`. Master SVG and 4000 px transparent PNG delivered separately.                                                                                                                                                                                                                                                                                |
| 2026-12-08 | How We Work: no card is pink by default; only the hovered/focused card turns pink (card 2's static pink removed).                                                                                                                                                                                                                                                                                                           |
| 2026-12-08 | What We Do autoplay never pauses (hover, focus, off screen); loops Design → Marketing. Still off under reduced motion.                                                                                                                                                                                                                                                                                                      |
| 2026-12-08 | Selected Work: cursor turns into a "View Case Study ↗" button over each card image (light chip, pink arrow, eased follow).                                                                                                                                                                                                                                                                                                  |
| 2026-12-08 | Show reel: scroll-locked expand to full screen, scrolling released once full screen (replaces the scroll-scale placeholder).                                                                                                                                                                                                                                                                                                |
| 2026-12-08 | Show reel: scrolling up reverses the expand (same animation, scroll held until it is small again).                                                                                                                                                                                                                                                                                                                          |
| 2026-12-09 | Hero "Trusted by" logo strip slowed from 20 s to 40 s per loop (~48 px/s), slower than the Figma spec.                                                                                                                                                                                                                                                                                                                      |
| 2026-12-09 | Show reel: small frame reduced to 30vw (max 576 px, was 830 px) and centred; expand only starts when the frame reaches the screen centre (reference: squared-media.nl).                                                                                                                                                                                                                                                     |
| 2026-12-09 | Selected Work cursor label shortened to "View ↗".                                                                                                                                                                                                                                                                                                                                                                           |
| 2026-12-09 | Navbar (all pages): clicking any link (Home, Work, About, Contact, logo, menu links), including links to the current page, closes the Service dropdown; outside click and Esc still close it. Nav items get a soft light fill on hover/focus (200 ms); dropdown links get a fading underline. Not in Figma.                                                                                                                 |
| 2026-12-09 | What We Do autoplay slowed from 6 s to 10 s per service (full loop 80 s).                                                                                                                                                                                                                                                                                                                                                   |
| 2026-12-10 | Services: only four service pages (Design, Build, Branding, Marketing) on one template, `/services/[slug]`, copy from the "Ideo Website Rewamp" doc. No sub-service pages: sub-service rows and menu items open their category page. `/services/web-design` is replaced by `/services/design`. Bottom CTA on these pages uses the doc's longer headline and wraps on desktop. Images and the hero tagline are placeholders. |
| 2026-12-10 | Show reel zoom is now scroll-scrubbed (zooms a little with every scroll step, eased) instead of one 1.1 s animation.                                                                                                                                                                                                                                                                                                        |
| 2026-12-15 | Home Selected Work shows the 6 existing case studies (Smith & Craft, Threads of Telangana, Fitness App, Casatale, Quotato, Weartual Reality), each linking to its `/work/[slug]` page. Title and tags are read from `src/content/projects.ts`. Placeholder cards (Tripfinity, DEFAB, Golden Crest) removed; same two-column layout.                                                                                         |
| 2026-12-16 | Show reel: uploaded `IDEO_WatchReel_TypeReel_30s_loop.mp4` replaces the placeholder (loops silently in the frame, plays with controls in the dialog).                                                                                                                                                                                                                                                                       |
| 2026-12-16 | Show reel: frame doubled (60vw, max 1152 px); player dialog centred and grows out of / shrinks back into the frame (no abrupt pop).                                                                                                                                                                                                                                                                                         |
| 2026-12-16 | Show reel: framed video plays with sound (unmuted by default; if the browser blocks audio it plays silently until the first click/key press; speaker button toggles it and remembers the choice).                                                                                                                                                                                                                           |
| 2026-12-16 | Show reel: centre play button only shows on hover/focus of the frame (always visible on touch screens); speaker button stays at the bottom-right of the section.                                                                                                                                                                                                                                                            |
