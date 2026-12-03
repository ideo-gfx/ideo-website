# Service details page (Web Design): audit

Route: `/services/web-design` (`src/app/services/[slug]/page.tsx`, content in `src/content/service-details.ts`).

## Figma frames

| Size | Node      | Page                                       |
| ---- | --------- | ------------------------------------------ |
| 1920 | 529:17909 | Prototyping and Interactions (user-linked) |
| 951  | 529:19267 | same                                       |
| 768  | 529:18910 | same                                       |
| 466  | 529:19148 | same                                       |
| 375  | 529:19029 | same                                       |

## Sections

1. Hero: H1, intro, one CTA ("Discuss Your IDEA" → `/contact`), image, tagline. Uses the shared Services `PageHero` (user asked 2026-12-02 for the heroes to match), so the image fills the width beside the copy instead of Figma's 620 × 560.
2. Services marquee (shared component).
3. 01 / Service detail: heading, two paragraphs, four numbered scope items, featured project image + caption.
4. 02 / Our process: four white step cards (1 / 2 / 4 per row).
5. 03 / Other offerings: three cards linking to Build, Branding, Marketing.
6. "Have an Idea in Mind?" banner and footer (shared).

## Decisions

- **Copy**: the 1920 frame's text differs from the four smaller frames. The user chose (2026-12-02) the smaller frames' copy at every size.
- **"RESEARCH" card**: the 1920 frame titles the first related card "RESEARCH" with Build's image and text; it is "BUILD" here (smaller frames).
- **Breadcrumb** ("SERVICES / DESIGN / WEB DESIGN") is drawn in the 951, 466 and 375 frames only; it shows below 1024px and is hidden on desktop. It also shows at 768, where that frame has none.
- **951 frame** puts the hero and overview side by side. The site switches to the desktop layout at 1024px (same as the Services page), so 951 uses the stacked tablet layout.
- **Desktop tagline** is #F7F7F5 on #F1F2FC in Figma (invisible); it uses the text colour, as on the Services page.
- **Related cards** link to that card on the Services page (`/services#build` etc.) until those detail pages exist. Hover: label bold + arrow turns right, like the Services rows.
- **Links in**: Services page Design → "Websites" row, and "Web Design" in the desktop and mobile Service menus.

## Placeholder / needs confirmation

- Featured project "Smith & Craft" and the related-card images are mock-ups; confirm they are approved client work.
- Source images are small: the hero is 736 × 981 and the featured project 1121 × 1403 (portrait, centre-cropped to 1440 × 560), so both look soft on retina screens. Higher-resolution exports would fix this.
- Other service rows still point at routes that do not exist yet (404).

## Hero consistency audit (Services vs Web Design, 2026-12-02)

Both pages render the shared `PageHero`. Measured in a local build at 1920, 1440, 1024, 768 and 375:

- Same at every width: top padding, H1 size and weight (96 / 83 / 71 / 64 / 36px bold), intro 16/26, 48px pill buttons, tagline (14px medium on desktop, 12px below), and image size on tablet (688 × 593) and mobile (327 × 282).
- Fixed: on desktop the copy column grew to fit "USER-CENTERED", which shrank the image (655 × 566 against 827 × 714 at 1920; 352 × 304 against 479 × 414 at 1024). The copy column is now capped at 45%, so the title wraps after "USER-" and the image grows (752 × 649 at 1920, identical at 1024). Services is unchanged.
- Intended differences: one button instead of two, and the breadcrumb below 1024px on detail pages.
