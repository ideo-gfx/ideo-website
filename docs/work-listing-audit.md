# Work listing page: design audit and build notes

Source: Figma file `KHG18VTf3jxUSzVqyor9MU` ("IDEO-Website"), _Prototyping and Interactions_ page (identical copies on _Dev Hand-off_).

| Frame                  | Node        | Size        | Dev Hand-off copy |
| ---------------------- | ----------- | ----------- | ----------------- |
| work listing (master)  | `529:17787` | 1920 × 1080 | `993:27001`       |
| work-951 (fold open)   | `529:18623` | 951 × 1209  | `993:25741`       |
| work-768 (tablet)      | `529:18603` | 768 × 1209  | `993:26981`       |
| work-466 (fold closed) | `529:18579` | 466 × 1209  | `993:25145`       |
| work-375 (mobile)      | `529:18557` | 375 × 1209  | `993:26388`       |

Route: `/work`. Code: `src/app/work/page.tsx`, sections in `src/components/sections/work-listing/`, data in `src/content/work.ts`, layout values in `src/styles/tokens.css` (`--work-*`).

The linked node (`529:17787`) is the Work **listing**. The case study is a separate page (`527:31184`, `/work/hasta-la-pista`).

## 1. Launch blockers

1. **Every card is a placeholder.** All 1920 cards read "TGSCO / WEB DESIGN · UI/UX · ECOMMERCE" whatever the image shows (hotel, bridal wear, jewellery, food, fashion). The smaller frames read "Lowaste 2026" for one card and "TGSCO 2025" for the rest. Real project names, tags and years are needed per image.
2. **Only one case study exists.** Every card's Figma click target is the same frame (`527:31184`, Hasta La Pista), so every card links to `/work/hasta-la-pista`. Each project needs its own case study before launch.
3. **Images repeat.** 10 artworks fill 25 card slots; the TGSCO laptop alone fills 15 slots on the smaller frames.

## 2. Page structure

There is no heading, intro, filter, CTA banner or footer in any frame. The page is the shared navbar floating over a dark canvas of project cards that fills the screen and pans endlessly in all four directions (section 5).

| #   | Part    | Figma node                            | Code                                          |
| --- | ------- | ------------------------------------- | --------------------------------------------- |
| 1   | Navbar  | `852:58453` (1920), `852:59307` …     | `layout/navbar` (shared, unchanged)           |
| 2   | Canvas  | "Work Showcase" groups (1920)         | `work-listing/work-canvas.tsx`, 1024px and up |
| 3   | Columns | "Portfolio Column" ×3 (375–951)       | `work-listing/work-columns.tsx`, below 1024px |
| 4   | Panning | (not drawn; user request)             | `work-listing/infinite-canvas.tsx` (client)   |
| 5   | Card    | `Projects-Card` set `375:7173`        | `work-listing/work-card.tsx` (`reveal`)       |
| 6   | Card    | `Projects-Card small` set `398:11235` | `work-listing/work-card.tsx`                  |

An `sr-only` H1 ("Our work") is added so the page keeps one H1 (audit requirement). It is not visible.

## 3. Layout per frame

### 1920: scattered canvas

Page background `surface/page` #171717. Cards sit on a staircase that descends to the right, every column 200px lower than the one to its left, and repeats every 600px down. Positions are taken from the frame (x, y of the card's top-left corner):

| Column x | Cards (y)       |
| -------- | --------------- |
| −348     | 49, 649         |
| 240      | −351, 249, 849  |
| 828      | −151, 449, 1049 |
| 1457     | 49, 649, 1249   |

x = 240 is the 1440 container's left edge. Cards that start above 0 or left of 0 are cut by the screen edge on the first screen, as in Figma.

For endless panning these cards are one repeating tile of 3610 × 1800 frame px with 18 cards. It keeps the frame's spacing: columns 588, 588 and 629 apart (repeating), each column 200 lower than the one to its left, cards 600 apart down a column. Two extra columns (x −1565 and −977) and a third card at x −348 complete the tile; they only appear while panning and reuse the frame's artworks. Group `529:17788` sits exactly under group `529:17792` with only the TGSCO image, so it is never visible and is not built.

### 375 / 466 / 768 / 951: three columns

Three columns of small cards. The middle column is centred; the side columns sit one step left and right and are cut by the screen edge. Each column starts lower than the one to its left.

| Frame | Card width | Column step (x) | Column tops (left / mid / right) | Gap between cards |
| ----- | ---------- | --------------- | -------------------------------- | ----------------- |
| 375   | 248.405    | 298.405         | 87 / 137 / 187                   | 100               |
| 466   | 273.593    | 348.593         | 124.5 / 179.57 / 234.64          | 115.07            |
| 768   | 273.593    | 373.593         | 124.5 / 179.57 / 234.64          | 100               |
| 951   | 273.593    | 398.593         | −75.5 / −20.43 / 34.64           | 150               |

