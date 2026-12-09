# Work details page: audit and dev spec

Route: `/work/[slug]` (first case: `/work/hasta-la-pista`). Source of truth: Figma file **IDEO-Website** (`KHG18VTf3jxUSzVqyor9MU`), _Prototyping and Interactions_ page.

| Frame                         | Node        | Width |
| ----------------------------- | ----------- | ----- |
| Work details — Hasta La Pista | `527:31184` | 1920  |
| Work details — Duo Open       | `529:18844` | 951   |
| Work details — Tablet         | `529:18644` | 768   |
| Work details — Duo Closed     | `529:18776` | 466   |
| Work details — Mobile         | `529:18708` | 375   |

The linked frame is the **case study** (one project), not the Work **listing** (`529:17787`, plus `work-375/466/768/951`). The listing is a separate page and is not built yet.

## 1. Page structure

Dark page (`#171717`) with the shared navbar overlaid, then the shared light CTA banner and footer.

| #   | Section             | Figma node  | Code                                    |
| --- | ------------------- | ----------- | --------------------------------------- |
| 1   | Navbar              | `852:58405` | `layout/navbar` (shared, unchanged)     |
| 2   | Project header      | `527:31185` | `sections/case-study/case-header.tsx`   |
| 3   | Identity image      | `527:31200` | `case-image.tsx` (radius 26.198)        |
| 4   | Project disciplines | `527:31201` | `case-disciplines.tsx`                  |
| 5   | The brief           | `527:31208` | `case-story.tsx`                        |
| 6   | Campaign image 1    | `527:31211` | `case-image.tsx` (radius 32)            |
| 7   | Our approach        | `527:31212` | `case-story.tsx`                        |
| 8   | Campaign image 2    | `527:31221` | `case-image.tsx` (radius 32)            |
| 9   | The result          | `527:31215` | `case-story.tsx`                        |
| 10  | Next case band      | `527:31222` | `next-case.tsx`                         |
| 11  | Let's talk          | `527:31218` | `sections/cta-banner.tsx` (shared)      |
| 12  | Footer              | `527:31219` | `layout/footer.tsx` (shared, unchanged) |

Content lives in `src/content/projects.ts` (type `Project` in `src/types/content.ts`), so new case studies are data only.

## 2. Breakpoints and layout

| Width      | Layout                                                                                          |
| ---------- | ----------------------------------------------------------------------------------------------- |
| < 768      | One column, 24px gutters, 48px between blocks                                                   |
| 768 – 950  | One column, 40px gutters, 64px between blocks; disciplines in three columns                     |
| 951 – 1919 | Two columns (title / details, heading / copy); values scale linearly from the 951 to 1920 frame |
| 1920       | Desktop frame values exactly; next-case band uses the frame's fixed 680px layout                |

New breakpoint `fold` = 951px (`--breakpoint-fold`), because the 951 frame is already two-column while 768 is not. All scaling values are CSS variables `--case-*` in `src/styles/tokens.css`, each commented with its Figma start and end values.

## 3. Tokens

