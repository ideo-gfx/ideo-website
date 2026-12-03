# Privacy policy page: Figma audit

Source: Figma file IDEO-Website (KHG18VTf3jxUSzVqyor9MU), frame **997:14966 "Privacy Policy"** on the
Prototyping and Interactions page. 1920 × 5283. A sibling **Terms & Conditions** frame (997:14902) uses the
same layout.

## What the frame contains

| Block        | Spec (1920)                                                                                                                | Built as                           |
| ------------ | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| Header       | Navbar instance, dark #171717                                                                                              | Shared `Navbar` (fixed glass bar)  |
| Hero         | #171717, padding 110 / 240 / 100, gap 28. "LEGAL / 02" 16/26, "PRIVACY / POLICY." Bold 96/106, subtitle 24/34, all #F7F7F5 | `LegalPage` hero, `text-display`   |
| Content      | #F1F2FC, padding 100 / 240, gap 100 between columns                                                                        | Light section, `container-content` |
| On this page | 320 wide, gap 20, label 16/26, items 18/28 "01 Title"                                                                      | `<nav>` with anchor links          |
| Draft status | #FFF1F7 panel, padding 28, gap 12, label 16/26, text 20/30                                                                 | `<aside role="note">`              |
| Sections ×10 | padding 40 top/bottom, gap 20, heading Medium 32/42, body 22/34, 1px #171717 divider between                               | `<section id>` with `h2`           |
| Footer       | Desktop footer instance, no Let's talk banner                                                                              | Shared `Footer`                    |

New tokens: `--ideo-pink-50 #fff1f7`, `text-3xl` (24/34), `text-3xl-plus` (32/42).

## Gaps and decisions

1. **Only a 1920 frame exists.** No 951 / 768 / 466 / 375 frames. Smaller screens stack the list above the copy
   and step type down (body 16/26 → 18/28 → 22/34; headings 24/34 → 32/42). Needs a design check.
2. **Copy is a draft, not a policy.** The Figma text describes what the final policy should say ("Confirm …
   before publication") and carries its own "DRAFT — FOR LEGAL REVIEW" notice. It is used word for word and
   flagged in `src/content/privacy-policy.ts`. While `draft` is set the page is `noindex` and left out of
   sitemap.xml. Real policy text is needed from the company / legal adviser.
3. **Behaviour not drawn in Figma:** "On this page" items link to their section (no visual change); email
   addresses in the copy are `mailto:` links styled as body text. No hover styles added.
4. "LEGAL / 02" numbering assumes Terms is 01, as in the Terms frame.
