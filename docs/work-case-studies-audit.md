# Work case studies: Figma audit and build notes

Source: Figma file **IDEO-Website** (`KHG18VTf3jxUSzVqyor9MU`), canvas "Page 10" (`1297:45857`).

| Case                 | Frame        | Route                    | Client · year (Figma)                   |
| -------------------- | ------------ | ------------------------ | --------------------------------------- |
| Threads of Telangana | `1297:45908` | `/work/telangana`        | TGSCO · 2026                            |
| Fitness App          | `1297:45858` | `/work/fitness`          | FITNESS APP · 2026                      |
| Quotato              | `1297:45958` | `/work/quotato`          | QUOTATO · 2026                          |
| Weartual Reality     | `1297:46007` | `/work/weartual-reality` | "QUOTATO · 2026" (copy error, see gaps) |
| Smith & Craft        | `1297:46056` | `/work/smith-and-craft`  | SMITH & CRAFT · 2026                    |
| Casatale Interiors   | `1297:46105` | `/work/casatale`         | CASATALE · 2025                         |

## What the frames are

- **1920px only.** No 951 / 768 / 466 / 375 frames exist for these cases. Tablet and mobile reuse the responsive rules from the Hasta La Pista frames (`docs/work-details.md`).
- All six share one structure, identical to the existing page: header (title, summary, tags, client · year, "Visit the website"), identity image (1440 × 706), three disciplines, **The brief**, image (1440 × 1542), **Our approach**, image (1440 × 1800), **The result**, "Next case" band, CTA banner, footer. No new component was needed, only data (`src/content/projects.ts`).
- Layout, type and colours match the Hasta La Pista frame, so no visual change was made. The only code changes: titles may contain a line break (Figma sets them on two lines), and discipline titles do not wrap at 1920.
- The roomier 6-section layout (PR "spacious") is **not** in `preview` yet and is not in these frames; they have 3 sections.

## Gaps and open questions

1. **Weartual Reality** year line reads "QUOTATO · 2026" in Figma (copy-paste slip). Built as "WEARTUAL REALITY · 2026".
2. **Fitness App** tags include COPYWRITING and ADS (left over from Hasta La Pista). Kept as in Figma.
3. **Quotato** campaign image 2 is the green finance-app phone already used on Hasta La Pista (not a Quotato screen).
4. **Next case** is "KASTEN FABRIEK" under every case in Figma, but Kasten Fabriek has no page. The band now links to the next real case instead (Hasta La Pista is left out of the chain). Needs a decision.
5. **Visit the website** has no URLs; links are `#`.
6. Smith & Craft and Casatale year lines were letter-spaced with literal spaces in Figma; normal text with 2px tracking is used.
7. Fitness and Quotato identity images are larger than the frame in Figma; they are centre-cropped, Figma's exact crop offsets were not read.
8. No tablet / mobile designs for the six cases (see above).

## Work listing

Cards now open their case by artwork: TGSCO laptop → Telangana, jewellery laptop → Smith & Craft, fashion kiosk → Weartual Reality. Titles on those cards follow the case. Fitness, Quotato and Casatale have no card artwork on the listing, and the hotel, bridal, food, Lowaste and plinth cards have no case study; those still open the placeholder Hasta La Pista case. Click, keyboard focus and touch use the same links; the existing drag guard stops a drag from opening a case.