Cards per column in Figma: 5 / 5 / 4 at 466, 768 and 951 (4 / 4 / 4 at 375). The build uses 5 / 5 / 5 at every width (the right column repeats its TGSCO card) so the three columns form one tile that repeats in every direction: 3 column steps wide, 5 card pitches tall.

### Breakpoints used

| Width       | Layout                                                                    |
| ----------- | ------------------------------------------------------------------------- |
| < 480       | 375 frame values                                                          |
| 480 – 767   | 466 frame values (`sm`)                                                   |
| 768 – 950   | 768 frame values (`md`)                                                   |
| 951 – 1023  | 951 frame values (`fold`)                                                 |
| 1024 – 1919 | 1920 canvas, every position and card size scaled by `100vw / 1920` (`lg`) |
| ≥ 1920      | 1920 canvas at 1:1, centred                                               |

The 951 frame already uses columns, so the canvas starts at the existing `lg` breakpoint (1024). There is no Figma frame between 951 and 1920.

## 4. Tokens

Reused: `neutral-900` (#171717 surface/page), `neutral-50` (#F7F7F5 text/primary), `neutral-350` (#CFCFCB text/secondary), `text-xl` 20/30 Bold (large card title), `text-2xs` 12/22 (tags), `text-xs` 14/24 Bold (375 title).

Added in `tokens.css` (`--work-*`):

| Token               | 375           | 466–951             | 1920             |
| ------------------- | ------------- | ------------------- | ---------------- |
| Card width          | 248.405       | 273.593             | 456.579          |
| Image (w × h)       | 247.619 × 160 | 272.727 × 176.224   | 456.579 × 295.02 |
| Image radius        | 9.143         | 10.07               | 16.858           |
| Image to label      | 12.371        | 13.625              | 16.858           |
| Title               | 14 / 24 Bold  | 15.42 / 26.434 Bold | 20 / 30 Bold     |
| Meta (year or tags) | 12 / 22       | 13.217 / 24.231     | 12 / 22          |

The 466–951 cards are the small component scaled ×1.105 in Figma, which is why their type sizes are fractional. The exact values are kept.

## 5. Interactions and motion

| Where       | Figma                                                                                                               | Build                                                                                                                                                                                                                                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1920 cards  | Hover: Default → Variant2, Smart Animate 300ms ease-in-out. Variant2 only changes the label row from opacity 0 to 1 | Labels fade in over 300ms on hover or keyboard focus (as Figma). **Added by request (2026-12-10):** the image also zooms in 5% inside its rounded frame over 700ms. Mouse only; touch screens have no hover, so labels stay visible and there is no zoom                                                              |
| 1920 cards  | Click → case study on 7 of the 11 visible cards                                                                     | All cards link to `/work/hasta-la-pista` (see blocker 2)                                                                                                                                                                                                                                                              |
| Small cards | Already Variant2 (labels shown). Click → case study frame of the same width                                         | All cards link to `/work/hasta-la-pista`                                                                                                                                                                                                                                                                              |
| Whole page  | Not drawn. User request: endless scroll in all four directions                                                      | Wheel and trackpad (both axes; Shift + wheel goes sideways), mouse drag, touch swipe with a short glide, arrow keys, Page Up/Down and Space pan the canvas. A drag never opens a card. Tabbing to a card off screen brings it to the middle. Reduced motion turns the glide off. Ctrl + wheel still zooms the browser |
| Navbar      | Shared states                                                                                                       | Shared navbar, unchanged                                                                                                                                                                                                                                                                                              |

No pressed or focus styles are drawn, so none are added (browser focus outline stays). No keyframe motion on any listing frame. `prefers-reduced-motion` removes the label fade.

## 6. Assets

10 unique artworks. Three already exist in the repo and are reused:

| Artwork            | File                                                  | Used at    |
| ------------------ | ----------------------------------------------------- | ---------- |
| TGSCO laptop       | `listing/tgsco-laptop.jpg` (new)                      | all widths |
| Hotel tablet       | `listing/hotel-tablet.jpg` (new, Figma crop kept)     | 1920       |
| Bridal wear laptop | `listing/bridal-laptop.jpg` (new)                     | 1920       |
| Food venue laptop  | `listing/food-laptop.jpg` (new, Figma crop kept)      | 1920       |
| Fashion kiosk      | `listing/fashion-kiosk.jpg` (new)                     | 1920       |
| Lowaste laptop     | `listing/lowaste-laptop.jpg` (new)                    | all widths |
| Laptop on plinth   | `listing/plinth-laptop.jpg` (new)                     | 1920       |
| Jewellery laptop   | `about/smith-craft-laptop.png` (reused)               | 1920       |
| Paper laptop       | `work/hasta-la-pista/identity.png` (reused)           | < 1024     |
| Phone, orange wall | `work/hasta-la-pista/campaign-lets-play.png` (reused) | < 1024     |

New files are Figma's source images downscaled to 1600px on the long edge and saved as JPEG.

## 7. Gaps and decisions needing approval

1. **How the canvas is explored.** _Decided 2026-12-01 by the user: "infinity scroll in 4 sides"._ No scroll or drag is set in the Figma prototype. The canvas fills the screen and repeats endlessly in every direction (see section 5); the first screen is the frame.
2. **No footer or CTA banner.** None of the frames show them, so the page ends after the cards. Every other page has the footer; adding it here is a one-line change if wanted.
3. **951 frame starts mid-scroll.** Its columns begin above the top edge (−75, −20, 35) while 375–768 begin below the navbar. Built as drawn.
4. **Labels on hover** (user, 2026-12-10, after briefly trying always-visible): the label shows on hover or focus on every card, including the small cards that Figma draws with labels always visible. Touch screens keep labels visible.
5. **Placeholder content** (section 1).
6. **Some 1920 images are stretched in Figma.** Five cards use a CROP fill whose crop box does not match the image's proportions, so Figma stretches the photo: hotel tablet ×1.24 wide, fashion kiosk ×1.16, laptop on plinth ×0.87, and the bridal photo on the left-edge card ×1.6 (mostly off screen). The build copies the crops exactly. Switching them to a normal cover crop is a small change once approved.

## 8. Refresh, 2026-12-02: Figma re-check and reference study

### Figma re-check

Frame `529:17787` was read again on 2026-12-02. Its structure is unchanged from sections 2 and 3: four "Work Showcase" groups, two loose cards at x −348, and the navbar `852:58453`. No new layers, prototype interactions or keyframe motion were added. Every launch blocker in section 1 is still open.

### Reference: squared-media.nl/cases (inspiration only)

The user asked for this page's UI style, animations, transitions and interactions to be used as inspiration. Nothing is copied: no assets, copy, mascot, colours or branding.

What the page text confirms (read on 2026-12-02; the container's network blocks the site, so motion could not be recorded frame by frame):

| Reference                                                                | What it means for us                                                      |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| Case overview you explore by dragging: "drag or scroll to explore" hint  | Same model as our endless canvas. The canvas stays; nothing to drop.      |
| A "drag" label and a "view ↗" label                                      | Cursor labels: "Drag" over empty canvas, "View ↗" over a card             |
| Cards are an image, a title and a year or "Tag · Tag" line               | Same anatomy as our Projects-Card. No change                              |
| Counted heading "All cases (21)", featured blocks, contact CTA in footer | Not in our Figma. Not built (section 7, item 2 still open for the footer) |

### Motion plan

Split by whether it changes how the Figma design looks once the motion has finished.

**A. Motion only, built and on by default.** The resting page is the Figma frame.

1. Load reveal: cards rise 40px and fade in, staggered outward from the centre of the screen, 900ms `cubic-bezier(0.16, 1, 0.3, 1)`.
2. Smoothed panning: wheel, trackpad and arrow keys ease toward their target instead of jumping, so scroll feels like the drag glide that already exists.
3. Reduced motion turns both off (instant pan, no reveal).

**B. Changes to the Figma look, built but off until approved.** Preview them with `/work?preview=motion`.

1. Cursor label that follows the pointer. The "VIEW ↗" button over a card is on by default (user request 2026-12-10, same button as the home page Selected Work cursor: light fill, 2px radius, spaced caps, pink arrow, native cursor hidden over cards). The "DRAG" button on empty canvas is also on by default (user 2026-12-10), and every card scales toward 90% in proportion to canvas speed (JS-smoothed, eased with a 200ms time constant both ways, follows speed so it releases the moment the canvas slows) while dragging or wheel/trackpad scrolling ("liquid zoom-out"). Mouse move alone never pans; mouse wheel pans vertically. Drag, flick, wheel and keys all glide toward their target with a time-based ease-out (TAU 190ms), so the feel is the same at any frame rate. Pointer devices only.
2. ~~Card image zooms 5% on hover~~ Approved and now on by default (2026-12-10), see section 5.
3. Cards shrink slightly (to 96%) while the canvas is being dragged or flicked, and settle back when it stops.
4. "Drag or scroll to explore" hint at the bottom of the screen, gone after the first pan.

Kept as is: the shared navbar, the 300ms label fade on hover, every card position and size.
