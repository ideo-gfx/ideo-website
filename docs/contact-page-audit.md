# Contact us page: build notes and audit

Route: `/contact`. Figma file `KHG18VTf3jxUSzVqyor9MU`, Prototyping page.

| Frame           | Node      | Used for           |
| --------------- | --------- | ------------------ |
| Contact us 1920 | 529:20475 | desktop (≥ 1024px) |
| Tablet 768      | 529:20327 | 768 to 1023px      |
| Mobile 375      | 529:20411 | below 768px        |
| Duo Open 951    | 529:20369 | reference only     |
| Duo Closed 466  | 529:20443 | reference only     |

Sections, top to bottom: hero, 01 Say hello, 02 Start a project (enquiry form), 03 Find the studio (map), 04 A few answers (FAQ), "Have an Idea in Mind?" banner, footer. Navbar, footer and banner are the shared components from the Services page.

Measured against Figma at 1920 / 768 / 375: page heights 5360 vs 5346, 7513 vs 7489, 7460 vs 7532. Screenshots are in project files under `contact-page/`.

## 1. Things Figma does not show (added, need approval)

1. **Selected chips.** Figma only draws the unselected chip. Selected service and budget chips turn brand pink (`#D15C9C`).
2. **Ticked consent box.** A dark tick inside the white box.
3. **Validation and send messages.** Field errors in brand pink 14px under each field; after sending, the form is replaced by "Thank you. Your enquiry is on its way." / "We reply within one working day."
4. **Keyboard focus** on fields, chips and the checkbox: a 2px white outline.
5. **FAQ numbers** run 01 to 05 (Figma shows 01 on every row).
6. **FAQ answers 2 to 5** are draft copy written for the build (Figma only has the first answer). They are in `src/content/contact.ts` and must be approved or replaced.

## 2. Normalised inconsistencies between frames

| Item                            | Figma                                                                                | Built as                                                                             |
| ------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| "PREFER EMAIL?" address         | desktop info@ideogfx.com, tablet and mobile hello@ideogfx.com                        | info@ideogfx.com everywhere (matches site config and footer)                         |
| Company field label             | "Company / organisationE"                                                            | "Company / organisation"                                                             |
| First FAQ question              | desktop/tablet "What Should I include…", mobile "What happens after I get in touch?" | "What should I include in my project enquiry?" (the answer is about what to include) |
| "Branding" chip                 | 14/24 text, others 12/22                                                             | 12/22 like the rest                                                                  |
| Service chip order              | different on each frame                                                              | desktop order, wrapping on smaller screens                                           |
| Tablet work-email field         | #2A2A2A fill, other fields #1F1F1F                                                   | #1F1F1F                                                                              |
| Office section background       | desktop lavender, tablet/mobile white                                                | as drawn per breakpoint                                                              |
| Office heading                  | desktop 64 Bold, tablet/mobile Medium                                                | as drawn per breakpoint                                                              |
| Mobile side padding             | hero/form 24px, contact info/office/FAQ 40px                                         | as drawn                                                                             |
| Mobile marquee above the banner | only on the 375 frame                                                                | shown below 768px only                                                               |

## 3. Behaviour

- "Start a project" and the banner's "Let's talk" scroll to the form (`#start-a-project`). "Mail to Us", email links and "Email us to get a callback" open the mail app (the callback link pre-fills the subject).
- The map image links to Google Maps for the studio address.
- FAQ: first item open, as drawn; each row toggles on its own.
- Form: name, work email, at least one service, project details and consent are required; website must be a full URL if given; budget is a single choice. A hidden honeypot field drops bot submissions. Typed values are kept if validation fails.

## 4. Open questions for the owner

1. **Where should enquiries go?** The form sends through Resend once three Vercel environment variables are set: `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (inbox) and `CONTACT_FROM_EMAIL` (a sender on a verified domain, e.g. `website@ideogfx.com`). Until then the form shows "We couldn't send your enquiry just now. Please email us at info@ideogfx.com." Another provider can be swapped in.
2. **Budget ranges.** "Under ₹5k … ₹30k+" reads as rupees in thousands, which is very low for web projects. Confirm the currency and ranges (lakhs? USD?).
3. **Social profile URLs** for Instagram, Behance and LinkedIn. They show as text with an arrow until supplied. (The footer lists LinkedIn, Instagram and Facebook, a different set.)
4. **Map.** Replaced (2026-12-03, owner's request) with a live Google Maps embed searched by the studio address, in the same 720 × 600 rounded frame. No API key is needed for this embed.
5. **Consent text.** "privacy policy" is plain text in Figma; linking it to `/privacy-policy` is recommended.
6. **Hero image** is a 720 × 1080 render; a 2x original would look sharper on high-density screens.

## 5. Text colour system (requested 2026-12-03)

The person asked for consistent text colours across the site. Figma used eight text colours; the build now uses two per surface, set once in `src/styles/tokens.css`:

| Surface                         | Primary (headings, body)          | Secondary (labels, supporting copy) |
| ------------------------------- | --------------------------------- | ----------------------------------- |
| Light (#F1F2FC / white)         | #171717 `text-fg`                 | #5C5C5C `text-fg-muted`             |
| Dark (#171717) and navbar glass | #F7F7F5 `text-fg` / `text-on-nav` | #CFCFCB `text-fg-muted`             |

Links (email, social, callback) use the primary colour like the footer and service links; secondary is for labels and supporting copy only. Merged into these: #1E1E1E (service card and hero body), #242424 (addresses), #000000 (footer legal line), #FFFFFF (dark sections, navbar), #9A9D8E (dark secondary). Form placeholders stay #A3A39F and the marquee keeps its own #9A9D8E.
