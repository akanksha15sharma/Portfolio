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

The owner has been asked to attach a profile photo. Until supplied, the hero uses the existing initials. No portrait is fabricated. The approved local photo can be configured through `portfolio.photo` without changing the layout.

Physical-device and exhaustive screen-reader reviews remain separate. The original résumé PDF is unchanged. A GitHub push does not establish that a hosting deployment has completed.
