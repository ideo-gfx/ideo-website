# About us page: design audit and build notes

Source: Figma file `KHG18VTf3jxUSzVqyor9MU` ("IDEO-Website"), Dev Hand-off page.

| Frame                 | Node      | Height |
| --------------------- | --------- | ------ |
| Desktop 1920 (master) | 993:27900 | 7325   |
| Foldable open 951     | 993:26074 |        |
| Tablet 768            | 993:27298 | 6367   |
| Foldable closed 466   | 993:25413 |        |
| Mobile 375            | 993:26644 | 8137   |

Route: `/about`. Code: `src/app/about/page.tsx`, sections in `src/components/sections/about/`, copy in `src/content/about.ts`.

## 1. Launch blockers

1. **"Trusted by" logos are payment brands, not clients.** The Clients component (531:42485) shows Sofort, Apple Pay, Mastercard, Visa, Amazon, Affirm, Paysafe, Klarna, Google Pay, Stripe, Elo and Payoneer. Showing them under "TRUSTED BY" claims a relationship that does not exist. They are built as placeholders and must be swapped for real client logos (same 93×64 box, grey fill) before launch.
2. **Team section is placeholder.** It is the home page team section (one "GURUPRAKASH, Founder · Design lead" profile, photo is placeholder).
3. **Recognition cards are placeholder.** At 1920 both cards read "SMITH & CRAFT / WEB DESIGN · UI/UX · INTERIORS" and reuse the hero images. The smaller frames show DEFAB and GOLDEN CREST with other images. Both cards link to `/work`, which is not built yet.

## 2. Copy differences between frames

The 1920 frame has the newest copy. The build uses it at every width.

| Section          | 1920 (used)                                                                                        | Other frames                                                                                                                 |
| ---------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| About the studio | "ONE CREATIVE PARTNER. A CLEARER DIGITAL EXPERIENCE." + User-focused / Collaborative / Purpose-led | 375: "MANY DISCIPLINES. ONE SHARED POINT OF VIEW." with older principles. 951 and 466 mix old and new principle titles       |
| Achievements     | "Thoughtful Design. Built Around Real User Needs."                                                 | 375: "Experience that shows up in the work."                                                                                 |
| Journey          | "ALWAYS LEARNING. ALWAYS REFINING."                                                                | 375: "ALWAYS MAKING. ALWAYS MOVING."                                                                                         |
| Recognition      | SMITH & CRAFT ×2                                                                                   | DEFAB, GOLDEN CREST ("Fashion / Digital experience", "Hospitality / Digital experience")                                     |
| Clients          | Logo marquee                                                                                       | 951 adds eyebrow "01 / CLIENTS & BRANDS"; 466 lists names as text (SMITH & CRAFT, TRIPFINITY, DEFAB, GOLDEN CREST, CASATALE) |
| Team             | no eyebrow                                                                                         | 466 adds "06 / OUR TEAM"                                                                                                     |
| CTA banner       | shared CTA                                                                                         | 951 copy differs                                                                                                             |

Achievement card back faces: Figma uses the same text on all three cards. Built as one shared string (`achievements.backText`).

## 3. Sections

1. **Hero**: two-line H1 (break after "PEOPLE," on desktop), tagline, intro, two images (704:716 width split at desktop, 460 tall), signature line and "SCROLL TO MEET THE STUDIO ↓" anchor to the next section.
2. **Clients**: "Good company. Great collaborations.", "TRUSTED BY" label, divider, infinite logo marquee with right-edge fade.
3. **About the studio** (`#about-the-studio`, dark): title, description, three numbered principles.
4. **Achievements**: title, three stat cards (10 / 25+ / 01) with icons; cards flip on hover at desktop.
5. **Journey** (dark): heading, description, three stages (UNDERSTAND, EXPLORE & DESIGN, REFINE) with pink numbers.
6. **Selected work**: heading, description, two project cards.
7. **Team**: the home page `HomeTeam` section (heading, one profile card, "EXPLORE CAREERS" card), so About and Home always match. Replaces the two-portrait Figma layout (decision 2026-12-10).
8. **CTA banner + footer**: shared components from the Services page.