Reused: Space Grotesk, `text-xs/sm/md/4xl/5xl/6xl`, `Button` (primary, 48px), container (1440 max), `action` pink, `neutral-50` (#F7F7F5 text/primary), `neutral-350` (#CFCFCB text/secondary), `neutral-900` (#171717 surface/page).

Added:

- `--ideo-neutral-700` #404040 → `border-neutral-700` (Figma `border/default`, tags and rules).
- `rounded-3xl` 32px (Figma `4xl`: tags, campaign images) and `rounded-case` 26.198px (identity image).
- `--case-*` layout and type variables (see tokens file).

Type per frame (size / line height):

| Element           | 375       | 768       | 951       | 1920                  |
| ----------------- | --------- | --------- | --------- | --------------------- |
| Page title (Bold) | 36 / 46   | 64 / 74 ¹ | 64 / 74   | 96 / 106              |
| Summary           | 16 / 26   | 18 / 28   | 16 / 26   | 27 / 39.15            |
| Tag               | 14 / 24   | 14 / 24   | 14 / 24   | 14 / 24               |
| Client · year     | 15 / 25   | 15 / 25   | 15 / 25   | 15 / 21, tracking 2px |
| Discipline title  | 24 / 34   | 24 / 34   | 24 / 34   | 48 / 58               |
| Discipline label  | 15 / 25   | 15 / 25   | 15 / 25   | 16 / 26               |
| Story heading     | 24 / 34   | 30 / 40   | 30 / 40   | 48 / 57.6             |
| Story copy        | 16 / 26   | 18 / 28   | 18 / 28   | 26 / 39               |
| Next case title   | 36 / 46 M | 64 / 74 M | 64 / 74 M | 100 / 110 Bold, −5px  |
| Next case arrow   | 36        | 48        | 48        | 112                   |

¹ Figma uses Medium at 768 and Bold everywhere else; Bold is used throughout.

Image frames keep the same proportions at every width: identity 1440.867 × 705.698, campaign 1 1440 × 1542, campaign 2 1440 × 1800 (4:5). Photos are cropped to fill (`object-cover`), as in Figma.

## 4. Interactions and motion

- Figma defines **no hover, pressed or focus states** on this page, so none are added (browser focus outline stays).
- Links: "Visit the website" (external, new tab), "ALL CASES" → `/work`, next case title → `/work/kasten-fabriek` (whole band is clickable).
- Only animated node: the footer graphic (`75:7022`). See issue 7.

## 5. Assets

| File                                                         | Source                              | Size        |
| ------------------------------------------------------------ | ----------------------------------- | ----------- |
| `public/images/work/hasta-la-pista/identity.png`             | original fill                       | 1672 × 941  |
| `public/images/work/hasta-la-pista/campaign-lets-play.png`   | original fill                       | 1122 × 1402 |
| `public/images/work/hasta-la-pista/campaign-new-update.png`  | original fill                       | 1086 × 1448 |
| `public/images/work/kasten-fabriek/next-case-background.png` | Figma's crop of a 3096 × 12300 fill | 1182 × 419  |

These are the uploaded originals (not 1x renders), served through `next/image` as AVIF/WebP. The next-case background is only 1182px wide, so it is soft on a 1920 screen.

## 6. Audit: issues and gaps

Needs a decision from the design owner:

1. **Placeholder title.** The page heading is "LOREM IPSUM" (1920, 951, 768) and "VORTEX VISION" (375, 466). Built with "LOREM IPSUM".
2. **Third-party content.** The copy describes a real padel brand (Hasta La Pista) and the next case names a real company (Kasten Fabriek). The next-case background is cropped from a full-page screenshot of another studio's website showing that same case study. The page images (Paper laptop, learning and finance apps) do not show the brand the copy describes. Real IDEO Graphics case studies, copy and images are needed before launch.
3. **"Visit the website"** has no URL. It links to `#` for now.
4. **Mobile CTA differs.** At 375 the banner reads "Let's Talk?" with a "hello@ideogfx.com" button; every other frame (and the footer) uses "Have an Idea in Mind?", "Mail to Us" and info@ideogfx.com. The shared banner is used, so mobile shows "Have an Idea in Mind?".
5. **Next case has no page.** Kasten Fabriek only exists as a teaser; its link goes to a route that is not built.
6. **Work listing** (`529:17787`) is a separate page with scattered project cards; not part of this build.
7. **Footer animation.** This frame's footer graphic loops forever (6s, rotate to −3° and scale 0.96, then settle at −2.3° / 0.969). The shared footer plays it once over 3s. Left unchanged until confirmed.

Normalised in the build (tell us if any should go the other way):

8. Title weight is Bold at every width (768 frame uses Medium).
9. Identity image to disciplines gap is 150px at 1920 (Figma 147px, from a fractional image height); all other desktop gaps are 150px.
10. At 951 the side gutters are 40px (the shared container) instead of Figma's 48px.
11. "ALL CASES" sits at its Figma x position (1560px) at 1920, which is 24px short of the content edge.
12. The next-case background is cropped to fill the band (`object-cover`) on tablet and mobile; Figma stretches the same crop to the band's shape.
13. Space Grotesk renders slightly wider in browsers than in Figma, so a few paragraphs wrap one line later at 375.

## 7. Files changed

- `src/app/work/[slug]/page.tsx` (route, static params, metadata)
- `src/components/sections/case-study/*` (header, image, disciplines, story, next case)
- `src/components/ui/tag.tsx`
- `src/content/projects.ts`, `src/types/content.ts`
- `src/styles/tokens.css`, `src/app/globals.css` (tokens, `fold` breakpoint, radii)
- `src/app/sitemap.ts` (case study URLs)

## 8. Roomier story layout (2026-12-09, requested by the owner)

The narrative sections now depart from Figma on purpose, to fit longer case studies:

- Six sections supported: Project brief, Challenge, Approach, Design process, Solution, Results. A section can add bullet `points` and numbered `steps` (`CaseStoryBlock` in `src/types/content.ts`).
- From 951px: label column 220 → 340px (was 240 → 560px) that stays in view while the section scrolls; copy column about 980px at 1920 (was 810px). Paragraphs stop at 80 characters per line.
- Space between sections 64 / 96 / 96 → 160px (mobile / tablet / 951 → 1920), with a thin rule and a "01"… number on each section.
- Body copy 16/28, 18/30, up to 22/36 at 1920 (was 26/39), with 16–24px between paragraphs. Headings 24 / 32 / 30 → 44px.
- Challenge, Design process and Solution use draft copy for Hasta La Pista until the real case study is supplied.
