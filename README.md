# Visit Edinburgh — City Guide (CPU4104)

A mobile-first, 5-page city guide built with semantic HTML5, CSS Grid (no CSS frameworks), and Vanilla JavaScript.

## Pages
- `index.html` — Home hero and 3-column featured attractions grid.
- `attractions.html` — 6 Edinburgh attractions with category filters and keyword search.
- `favourites.html` — Saved attractions backed by `localStorage`, live counter sync, and clear/remove actions.
- `about.html` — City overview, design tokens, and accessibility notes.
- `contact.html` — Validated enquiry form with query-parameter preselection.

## Design System
- **Palette:** Highland Slate (`#182635`), Thistle (`#6E3B6E`), Warm Stone (`#F7F5F0`), Card White (`#FFFFFF`), Ink (`#22252A`).
- **Typography:** Georgia (headings) and Inter / system sans-serif (body).

## Evidence & Assets
- Figma exports (`Desktop - 1.png`, `iPhone 13 & 14 - 1.png`, and PDFs) are stored in `evidence/`.
- Add royalty-free local images under `media/images/` matching the filenames referenced in `index.html` and `attractions.html`.

## Local Preview
Run inside `edinburgh-city-guide`:
`python3 -m http.server 8000`
Then open `http://localhost:8000/index.html`.

## Image Credits
All attraction photographs were sourced from [Unsplash](https://unsplash.com/) under the Unsplash License:

| File | Subject | Photographer | Source |
| :--- | :--- | :--- | :--- |
| `edinburgh-castle.jpg` | Edinburgh Castle | Jorg Angeli | Unsplash |
| `arthurs-seat.jpg` | Arthur's Seat, Edinburgh | Mike Newbry | Unsplash |
| `national-museum.jpg` | National Museum of Scotland | Serenay Bayar | Unsplash |
| `royal-mile.jpg` | Royal Mile, Edinburgh | Bayo Adegunloye | Unsplash |
| `calton-hill.jpg` | Calton Hill, Edinburgh | Connor Mollison | Unsplash |
| `national-gallery.jpg` | Scottish National Gallery | Nathan Cima | Unsplash |

## Accessibility Before/After Evidence (`evidence/`)
- **Example 1 (`Problem1.png` -> `Fix1.png`):** Temporarily removed the `alt` attribute from `edinburgh-castle.jpg` on `attractions.html` to capture the Lighthouse missing-alt regression (`Problem1.png`), then restored `alt="Edinburgh Castle perched on Castle Rock"` and re-audited (`Fix1.png`).
- **Example 2 (`Problem2.png` -> `Fix2.png`):** Temporarily removed `lang="en"` from `<html>` on `attractions.html` to capture the document-language failure (`Problem2.png`), then restored `<html lang="en">` and re-audited (`Fix2.png`).
