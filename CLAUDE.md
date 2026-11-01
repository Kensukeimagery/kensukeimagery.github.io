# Ken Suthat — Portfolio (handoff from the claude.ai "Portfolio website" chat)

Trilingual (TH/EN/JA) portfolio + résumé site built with Astro. Live: https://kensukeimagery.github.io
Repo: Kensukeimagery/kensukeimagery.github.io — push to `main` → GitHub Actions builds and deploys (`.github/workflows/deploy.yml`).
Main focus of the content: on-camera (presenter/actor) and sales work.

## Commands
- `npm install`, `npm run dev` (http://localhost:4321), `npm run build`
- `npm run pdf` — generates résumé PDF/PNG into dist/ (run after build; uses Playwright Chromium, or Chrome/Edge installed locally); each PDF must stay 1 page.
- `npm run check` — privacy check on dist/ (no full birthdate, LINE ID, salary) + internal link/meta check; runs in CI before deploy.
- `npm run smoke` — Playwright over every page of dist/ (desktop + 375 px): console errors, broken requests/images, horizontal overflow; run after build
- `npm run add-image -- <file> <portraits|film|work> [key]` — resizes to 800/1600 WebP and registers in images.json.

## Where to edit
| What | File |
|---|---|
| Profile, work history, education, awards, contact | `src/data/profile.js` |
| Works / clips / reference links | `src/data/works.js` |
| Images | `src/data/images.json` + `public/img/` (800px and 1600px WebP) |
| Menu/button text | `src/data/i18n.js` |
| Colors, fonts, design | `src/styles/global.css` |
| Japanese translations (all of them, AI-written — needs native review) | `src/data/ja.js` |
| Portfolio PDF layout (auto-built from works/profile data) | `src/views/Portfolio.astro` |

## Languages
- Pages: Thai at `/`, English at `/en/`, Japanese at `/ja/` (each page file under src/pages/<lang>/ just renders the shared view with lang).
- Every {th, en} text gets a .ja from `src/data/ja.js` (merged at load); missing ja falls back to English. New content: add th+en in the data file, ja in ja.js.
- `npm run pdf` builds resume-{th,en,ja}.pdf/png and portfolio-{th,en,ja}.pdf (portfolio images are converted to JPEG in dist/pdf-img/ to keep the PDF ~1.5MB).

## Business card
- Page `/card/` (with 3 mm bleed → 96×60 mm print file) and `/card-plain/` (90×54 mm); built by `npm run pdf` into business-card-print.pdf, business-card.pdf and card-front/back.png (600 dpi). Not linked from the public site (noindex, owner uses it directly). QR (vector) points to the main site; design in `src/views/Card.astro`.

## Rules set by the owner
- No LINE ID on the site.
- Show age only, never the full birthdate.
- No salary on the site or in the public PDF/PNG (the "with salary" PDFs are private, not published).
- Design stays the ORIGINAL style (boxed cards, film grain + glows, ✦ bullets, boxed category buttons, red pulsing "coming soon" badge, "scroll" hint). Do NOT make it minimal — owner explicitly reverted that.
- Profile & Résumé page: keep the boxed look + work-history timeline.

## Recent state
- CIMB THAI "Reminder Man" clip + 4 event photos (lightbox) in the ads category are live. The 5th photo (group shot with staff) was left out.
- ENTAKU exhibition "อยากอวยให้ทุกครั้ง" (Palette Artspace floors 3–4, Bangkok, 14 Oct – 4 Nov 2026) is live with 4 photos; owner will add photos from the real show after visiting.
- Side projects on the profile page: Windows 11 Optimizer (v4.33), Speaker Awake, Stream-safe Browser and Tomei (Android film camera, in development, private repo so no GitHub or download links; spotlight cards from src/data/projects.js; images registered in images.json under proj-*).

## Open items (waiting on owner)
- Change "10+ brands" to "20+"?
- (done) Work email is set: contact.suthat@gmail.com.
- TECNO and POSEE clips once aired.
- 5th CIMB photo (group shot).

## Security
- gh is already logged in as Kensukeimagery (no token needed).
- Never paste GitHub tokens in chat/files. A token was exposed in the old chat — revoke it. Use `gh auth login` for pushing.
