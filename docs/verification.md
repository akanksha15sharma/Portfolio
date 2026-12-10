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

Physical-device and exhaustive screen-reader reviews remain separate. The résumé now matches the four current projects. A GitHub push does not establish that a hosting deployment has completed.

## Supplied portrait update

The supplied `Ak.png` (2,204,856 bytes) was resized to 320 × 383 and encoded as WebP at 24,026 bytes, a 98.91% reduction. The original remains local and ignored by Git. Its appearance was not generatively altered, and no layout or theme styles changed.

Relevant checks passed: ESLint on the two touched application files, production build including TypeScript, image decoding and HTTP/MIME delivery, descriptive alt text, and portrait rendering at 320px/1440px in dark/light themes. The logical frame remains 62 × 72 with the original transform and cover behavior, with no horizontal overflow or browser exceptions. Targeted artifacts: `/tmp/portfolio-portrait-IjDJt8`.

## Final link and download review — 7 December 2026

- All four project repository URLs and the GitHub profile returned HTTP 200. FlowCraft, TaskFlow, and Occasio demos returned HTTP 200 and rendered their actual interfaces in isolated Chrome contexts without page exceptions.
- Job Portal has no published repository homepage or independently verified demo. Its noninteractive label now reads “Demo unavailable”; no speculative URL is published.
- LinkedIn returned HTTP 429 and LeetCode HTTP 403 to automated requests. Their configured paths match the supplied résumé; automated availability remains unconfirmed. Email and phone links match the existing document. No message was sent and mailbox delivery was not tested.
- Replaced the outdated résumé project selection with FlowCraft, TaskFlow, Occasio, and Job Portal, using shared portfolio facts. PDF inspection confirms one A4 page, selectable text, tagged output, and clickable email, phone, profile, source, and verified demo links. The existing phone number is preserved. The PDF is 47,054 bytes.
- Added production-browser checks for all project action URLs, contact hrefs, portrait source/dimensions/alt text, and an actual résumé download with filename and byte-for-byte comparison to the published asset.
- Vercel verification needs the owner's production URL: the repository has no homepage, no public deployment records, no local Vercel project binding, and no Vercel commit status. These absent records do not establish whether a deployment exists. The owner was asked for the production URL; no deployment success is claimed.

Final local checks passed: `npm run lint`, `npm run build` (including TypeScript/static export), `npm run test:browser`, and `git diff --check`. Browser coverage passed at 1440, 1024, 768, 390, 375, and 320 pixels in both themes, including download bytes, contact copy, portrait, project previews, keyboard interactions, reduced motion, no-JavaScript fallback, MIME types, and 404 handling. Artifacts: `/tmp/portfolio-qa-jxv70p`. This run did not enable the optional axe audit and does not claim a fresh automated accessibility audit.

## Production SEO and sharing update — 7 December 2026

The owner supplied `https://portfolio-inky-two-10.vercel.app/`, resolving the earlier missing-URL blocker. This origin is now the default for canonical URLs, Person data, robots, sitemap, and social metadata; `NEXT_PUBLIC_SITE_URL` remains an explicit domain-migration override. Preview aliases no longer become fallback canonical URLs.

The page title identifies Akanksha Sharma as a Frontend Developer. Initial HTML includes matching descriptions, website/site-name metadata, and absolute HTTPS Open Graph/Twitter image URLs. The new 1200 × 630 PNG uses the real portrait and current project names in the portfolio's visual identity. A fresh asset path avoids reusing the old image URL. Static file conventions add a 16/32/48px favicon and 180px Apple icon alongside the SVG monogram. The local static server now supplies the ICO MIME type.

Scoped ESLint, production build including TypeScript, and whitespace checks passed. Focused HTTP checks of the export passed using LinkedInBot and WhatsApp user agents: canonical URL, initial-HTML social tags, image URL/type/dimensions/alt, large-image card, icon links, exact current image bytes, correct MIME types, robots sitemap discovery, and the production sitemap entry. Image assets decoded successfully, and the social card was visually inspected. The full interaction suite was not rerun because page interactions and styles did not change. Actual third-party preview rendering/cache invalidation is controlled by each sharing service.

## Live labels and supplied résumé — 10 December 2026

All four project action labels now read “Live”. Job Portal's published GitHub homepage, `https://job-portal-eta-pied-67.vercel.app/`, returned HTTP 200 and rendered “Find your next opportunity | Job Portal” in isolated Chrome without page exceptions. Its existing GitHub action is retained.

The newest PDF in the portfolio folder is the owner's `Resume.pdf` dated 8 December 2026. It replaces `public/resume.pdf` byte-for-byte, without content changes or regeneration. The source remains local and ignored; only the served copy is committed. Both View Resume instances and Download Resume use `/resume.pdf`; the download filename remains `Akanksha-Sharma-Resume.pdf`. Source, published asset, static export, and actual browser download share SHA-256 `20e5a36a390229e141e35a0e184c1eb98351ba025c012a5ec77eab4f6c342feb` (106,496 bytes). The optional legacy generator now creates a separate draft under `/tmp/` by default, preserving the supplied document.

Scoped ESLint, production build including TypeScript, and diff whitespace checks passed. Focused Chrome checks passed at 390px and 1440px: four Live actions, exact Job Portal and GitHub hrefs, new-tab résumé viewing, successful résumé download with filename and byte comparison, PDF MIME, no horizontal overflow, and no page exceptions. Existing style and interaction code is unchanged. The full interaction suite was not rerun; its expected Job Portal actions and labels were updated.
