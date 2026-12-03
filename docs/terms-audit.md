# Terms & Conditions page: Figma audit

Source: Figma file IDEO-Website (KHG18VTf3jxUSzVqyor9MU), frame **997:14902 "Terms & Conditions"** on the
Prototyping and Interactions page. 1920 × 4331, 1920 only.

## Compared with the Privacy policy frame (997:14966)

Same structure and the same spec for every block: dark #171717 hero (padding 110 / 240 / 100, "LEGAL / 01",
Bold 96/106 title on two lines, 24/34 subtitle), lavender #F1F2FC content block with the 320px "On this page"
list beside the 1020px copy, #FFF1F7 draft notice, ten sections (Medium 32/42 heading, 22/34 body, divider
between), desktop footer with no Let's talk banner. No new tokens or components; the page reuses `LegalPage`.

Differences are copy only: hero text, draft-notice text, ten section titles and bodies. Section 10 has a blank
line between the contact sentence and the address, built as two paragraphs (34px gap = one body line).

## Gaps and decisions

1. **Only a 1920 frame exists.** Smaller screens follow the Privacy policy page (list stacked above the copy).
2. **Copy is a draft.** Figma carries "DRAFT — FOR LEGAL REVIEW" and wording such as "must be confirmed before
   this draft is published". Used word for word and flagged in `src/content/terms.ts`; the page is `noindex`
   and left out of sitemap.xml while `draft` is set. Real terms are needed from the company / legal adviser.
3. **Route** is `/terms`, which the footer already linked to.
4. **"On this page" list** keeps the desktop sticky behaviour asked for on the Privacy policy page. Item 02
   wraps to two lines at 320px (as it does in Figma), so the list height is now measured instead of estimated;
   jumping to the last section keeps the whole list below the navbar on both legal pages.
5. Section 05 mentions "Our Privacy Policy" as plain text in Figma; left unlinked (no visual change made).