## 4. Tokens added

Colours (`src/styles/tokens.css`): `--ideo-surface-card #1f1f1f` (careers card), `--ideo-pink-400 #e37eb2` (stage numbers), `--ideo-team-bg #cfd3bb` (portrait card), plus `neutral-400` exposed as a utility.

Static type scale (`globals.css`): `text-title` 24/34, `text-3xl` 30/40, `text-h4` 32/42.

Responsive About variables (mobile / md 768 / lg 1024→1920 fluid):

| Variable                      | < 768 | 768                  | 1024 → 1920     |
| ----------------------------- | ----- | -------------------- | --------------- |
| H1                            | 36/46 | 64/74                | 64→112 / 74→121 |
| H2                            | 36/46 | 48/58                | 48→64 / 58→74   |
| Display (journey, work, team) | 36/46 | 48/58                | 48→80 / 58→90   |
| Lead                          | 16/26 | 20/30                | 20→24 / 30→34   |
| Intro                         | 16/26 | 24/34 (16/26 at 951) | lead values     |
| Section padding               | 48    | 80                   | 80→120          |
| Hero top padding              | 120   | 140                  | 140→200         |

Fluid values use `clamp()` between 1024 and 1920 px, as on the Services page. There are no frames between 951 and 1920.

## 5. Breakpoints

- < 480 (375, 466 frames): single column.
- md 768: hero images side by side, journey stages in a row, project and team cards in two columns.
- fold 951: tagline and intro side by side.
- lg 1024+: desktop layout, card flip, team cards with rounded green background.

## 6. Interactions (from Figma prototype)

| Element                  | Trigger               | Behaviour                                                        | Built                                                                                                                                                                |
| ------------------------ | --------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Logo marquee (531:42490) | auto                  | −1929.6 px (one set of 12) over 48.24 s, linear, loops           | `animate-logo-marquee`, list duplicated with `aria-hidden` copy                                                                                                      |
| Stat cards               | hover (desktop)       | swap to back face with users icon and text, 350 ms smart animate | 3D Y-axis flip, 350 ms, only with a hover-capable pointer at lg. Figma's smart animate rotates in-plane; the flip is the closest readable equivalent. Needs sign-off |
| Project cards            | hover / press / leave | scale 1.025 over 220 ms; pressed opacity 88% and scale 1.012     | as specified                                                                                                                                                         |
| Scroll cue               | click                 | jump to About the studio                                         | anchor link                                                                                                                                                          |
| Footer graphic           | load                  | loops in this frame                                              | shared footer plays it once (open question from Services page)                                                                                                       |

Reduced motion stops the marquee and the flip through the global `prefers-reduced-motion` rule.

## 7. Assets

`public/images/about/`: `smith-craft-laptop.png`, `digital-craft-tablet.jpg`, `icons/{award,handshake,lightbulb,users}.svg`, `clients/*.svg` (12 placeholders). All exported from Figma.

## 8. Normalised in the build

- Stage labels use 14/24 at every width (Figma mixes 12 and 14).
- Hero top padding is 120 below 768 (466 frame uses 100).
- Below lg, team portraits and the careers card have no radius, as in Figma.
- Heading line breaks follow natural wrapping below 1024, so a word or two can wrap differently from Figma where browser and Figma text measurement differ.

## 9. Open questions

1. Real client logos for "Trusted by" (blocker).
2. Real team names, roles and photos.
3. Real projects for the two recognition cards, and where they link.
4. Separate back-face text for each achievement card?
5. Confirm the 3D flip for stat cards, and whether the footer graphic should loop.
6. `/work` (listing) and `/contact` routes are not built yet.

## 10. Build check

Full-page heights: 1920 → 7334 px (Figma 7325), 768 → 6344 px (Figma 6367), 375 → 8259 px (Figma 8137, longer mostly because of the newer 1920 copy). No horizontal overflow at any width.
