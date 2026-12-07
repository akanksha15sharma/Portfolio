# Portfolio studio verification

7 December 2026. Checks ran against the final static production export and patched dependency tree.

| Check | Result |
| --- | --- |
| ESLint | Pass, zero errors/warnings |
| Strict TypeScript | Pass |
| Production build/static export | Pass |
| Prettier and diff whitespace | Pass |
| Playwright Core + installed Chrome, 320/375/390/768/1024/1440 px | Pass in light and dark themes |
| Four-project order, completed FlowCraft feature, verified FlowCraft actions | Pass |
| System scheme, explicit selection, reload persistence, first-frame saved theme | Pass |
| Interface/Blueprint hero views and narrow-screen clipping | Pass |
| Fine-pointer and scroll depth limits | Pass: at most 5px horizontal, 4px vertical and 22px scroll offset |
| Real mobile mockups and decoded screenshot selection | Pass |
| Dialog focus, Escape, focus return, original-size zoom and contained scrolling | Pass |
| Mobile menu and Escape focus return | Pass |
| Motion pause persistence and system reduced motion | Pass |
| Email clipboard and accessible feedback | Pass |
| Reflow and no-JavaScript project/navigation fallback | Pass |
| PDF/font/WebP delivery, MIME types, and real 404 | Pass |
| Axe-core 4.10.3, both themes at desktop/mobile widths | Zero detected full-page, blueprint, or dialog violations |
| Browser exceptions/console errors | None detected |
| Final npm audit | Zero vulnerabilities |

Final browser artifacts: `/tmp/portfolio-qa-pooh4Y`. The repeatable runner uses Playwright Core with separate desktop/touch contexts and a fresh persistence/fallback context. It blocks outside-origin requests while testing the portfolio. Audits measure settled theme/dialog transitions. The browser is an existing local Chrome installation; no browser is shipped with the website.

The final dependency audit followed compatible toolchain updates: cross-spawn 7.1.2 and minimatch 11.0.10. Playwright Core 1.65.1 is a development-only test dependency. This audit applies to the portfolio tree, not to dependencies in the showcased repositories.

Visual inspection covered the dark and mineral-white hero, desktop/mobile composition, blueprint canvas and project imagery. Skill SVGs use finite entry and hover effects. Parallax updates only on input frames and is disabled for coarse pointers, paused motion, and reduced-motion preferences. Lab timing observations are stored with the browser results; no field Core Web Vitals or Lighthouse score is claimed.

## Project and portrait evidence

The showcase contains FlowCraft, TaskFlow, Occasio, and Job Portal. FlowCraft is Completed and independently marked as the lead feature. Its source and production actions use the published repository/homepage confirmed during the preceding implementation review. Screenshots preserve actual application content; mobile frames use genuine mobile captures. See [project evidence](project-evidence.md) for provenance and project limits.

The supplied profile photo is now configured through `portfolio.photo`. The existing portrait frame and layout are preserved. The original `Ak.png` is retained locally and excluded from Git; the published WebP is resized, compressed, and stripped of source metadata.

Physical-device and exhaustive screen-reader reviews remain separate. The original résumé PDF is unchanged. A GitHub push does not establish that a hosting deployment has completed.

## Supplied portrait update

The supplied `Ak.png` (2,204,856 bytes) was resized to 320 × 383 and encoded as WebP at 24,026 bytes, a 98.91% reduction. The original remains local and ignored by Git. Its appearance was not generatively altered, and no layout or theme styles changed.

Relevant checks passed: ESLint on the two touched application files, production build including TypeScript, image decoding and HTTP/MIME delivery, descriptive alt text, and portrait rendering at 320px/1440px in dark/light themes. The logical frame remains 62 × 72 with the original transform and cover behavior, with no horizontal overflow or browser exceptions. Targeted artifacts: `/tmp/portfolio-portrait-IjDJt8`.
